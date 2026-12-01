// ============================================================
//  NUMMEROS by CONTAX — Service worker
//  VERSIÓN 15 · 2026-10-02
//  IA con clave CENTRAL (configurada por el admin en el panel web),
//  login por agente, datos compartidos, presencia y firmas.
//  La IA solo asiste; nunca envía. El agente siempre envía.
// ============================================================
const CX_VERSION = "15";
const FB = { apiKey: "AIzaSyBPUgVMi3IQCow6pJiQwaC-WsH_mMf_arI", projectId: "crm-contax" };
const FS_BASE = `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents`;

// ---------- Firestore encode/decode ----------
function enc(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } };
  if (typeof v === "object") return { mapValue: { fields: encFields(v) } };
  return { stringValue: String(v) };
}
function encFields(o) { const f = {}; for (const k in o) f[k] = enc(o[k]); return f; }
function dec(v) {
  if (!v) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("integerValue" in v) return +v.integerValue;
  if ("doubleValue" in v) return v.doubleValue;
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(dec);
  if ("mapValue" in v) return decFields(v.mapValue.fields || {});
  return null;
}
function decFields(f) { const o = {}; for (const k in f || {}) o[k] = dec(f[k]); return o; }
function idFromName(n) { return n.split("/").pop(); }
function chatKey(t) { return btoa(unescape(encodeURIComponent(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function unChatKey(id) { try { let s = id.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return decodeURIComponent(escape(atob(s))); } catch (e) { return ""; } }

// ---------- Auth ----------
async function login(email, password) {
  try {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FB.apiKey}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password, returnSecureToken: true }) });
    const d = await r.json();
    if (!r.ok) return { error: mapAuthErr(d.error && d.error.message) };
    const auth = { idToken: d.idToken, refreshToken: d.refreshToken, uid: d.localId, exp: Date.now() + (+d.expiresIn - 60) * 1000 };
    await chrome.storage.local.set({ auth });
    const prof = await getProfile(d.localId);
    if (!prof) { await chrome.storage.local.remove("auth"); return { error: "No tienes perfil. Pide al administrador que cree tu cuenta." }; }
    if (prof.active !== true) { await chrome.storage.local.remove("auth"); return { error: "Cuenta pendiente de activación por el administrador." }; }
    const profile = { uid: d.localId, name: prof.name || "", email: prof.email || email, role: prof.role || "agent", signature: prof.signature || "" };
    await chrome.storage.local.set({ profile });
    await heartbeat(true);
    return { ok: true, profile };
  } catch (e) { return { error: "Error de red al iniciar sesión." }; }
}
function mapAuthErr(c) {
  const m = { EMAIL_NOT_FOUND: "No existe una cuenta con ese correo.", INVALID_PASSWORD: "Contraseña/PIN incorrecto.", INVALID_LOGIN_CREDENTIALS: "Correo o PIN incorrectos.", INVALID_EMAIL: "Correo no válido.", USER_DISABLED: "Cuenta deshabilitada." };
  return m[c] || ("Error: " + (c || "desconocido"));
}
async function getToken() {
  const { auth } = await chrome.storage.local.get("auth");
  if (!auth) return null;
  if (Date.now() < auth.exp) return auth.idToken;
  try {
    const r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${FB.apiKey}`,
      { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(auth.refreshToken)}` });
    const d = await r.json();
    if (!r.ok) { await chrome.storage.local.remove(["auth", "profile"]); return null; }
    const na = { idToken: d.id_token, refreshToken: d.refresh_token, uid: d.user_id, exp: Date.now() + (+d.expires_in - 60) * 1000 };
    await chrome.storage.local.set({ auth: na }); return na.idToken;
  } catch (e) { return null; }
}
async function fsFetch(path, opts = {}) {
  const token = await getToken();
  if (!token) throw new Error("Sesión no válida. Vuelve a iniciar sesión.");
  const res = await fetch(FS_BASE + path, { ...opts, headers: { "Content-Type": "application/json", Authorization: "Bearer " + token, ...(opts.headers || {}) } });
  if (res.status === 404) return null;
  if (!res.ok) { let t = ""; try { t = (await res.json())?.error?.message || ""; } catch (e) {} throw new Error("Firestore: " + (t || res.status)); }
  return res.json();
}
async function getProfile(uid) {
  const token = (await chrome.storage.local.get("auth")).auth?.idToken;
  const res = await fetch(`${FS_BASE}/users/${uid}`, { headers: { Authorization: "Bearer " + token } });
  if (!res.ok) return null;
  return decFields((await res.json()).fields);
}
async function me() {
  const { profile, auth } = await chrome.storage.local.get(["profile", "auth"]);
  if (!profile || !auth) return { loggedIn: false };
  return { loggedIn: true, profile };
}
async function logout() { try { await heartbeat(false); } catch (e) {} await chrome.storage.local.remove(["auth", "profile"]); return { ok: true }; }

