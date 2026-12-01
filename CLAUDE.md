# NUMMEROS by CONTAX — CRM para WhatsApp Web (extensión de Edge)

## Para qué sirve
Panel del equipo de CONTAX sobre WhatsApp Web: respuestas rápidas, notas, etiquetas, asignación y ayudas de IA
(Agente, Sugerir, Mejorar, Variar, Resumir, Traducir, Preguntar). Usa los usuarios y la configuración de Firebase `crm-contax`
(los mismos del Panel NUMMEROS_CRM).

## Origen
- Publicada en la tienda de complementos de Microsoft Edge (ID instalado `hhhomdbjhagdapmfkgajimjcnbpamlpj`).
- Código en GitHub: JMenachoCNTX/NUMMEROS-CRM-Extension (rama main). Historial de esta carpeta: v21 = copia de la instalada desde la tienda (publicada);
  v23 = paquete local `NUMMEROS-CRM-v23.zip` del 23/10/2026 (iCloud → TextEdit), nunca publicado (caché de tarifas, clientes
  y recepciones); v24 = v23 + mejoras de IA. La v22 (rama `v22-sobre-v21`) quedó descartada porque partía de la v21.
- Para publicar: subir un .zip con el contenido de esta carpeta (sin `.git` ni `CLAUDE.md`) en el Partner Center de Microsoft Edge
  y aumentar `version` en `manifest.json`. La revisión de Microsoft puede tardar días.

## IA (background.js → callAI)
- Lee la clave, el modelo y el conocimiento (`aiContext`) de `config/app` (se edita en Panel → Configuración → Conocimiento).
- v24 (antes preparada como v22): lee hasta 40.000 caracteres del conocimiento (antes 6.000), tope total 50.000; respuestas de hasta 4.096 tokens (antes 800);
  agrega fecha, hora y saludo de Bolivia (`horaBolivia`); el Agente y Sugerir siguen las reglas del conocimiento (sin "usa emojis");
  Sugerir da UNA respuesta completa (antes 3 breves); "Preguntar" ya no pide emojis; modelos de Gemini de respaldo actualizados.