// ---------- Presencia (heartbeat) ----------
async function heartbeat(online) {
  const { profile } = await chrome.storage.local.get("profile");
  if (!profile) return { ok: false };
  const nowIso = new Date().toISOString();
  const patch = { lastSeen: nowIso, online: online !== false };
  if (online !== false) {
    // acumula ~1 minuto de tiempo conectado en el día de hoy
    try {
      const d = await fsFetch(`/users/${profile.uid}`);
      const cur = d ? decFields(d.fields) : {};
      const dm = (cur && cur.dailyMinutes) || {};
      const day = nowIso.slice(0, 10);
      dm[day] = (Number(dm[day]) || 0) + 1;
      const keys = Object.keys(dm).sort(); while (keys.length > 62) delete dm[keys.shift()];
      patch.dailyMinutes = dm;
    } catch (e) {}
  }
  const mask = Object.keys(patch).map(k => "updateMask.fieldPaths=" + k).join("&");
  try { await fsFetch(`/users/${profile.uid}?${mask}`, { method: "PATCH", body: JSON.stringify({ fields: encFields(patch) }) }); } catch (e) {}
  return { ok: true };
}
async function saveSignature(sig) {
  const { profile } = await chrome.storage.local.get("profile");
  if (!profile) return { error: "No has iniciado sesión." };
  await fsFetch(`/users/${profile.uid}?updateMask.fieldPaths=signature`, { method: "PATCH", body: JSON.stringify({ fields: encFields({ signature: sig }) }) });
  profile.signature = sig; await chrome.storage.local.set({ profile });
  return { ok: true };
}

// ---------- IA con clave central (Gemini o DeepSeek) ----------
let aiCache = { provider: "", key: "", model: "", at: 0 };
// Modelos de Gemini que probamos (en orden) si el guardado ya no existe
const GEMINI_FALLBACKS = ["gemini-flash-latest", "gemini-3.5-flash-lite", "gemini-2.5-flash", "gemini-flash-lite-latest"];
async function getAiConfig() {
  if (aiCache.key && Date.now() - aiCache.at < 30 * 1000) return aiCache;
  const d = await fsFetch(`/config/app`);
  const cfg = d ? decFields(d.fields) : {};
  let provider = cfg.provider || (cfg.geminiKey ? "gemini" : "");
  const key = cfg.aiKey || cfg.geminiKey || "";
  // Auto-detectar el proveedor por el formato de la clave (evita el error si el proveedor guardado no coincide)
  if (/^AIza/.test(key)) provider = "gemini";
  else if (/^sk-/.test(key)) provider = "deepseek";
  let model = cfg.aiModel || cfg.geminiModel || (provider === "deepseek" ? "deepseek-chat" : "gemini-2.5-flash");
  // Si el modelo guardado no corresponde al proveedor detectado, usa uno válido
  if (provider === "gemini" && !/gemini/i.test(model)) model = "gemini-2.5-flash";
  if (provider === "deepseek" && !/deepseek/i.test(model)) model = "deepseek-chat";
  const aiContext = cfg.aiContext || "";
  aiCache = { provider, key, model, aiContext, at: Date.now() };
  return aiCache;
}
// Fecha, hora y saludo de Bolivia, para que la IA salude según la hora
function horaBolivia() {
  const ahora = new Date(), h = Number(new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", hour: "numeric", hourCycle: "h23" }).format(ahora));
  return "FECHA Y HORA ACTUAL EN BOLIVIA: " + new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "full", timeStyle: "short" }).format(ahora) +
    ". Saludo que corresponde ahora: " + (h >= 5 && h < 12 ? "Buen día" : h >= 12 && h < 19 ? "Buenas tardes" : "Buenas noches") + ".";
}
function buildPrompt(action, text, tone, lang, context) {
  switch (action) {
    case "improve": return { system: "Eres un asistente de redacción para atención al cliente por WhatsApp. Mejora el mensaje del agente: corrige ortografía y gramática, hazlo claro, cordial y profesional, SIN cambiar la intención ni inventar datos. Usa un tono " + (tone || "cordial y profesional") + ". Responde SOLO con el mensaje mejorado.", user: `Mensaje del agente:\n"""${text}"""` };
    case "variar": return { system: "Reescribe el siguiente mensaje de atención al cliente por WhatsApp para que diga exactamente LO MISMO (misma información, mismo objetivo y mismo nivel de detalle) pero con OTRAS palabras y otro orden, para que NO parezca copiado ni una plantilla. Mantén un tono cordial y profesional, trata de 'usted'. NO inventes ni cambies datos, precios, montos, links, fechas ni nombres. Conserva intactas las variables entre llaves como {nombre}, {empresa} o {saludo} si aparecen, y también los emojis relevantes. Responde SOLO con el mensaje reescrito, sin comillas ni explicaciones.", user: `Mensaje a reescribir:\n"""${text}"""` };
    case "suggest": return { system: "Eres un asistente para un agente de atención por WhatsApp. Redacta UNA respuesta completa, lista para que el AGENTE la envíe, siguiendo las reglas del CONOCIMIENTO DE LA EMPRESA (voz, formato, nivel de detalle y enlaces). No inventes datos.", user: (context ? `Contexto: ${context}\n\n` : "") + `Conversación reciente:\n"""${text}"""` };
    case "summarize": return { system: "Resume esta conversación en 3-5 puntos: qué necesita el cliente, estado y próximo paso. Conciso.", user: `Conversación:\n"""${text}"""` };
    case "translate": return { system: `Traduce el mensaje al ${lang || "inglés"} con tono profesional y cordial. Responde solo con la traducción.`, user: text };
    case "ask": return { system: "Eres un asistente general útil y experto en contabilidad e impuestos de Bolivia. Responde la pregunta de forma clara, práctica y bien organizada. No uses emojis de caritas. Si algo depende de normativa que pudo cambiar o no estás seguro, dilo con honestidad y sugiere verificar en la fuente oficial. No inventes datos ni cifras.", user: text };
    case "agent": return { system: "Eres el Agente de IA de la empresa. Responde usando el CONOCIMIENTO DE LA EMPRESA como base principal y sigue SIEMPRE sus reglas de voz, formato, emojis, nivel de detalle y enlaces (tienen prioridad sobre cualquier otra indicación). VARÍA la redacción cada vez para que NO parezca una respuesta de plantilla. Si la pregunta no está cubierta por el conocimiento de la empresa, responde con tu criterio y acláralo. No inventes precios ni datos que no estén en el conocimiento.", user: text };
    default: return { system: "", user: text };
  }
}
async function callAI(msg) {
  let cfg; try { cfg = await getAiConfig(); } catch (e) { return { error: "No se pudo leer la configuración de IA." }; }
  if (!cfg.key) return { error: "El administrador aún no configuró la clave de IA (panel web → Configuración)." };
  let { system, user } = buildPrompt(msg.action, msg.text, msg.tone, msg.lang, msg.context);
  // Conocimiento de la empresa: se usa en el Agente y en las demás ayudas, pero NO en "Preguntar a la IA" (que es general)
  if (cfg.aiContext && msg.action !== "ask" && msg.action !== "variar") system = `CONOCIMIENTO DE LA EMPRESA (úsalo como base para responder; sus reglas tienen prioridad):\n${String(cfg.aiContext).slice(0, 40000)}\n\n${system}`;
  system += "\n\n" + horaBolivia();
  // Retroalimentación con las respuestas rápidas ya existentes (para el Agente y Sugerir)
  if (msg.qr) system += `\n\nRESPUESTAS RÁPIDAS DE LA EMPRESA (puedes reutilizarlas o basarte en ellas, adaptándolas al caso; no las cites como lista):\n${String(msg.qr).slice(0, 4000)}`;
  // Límite de seguridad: si el mensaje quedó muy grande, lo recortamos para no romper la petición
  if (system.length > 50000) system = system.slice(0, 50000);
  // Más variedad para el Agente (que no suene igual siempre); moderado para preguntas; preciso para el resto
  const temp = (msg.action === "agent" || msg.action === "variar") ? 0.95 : (msg.action === "ask" ? 0.75 : 0.6);
  try {
    if (cfg.provider === "deepseek") {
      // DeepSeek cambió de modelos (V4). Probamos varios nombres hasta acertar.
      const dsModels = [cfg.model, "deepseek-chat", "deepseek-v4-pro", "deepseek-v4", "deepseek-v4-flash", "deepseek-reasoner"].filter((m, i, a) => m && a.indexOf(m) === i);
      let lastStatus = 0, lastMsg = "";
      for (const model of dsModels) {
        const res = await fetch("https://api.deepseek.com/chat/completions", {
          method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cfg.key.trim() },
          body: JSON.stringify({ model, messages: [{ role: "system", content: system }, { role: "user", content: user }], temperature: temp, max_tokens: 4096 })
        });
        if (res.ok) { const data = await res.json(); if (model !== cfg.model) aiCache.model = model; return { result: (data?.choices?.[0]?.message?.content || "").trim() || "(sin respuesta)" }; }
        let d = ""; try { const j = await res.json(); d = (j && j.error && (j.error.message || j.error.code)) || ""; } catch (e) { try { d = (await res.text()).slice(0, 200); } catch (_) {} }
        lastStatus = res.status; lastMsg = d;
        // Solo probamos otro modelo si el error habla del MODELO; cualquier otro 400 se muestra tal cual
        const modelIssue = res.status === 404 || /model|not exist|not found|does not exist|invalid model|unknown model/i.test(d);
        if (!modelIssue) break;
      }
      const hint = lastStatus === 401 ? "La clave de DeepSeek no es válida (revísala en platform.deepseek.com)."
        : lastStatus === 402 ? "Tu cuenta de DeepSeek no tiene saldo (recarga en platform.deepseek.com)."
        : lastStatus === 429 ? "DeepSeek está saturado; intenta en unos segundos."
        : lastStatus === 400 ? "La petición fue muy larga o inválida (ya la limité; prueba otra vez)."
        : "Revisa tu clave y saldo de DeepSeek.";
      return { error: `DeepSeek (${lastStatus}): ${lastMsg || hint}${lastMsg ? " — " + hint : ""}` };
    }
    // Gemini (por defecto). Probamos el modelo guardado; si está saturado (503/429) reintentamos,
    // y si ya no existe (404) caemos a otros modelos válidos.
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const tryModels = [cfg.model, ...GEMINI_FALLBACKS].filter((m, i, a) => m && a.indexOf(m) === i);
    const body = JSON.stringify({ system_instruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }], generationConfig: { temperature: temp, maxOutputTokens: 4096 } });
    let lastErr = "";
    for (const model of tryModels) {
      let moveOn = false;
      for (let attempt = 0; attempt < 3; attempt++) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${cfg.key}`;
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body });
        if (res.ok) {
          const data = await res.json();
          if (model !== cfg.model) aiCache.model = model; // recuerda el que sí funcionó
          return { result: (data?.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "").trim() || "(sin respuesta)" };
        }
        let d = ""; try { d = (await res.json())?.error?.message || ""; } catch (e) {}
        lastErr = `(${res.status}) ${d}`;
        const transient = res.status === 503 || res.status === 429 || /high demand|overloaded|try again|unavailable|quota/i.test(d);
        const notfound = res.status === 404 || /not found|no longer available|not supported/i.test(d);
        if (transient && attempt < 2) { await sleep(1000 * (attempt + 1)); continue; } // reintenta el mismo modelo
        if (transient || notfound) { moveOn = true; }
        break;
      }
      if (!moveOn) break; // error no recuperable → no seguimos probando
    }
    return { error: `La IA está ocupada ahora mismo. Intenta de nuevo en unos segundos. ${lastErr}`.trim() };
  } catch (e) { return { error: "Error de red al llamar la IA." }; }
}

// ---------- Datos de equipo ----------
async function qrList() {
  const d = await fsFetch(`/quickReplies`);
  return { items: (d && d.documents ? d.documents : []).map(doc => ({ id: idFromName(doc.name), ...decFields(doc.fields) })) };
}
async function qrSave(m) {
  const item = { title: m.title, text: m.text, category: m.category || "General", description: m.description || "", nro: m.nro || "" };
  if (typeof m.image === "string") item.image = m.image;
  const fields = encFields(item);
  if (m.id) {
    // updateMask: solo tocamos estos campos; así NO se borra la imagen ni otros campos guardados desde el Panel
    const mask = Object.keys(item).map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join("&");
    await fsFetch(`/quickReplies/${m.id}?${mask}`, { method: "PATCH", body: JSON.stringify({ fields }) });
  }
  else await fsFetch(`/quickReplies`, { method: "POST", body: JSON.stringify({ fields }) });
  syncSheet("upsert", item);
  return { ok: true };
}
async function qrDel(m) {
  await fsFetch(`/quickReplies/${m.id}`, { method: "DELETE" });
  if (m.title) syncSheet("delete", { title: m.title, category: m.category || "", nro: m.nro || "" });
  return { ok: true };
}
// Sincroniza un cambio hacia el Google Sheet (vía Apps Script), si está configurado
async function syncSheet(action, item) {
  try {
    const d = await fsFetch(`/config/app`); const cfg = d ? decFields(d.fields) : {};
    const url = (cfg.sheetUrl || "").trim();
    if (!url) return;
    const payload = { action, item: { categoria: item.category || "", nombre: item.title || "", nro: item.nro || "", titulo: item.description || "", respuesta: item.text || "" } };
    await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
  } catch (e) { /* silencioso */ }
}
// Tarifas y servicios (se administran en el Panel → Tarifas). Solo lectura desde el CRM.
async function tarList(force) {
  const TKEY = "cacheTar", TTL = 6 * 3600 * 1000; // 6 horas
  if (!force) { const c = await cacheGet(TKEY, TTL); if (c) return { items: c, cached: true }; }
  const d = await fsFetch(`/tarifas?pageSize=300`);
  const items = (d && d.documents ? d.documents : [])
    .map(doc => ({ id: idFromName(doc.name), ...decFields(doc.fields) }))
    .filter(t => t.activo !== false);
  items.sort((a, b) => String(a.categoria || "").localeCompare(String(b.categoria || "")) || String(a.nombre || "").localeCompare(String(b.nombre || "")));
  cacheSet(TKEY, items);
  return { items };
}
// Lee un comprobante de pago (imagen) con Gemini Vision y extrae los datos.
async function ocrComprobante(msg) {
  let cfg; try { cfg = await getAiConfig(); } catch (e) { return { error: "No se pudo leer la configuración de IA." }; }
  // Clave de visión: primero la clave Gemini dedicada (visionKey); si no, la clave principal si es Gemini.
  let visionKey = "";
  try { const d = await fsFetch(`/config/app`); const c = d ? decFields(d.fields) : {}; visionKey = (c.visionKey || "").trim(); } catch (e) {}
  if (!visionKey && /^AIza/.test(cfg.key || "")) visionKey = cfg.key;
  if (!visionKey) return { error: "Falta una clave de Gemini para leer comprobantes. Ponla en el Panel → Configuración → 'Clave de Gemini para leer comprobantes'." };
  if (!/^AIza/.test(visionKey)) return { error: "La clave de comprobantes debe ser de Gemini (empieza con AIza…)." };
  const img = msg.image || "";
  const mime = (img.match(/^data:([^;]+);base64,/) || [])[1] || "image/jpeg";
  const b64 = img.replace(/^data:[^;]+;base64,/, "");
  if (!b64) return { error: "No hay imagen." };
  const prompt = "Eres un asistente contable en Bolivia. La imagen es un comprobante de pago/transferencia bancaria o QR. " +
    "Extrae los datos y responde ÚNICAMENTE con un JSON válido (sin texto extra, sin ```), con estas claves exactas: " +
    '{"banco":"","importe":"","moneda":"","depositante":"","cuentaOrigen":"","destino":"","cuentaDestino":"","fecha":"","hora":"","nroOperacion":"","observacion":""}. ' +
    "importe solo el número (ej. 150.00). Si un dato no aparece, déjalo como cadena vacía. 'destino' es el nombre de quien RECIBE el dinero.";
  const body = JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }, { inline_data: { mime_type: mime, data: b64 } }] }], generationConfig: { temperature: 0.1, maxOutputTokens: 600 } });
  const baseModel = /gemini/i.test(cfg.model || "") ? cfg.model : "gemini-2.5-flash";
  const models = [baseModel, ...GEMINI_FALLBACKS].filter((m, i, a) => m && a.indexOf(m) === i && /gemini/i.test(m));
  let lastErr = "";
  for (const model of models) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${visionKey}`, { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (res.ok) {
        const data = await res.json();
        let txt = (data?.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "").trim();
        txt = txt.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```\s*$/, "").trim();
        let obj = {}; try { obj = JSON.parse(txt); } catch (e) { const m = txt.match(/\{[\s\S]*\}/); if (m) { try { obj = JSON.parse(m[0]); } catch (_) {} } }
        if (!obj || typeof obj !== "object") return { error: "No se pudo interpretar el comprobante." };
        return { data: obj };
      }
      let d = ""; try { d = (await res.json())?.error?.message || ""; } catch (e) {}
      lastErr = `(${res.status}) ${d}`;
      if (!(res.status === 404 || /not found|not supported/i.test(d))) break;
    } catch (e) { lastErr = String(e.message || e); }
  }
  return { error: "No se pudo leer el comprobante. " + lastErr };
}

// Mapea un encabezado de la hoja (aunque tenga "20." adelante) a la clave que usa la ficha
function bdHeaderToCli(h) {
  const raw = String(h || "").trim().replace(/^\s*\d+\s*[.\-)]\s*/, "");
  const n = raw.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
  if (n.includes("estado") && n.includes("usuario")) return "estadoUsuario";
  if (n.includes("costo")) return "costoMensual";
  if (n.includes("matricula")) return "estadoMatricula";
  if (n.includes("correo") && n.includes("seprec")) return null;
  if (n.includes("correo")) return "correo";
  if (n.includes("tipo") && n.includes("contribuy")) return "tipoContribuyente";
  if (n.includes("actividad principal")) return "actividadPrincipal";
  if (n.includes("brinda")) return "brindaServiciosA";
  if (n.includes("celular") || n.includes("telefono")) return "telefono";
  if (n.includes("codigo")) return "codigoId";
  if (n === "nit") return "nit";
  if (n === "nombre" || n.includes("razon")) return "nombre";
  if (n.includes("comentario")) return "comentarios";
  if (n.includes("carpeta") || n.includes("drive") || n.includes("fileurl") || n.includes("archivos")) return "fileUrl";
  if (n.includes("apertura") && n.includes("nit")) return "fechaAperturaNit";
  return null;
}
// Lee TODA una colección paginando (list REST devuelve ~300 por página)
async function fsListAll(path) {
  let out = [], token = "", guard = 0;
  do {
    const sep = path.indexOf("?") >= 0 ? "&" : "?";
    const d = await fsFetch(`${path}${sep}pageSize=300${token ? "&pageToken=" + encodeURIComponent(token) : ""}`);
    if (d && d.documents) out = out.concat(d.documents);
    token = (d && d.nextPageToken) || "";
    guard++;
  } while (token && guard < 40);
  return out;
}
// Caché persistente en el navegador para no releer Firestore en cada recarga.
async function cacheGet(key, ttlMs) {
  try { const o = await chrome.storage.local.get(key); const e = o[key]; if (e && e.at && (Date.now() - e.at < ttlMs)) return e.items; } catch (e) {}
  return null;
}
async function cacheSet(key, items) { try { await chrome.storage.local.set({ [key]: { at: Date.now(), items } }); } catch (e) {} }

// Clientes: primero la Base de Datos migrada (bdclientes); si no hay, la antigua (clientes).
async function cliList(force) {
  const CKEY = "cacheCli", TTL = 12 * 3600 * 1000; // 12 horas
  if (!force) { const c = await cacheGet(CKEY, TTL); if (c && c.length) return { items: c, cached: true }; }
  let docs = await fsListAll(`/bdclientes`);
  docs = docs.filter(x => idFromName(x.name) !== "_meta");
  let items;
  if (docs.length) {
    items = docs.map(doc => {
      const raw = decFields(doc.fields); const o = { _docid: idFromName(doc.name), _bd: true };
      for (const h in raw) { const k = bdHeaderToCli(h); if (k && (o[k] == null || o[k] === "")) { o[k] = raw[h]; if (k === "estadoUsuario") o._estadoField = h; } }
      return o;
    });
  } else {
    const d = await fsFetch(`/clientes?pageSize=2000`);
    items = (d && d.documents ? d.documents : []).map(doc => ({ id: idFromName(doc.name), ...decFields(doc.fields) }));
  }
  if (items.length) cacheSet(CKEY, items);
  return { items };
}
// Cambiar SOLO el estado del cliente desde el CRM (no toca ningún otro campo).
async function cliSetEstado(m) {
  if (m.bd && m.docid && m.estadoField) {
    const mask = "updateMask.fieldPaths=" + encodeURIComponent(m.estadoField);
    await fsFetch(`/bdclientes/${m.docid}?${mask}`, { method: "PATCH", body: JSON.stringify({ fields: encFields({ [m.estadoField]: m.estado || "" }) }) });
    try { await chrome.storage.local.remove("cacheCli"); } catch (e) {}
    return { ok: true };
  }
  if (!m.id) return { error: "Cliente sin ID." };
  await fsFetch(`/clientes/${m.id}?updateMask.fieldPaths=estadoUsuario`, { method: "PATCH", body: JSON.stringify({ fields: encFields({ estadoUsuario: m.estado || "" }) }) });
  try { await chrome.storage.local.remove("cacheCli"); } catch (e) {}
  return { ok: true };
}
// Recepciones (pagos). Lectura para avisos; creación para registrar un pago desde el chat.
async function recepList(force) {
  const RKEY = "cacheRecep", TTL = 30 * 60 * 1000; // 30 min
  if (!force) { const c = await cacheGet(RKEY, TTL); if (c) return { items: c, cached: true }; }
  const d = await fsFetch(`/recepciones?pageSize=300`);
  const items = (d && d.documents ? d.documents : []).map(doc => ({ id: idFromName(doc.name), ...decFields(doc.fields) }));
  cacheSet(RKEY, items);
  return { items };
}
async function recepAdd(m) {
  const { profile } = await chrome.storage.local.get("profile");
  const rec = m.rec || {};
  rec.registradoPorUid = profile?.uid || "";
  rec.registradoPorNombre = profile?.name || profile?.email || "";
  rec.createdAt = new Date().toISOString();
  if (rec.estado == null) rec.estado = "pendiente";
  if (rec.reciboEnviado == null) rec.reciboEnviado = false;
  await fsFetch(`/recepciones`, { method: "POST", body: JSON.stringify({ fields: encFields(rec) }) });
  // Enviar recibo por correo si corresponde (puente de recibos, público / no-cors)
  let mailed = false;
  if (m.enviarRecibo && rec.clienteCorreo) {
    try {
      const d = await fsFetch(`/config/app`); const cfg = d ? decFields(d.fields) : {};
      const url = (cfg.recibosUrl || "").trim();
      if (url) {
        const payload = { action: "recibo", to: rec.clienteCorreo, nombre: rec.clienteNombre || "", servicio: rec.servicioNombre || "", detalleServicio: rec.detalle || "", nota: rec.nota || "", importe: rec.importe, formaPago: rec.metodoPago || "", fecha: rec.fechaTexto || "", fechaPago: rec.fechaPago || "", reciboNro: rec.reciboNro || "", compBanco: rec.compBanco || "", compNroOperacion: rec.compNroOperacion || "", compDepositante: rec.compDepositante || "", empresa: (cfg.company || "CONTAX") };
        await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
        mailed = true;
      }
    } catch (e) { /* silencioso */ }
  }
  try { await chrome.storage.local.remove("cacheRecep"); } catch (e) {}
  return { ok: true, mailed };
}
async function chatGet(m) {
  const d = await fsFetch(`/waChats/${chatKey(m.title)}`);
  if (!d) return { data: { notes: "", labels: [], status: "", assignedTo: "", assignedToName: "" } };
  return { data: decFields(d.fields) };
}
async function chatSave(m) {
  const { profile } = await chrome.storage.local.get("profile");
  const patch = { title: m.title, updatedAt: new Date().toISOString(), updatedBy: profile?.uid || "", updatedByName: profile?.name || profile?.email || "" };
  for (const k in m.patch) patch[k] = m.patch[k];
  const mask = Object.keys(patch).map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join("&");
  await fsFetch(`/waChats/${chatKey(m.title)}?${mask}`, { method: "PATCH", body: JSON.stringify({ fields: encFields(patch) }) });
  return { ok: true };
}
async function chatAssignMe(m) {
  const { profile } = await chrome.storage.local.get("profile");
  return chatSave({ title: m.title, patch: { assignedTo: profile?.uid || "", assignedToName: profile?.name || profile?.email || "" } });
}
async function chatAssignTo(m) {
  return chatSave({ title: m.title, patch: { assignedTo: m.uid || "", assignedToName: m.name || "" } });
}
async function chatList() {
  const d = await fsFetch(`/waChats?pageSize=300`);
  const docs = (d && d.documents) ? d.documents : [];
  const items = docs.map(doc => {
    const f = decFields(doc.fields);
    const id = idFromName(doc.name);
    return { id, title: f.title || unChatKey(id), status: f.status || "", tipo: f.tipo || "", labels: f.labels || [], assignedTo: f.assignedTo || "", assignedToName: f.assignedToName || "", updatedAt: f.updatedAt || "" };
  });
  return { items };
}
async function chatDelete(m) {
  try { await fsFetch(`/waChats/${chatKey(m.title)}`, { method: "DELETE" }); return { ok: true }; }
  catch (e) { return { error: "no-permitido" }; }
}
async function usersList() {
  const d = await fsFetch(`/users`);
  const users = (d && d.documents ? d.documents : [])
    .map(doc => ({ uid: idFromName(doc.name), ...decFields(doc.fields) }))
    .filter(u => u.active).map(u => ({ uid: u.uid, name: u.name || u.email, role: u.role }));
  return { users };
}
async function appMeta() {
  try { const d = await fsFetch(`/config/app`); const c = d ? decFields(d.fields) : {}; return { company: c.company || "", labels: Array.isArray(c.labels) ? c.labels : [] }; }
  catch (e) { return { company: "", labels: [] }; }
}
async function saveLabels(m) {
  const arr = (m.labels || []).map(s => String(s).trim()).filter(Boolean);
  try { await fsFetch(`/config/app?updateMask.fieldPaths=labels`, { method: "PATCH", body: JSON.stringify({ fields: encFields({ labels: arr }) }) }); return { ok: true, labels: arr }; }
  catch (e) { return { error: "No se pudo guardar (¿permiso de admin?)" }; }
}
async function reminderAdd(m) {
  const { profile } = await chrome.storage.local.get("profile");
  if (!profile) return { error: "No has iniciado sesión." };
  const fields = encFields({ userId: profile.uid, userName: profile.name || profile.email || "", text: m.text, dueAt: m.dueAt, done: false, createdAt: new Date().toISOString() });
  await fsFetch(`/reminders`, { method: "POST", body: JSON.stringify({ fields }) });
  return { ok: true };
}
async function reminderList() {
  const { profile } = await chrome.storage.local.get("profile");
  if (!profile) return { items: [] };
  const body = { structuredQuery: { from: [{ collectionId: "reminders" }], where: { fieldFilter: { field: { fieldPath: "userId" }, op: "EQUAL", value: { stringValue: profile.uid } } }, limit: 200 } };
  try {
    const d = await fsFetch(`:runQuery`, { method: "POST", body: JSON.stringify(body) });
    const items = (d || []).filter(r => r.document).map(r => ({ id: idFromName(r.document.name), ...decFields(r.document.fields) }));
    return { items };
  } catch (e) { return { items: [], error: String(e.message || e) }; }
}
async function reminderDone(m) {
  await fsFetch(`/reminders/${m.id}?updateMask.fieldPaths=done`, { method: "PATCH", body: JSON.stringify({ fields: encFields({ done: true }) }) });
  return { ok: true };
}
async function myChats() {
  const { profile } = await chrome.storage.local.get("profile");
  if (!profile) return { items: [] };
  const body = { structuredQuery: { from: [{ collectionId: "waChats" }], where: { fieldFilter: { field: { fieldPath: "assignedTo" }, op: "EQUAL", value: { stringValue: profile.uid } } }, limit: 200 } };
  try {
    const d = await fsFetch(`:runQuery`, { method: "POST", body: JSON.stringify(body) });
    const items = (d || []).filter(r => r.document).map(r => decFields(r.document.fields));
    return { items };
  } catch (e) { return { items: [], error: String(e.message || e) }; }
}

async function handle(msg) {
  switch (msg.type) {
    case "ai": return callAI(msg);
    case "open-options": chrome.runtime.openOptionsPage(); return { ok: true };
    case "login": return login(msg.email, msg.password);
    case "logout": return logout();
    case "me": return me();
    case "heartbeat": return heartbeat(true);
    case "saveSignature": return saveSignature(msg.signature);
    case "qrList": return qrList();
    case "qrSave": return qrSave(msg);
    case "qrDel": return qrDel(msg);
    case "tarList": return tarList(msg.force);
    case "cliList": return cliList(msg.force);
    case "cliSetEstado": return cliSetEstado(msg);
    case "ocrComprobante": return ocrComprobante(msg);
    case "recepList": return recepList(msg.force);
    case "recepAdd": return recepAdd(msg);
    case "chatGet": return chatGet(msg);
    case "chatSave": return chatSave(msg);
    case "chatAssignMe": return chatAssignMe(msg);
    case "chatAssignTo": return chatAssignTo(msg);
    case "chatList": return chatList();
    case "chatDelete": return chatDelete(msg);
    case "usersList": return usersList();
    case "appMeta": return appMeta();
    case "saveLabels": return saveLabels(msg);
    case "myChats": return myChats();
    case "reminderAdd": return reminderAdd(msg);
    case "reminderList": return reminderList();
    case "reminderDone": return reminderDone(msg);
    default: return { error: "acción desconocida" };
  }
}
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  handle(msg).then(sendResponse).catch(e => sendResponse({ error: String((e && e.message) || e) }));
  return true;
});
