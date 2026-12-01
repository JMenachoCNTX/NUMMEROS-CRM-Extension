// ============================================================
//  NUMMEROS by CONTAX — CRM sobre WhatsApp Web
//  VERSIÓN 15 · 2026-10-02
//  Login obligatorio · Marca NUMMEROS · Tema claro/oscuro
//  Ocultar como burbuja · Panel lateral o barra superior
//  IA central (la configura el admin) · Firma por usuario
//  La IA solo asiste. TÚ siempre presionas enviar.
// ============================================================
(() => {
  if (window.__contaxLoaded) return;
  window.__contaxLoaded = true;
  const CX_VERSION = "23";
  const CX_SUN = '<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.5 12H5M19 12h2.5M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"/></svg>';
  const CX_MOON = '<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z"/></svg>';
  const NMARK = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFsAAAB4CAYAAACdDo4BAAAMc0lEQVR4nOWdeawlRRnFf/XeGx4wm8yAIMuAIBBBAQ0mJgYDDIRNCEGQhD9EEsGJEDBIlBgXliATQHDBwQGEgCABiQQGERA3YqIhEREQVLZhGBYZQBZFZrnv+EfVN133vru/7q4i9yQTHvd2dVed+/WpU19VVztJohpMAWPAKmAv4C0A59xURdcbGpKcc06SZgFPADtS1L80lHqyNuduAIuAswPJrsLrZY8qybbzTwFnSNoFmJJU9TWzRdUNd4CAzYClzjkxwtFdR5SN4+XkWEn7OecaksZruG52qOuWtmj+vqQJ8J1STdfOBnWRbZ3lPsBJzrlGjdfOBnU22OE7y/MkzQc0atFdJ9nmTLYBvhas4Ehpd9238jie8NMl7Q40RskK1t1Qs4KbAhePmhVMEVVmBY+UdNAoWcHUt/AlIR+RU2dZVa4oGdnjwAZgb+CUzDrLSSoiPGVkW2d5jqSF+LxJkugOGb9x59x64DaKvqVUpCTbfPeWwDdCdKesj/3YXwVWUljV0uAqzGf3A+EbtAH4CPB3wKXKeYfobkg6GLg31GuckhxT6g7SGjEJfDe1FQxETzjnfgVcCUzgnVM5508c2YYGPoKOcM7dZRGWoiJBSsaA2cDD+MkPUUJgpo7sGAIulrQJpMsKhrsL59ybwBco+pYZB2UuZNtAZw/gtNRZwUhO7gGupiQ5yUVGoOj5X8eTvgbSTRCHO8sBc4FHgO2ZoZzkEtlQWK0FwLdSTxBbZ+2cewNYQiEnw58zo8gGHzn2bx/n3KMpO0uAICcbJH0POB1vByeGOVduZEPhTO5zzh2cAdnmTiaBh4BdGXJNSU4yYrDO8iBJR6fOCkbu5G3glPDxUAE6NmzBimG5iYskTZI4Kxi5k98Bl1Mk0gbCGHkm722CeFe8FcwhK2h32NnAUxSJtL7hJK3Er23LbdbEOso3gD2Bf0HatYJR7uRA4NcM2FmOAZ/H/0K5LXg0KdkCuCC1FYQmOfkNsIxhBjuSLpXHeuWHDfL1+mioa1I5keQkjUuaI+lpSVOSGv00xIXKT+KTLjtTUtKlRJgV/K1z7kAltoLQMRXbU07GYKOtOZkSRkkVwKzgAcrACsK0VOxyPNE93YmDplHS5cCpFNGUC0yvn8AvrF8PyDxwCsivd3HA5vjcSc9UrH0R25qnqWBKaIYwK7gb8OUMptA2uiLn3Fs0p2J7w25NSYuDnufWWVpH9IakbeX7m+R9i4pVuVeFem7o1IBOBa8I3+dGuNXnx6GeyaVO0lj4N1/SKnVxJ66loCVdNse7ExvsJI+gCHarfsw596DycieHA7+ggztpIjFKugyuQ/XBfvxLW4MlFSJ3chdwDX26E6BJTpa33L65wHTx+FDPHOTEycvJeyStVhs5aRsZKqaE5uBtzQ7kJSdmBZ/FT6GtJbEVhCY5+RSwghY5aUteNCUUzzAP05CqGm/WdCfgzBysIDTJyZ3AdQwpJ1eHOyEnOYmt4PYKrqA6KvuDCjnZQtLzUT27B15UcL6k59Rf0sW+/4ek37d8VjZMu28I9U2u3dA0Zjkq1G+91Mf0Y1TwiLhgFxixj0jaNxzfkP+hqsCGcP6Px/VNDRWq8JNQz/WDFrw2amAnGNmrQ5kf2cXKZDiC1eUPKrKYyaFCFRZIelFSf2MBNduaJh1qA/v8WUkTkhZKeiV8XrWcZGMFoUkVjpUGWMUQFTwyNKxTpBqhKyVtFsp8qYWUsmEytUrSXPnAyGLAo4K3awYtaHJyfRfyYrI3CQ2flPS4BpjVGAJWl3PjRqaGvCo4SbOHKWg69EIH8mKyZynYMRV3RFXRbXX5j6RFyiQrGGOgykSDndeAL9LHYMc5NyU/sloB/JJi5qVsWB5nNvDt1AvrW6FhZU2FnNzQJlqbIjscNx4ibU9J61S9FZyStJ9duzTGUkCFnCxUsDURye3Idip+oB+E76u2gg+EOo4rk85yaKjoZY9pIa8T2fYDbSnpNfnoqzK6Jemz4fp9L6RRZjq/ESqi9caokW3Jbjn+tBZSyobJ1HOS5mlAKzjIsbVBzbmTlaGBFuHTyA5/2639sKq1glaPpeG6HaNbRTDMk7Rva52zgQo5OTQ0bl0Psu34Q8JxVVvBtyXtoi5WMCJ7jqS/KKMs4jRoeiq2I9nh/43wOysm3M77s/i6bepvZDv5lO0dcbuygprl5Fn5qHqqC9k20NlD0loVdq0qwqckfTJccxrhEdmzJD0Zyn260/HJoSJaDwuV7Uh2y/GXhOOrtoIPqYM0tJBtiyVfkrRVpzLJoUJObpL0ZtSIdmTHMxovqZ6s4Mnh2uOtdQn/nSUvf4ab4nZlBRULVraS9EdJc8PnnSaWLbqXtJBSNuyHfEE+TdxkBTuQbR191nJiFd9Lfku5bmTbWudxSX+umHA7r1nB8TZ1jsm2GaYX5UfK2crJIAMIi+4DKibbrOD/JO2uyAp2ILsR1eXG8H1+cgKDDXsjwm+rmHA77+0t1+1EtlR03EfHZd61UJEV3E3SO6o+KyhJi+Nrh7/bkR3r/QLNYBYoCw0KCyPHnXP/BC6j+vXhwu+81k/77VnR9+E3oBn+McFhf6WyocIKzlXvSeWyontJuLZZ1naR3VrmqHDsu15OrNEntTSwbFh69xUFaQjX7Ua2Sdvz8mODgeXEhthu0IIVwfZmvQ54kGqn0BrAQsLOa+otKSZt2wKXDSUnkm4J/83itlDhEPYPEVW1FVwr6YMh4CbVObIN5k6OiOvbb+Mk6cTwdxY+UgXhN7c0sGzYD7kiXG9T9SY7npiYNhrt1bCGpFclbaNMRknWAEnvl89H12EFDw3Xfi4itVcZe7anvyCNCv58oIIVQ0V0XxDqV2V0T8kvBN1U0jPh815OyOpzWFzfXo2KC57Qd8GKoeYc+WrVkxU8U9KD4e9+lkbbkrf56kdOooINSWskba185MSi+4QWUsqGWcFXAwf2WS9YkF4Z6tldFdoUvLWvgjVBfjg9JulPoX5VET4MplTU5xCrb7fGxDDCs1l6qyK6P9HSuKrIG7QjNjlZqV4raNsUbEh6WdJ7lZ+cdFs9mxIWpFeEerZXhS4Fb+5asEaomAFaJD/dVqUVHBbG20GhztNUoV3U2uNkn5F0XNgaI/X+HlPAmHNuFXAJ+e0aAUV28EpJc2B6kq/TJorWkDXAh4DXIPlmWPYg7GbA45SwN2oFsIdMlznnTlXYx2Xjt11uC9PFn4bjcpAT0+7jW+qYE0xODozrbA3op+Ax0womgop06P2hbrkRbv3Jk5JmK5oJ6jet+ENJC3wbk7sT08GzIMvdNo2zXYALbRYK6BnZ0vSnaHOSk+tC3XJ6zNtgvO1vde53l2ET/qOdc7cr/c6/1vNvBzyK31DcOtBcYDtHPIV/+dHafiXBGrdM0hb4GyLlRrRT+Ani1cCF5GsFG8AHgPOdc41B9s827bneOXeiWm1NzVBhBSfxe6LkuAEkeN4ccPCgm5WbnBzlnFuRgZzYZirHAbeQ336EwMYNhZ8flGzToRfwg503Iflmhkb4/cB+5Ek4MPgtZ9q4HcUMcy637ekUM/E5WsKhPLPtiv45SYen3hvVru+cewi4liE2Ea8JbtgXTJicrAY+DLxFQjlRMdDaGngMmEd+VnBoCTA52QH4Tupt8qOs4IvAUgrblRVm+uoU64wOc87dndKdRFZwE/wrTnYjMys404rYrgzLJc0j4WAn2jHiHeAr9LFjRN2YKdl2uy7Cv9o7tZxYZ3kH/gUQVa0VHAplvIFJ+AZNAIc45+5NLCfmu/fGL86ETDrLMvTMdiY2Oen6hFjViKL7r8BVZNRZltV5WIN2Ai5qyuGmgYId/DrwbzJ501SZPbUNdpZIWpxyotjeaeOcewU4j0yygmW/Nc8GO8/gc7j/hWJf7jrRwQom7cDL9qAWQTsDSwPJSXxuByuYFFW8D9Ki+yVgR+fcekku4VDe3Ml9wGISZgWrijqH30A8CwRJOQNYZx+lqEeVt3jy2xaanrH8G94KJssKZpM3qBj2NNi5+NVdSazgSJAdZQXXAOdTPJpXK0aC7AB7xnIZfvnDBDXLyciQHVnBdfjVVFCzlIwM2dCUN7mHajfhbYuRIjvAovksfHqhtrz3yJEdbTH9GHAFNeZNRo7sALOC3wRepqZ3qI0k2Zazcc69DpxDTb57JMkOsPUuV+PXClYuJyNLdvQ6xvUUWcEpKozwkSUbmqzg3cCt9PE675lgpMk2hKzg+cADwOv2cdnX+T8tkeuI9e2FfQAAAABJRU5ErkJggg==";
  const NMARK_HTML = `<span class="cx-nmark" style="--m:url('${NMARK}')"></span>`;

  const store = { get: (k) => new Promise(r => chrome.storage.local.get(k, r)), set: (o) => new Promise(r => chrome.storage.local.set(o, r)) };
  const bg = (m) => new Promise(r => {
    try {
      if (!chrome.runtime || !chrome.runtime.id) return r(null);
      chrome.runtime.sendMessage(m, (resp) => { if (chrome.runtime.lastError) return r(null); r(resp); });
    } catch (e) { r(null); }
  });
  const LOGO = `<svg class="cx-brandmark" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" zoomAndPan="magnify" viewBox="11 108 132 27" preserveAspectRatio="xMidYMid meet" version="1.0"><defs><g/><clipPath id="86dc7929c2"><rect x="0" width="132" y="0" height="25"/></clipPath></defs><g transform="matrix(1, 0, 0, 1, 11, 109)"><g clip-path="url(#86dc7929c2)"><g fill="currentColor" fill-opacity="1"><g transform="translate(0.701317, 19.448469)"><g><path d="M 10.59375 0 L 4.0625 -11.5625 C 4.1875 -10.4375 4.25 -9.53125 4.25 -8.84375 L 4.25 0 L 1.453125 0 L 1.453125 -15 L 5.046875 -15 L 11.6875 -3.359375 C 11.550781 -4.429688 11.484375 -5.40625 11.484375 -6.28125 L 11.484375 -15 L 14.28125 -15 L 14.28125 0 Z M 10.59375 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(16.44427, 19.448469)"><g><path d="M 7.703125 0.21875 C 5.628906 0.21875 4.046875 -0.285156 2.953125 -1.296875 C 1.859375 -2.304688 1.3125 -3.75 1.3125 -5.625 L 1.3125 -15 L 4.453125 -15 L 4.453125 -5.875 C 4.453125 -4.6875 4.734375 -3.785156 5.296875 -3.171875 C 5.859375 -2.554688 6.6875 -2.25 7.78125 -2.25 C 8.90625 -2.25 9.769531 -2.566406 10.375 -3.203125 C 10.976562 -3.847656 11.28125 -4.769531 11.28125 -5.96875 L 11.28125 -15 L 14.421875 -15 L 14.421875 -5.78125 C 14.421875 -3.875 13.832031 -2.394531 12.65625 -1.34375 C 11.476562 -0.300781 9.828125 0.21875 7.703125 0.21875 Z M 7.703125 0.21875 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(32.187223, 19.448469)"><g><path d="M 13.921875 0 L 13.921875 -9.09375 C 13.921875 -9.300781 13.921875 -9.503906 13.921875 -9.703125 C 13.929688 -9.910156 13.96875 -10.796875 14.03125 -12.359375 C 13.519531 -10.453125 13.144531 -9.125 12.90625 -8.375 L 10.203125 0 L 7.96875 0 L 5.265625 -8.375 L 4.125 -12.359375 C 4.207031 -10.710938 4.25 -9.625 4.25 -9.09375 L 4.25 0 L 1.453125 0 L 1.453125 -15 L 5.671875 -15 L 8.34375 -6.609375 L 8.578125 -5.796875 L 9.09375 -3.796875 L 9.765625 -6.203125 L 12.53125 -15 L 16.703125 -15 L 16.703125 0 Z M 13.921875 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(50.346431, 19.448469)"><g><path d="M 13.921875 0 L 13.921875 -9.09375 C 13.921875 -9.300781 13.921875 -9.503906 13.921875 -9.703125 C 13.929688 -9.910156 13.96875 -10.796875 14.03125 -12.359375 C 13.519531 -10.453125 13.144531 -9.125 12.90625 -8.375 L 10.203125 0 L 7.96875 0 L 5.265625 -8.375 L 4.125 -12.359375 C 4.207031 -10.710938 4.25 -9.625 4.25 -9.09375 L 4.25 0 L 1.453125 0 L 1.453125 -15 L 5.671875 -15 L 8.34375 -6.609375 L 8.578125 -5.796875 L 9.09375 -3.796875 L 9.765625 -6.203125 L 12.53125 -15 L 16.703125 -15 L 16.703125 0 Z M 13.921875 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(68.505639, 19.448469)"><g><path d="M 1.453125 0 L 1.453125 -15 L 13.265625 -15 L 13.265625 -12.578125 L 4.59375 -12.578125 L 4.59375 -8.8125 L 12.609375 -8.8125 L 12.609375 -6.375 L 4.59375 -6.375 L 4.59375 -2.421875 L 13.703125 -2.421875 L 13.703125 0 Z M 1.453125 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(83.045778, 19.448469)"><g><path d="M 11.765625 0 L 8.28125 -5.703125 L 4.59375 -5.703125 L 4.59375 0 L 1.453125 0 L 1.453125 -15 L 8.953125 -15 C 10.742188 -15 12.125 -14.613281 13.09375 -13.84375 C 14.070312 -13.082031 14.5625 -11.976562 14.5625 -10.53125 C 14.5625 -9.476562 14.257812 -8.570312 13.65625 -7.8125 C 13.0625 -7.050781 12.257812 -6.550781 11.25 -6.3125 L 15.3125 0 Z M 11.390625 -10.40625 C 11.390625 -11.84375 10.46875 -12.5625 8.625 -12.5625 L 4.59375 -12.5625 L 4.59375 -8.140625 L 8.71875 -8.140625 C 9.59375 -8.140625 10.253906 -8.335938 10.703125 -8.734375 C 11.160156 -9.128906 11.390625 -9.6875 11.390625 -10.40625 Z M 11.390625 -10.40625 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(98.788732, 19.448469)"><g><path d="M 16.046875 -7.578125 C 16.046875 -6.015625 15.738281 -4.640625 15.125 -3.453125 C 14.507812 -2.265625 13.625 -1.351562 12.46875 -0.71875 C 11.320312 -0.09375 9.984375 0.21875 8.453125 0.21875 C 6.085938 0.21875 4.234375 -0.472656 2.890625 -1.859375 C 1.554688 -3.253906 0.890625 -5.160156 0.890625 -7.578125 C 0.890625 -9.984375 1.554688 -11.859375 2.890625 -13.203125 C 4.234375 -14.554688 6.09375 -15.234375 8.46875 -15.234375 C 10.84375 -15.234375 12.695312 -14.550781 14.03125 -13.1875 C 15.375 -11.820312 16.046875 -9.953125 16.046875 -7.578125 Z M 12.84375 -7.578125 C 12.84375 -9.191406 12.457031 -10.457031 11.6875 -11.375 C 10.925781 -12.300781 9.851562 -12.765625 8.46875 -12.765625 C 7.0625 -12.765625 5.972656 -12.304688 5.203125 -11.390625 C 4.441406 -10.472656 4.0625 -9.203125 4.0625 -7.578125 C 4.0625 -5.929688 4.453125 -4.632812 5.234375 -3.6875 C 6.015625 -2.738281 7.085938 -2.265625 8.453125 -2.265625 C 9.859375 -2.265625 10.941406 -2.722656 11.703125 -3.640625 C 12.460938 -4.566406 12.84375 -5.878906 12.84375 -7.578125 Z M 12.84375 -7.578125 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(115.745137, 19.448469)"><g><path d="M 13.703125 -4.328125 C 13.703125 -2.859375 13.15625 -1.734375 12.0625 -0.953125 C 10.96875 -0.171875 9.367188 0.21875 7.265625 0.21875 C 5.335938 0.21875 3.828125 -0.117188 2.734375 -0.796875 C 1.640625 -1.484375 0.9375 -2.519531 0.625 -3.90625 L 3.65625 -4.40625 C 3.863281 -3.613281 4.265625 -3.035156 4.859375 -2.671875 C 5.460938 -2.316406 6.289062 -2.140625 7.34375 -2.140625 C 9.539062 -2.140625 10.640625 -2.804688 10.640625 -4.140625 C 10.640625 -4.566406 10.515625 -4.914062 10.265625 -5.1875 C 10.015625 -5.46875 9.660156 -5.703125 9.203125 -5.890625 C 8.742188 -6.078125 7.863281 -6.300781 6.5625 -6.5625 C 5.4375 -6.820312 4.65625 -7.03125 4.21875 -7.1875 C 3.78125 -7.351562 3.382812 -7.539062 3.03125 -7.75 C 2.675781 -7.96875 2.375 -8.226562 2.125 -8.53125 C 1.875 -8.84375 1.675781 -9.203125 1.53125 -9.609375 C 1.394531 -10.023438 1.328125 -10.5 1.328125 -11.03125 C 1.328125 -12.382812 1.835938 -13.421875 2.859375 -14.140625 C 3.878906 -14.867188 5.363281 -15.234375 7.3125 -15.234375 C 9.164062 -15.234375 10.554688 -14.941406 11.484375 -14.359375 C 12.421875 -13.773438 13.023438 -12.8125 13.296875 -11.46875 L 10.25 -11.0625 C 10.09375 -11.707031 9.773438 -12.191406 9.296875 -12.515625 C 8.816406 -12.835938 8.132812 -13 7.25 -13 C 5.34375 -13 4.390625 -12.40625 4.390625 -11.21875 C 4.390625 -10.820312 4.488281 -10.5 4.6875 -10.25 C 4.894531 -10.007812 5.195312 -9.800781 5.59375 -9.625 C 5.988281 -9.445312 6.796875 -9.226562 8.015625 -8.96875 C 9.453125 -8.664062 10.476562 -8.382812 11.09375 -8.125 C 11.71875 -7.863281 12.210938 -7.5625 12.578125 -7.21875 C 12.941406 -6.875 13.21875 -6.460938 13.40625 -5.984375 C 13.601562 -5.503906 13.703125 -4.953125 13.703125 -4.328125 Z M 13.703125 -4.328125 "/></g></g></g></g></g></svg>`;
  const LOGO_BYC = `<svg class="cx-byc" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" zoomAndPan="magnify" viewBox="11 100 132 40" preserveAspectRatio="xMidYMid meet" version="1.0"><defs><g/><clipPath id="c73c86b7c9"><path d="M 42 24 L 88 24 L 88 37.578125 L 42 37.578125 Z M 42 24 " clip-rule="nonzero"/></clipPath><clipPath id="8b639d37ef"><path d="M 0.542969 4 L 8 4 L 8 13 L 0.542969 13 Z M 0.542969 4 " clip-rule="nonzero"/></clipPath><clipPath id="3c14d60791"><path d="M 4 3 L 7.496094 3 L 7.496094 8 L 4 8 Z M 4 3 " clip-rule="nonzero"/></clipPath><clipPath id="b0db276849"><rect x="0" width="8" y="0" height="9"/></clipPath><clipPath id="ec4969832e"><path d="M 39 4 L 45.378906 4 L 45.378906 11 L 39 11 Z M 39 4 " clip-rule="nonzero"/></clipPath><clipPath id="cd5bf04f37"><rect x="0" width="46" y="0" height="14"/></clipPath><clipPath id="f202c15746"><rect x="0" width="132" y="0" height="38"/></clipPath></defs><g transform="matrix(1, 0, 0, 1, 11, 101)"><g clip-path="url(#f202c15746)"><g fill="currentColor" fill-opacity="1"><g transform="translate(0.701317, 19.527358)"><g><path d="M 10.59375 0 L 4.0625 -11.5625 C 4.1875 -10.4375 4.25 -9.53125 4.25 -8.84375 L 4.25 0 L 1.453125 0 L 1.453125 -15 L 5.046875 -15 L 11.6875 -3.359375 C 11.550781 -4.429688 11.484375 -5.40625 11.484375 -6.28125 L 11.484375 -15 L 14.28125 -15 L 14.28125 0 Z M 10.59375 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(16.44427, 19.527358)"><g><path d="M 7.703125 0.21875 C 5.628906 0.21875 4.046875 -0.285156 2.953125 -1.296875 C 1.859375 -2.304688 1.3125 -3.75 1.3125 -5.625 L 1.3125 -15 L 4.453125 -15 L 4.453125 -5.875 C 4.453125 -4.6875 4.734375 -3.785156 5.296875 -3.171875 C 5.859375 -2.554688 6.6875 -2.25 7.78125 -2.25 C 8.90625 -2.25 9.769531 -2.566406 10.375 -3.203125 C 10.976562 -3.847656 11.28125 -4.769531 11.28125 -5.96875 L 11.28125 -15 L 14.421875 -15 L 14.421875 -5.78125 C 14.421875 -3.875 13.832031 -2.394531 12.65625 -1.34375 C 11.476562 -0.300781 9.828125 0.21875 7.703125 0.21875 Z M 7.703125 0.21875 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(32.187223, 19.527358)"><g><path d="M 13.921875 0 L 13.921875 -9.09375 C 13.921875 -9.300781 13.921875 -9.503906 13.921875 -9.703125 C 13.929688 -9.910156 13.96875 -10.796875 14.03125 -12.359375 C 13.519531 -10.453125 13.144531 -9.125 12.90625 -8.375 L 10.203125 0 L 7.96875 0 L 5.265625 -8.375 L 4.125 -12.359375 C 4.207031 -10.710938 4.25 -9.625 4.25 -9.09375 L 4.25 0 L 1.453125 0 L 1.453125 -15 L 5.671875 -15 L 8.34375 -6.609375 L 8.578125 -5.796875 L 9.09375 -3.796875 L 9.765625 -6.203125 L 12.53125 -15 L 16.703125 -15 L 16.703125 0 Z M 13.921875 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(50.346431, 19.527358)"><g><path d="M 13.921875 0 L 13.921875 -9.09375 C 13.921875 -9.300781 13.921875 -9.503906 13.921875 -9.703125 C 13.929688 -9.910156 13.96875 -10.796875 14.03125 -12.359375 C 13.519531 -10.453125 13.144531 -9.125 12.90625 -8.375 L 10.203125 0 L 7.96875 0 L 5.265625 -8.375 L 4.125 -12.359375 C 4.207031 -10.710938 4.25 -9.625 4.25 -9.09375 L 4.25 0 L 1.453125 0 L 1.453125 -15 L 5.671875 -15 L 8.34375 -6.609375 L 8.578125 -5.796875 L 9.09375 -3.796875 L 9.765625 -6.203125 L 12.53125 -15 L 16.703125 -15 L 16.703125 0 Z M 13.921875 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(68.505639, 19.527358)"><g><path d="M 1.453125 0 L 1.453125 -15 L 13.265625 -15 L 13.265625 -12.578125 L 4.59375 -12.578125 L 4.59375 -8.8125 L 12.609375 -8.8125 L 12.609375 -6.375 L 4.59375 -6.375 L 4.59375 -2.421875 L 13.703125 -2.421875 L 13.703125 0 Z M 1.453125 0 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(83.045778, 19.527358)"><g><path d="M 11.765625 0 L 8.28125 -5.703125 L 4.59375 -5.703125 L 4.59375 0 L 1.453125 0 L 1.453125 -15 L 8.953125 -15 C 10.742188 -15 12.125 -14.613281 13.09375 -13.84375 C 14.070312 -13.082031 14.5625 -11.976562 14.5625 -10.53125 C 14.5625 -9.476562 14.257812 -8.570312 13.65625 -7.8125 C 13.0625 -7.050781 12.257812 -6.550781 11.25 -6.3125 L 15.3125 0 Z M 11.390625 -10.40625 C 11.390625 -11.84375 10.46875 -12.5625 8.625 -12.5625 L 4.59375 -12.5625 L 4.59375 -8.140625 L 8.71875 -8.140625 C 9.59375 -8.140625 10.253906 -8.335938 10.703125 -8.734375 C 11.160156 -9.128906 11.390625 -9.6875 11.390625 -10.40625 Z M 11.390625 -10.40625 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(98.788732, 19.527358)"><g><path d="M 16.046875 -7.578125 C 16.046875 -6.015625 15.738281 -4.640625 15.125 -3.453125 C 14.507812 -2.265625 13.625 -1.351562 12.46875 -0.71875 C 11.320312 -0.09375 9.984375 0.21875 8.453125 0.21875 C 6.085938 0.21875 4.234375 -0.472656 2.890625 -1.859375 C 1.554688 -3.253906 0.890625 -5.160156 0.890625 -7.578125 C 0.890625 -9.984375 1.554688 -11.859375 2.890625 -13.203125 C 4.234375 -14.554688 6.09375 -15.234375 8.46875 -15.234375 C 10.84375 -15.234375 12.695312 -14.550781 14.03125 -13.1875 C 15.375 -11.820312 16.046875 -9.953125 16.046875 -7.578125 Z M 12.84375 -7.578125 C 12.84375 -9.191406 12.457031 -10.457031 11.6875 -11.375 C 10.925781 -12.300781 9.851562 -12.765625 8.46875 -12.765625 C 7.0625 -12.765625 5.972656 -12.304688 5.203125 -11.390625 C 4.441406 -10.472656 4.0625 -9.203125 4.0625 -7.578125 C 4.0625 -5.929688 4.453125 -4.632812 5.234375 -3.6875 C 6.015625 -2.738281 7.085938 -2.265625 8.453125 -2.265625 C 9.859375 -2.265625 10.941406 -2.722656 11.703125 -3.640625 C 12.460938 -4.566406 12.84375 -5.878906 12.84375 -7.578125 Z M 12.84375 -7.578125 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(115.745137, 19.527358)"><g><path d="M 13.703125 -4.328125 C 13.703125 -2.859375 13.15625 -1.734375 12.0625 -0.953125 C 10.96875 -0.171875 9.367188 0.21875 7.265625 0.21875 C 5.335938 0.21875 3.828125 -0.117188 2.734375 -0.796875 C 1.640625 -1.484375 0.9375 -2.519531 0.625 -3.90625 L 3.65625 -4.40625 C 3.863281 -3.613281 4.265625 -3.035156 4.859375 -2.671875 C 5.460938 -2.316406 6.289062 -2.140625 7.34375 -2.140625 C 9.539062 -2.140625 10.640625 -2.804688 10.640625 -4.140625 C 10.640625 -4.566406 10.515625 -4.914062 10.265625 -5.1875 C 10.015625 -5.46875 9.660156 -5.703125 9.203125 -5.890625 C 8.742188 -6.078125 7.863281 -6.300781 6.5625 -6.5625 C 5.4375 -6.820312 4.65625 -7.03125 4.21875 -7.1875 C 3.78125 -7.351562 3.382812 -7.539062 3.03125 -7.75 C 2.675781 -7.96875 2.375 -8.226562 2.125 -8.53125 C 1.875 -8.84375 1.675781 -9.203125 1.53125 -9.609375 C 1.394531 -10.023438 1.328125 -10.5 1.328125 -11.03125 C 1.328125 -12.382812 1.835938 -13.421875 2.859375 -14.140625 C 3.878906 -14.867188 5.363281 -15.234375 7.3125 -15.234375 C 9.164062 -15.234375 10.554688 -14.941406 11.484375 -14.359375 C 12.421875 -13.773438 13.023438 -12.8125 13.296875 -11.46875 L 10.25 -11.0625 C 10.09375 -11.707031 9.773438 -12.191406 9.296875 -12.515625 C 8.816406 -12.835938 8.132812 -13 7.25 -13 C 5.34375 -13 4.390625 -12.40625 4.390625 -11.21875 C 4.390625 -10.820312 4.488281 -10.5 4.6875 -10.25 C 4.894531 -10.007812 5.195312 -9.800781 5.59375 -9.625 C 5.988281 -9.445312 6.796875 -9.226562 8.015625 -8.96875 C 9.453125 -8.664062 10.476562 -8.382812 11.09375 -8.125 C 11.71875 -7.863281 12.210938 -7.5625 12.578125 -7.21875 C 12.941406 -6.875 13.21875 -6.460938 13.40625 -5.984375 C 13.601562 -5.503906 13.703125 -4.953125 13.703125 -4.328125 Z M 13.703125 -4.328125 "/></g></g></g><g clip-path="url(#c73c86b7c9)"><g transform="matrix(1, 0, 0, 1, 42, 24)"><g clip-path="url(#cd5bf04f37)"><g clip-path="url(#8b639d37ef)"><g transform="matrix(1, 0, 0, 1, -0.000000000000021316, 4)"><g clip-path="url(#b0db276849)"><g fill="currentColor" fill-opacity="1"><g transform="translate(0.725152, 6.153239)"><g><path d="M 0.359375 -3.046875 L 0.359375 -4.234375 L 1.328125 -4.234375 L 1.328125 -3.046875 Z M 1.328125 0 L 0.359375 0 L 0.359375 -3.0625 L 1.328125 -3.0625 Z M 3.0625 -1.140625 L 2.078125 -1.140625 L 2.078125 -1.921875 L 3.0625 -1.921875 Z M 2.078125 -1.921875 C 2.078125 -2.078125 2.046875 -2.195312 1.984375 -2.28125 C 1.929688 -2.375 1.847656 -2.421875 1.734375 -2.421875 L 2.03125 -3.15625 C 2.226562 -3.15625 2.40625 -3.097656 2.5625 -2.984375 C 2.71875 -2.878906 2.835938 -2.734375 2.921875 -2.546875 C 3.015625 -2.367188 3.0625 -2.160156 3.0625 -1.921875 Z M 1.0625 -1.859375 C 1.0625 -2.109375 1.101562 -2.332031 1.1875 -2.53125 C 1.269531 -2.726562 1.382812 -2.878906 1.53125 -2.984375 C 1.675781 -3.097656 1.84375 -3.15625 2.03125 -3.15625 L 1.734375 -2.421875 C 1.609375 -2.421875 1.507812 -2.367188 1.4375 -2.265625 C 1.363281 -2.171875 1.328125 -2.035156 1.328125 -1.859375 Z M 2.078125 -1.140625 L 3.0625 -1.140625 C 3.0625 -0.910156 3.015625 -0.703125 2.921875 -0.515625 C 2.835938 -0.328125 2.71875 -0.175781 2.5625 -0.0625 C 2.40625 0.0390625 2.226562 0.09375 2.03125 0.09375 L 1.734375 -0.640625 C 1.847656 -0.640625 1.929688 -0.679688 1.984375 -0.765625 C 2.046875 -0.859375 2.078125 -0.984375 2.078125 -1.140625 Z M 1.0625 -1.203125 L 1.328125 -1.203125 C 1.328125 -1.023438 1.363281 -0.882812 1.4375 -0.78125 C 1.507812 -0.6875 1.609375 -0.640625 1.734375 -0.640625 L 2.03125 0.09375 C 1.84375 0.09375 1.675781 0.0351562 1.53125 -0.078125 C 1.382812 -0.191406 1.269531 -0.34375 1.1875 -0.53125 C 1.101562 -0.726562 1.0625 -0.953125 1.0625 -1.203125 Z M 1.0625 -1.203125 "/></g></g></g><g clip-path="url(#3c14d60791)"><g fill="currentColor" fill-opacity="1"><g transform="translate(4.049206, 6.153239)"><g><path d="M 0.453125 1.0625 L 0.671875 0.3125 C 0.835938 0.351562 0.96875 0.359375 1.0625 0.328125 C 1.15625 0.304688 1.21875 0.242188 1.25 0.140625 L 2.0625 0.140625 C 1.9375 0.566406 1.738281 0.851562 1.46875 1 C 1.207031 1.15625 0.867188 1.175781 0.453125 1.0625 Z M 1.25 0.140625 L 2.03125 -3.0625 L 3.015625 -3.0625 L 2.0625 0.140625 Z M 1.25 0.53125 L 0.171875 -3.0625 L 1.15625 -3.0625 L 1.703125 -0.84375 Z M 1.25 0.53125 "/></g></g></g></g></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(8.028157, 10.61739)"><g><path d="M 3.875 0.15625 C 3.195312 0.15625 2.597656 0.0078125 2.078125 -0.28125 C 1.554688 -0.570312 1.148438 -0.976562 0.859375 -1.5 C 0.566406 -2.019531 0.421875 -2.609375 0.421875 -3.265625 C 0.421875 -3.929688 0.578125 -4.519531 0.890625 -5.03125 C 1.210938 -5.550781 1.632812 -5.953125 2.15625 -6.234375 C 2.6875 -6.523438 3.265625 -6.671875 3.890625 -6.671875 C 4.421875 -6.671875 4.929688 -6.554688 5.421875 -6.328125 C 5.910156 -6.097656 6.332031 -5.773438 6.6875 -5.359375 L 5.8125 -4.53125 C 5.519531 -4.84375 5.210938 -5.078125 4.890625 -5.234375 C 4.566406 -5.398438 4.222656 -5.484375 3.859375 -5.484375 C 3.453125 -5.484375 3.078125 -5.382812 2.734375 -5.1875 C 2.398438 -5 2.132812 -4.734375 1.9375 -4.390625 C 1.738281 -4.054688 1.640625 -3.679688 1.640625 -3.265625 C 1.640625 -2.816406 1.734375 -2.425781 1.921875 -2.09375 C 2.117188 -1.757812 2.390625 -1.5 2.734375 -1.3125 C 3.078125 -1.125 3.460938 -1.03125 3.890625 -1.03125 C 4.273438 -1.03125 4.613281 -1.101562 4.90625 -1.25 C 5.207031 -1.40625 5.523438 -1.644531 5.859375 -1.96875 L 6.703125 -1.09375 C 6.398438 -0.789062 6.109375 -0.550781 5.828125 -0.375 C 5.554688 -0.195312 5.257812 -0.0664062 4.9375 0.015625 C 4.625 0.109375 4.269531 0.15625 3.875 0.15625 Z M 3.875 0.15625 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(14.911591, 10.61739)"><g><path d="M 3.828125 0.15625 C 3.191406 0.15625 2.613281 0.00390625 2.09375 -0.296875 C 1.582031 -0.609375 1.175781 -1.023438 0.875 -1.546875 C 0.570312 -2.066406 0.421875 -2.640625 0.421875 -3.265625 C 0.421875 -3.890625 0.570312 -4.460938 0.875 -4.984375 C 1.1875 -5.503906 1.601562 -5.914062 2.125 -6.21875 C 2.644531 -6.519531 3.207031 -6.671875 3.8125 -6.671875 C 4.414062 -6.671875 4.972656 -6.519531 5.484375 -6.21875 C 6.003906 -5.914062 6.421875 -5.503906 6.734375 -4.984375 C 7.046875 -4.460938 7.203125 -3.878906 7.203125 -3.234375 C 7.203125 -2.609375 7.050781 -2.035156 6.75 -1.515625 C 6.445312 -1.003906 6.039062 -0.597656 5.53125 -0.296875 C 5.019531 0.00390625 4.453125 0.15625 3.828125 0.15625 Z M 3.828125 -1.03125 C 4.210938 -1.03125 4.566406 -1.128906 4.890625 -1.328125 C 5.210938 -1.523438 5.46875 -1.789062 5.65625 -2.125 C 5.84375 -2.46875 5.9375 -2.84375 5.9375 -3.25 C 5.9375 -3.644531 5.84375 -4.007812 5.65625 -4.34375 C 5.476562 -4.6875 5.222656 -4.960938 4.890625 -5.171875 C 4.566406 -5.378906 4.207031 -5.484375 3.8125 -5.484375 C 3.414062 -5.484375 3.054688 -5.382812 2.734375 -5.1875 C 2.410156 -5 2.148438 -4.734375 1.953125 -4.390625 C 1.765625 -4.054688 1.671875 -3.671875 1.671875 -3.234375 C 1.671875 -2.804688 1.769531 -2.425781 1.96875 -2.09375 C 2.164062 -1.757812 2.425781 -1.5 2.75 -1.3125 C 3.082031 -1.125 3.441406 -1.03125 3.828125 -1.03125 Z M 3.828125 -1.03125 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(22.519645, 10.61739)"><g><path d="M 4.71875 -6.5 L 5.96875 -6.5 L 5.96875 0 L 4.765625 0 L 1.984375 -4.265625 L 1.984375 0 L 0.75 0 L 0.75 -6.5 L 1.9375 -6.5 L 4.71875 -2.234375 Z M 4.71875 -6.5 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(29.221978, 10.61739)"><g><path d="M 1.265625 -5.296875 L 0.09375 -5.296875 L 0.09375 -6.5 L 3.703125 -6.5 L 3.703125 -5.296875 L 2.5 -5.296875 L 2.5 0 L 1.265625 0 Z M 1.265625 -5.296875 "/></g></g></g><g fill="currentColor" fill-opacity="1"><g transform="translate(32.935411, 10.61739)"><g><path d="M 4.984375 0 L 4.484375 -1.34375 L 1.78125 -1.34375 L 1.28125 0 L 0 0 L 2.515625 -6.5 L 3.765625 -6.5 L 6.265625 0 Z M 2.25 -2.5625 L 4.03125 -2.5625 L 3.140625 -4.953125 Z M 2.25 -2.5625 "/></g></g></g><g clip-path="url(#ec4969832e)"><g fill="currentColor" fill-opacity="1"><g transform="translate(39.202998, 10.61739)"><g><path d="M 2.390625 -3.359375 L 0.3125 -6.5 L 1.71875 -6.5 L 3.078125 -4.421875 L 4.453125 -6.5 L 5.84375 -6.5 L 3.78125 -3.359375 L 5.96875 0 L 4.578125 0 L 3.078125 -2.296875 L 1.59375 0 L 0.1875 0 Z M 2.390625 -3.359375 "/></g></g></g></g></g></g></g></g></g></svg>`;

  const state = { team: false, profile: null, chatData: null, layout: 'side', appendSig: false, company: '', users: [], qrCache: [], mine: [], favs: [], usage: {}, qrView: 'all', reminders: [], firedRem: [], teamLabels: [], tarCache: [], cliCache: [], cliLoaded: false, recepCache: [], recepLoaded: false };
  function catHue(s) { s = String(s || 'General'); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }

  // ---------- WhatsApp helpers ----------
  function getChatTitle() {
    const hdr = document.querySelector('#main header'); if (!hdr) return '';
    // Frases de la interfaz que NO son el nombre del contacto
    const noise = /^(en línea|en linea|escribiendo|grabando|typing|online|última vez|ultima vez|haz clic aquí|haz clic aqui|click here|información del perfil|informacion del perfil|toca aquí|toca aqui|tap here|last seen|cargando|loading)/i;
    // 1) spans con atributo title (el nombre suele tenerlo)
    const withTitle = [...hdr.querySelectorAll('span[title]')].map(e => (e.getAttribute('title') || '').trim()).filter(Boolean);
    for (const t of withTitle) { if (!noise.test(t)) return t; }
    // 2) respaldo: primer span dir=auto que no sea "ruido"
    const spans = [...hdr.querySelectorAll('span[dir="auto"], span[dir="ltr"]')].map(e => (e.textContent || '').trim()).filter(Boolean);
    for (const t of spans) { if (!noise.test(t)) return t; }
    return (withTitle[0] || '').trim();
  }
  function contactFirstName() {
    let t = getChatTitle(); if (!t) return '';
    if (/^\+?[\d\s()-]+$/.test(t)) return '';                       // es un número, no un nombre
    if (/\s[-–]\s/.test(t)) { const p = t.split(/\s[-–]\s/); t = p[p.length - 1].trim(); } // quita prefijo "C/Y - "
    return (t.split(/\s+/)[0] || '').trim();
  }
  function saludoHora() { const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }
  function applyVars(text) {
    const nom = contactFirstName();
    return text
      .replace(/\{estimado\}/gi, nom ? 'Estimado/a ' + nom : 'Estimado/a')
      .replace(/\{nombre\}/gi, nom)
      .replace(/\{empresa\}/gi, state.company || '')
      .replace(/\{saludo\}/gi, saludoHora())
      .replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.!?])/g, '$1').trim();
  }
  function getComposeBox() { return document.querySelector('#main footer div[contenteditable="true"]'); }
  function getInputText() { const b = getComposeBox(); return b ? (b.innerText || '').trim() : ''; }
  function firmaText() { const n = state.profile && (state.profile.signature || state.profile.name || ''); return n ? ('Fuiste atendido por: *' + n + '*') : ''; }
  function withSig(text) { const f = firmaText(); return f ? (text + '\n\n' + f) : text; } // firma SIEMPRE (obligatoria)
  // ---------- Dictado por voz (<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>) ----------
  let cxRec = null, cxRecTA = null;
  function cxDictar(btn, ta) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('Tu navegador no soporta dictado. Usa Chrome o Edge.'); return; }
    if (cxRec && cxRecTA === ta) { try { cxRec.stop(); } catch (e) {} return; }   // mismo campo → detener
    if (cxRec) { try { cxRec.stop(); } catch (e) {} }                              // otro campo → cambiar
    const rec = new SR();
    rec.lang = 'es-BO'; rec.interimResults = true; rec.continuous = true;
    let base = ta.value ? (ta.value.replace(/\s+$/, '') + ' ') : '';
    rec.onresult = (e) => {
      let fin = '', intr = '';
      for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) fin += r[0].transcript; else intr += r[0].transcript; }
      if (fin) base += fin + ' ';
      ta.value = (base + intr).replace(/[ \t]{2,}/g, ' ');
    };
    rec.onerror = (e) => { toast('Dictado: ' + ((e && e.error) || 'error') + (e && e.error === 'not-allowed' ? ' — permite el micrófono' : '')); };
    rec.onend = () => { btn.classList.remove('cx-rec'); btn.innerHTML = btn.dataset.lbl || '<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'; if (cxRec === rec) { cxRec = null; cxRecTA = null; } try { ta.focus(); } catch (e) {} };
    cxRec = rec; cxRecTA = ta;
    btn.classList.add('cx-rec'); btn.dataset.lbl = btn.innerHTML; btn.innerHTML = '<svg class="cxi" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg> Grabando';
    try { rec.start(); toast('Grabando… toca el botón para terminar'); } catch (e) { toast('No se pudo iniciar el dictado'); btn.classList.remove('cx-rec'); btn.innerHTML = btn.dataset.lbl || '<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'; cxRec = null; cxRecTA = null; }
  }
  function insertText(text, replace) {
    const box = getComposeBox();
    if (!box) { navigator.clipboard.writeText(text); return false; }
    box.focus();
    try { if (replace) document.execCommand('selectAll', false, null); } catch (e) {}
    // Método 1: pegado sintético — WhatsApp respeta los saltos de línea al "pegar"
    try {
      const dt = new DataTransfer();
      dt.setData('text/plain', text);
      const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
      const prevented = !box.dispatchEvent(ev); // WA hace preventDefault si lo procesa
      if (prevented) return true;
    } catch (e) {}
    // Método 2: línea por línea, respetando los saltos con insertLineBreak
    try {
      const lines = String(text).split('\n');
      lines.forEach((ln, i) => {
        if (i > 0) { if (!document.execCommand('insertLineBreak')) document.execCommand('insertText', false, '\n'); }
        if (ln) document.execCommand('insertText', false, ln);
      });
      return true;
    } catch (e) { navigator.clipboard.writeText(text); return false; }
  }
  async function copyImage(dataUrl) {
    try {
      const blob = await (await fetch(dataUrl)).blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type || 'image/png']: blob })]);
      toast('Imagen copiada — pégala en el chat con Ctrl/Cmd + V');
    } catch (e) { toast('No pude copiar la imagen automáticamente.'); }
  }
  function getRecentMessages(n = 12) {
    const main = document.querySelector('#main') || document;
    const dir = el => (el.classList && el.classList.contains('message-in')) || (el.closest && el.closest('.message-in')) ? 'Cliente'
      : ((el.classList && el.classList.contains('message-out')) || (el.closest && el.closest('.message-out')) ? 'Yo' : '');
    const textOf = el => {
      const t = el.querySelector && el.querySelector('span.selectable-text, .copyable-text span.selectable-text, span[dir="ltr"], span[dir="auto"]');
      let s = (t ? t.innerText : '') || '';
      if (!s) { const cp = el.querySelector && el.querySelector('.copyable-text'); s = cp ? cp.innerText : ''; }
      if (!s) s = el.innerText || '';
      return s.replace(/\s+\d{1,2}:\d{2}\s*$/, '').trim();
    };
    // A) filas de mensaje clásicas
    let rows = [...main.querySelectorAll('div.message-in, div.message-out')];
    // B) filas por rol que contengan texto copiable
    if (!rows.length) rows = [...main.querySelectorAll('[role="row"]')].filter(r => r.querySelector('.copyable-text, .selectable-text'));
    // C) burbujas con marca de hora/emisor
    if (!rows.length) rows = [...main.querySelectorAll('.copyable-text[data-pre-plain-text]')];
    let out = rows.slice(-n).map(el => {
      const txt = textOf(el); if (!txt) return null;
      const d = dir(el); return (d ? d + ': ' : '') + txt;
    }).filter(Boolean);
    // D) último recurso: spans de texto sueltos
    if (!out.length) {
      out = [...main.querySelectorAll('span.selectable-text')].slice(-n).map(s => {
        const txt = (s.innerText || '').trim(); if (!txt) return null;
        const d = dir(s); return (d ? d + ': ' : '') + txt;
      }).filter(Boolean);
    }
    return out.join('\n');
  }
  function ai(a, t, e = {}) { return bg({ type: 'ai', action: a, text: t, ...e }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
  // ---- Tipo de contacto (por prefijo del nombre) ----
  const TIPOS = { cliente: 'Cliente', nc: 'No Cliente', ec: 'Ex Cliente', ln: 'Lista Negra', '': '— sin clasificar —' };
  const TIPO_ORDER = ['cliente', 'nc', 'ec', 'ln', ''];
  function detectTipo(title) {
    const t = String(title || '').trim().toUpperCase();
    if (/^N\s*\/?\s*C\b/.test(t)) return 'nc';
    if (/^E\s*\/?\s*C\b/.test(t)) return 'ec';
    if (/^L\s*\/?\s*N\b/.test(t)) return 'ln';
    if (/^C\b/.test(t) || /^C[\s\-:._]/.test(t)) return 'cliente';
    return '';
  }

  // ---------- Data layer (siempre equipo) ----------
  async function qrAll() { const r = await bg({ type: 'qrList' }); if (r && r.items) { state.qrCache = r.items; return r.items; } if (r && r.error) toast(r.error); return state.qrCache || []; }
  async function qrSaveItem(it) { const m = { type: 'qrSave', id: it.id, title: it.title, text: it.text, category: it.category, description: it.description || '', nro: it.nro || '' }; if (typeof it.image === 'string') m.image = it.image; return bg(m); }
  async function qrDelItem(q) { return bg({ type: 'qrDel', id: q.id, title: q.title, category: q.category, nro: q.nro }); }
  async function tarAll(force) { const r = await bg({ type: 'tarList', force: !!force }); if (r && r.items) { state.tarCache = r.items; return r.items; } if (r && r.error) toast(r.error); return state.tarCache || []; }
  async function cliAll(force) { if (!force && state.cliLoaded) return state.cliCache; const r = await bg({ type: 'cliList', force: !!force }); if (r && r.items) { state.cliCache = r.items; state.cliLoaded = true; return r.items; } if (r && r.error && force) toast(r.error); return state.cliCache || []; }
  async function recepAll(force) { if (!force && state.recepLoaded) return state.recepCache; const r = await bg({ type: 'recepList', force: !!force }); if (r && r.items) { state.recepCache = r.items; state.recepLoaded = true; return r.items; } return state.recepCache || []; }
  async function chatLoad(title) { if (!title) return { notes: '', labels: [], status: '', assignedTo: '', assignedToName: '', tipo: '', _exists: false }; const r = await bg({ type: 'chatGet', title }); const d = (r && r.data) || {}; const exists = !!(d.title || d.status || d.notes || (d.labels && d.labels.length) || d.assignedTo || d.tipo); return { notes: d.notes || '', labels: d.labels || [], status: d.status || '', assignedTo: d.assignedTo || '', assignedToName: d.assignedToName || '', tipo: d.tipo || '', _exists: exists }; }
  async function chatSaveField(title, patch) { if (!title) return; return bg({ type: 'chatSave', title, patch }); }

  // ---------- Estilos ----------
  const style = document.createElement('style');
  style.textContent = `
  :root{--cx-w:360px;--cx-bg:#F3F8F4;--cx-panel:#FFFFFF;--cx-panel2:#EEF4F0;--cx-line:#E2ECE5;--cx-txt:#0E2A24;--cx-muted:#5E7A70;--cx-accent:#235347;--cx-accent-ink:#FFFFFF;--cx-green:#2E7D5B;--cx-blue:#6B8F86;--cx-danger:#B4453C}
  html.cx-theme-dark{--cx-bg:#07201C;--cx-panel:#0E2A24;--cx-panel2:#143A32;--cx-line:#1E4A40;--cx-txt:#EAF3EE;--cx-muted:#8FB0A6;--cx-accent:#8EB69B;--cx-accent-ink:#06211D;--cx-green:#7FC79B;--cx-blue:#9FBDB3;--cx-danger:#E0786F}
  .cxi{width:1.05em;height:1.05em;vertical-align:-0.16em;flex:0 0 auto}
  html.cx-split #app{width:calc(100vw - var(--cx-w))!important;min-width:0!important;transition:width .2s ease}
  html.cx-top #app{top:48px!important;height:calc(100vh - 48px)!important}
  #cx-toggle{position:fixed;right:18px;bottom:104px;z-index:2147483000;background:var(--cx-panel);color:var(--cx-txt);font-weight:700;border:1px solid var(--cx-line);border-radius:50px;padding:9px 15px 9px 12px;cursor:pointer;font-family:'Segoe UI',sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);font-size:14px;display:flex;align-items:center;gap:8px}
  html.cx-top #cx-toggle{bottom:auto;top:12px}
  #cx-toggle:hover{border-color:var(--cx-accent)}
  #cx-toggle svg{font-size:20px}
  #cx-panel{position:fixed;right:0;top:0;height:100vh;width:var(--cx-w);z-index:2147483001;background:var(--cx-panel);color:var(--cx-txt);font-family:'Segoe UI',sans-serif;box-shadow:-4px 0 20px rgba(0,0,0,.35);display:flex;flex-direction:column;transform:translateX(110%);transition:transform .22s;border-left:1px solid var(--cx-line);pointer-events:none}
  #cx-panel.open{transform:none;pointer-events:auto}
  #cx-toggle{pointer-events:auto}
  .cx-badge{display:none;background:var(--cx-green);color:var(--cx-accent-ink);border-radius:10px;padding:0 5px;font-size:10px;font-weight:700;margin-left:3px;vertical-align:1px}
  #cx-slash{position:fixed;z-index:2147483045;background:var(--cx-panel);border:1px solid var(--cx-line);border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.4);width:320px;max-height:280px;overflow-y:auto;display:none;font-family:'Segoe UI',sans-serif}
  #cx-slash .si{padding:9px 12px;border-bottom:1px solid var(--cx-line);cursor:pointer;font-size:13px;color:var(--cx-txt)}
  #cx-slash .si:hover,#cx-slash .si.sel{background:var(--cx-panel2)}
  #cx-slash .si b{color:var(--cx-green);display:block;font-size:12px}
  #cx-slash .si small{color:var(--cx-muted)}
  .cx-seg{display:flex;gap:4px;margin-bottom:10px}
  .cx-seg button{flex:1;background:var(--cx-panel2);border:1px solid var(--cx-line);color:var(--cx-muted);border-radius:8px;padding:6px 4px;font-size:11.5px;cursor:pointer}
  .cx-seg button.on{background:var(--cx-accent);color:var(--cx-accent-ink);border-color:var(--cx-accent);font-weight:600}
  .cx-qr .qacts{display:flex;gap:8px;margin-top:6px;align-items:center}
  .cx-qr .qacts-btn{cursor:pointer;font-size:13px;background:none;border:none;padding:2px}
  .cx-qr .qtext{color:var(--cx-txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12.5px;opacity:.85}
  .cx-star{cursor:pointer;font-size:14px}
  .cx-viewbox{white-space:pre-wrap;font-size:13px;color:var(--cx-txt);background:var(--cx-panel2);border:1px solid var(--cx-line);border-radius:8px;padding:12px;max-height:50vh;overflow-y:auto;margin-bottom:12px}
  /* Layout barra superior */
  html.cx-top #cx-panel{top:0;right:0;left:0;width:100%;height:48px;flex-direction:row;align-items:center;transform:translateY(-110%);border-left:none;border-bottom:1px solid var(--cx-line);box-shadow:0 4px 14px rgba(0,0,0,.25);overflow:visible}
  html.cx-top #cx-panel.open{transform:none}
  html.cx-top #cx-head{border-bottom:none;padding:0 12px;flex:0 0 auto}
  html.cx-top #cx-tabs{border-bottom:none;flex:0 0 auto}
  html.cx-top #cx-tabs button{padding:0 12px;height:48px;font-size:12.5px}
  html.cx-top #cx-login,html.cx-top #cx-body{position:fixed;top:48px;right:10px;width:360px;max-height:78vh;overflow-y:auto;background:var(--cx-panel);border:1px solid var(--cx-line);border-radius:0 0 12px 12px;display:none;box-shadow:0 8px 24px rgba(0,0,0,.35)}
  html.cx-top #cx-body.pop{display:block}
  html.cx-top #cx-login.show{display:block}
  #cx-resizer{position:absolute;left:-3px;top:0;width:7px;height:100%;cursor:ew-resize;z-index:2}
  html.cx-top #cx-resizer{display:none}
  #cx-resizer:hover{background:#8888884d}
  #cx-hide{position:absolute;left:-15px;top:50%;transform:translateY(-50%);width:28px;height:50px;display:flex;align-items:center;justify-content:center;background:var(--cx-panel);color:var(--cx-txt);border:1px solid var(--cx-line);border-right:none;border-radius:9px 0 0 9px;cursor:pointer;z-index:4;box-shadow:-3px 0 10px rgba(0,0,0,.18);font-size:17px;font-weight:700;line-height:1;padding:0}
  #cx-hide:hover{background:var(--cx-panel2);color:var(--cx-accent)}
  html.cx-top #cx-hide{display:none}
  #cx-head{padding:10px 14px;border-bottom:1px solid var(--cx-line);display:flex;align-items:center;justify-content:space-between;gap:8px}
  #cx-head .brand{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700}
  #cx-head .brand .cx-ver{font-size:10px;font-weight:700;color:var(--cx-muted);border:1px solid var(--cx-line);border-radius:12px;padding:1px 6px}
  #cx-head .brand svg{font-size:22px}
  #cx-head .hbtns{display:flex;gap:1px;align-items:center}
  #cx-head button{background:none;border:none;color:var(--cx-muted);font-size:16px;cursor:pointer;padding:3px 6px;border-radius:6px}
  #cx-head button:hover{background:var(--cx-panel2);color:var(--cx-txt)}
  #cx-tabs{display:flex;border-bottom:1px solid var(--cx-line)}
  #cx-tabs button{flex:1;background:none;border:none;color:var(--cx-muted);padding:10px 2px;cursor:pointer;font-size:11.5px;border-bottom:2px solid transparent;white-space:nowrap}
  #cx-tabs button.active{color:var(--cx-accent);border-bottom-color:var(--cx-accent)}
  #cx-body{flex:1;overflow-y:auto;padding:14px}
  .cx-sec{display:none}.cx-sec.active{display:block}
  .cx-h{font-size:11px;color:var(--cx-muted);margin:0 0 8px;text-transform:uppercase;letter-spacing:.4px}
  hr.cx-hr{border:none;border-top:1px solid var(--cx-line);margin:16px 0}
  .cx-qr{background:var(--cx-panel2);border:1px solid var(--cx-line);border-radius:8px;padding:9px 11px;margin-bottom:7px;font-size:13px;position:relative}
  .cx-qr:hover{border-color:var(--cx-accent)}
  .cx-qr .cx-qrmain{cursor:pointer}
  .cx-qr b{display:block;color:var(--cx-green);font-size:12px;margin-bottom:2px;padding-right:70px}
  .cx-qr .cat{position:absolute;top:9px;right:10px;font-size:10px;color:var(--cx-blue);background:var(--cx-panel2);padding:1px 7px;border-radius:20px}
  .cx-qr .acts{margin-top:6px;display:flex;gap:10px}
  .cx-qr .acts span{font-size:11px;cursor:pointer;color:var(--cx-muted)}
  .cx-qr .acts span:hover{color:var(--cx-accent)}
  .cx-input,.cx-ta,select.cx-input{width:100%;background:var(--cx-panel2);border:1px solid var(--cx-line);color:var(--cx-txt);border-radius:8px;padding:9px;font-size:13px;font-family:inherit;box-sizing:border-box;margin-bottom:7px}
  .cx-ta{resize:vertical;min-height:70px}
  #cx-aiin{min-height:150px}
  .cx-rec{color:var(--cx-danger)!important;border-color:var(--cx-danger)!important;animation:cxpulse 1.1s infinite}
  @keyframes cxpulse{0%,100%{opacity:1}50%{opacity:.55}}
  .cx-btn{background:var(--cx-accent);color:var(--cx-accent-ink);border:none;border-radius:8px;padding:9px 12px;font-weight:600;cursor:pointer;font-size:12.5px}
  .cx-btn:hover{filter:brightness(1.1)}
  .cx-btn.sec{background:var(--cx-panel2);color:var(--cx-txt);border:1px solid var(--cx-line)}
  .cx-btn.sec:hover{border-color:var(--cx-accent)}
  .cx-row{display:flex;gap:7px;margin-top:2px;flex-wrap:wrap}
  .cx-cats{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}
  .cx-cats .chip{font-size:11px;padding:4px 10px;border-radius:20px;background:var(--cx-panel2);border:1px solid var(--cx-line);color:var(--cx-muted);cursor:pointer}
  .cx-cats .chip.active{background:var(--cx-accent);color:var(--cx-accent-ink);border-color:var(--cx-accent);font-weight:600}
  .cx-ai-tools{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
  .cx-ai-tools button{background:var(--cx-panel2);border:1px solid var(--cx-line);color:var(--cx-txt);border-radius:8px;padding:7px 10px;font-size:12px;cursor:pointer}
  .cx-ai-tools button:hover{border-color:var(--cx-accent);color:var(--cx-green)}
  .cx-out{margin-top:10px;background:var(--cx-panel2);border:1px solid var(--cx-line);border-radius:8px;padding:11px;font-size:13px;white-space:pre-wrap;min-height:20px}
  .cx-tag{display:inline-block;background:var(--cx-panel2);color:var(--cx-txt);border:1px solid var(--cx-line);border-radius:20px;padding:3px 10px;font-size:12px;margin:0 5px 5px 0}
  .cx-tag .x{margin-left:6px;cursor:pointer;color:var(--cx-danger)}
  .cx-assign{background:var(--cx-panel2);border:1px solid var(--cx-line);border-radius:8px;padding:9px 11px;font-size:12px;margin-bottom:10px}
  .cx-assign b{color:var(--cx-green)}
  .cx-note{font-size:11px;color:var(--cx-muted);margin-top:6px;line-height:1.4}
  .cx-check{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--cx-muted);margin:8px 0}
  .cx-spin{display:inline-block;width:13px;height:13px;border:2px solid var(--cx-muted);border-top-color:var(--cx-green);border-radius:50%;animation:cxs .7s linear infinite;vertical-align:-2px}
  @keyframes cxs{to{transform:rotate(360deg)}}
  .cx-empty{color:var(--cx-muted);font-size:12px;text-align:center;padding:10px}
  #cx-login{padding:24px 18px;text-align:center}
  #cx-login .l-logo{font-size:44px;line-height:1}
  #cx-login h2{margin:10px 0 2px;font-size:18px}
  #cx-login p{color:var(--cx-muted);font-size:12px;margin:0 0 18px}
  #cx-login .err{color:var(--cx-danger);font-size:12px;min-height:16px;margin-bottom:6px}
  .cx-toast{position:fixed;bottom:20px;right:20px;z-index:2147483040;background:var(--cx-panel2);border:1px solid var(--cx-line);color:var(--cx-txt);padding:10px 16px;border-radius:8px;font-size:13px;font-family:'Segoe UI',sans-serif;opacity:0;transition:.3s}
  .cx-toast.show{opacity:1}
  .cx-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2147483050;display:flex;align-items:center;justify-content:center;font-family:'Segoe UI',sans-serif}
  .cx-modal{background:var(--cx-panel);color:var(--cx-txt);border:1px solid var(--cx-line);border-radius:12px;padding:22px;width:340px}
  .cx-modal h3{margin:0 0 12px;font-size:16px}
  .cx-modal .mrow{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}
  .cx-nmark{display:inline-block;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat;vertical-align:middle;flex:0 0 auto}
  #cx-head .cx-nmark{width:16px;height:20px;margin-right:7px}
  #cx-login .l-logo .cx-nmark{width:38px;height:46px;display:block;margin:0 auto 4px}
  #cx-toggle .cx-nmark{width:22px;height:26px;color:var(--cx-txt)}
  .cx-brandmark{height:19px;width:auto;display:block;color:var(--cx-txt)}
  #cx-login .l-logo .cx-brandmark{height:30px;margin:6px auto 0}
  #cx-toggle .cx-byc{height:22px;width:auto;display:block;color:var(--cx-txt)}
  .cx-qrclick{cursor:pointer}
  .cx-qrclick:hover{border-color:var(--cx-accent)}
  .cx-qrimg{display:block;max-width:130px;max-height:130px;border:1px solid var(--cx-line);border-radius:8px;margin-top:8px;cursor:pointer;background:#fff}
  .cx-bwrap{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px}
  .cx-bcol{flex:0 0 150px;min-width:150px;background:var(--cx-panel2);border:1px solid var(--cx-line);border-radius:10px;padding:8px}
  .cx-bcolh{font-size:11.5px;font-weight:700;color:var(--cx-txt);margin-bottom:8px;text-align:center}
  .cx-bcard{background:var(--cx-panel);border:1px solid var(--cx-line);border-radius:8px;padding:8px;margin-bottom:7px;cursor:pointer;font-size:12px;position:relative}
  .cx-bcard:hover{border-color:var(--cx-accent)}
  .cx-bdel{position:absolute;top:4px;right:4px;width:18px;height:18px;line-height:1;border:none;background:transparent;color:var(--cx-muted);cursor:pointer;font-size:12px;border-radius:4px;padding:0}
  .cx-bdel:hover{background:var(--cx-panel2);color:var(--cx-danger)}
  .cx-lblsug{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}
  .cx-lblchip{font-size:11px;padding:3px 9px;border-radius:20px;background:var(--cx-panel2);border:1px dashed var(--cx-line);color:var(--cx-muted);cursor:pointer}
  .cx-lblchip:hover{border-style:solid;border-color:var(--cx-accent);color:var(--cx-txt)}
  .cx-bcard.cur{border-color:var(--cx-accent);box-shadow:0 0 0 1px var(--cx-accent) inset}
  .cx-bcard b{display:block;color:var(--cx-txt);font-size:12.5px;margin-bottom:3px;word-break:break-word}
  .cx-bmeta{color:var(--cx-muted);font-size:11px;margin-top:2px}
  .cx-chattitle{font-size:14px;font-weight:700;color:var(--cx-txt);margin-bottom:10px;word-break:break-word;padding-bottom:8px;border-bottom:1px solid var(--cx-line)}
  .cx-chattitle:empty{display:none}
  .cx-jump{cursor:pointer}
  .cx-acc{border:1px solid var(--cx-line);border-radius:10px;margin-bottom:8px}
  .cx-acch{background:var(--cx-panel2);padding:10px 12px;font-size:12.5px;font-weight:700;color:var(--cx-txt);cursor:pointer;display:flex;justify-content:space-between;align-items:center;user-select:none;gap:8px;position:sticky;top:0;z-index:3;border-radius:9px}
  .cx-acc.open .cx-acch{border-radius:9px 9px 0 0}
  .cx-acch:hover{color:var(--cx-accent)}
  .cx-accb{padding:12px;display:none}
  .cx-acc.open .cx-accb{display:block}
  .cx-accarrow::before{content:'▸';color:var(--cx-muted);font-size:11px}
  .cx-acc.open .cx-accarrow::before{content:'▾'}
  #cx-totop{position:absolute;right:16px;bottom:70px;width:40px;height:40px;border-radius:50%;background:var(--cx-accent);color:var(--cx-accent-ink);border:1px solid var(--cx-line);cursor:pointer;font-size:19px;font-weight:700;box-shadow:0 3px 12px rgba(0,0,0,.4);display:none;z-index:20;opacity:.92}
  #cx-totop:hover{opacity:1}
  #cx-totop.show{display:flex;align-items:center;justify-content:center}
  html.cx-top #cx-totop{display:none!important}
  `;
  document.documentElement.appendChild(style);

  let toastEl;
  function toast(m) { if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'cx-toast'; document.body.appendChild(toastEl); } toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(toastEl._t); toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2500); }

  // ---------- Burbuja + panel ----------
  const toggle = document.createElement('button');
  toggle.id = 'cx-toggle'; toggle.innerHTML = NMARK_HTML;
  document.body.appendChild(toggle);

  const panel = document.createElement('div');
  panel.id = 'cx-panel';
  panel.innerHTML = `
    <div id="cx-resizer" title="Arrastra para ajustar el ancho"></div>
    <button id="cx-hide" title="Ocultar el CRM">»</button>
    <button id="cx-totop" title="Ir arriba">↑</button>
    <div id="cx-head">
      <div class="brand">${NMARK_HTML}${LOGO}<span class="cx-ver" title="NUMMEROS CRM v${CX_VERSION}">v${CX_VERSION}</span></div>
      <div class="hbtns">
        <button id="cx-theme" title="Modo claro/oscuro"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z"/></svg></button>
        <button id="cx-layout" title="Cambiar a barra superior / lateral"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5 11 11l-2.5 4.5L13 13z"/></svg></button>
        <button id="cx-account" title="Mi cuenta / firma"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg></button>
        <button id="cx-pip" title="Modo flotante (siempre encima)"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6l-1 6 3 3H7l3-3z"/><path d="M12 15v6"/></svg></button>
        <button id="cx-close" title="Ocultar">×</button>
      </div>
    </div>

    <div id="cx-login">
      <div class="l-logo">${NMARK_HTML}${LOGO}</div>
      <h2 style="margin:8px 0 2px;font-size:15px;color:var(--cx-muted);font-weight:600">CRM · WhatsApp</h2>
      <p>Inicia sesión para trabajar. Tu administrador te da el correo y el PIN.</p>
      <input class="cx-input" id="cx-lemail" type="email" placeholder="correo@empresa.com" autocomplete="username">
      <input class="cx-input" id="cx-lpass" type="password" placeholder="PIN / contraseña" autocomplete="current-password">
      <div class="err" id="cx-lerr"></div>
      <button class="cx-btn" id="cx-lgo" style="width:100%">Entrar</button>
    </div>

    <div id="cx-tabs" style="display:none">
      <button data-t="notes" class="active"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg> Chat<span id="cx-rembadge" class="cx-badge"></span></button>
      <button data-t="board"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h6l2 2.5h10V19H3z"/></svg> Tablero</button>
      <button data-t="mine"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5h6V7H9zM9 11h6M9 15h4"/></svg> Míos<span id="cx-minebadge" class="cx-badge"></span></button>
    </div>
    <div id="cx-body" style="display:none">
      <div class="cx-sec" data-s="board">
        <p class="cx-h">Tablero de contactos</p>
        <div class="cx-row" style="margin-bottom:8px">
          <select class="cx-input" id="cx-board-estado" style="flex:1;margin-bottom:0">
            <option value="">Todos los estados</option>
            <option value="nuevo">Nuevo</option>
            <option value="proceso">En proceso</option>
            <option value="cerrado">Cerrado</option>
            <option value="__none">Sin estado</option>
          </select>
          <button class="cx-btn sec" id="cx-board-refresh" title="Actualizar"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4.5L20 16"/><path d="M20 20v-4h-4"/></svg></button>
        </div>
        <div id="cx-board"></div>
      </div>
      <div class="cx-sec" data-s="mine">
        <p class="cx-h">Mis chats asignados <span id="cx-minecount" style="color:var(--cx-green)"></span></p>
        <div id="cx-minelist"></div>
      </div>
      <div class="cx-sec" data-s="qr">
        <div class="cx-seg" id="cx-qrseg">
          <button data-v="all" class="on">Todas</button>
          <button data-v="fav"><svg class="cxi" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/></svg> Favoritos</button>
          <button data-v="freq"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1 .5-1.5 .5-1.5 1 1.5 1.5 3 1.5 4.5a4 4 0 0 1-8 0C8 12 11 10 12 3Z"/></svg> Frecuentes</button>
        </div>
        <input class="cx-input" id="cx-qrsearch" placeholder="Buscar respuesta…">
        <button class="cx-btn" id="cx-qrnew" style="width:100%;margin-bottom:9px">＋ Nueva respuesta</button>
        <div id="cx-qrcats" class="cx-cats"></div>
        <div id="cx-qrlist"></div>
      </div>
      <div class="cx-sec active" data-s="notes">
        <div id="cx-chattitle" class="cx-chattitle"></div>
        <div id="cx-wait" style="display:none;background:var(--cx-panel2);color:var(--cx-txt);border:1px solid var(--cx-line);border-radius:8px;padding:8px 11px;font-size:12px;margin-bottom:10px"></div>
        <div class="cx-acc open" data-acc="ficha">
          <div class="cx-acch"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/></svg> Ficha del cliente <span class="cx-accarrow"></span></div>
          <div class="cx-accb"><div id="cx-ficha"></div></div>
        </div>
        <div class="cx-acc open" data-acc="datos">
          <div class="cx-acch"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5h6V7H9zM9 11h6M9 15h4"/></svg> Datos del chat <span class="cx-accarrow"></span></div>
          <div class="cx-accb">
            <div class="cx-assign" id="cx-assign" style="display:none"></div>
            <div style="display:flex;gap:8px">
              <div style="flex:1;min-width:0">
                <p class="cx-h">Tipo <span id="cx-tipo-auto" style="color:var(--cx-muted);font-weight:400"></span></p>
                <select class="cx-input" id="cx-tipo" style="margin-bottom:0">
                  <option value="">— sin clasificar —</option>
                  <option value="cliente">Cliente (C)</option>
                  <option value="nc">No Cliente (N/C)</option>
                  <option value="ec">Ex Cliente (E/C)</option>
                  <option value="ln">Lista Negra (L/N)</option>
                </select>
              </div>
              <div style="flex:1;min-width:0">
                <p class="cx-h">Estado</p>
                <select class="cx-input" id="cx-status" style="margin-bottom:0">
                  <option value="">— sin estado —</option>
                  <option value="nuevo">Nuevo</option>
                  <option value="proceso">En proceso</option>
                  <option value="cerrado">Cerrado</option>
                </select>
              </div>
            </div>
            <p class="cx-h" style="margin-top:12px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg> Etiquetas</p>
            <div id="cx-taglist"></div>
            <div id="cx-lblsug" class="cx-lblsug"></div>
            <div class="cx-row">
              <input class="cx-input" id="cx-taginput" placeholder="Escribe o elige una etiqueta" list="cx-lbllist" style="flex:1;margin-bottom:0">
              <datalist id="cx-lbllist"></datalist>
              <button class="cx-btn" id="cx-tagadd">＋</button>
            </div>
            <p class="cx-h" style="margin-top:12px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/></svg> Notas</p>
            <textarea class="cx-ta" id="cx-notes" placeholder="Notas del contacto… se guardan solas." style="min-height:90px"></textarea>
            <button class="cx-btn sec" id="cx-notesclear" style="margin-top:2px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 4 10 12"/><path d="M5 20c0-3 1.5-5 4-6l4 4c-1 2.5-3 4-6 4z"/></svg> Vaciar notas</button>
          </div>
        </div>
        <div class="cx-acc" data-acc="qr"><div class="cx-acch"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg> Respuestas rápidas <span class="cx-accarrow"></span></div><div class="cx-accb" id="cx-acc-qr"></div></div>
        <div class="cx-acc" data-acc="tar"><div class="cx-acch"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg> Tarifas y precios <span class="cx-accarrow"></span></div><div class="cx-accb" id="cx-acc-tar"></div></div>
        <div class="cx-acc" data-acc="ai"><div class="cx-acch"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="8" width="14" height="10" rx="2.5"/><path d="M12 4v4M9 13h.01M15 13h.01M3 12v2M21 12v2"/></svg> Asistente de IA <span class="cx-accarrow"></span></div><div class="cx-accb" id="cx-acc-ai"></div></div>
        <div class="cx-acc" data-acc="rem"><div class="cx-acch"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 1.5M5 4 3 6M19 4l2 2"/></svg> Recordatorio <span class="cx-accarrow"></span></div><div class="cx-accb" id="cx-acc-rem"></div></div>
      </div>
      <div class="cx-sec" data-s="ai">
        <div class="cx-ai-tools">
          <button data-ai="ask"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.2 2.4c-.8.3-1.2.9-1.2 1.8M12 17h.01"/></svg> Preguntar a la IA</button>
          <button data-ai="agent"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="8" width="14" height="10" rx="2.5"/><path d="M12 4v4M9 13h.01M15 13h.01M3 12v2M21 12v2"/></svg> Preguntar al Agente</button>
          <button data-ai="improve"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M14 5l5 5-9 9H5v-5z"/></svg> Mejorar mi mensaje</button>
          <button data-ai="translate"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/></svg> Traducir</button>
        </div>
        <textarea class="cx-ta" id="cx-aiin" placeholder="Escribe o dictá tu consulta o borrador. Ej: ¿Qué formulario es para el IVA? / ¿Cómo redacto…?"></textarea>
        <div class="cx-row" style="margin:-3px 0 4px"><button class="cx-btn sec" id="cx-aimic" title="Dictar por voz"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> Dictar</button></div>
        <div class="cx-out" id="cx-aiout">La ayuda de la IA aparecerá aquí. Tú revisas y envías.</div>
        <div class="cx-row">
          <button class="cx-btn" id="cx-aiinsert">Insertar en el chat</button>
          <button class="cx-btn sec" id="cx-aicopy">Copiar</button>
          <button class="cx-btn sec" id="cx-aisave" title="Guardar esta respuesta de la IA como respuesta rápida"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7M8 20v-6h8v6"/></svg> Guardar resp.</button>
          <button class="cx-btn sec" id="cx-aiclear" title="Borrar el texto y la respuesta"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg> Limpiar</button>
        </div>
      </div>
      <div class="cx-sec" data-s="rem">
        <p class="cx-h">Nuevo recordatorio</p>
        <textarea class="cx-ta" id="cx-remtext" placeholder="Ej: Llamar al cliente Pérez a las 3pm" style="min-height:60px"></textarea>
        <div style="display:flex;gap:8px">
          <input class="cx-input" id="cx-remdate" type="date" style="flex:1">
          <input class="cx-input" id="cx-remtime" type="time" style="flex:1">
        </div>
        <button class="cx-btn" id="cx-remadd" style="width:100%">Agregar recordatorio</button>
        <p class="cx-h" style="margin-top:16px">Próximos recordatorios</p>
        <div id="cx-remlist"></div>
      </div>
      <div class="cx-sec" data-s="tar">
        <p class="cx-h">Servicios y precios de CONTAX</p>
        <p style="font-size:11.5px;color:var(--cx-muted);margin:-4px 0 8px">Se administran en el Panel → Tarifas. Toca un servicio para insertar su precio en el chat.</p>
        <input class="cx-input" id="cx-tarsearch" placeholder="Buscar servicio o precio…">
        <div id="cx-tarcats" class="cx-cats"></div>
        <button class="cx-btn sec" id="cx-tarrefresh" style="width:100%;margin-bottom:9px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4.5L20 16"/><path d="M20 20v-4h-4"/></svg> Actualizar lista</button>
        <div id="cx-tarlist"></div>
      </div>
    </div>`;
  document.body.appendChild(panel);
  const $ = (s) => panel.querySelector(s);

  // Embeber Respuestas / IA / Recordatorio dentro de la pestaña <svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg> Chat (mismos nodos = mismas funciones)
  ['qr', 'tar', 'ai', 'rem'].forEach(k => {
    const sec = panel.querySelector(`.cx-sec[data-s="${k}"]`);
    const body = panel.querySelector(`#cx-acc-${k}`);
    if (sec && body) { while (sec.firstChild) body.appendChild(sec.firstChild); sec.remove(); }
  });
  // Acordeón: abrir/cerrar secciones de la pestaña Chat
  panel.querySelectorAll('.cx-acch').forEach(h => h.onclick = () => {
    const acc = h.parentElement; const wasOpen = acc.classList.contains('open');
    acc.classList.toggle('open');
    if (!wasOpen && acc.dataset.acc === 'rem') loadReminders();
    if (!wasOpen && acc.dataset.acc === 'tar') renderTarifas();
  });
  // Botón "ir arriba"
  const totop = $('#cx-totop'), body0 = $('#cx-body');
  if (body0 && totop) {
    const upd = () => totop.classList.toggle('show', body0.scrollTop > 50);
    body0.addEventListener('scroll', upd, { passive: true });
    totop.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); try { body0.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) {} body0.scrollTop = 0; });
    setInterval(upd, 800); // por si el contenido cambia de alto sin evento de scroll
  }

  // ---------- Abrir / cerrar / layout ----------
  function pushClass() { document.documentElement.classList.toggle('cx-split', state.layout === 'side'); document.documentElement.classList.toggle('cx-top', state.layout === 'top'); }
  let pipWin = null;
  function openPanel() { panel.classList.add('open'); toggle.style.display = 'none'; pushClass(); if (state.team) refreshChat(); else showLogin(); }
  function closePanel() { if (pipWin) { try { pipWin.close(); } catch (e) {} return; } panel.classList.remove('open'); document.documentElement.classList.remove('cx-split', 'cx-top'); toggle.style.display = ''; $('#cx-body').classList.remove('pop'); }
  async function openPip() {
    if (pipWin) { try { pipWin.focus(); } catch (e) {} return; }
    if (!('documentPictureInPicture' in window)) { toast('El modo flotante necesita Chrome/Edge actualizado.'); return; }
    let w;
    try { w = await documentPictureInPicture.requestWindow({ width: 400, height: 660 }); }
    catch (e) { toast('No se pudo abrir el flotante.'); return; }
    pipWin = w;
    const st = w.document.createElement('style');
    st.textContent = style.textContent + `
      html,body{margin:0;height:100%;overflow:hidden}
      #cx-panel.cx-inpip{position:static!important;width:100%!important;height:100vh!important;transform:none!important;box-shadow:none!important;border-left:none!important;pointer-events:auto!important}
      #cx-resizer,#cx-hide,#cx-totop{display:none!important}`;
    w.document.head.appendChild(st);
    w.document.documentElement.className = document.documentElement.classList.contains('cx-theme-dark') ? 'cx-theme-dark' : '';
    document.documentElement.classList.remove('cx-split', 'cx-top');
    panel.classList.add('open', 'cx-inpip');
    toggle.style.display = '';
    w.document.body.appendChild(panel);
    if (state.team) refreshChat();
    w.addEventListener('pagehide', () => {
      pipWin = null;
      panel.classList.remove('cx-inpip', 'open');
      document.body.appendChild(panel);
      document.documentElement.classList.remove('cx-split', 'cx-top');
      toggle.style.display = '';
    });
  }
  toggle.onclick = openPanel;
  $('#cx-close').onclick = closePanel;
  $('#cx-hide').onclick = closePanel;
  $('#cx-layout').onclick = async () => { state.layout = state.layout === 'side' ? 'top' : 'side'; await store.set({ layout: state.layout }); document.documentElement.classList.remove('cx-split', 'cx-top'); if (panel.classList.contains('open')) pushClass(); $('#cx-body').classList.remove('pop'); toast(state.layout === 'top' ? 'Barra superior' : 'Panel lateral'); };
  $('#cx-pip').onclick = openPip;
  $('#cx-theme').onclick = async () => { const dark = !document.documentElement.classList.contains('cx-theme-dark'); document.documentElement.classList.toggle('cx-theme-dark', dark); if (pipWin) pipWin.document.documentElement.className = dark ? 'cx-theme-dark' : ''; $('#cx-theme').innerHTML = dark ? CX_SUN : CX_MOON; await store.set({ theme: dark ? 'dark' : 'light' }); };

  // ancho
  let curW = 360; function setWidth(w) { curW = w; document.documentElement.style.setProperty('--cx-w', w + 'px'); }
  const resizer = $('#cx-resizer'); let resizing = false;
  resizer.addEventListener('pointerdown', e => { resizing = true; resizer.setPointerCapture(e.pointerId); document.body.style.userSelect = 'none'; });
  window.addEventListener('pointermove', e => { if (!resizing) return; const maxW = Math.min(1400, Math.round(window.innerWidth * 0.8)); setWidth(Math.min(maxW, Math.max(300, window.innerWidth - e.clientX))); });
  window.addEventListener('pointerup', () => { if (resizing) { resizing = false; document.body.style.userSelect = ''; store.set({ panelWidth: curW }); } });

  // tabs (comportan distinto en barra superior)
  panel.querySelectorAll('#cx-tabs button').forEach(b => b.onclick = () => {
    const already = b.classList.contains('active');
    panel.querySelectorAll('#cx-tabs button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    panel.querySelectorAll('.cx-sec').forEach(s => s.classList.toggle('active', s.dataset.s === b.dataset.t));
    if (b.dataset.t === 'mine') loadMine();
    if (b.dataset.t === 'board') renderBoard();
    if (state.layout === 'top') { const body = $('#cx-body'); if (already && body.classList.contains('pop')) body.classList.remove('pop'); else body.classList.add('pop'); }
  });
  // Accesos rápidos desde la pestaña principal (saltan a otra pestaña)
  panel.querySelectorAll('.cx-jump').forEach(b => b.onclick = () => { const t = panel.querySelector(`#cx-tabs button[data-t="${b.dataset.go}"]`); if (t) t.click(); });

  // ============================================================
  //  LOGIN / CUENTA
  // ============================================================
  function showLogin() { $('#cx-login').classList.add('show'); $('#cx-tabs').style.display = 'none'; $('#cx-body').style.display = 'none'; $('#cx-account').style.display = 'none'; }
  function showApp() { $('#cx-login').classList.remove('show'); $('#cx-login').style.display = 'none'; $('#cx-tabs').style.display = ''; $('#cx-body').style.display = ''; $('#cx-account').style.display = ''; }
  $('#cx-lgo').onclick = async () => {
    const email = $('#cx-lemail').value.trim(), pass = $('#cx-lpass').value, err = $('#cx-lerr');
    if (!email || !pass) { err.textContent = 'Completa correo y PIN.'; return; }
    err.innerHTML = '<span class="cx-spin"></span> Entrando…';
    const r = await bg({ type: 'login', email, password: pass });
    if (!r || r.error) { err.textContent = (r && r.error) || 'No se pudo iniciar sesión.'; return; }
    err.textContent = ''; await refreshAuth(); showApp(); renderQuick(); refreshChat(); toast('¡Bienvenido, ' + (state.profile.name || '') + '! ✓');
  };
  $('#cx-lpass').addEventListener('keydown', e => { if (e.key === 'Enter') $('#cx-lgo').click(); });

  async function refreshAuth() { const r = await bg({ type: 'me' }); state.team = !!(r && r.loggedIn); state.profile = (r && r.profile) || null; if (state.team) { showApp(); startHeartbeat(); loadTeamMeta(); loadMine(); loadReminders(); } }
  async function loadTeamMeta() {
    try { const m = await bg({ type: 'appMeta' }); state.company = (m && m.company) || ''; state.teamLabels = (m && m.labels) || []; } catch (e) {}
    try { const u = await bg({ type: 'usersList' }); state.users = (u && u.users) || []; } catch (e) {}
  }

  $('#cx-account').onclick = () => {
    if (!state.profile) return;
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal">
      <h3><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg> ${esc(state.profile.name || state.profile.email)} · ${esc(state.profile.role)}</h3>
      <p class="cx-h">Tu nombre para la firma</p>
      <textarea class="cx-ta" id="cx-sigtext" placeholder="Ej: Juan Pérez">${esc(state.profile.signature || state.profile.name || '')}</textarea>
      <p class="cx-note" style="margin:-2px 0 8px">Se agregará al mensaje, dos renglones abajo, como: <b>Fuiste atendido por: ${esc(state.profile.signature || state.profile.name || 'tu nombre')}</b></p>
      ${state.profile.role === 'admin' ? `<p class="cx-h" style="margin-top:12px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg> Etiquetas del equipo (una por línea)</p>
      <textarea class="cx-ta" id="cx-lblmgr" placeholder="TRAMITES&#10;DECLARACION&#10;FACTURA&#10;PAGO" style="min-height:90px">${esc((state.teamLabels || []).join('\n'))}</textarea>
      <p class="cx-note" style="margin:-2px 0 8px">Estas etiquetas aparecen para <b>todo el equipo</b> como sugerencias, para que todos usen las mismas.</p>` : ''}
      <div class="mrow">
        <button class="cx-btn sec" id="cx-logout">Cerrar sesión</button>
        <button class="cx-btn sec" id="cx-mcancel">Cerrar</button>
        <button class="cx-btn" id="cx-sigsave">Guardar</button>
      </div>
    </div>`;
    document.body.appendChild(bgd);
    const close = () => bgd.remove();
    bgd.querySelector('#cx-mcancel').onclick = close;
    bgd.onclick = e => { if (e.target === bgd) close(); };
    bgd.querySelector('#cx-sigsave').onclick = async () => {
      const sig = bgd.querySelector('#cx-sigtext').value.trim();
      state.appendSig = true; await store.set({ appendSig: true });
      const r = await bg({ type: 'saveSignature', signature: sig });
      if (r && r.error) { toast(r.error); return; }
      state.profile.signature = sig;
      const lblEl = bgd.querySelector('#cx-lblmgr');
      if (lblEl) {
        const labels = lblEl.value.split('\n').map(s => s.trim()).filter(Boolean);
        const lr = await bg({ type: 'saveLabels', labels });
        if (lr && lr.labels) state.teamLabels = lr.labels;
      }
      toast('Guardado ✓'); close();
    };
    bgd.querySelector('#cx-logout').onclick = async () => { await bg({ type: 'logout' }); state.team = false; state.profile = null; close(); showLogin(); toast('Sesión cerrada'); };
  };

  // heartbeat de presencia
  let hbTimer = null;
  function startHeartbeat() { if (hbTimer) return; bg({ type: 'heartbeat' }); hbTimer = setInterval(() => { if (state.team) { bg({ type: 'heartbeat' }); } }, 180000); }

  // ============================================================
  //  RESPUESTAS RÁPIDAS
  // ============================================================
  let qrSearch = '', qrCat = '', editingId = null, editingNro = '';
  let tarSearch = '', tarCat = '';
  async function renderQuick() {
    if (!state.team) return;
    const items = await qrAll();
    items.sort((a, b) => (a.category || 'General').localeCompare(b.category || 'General') || (Number(a.nro) || 9999) - (Number(b.nro) || 9999) || (a.title || '').localeCompare(b.title || ''));
    const cats = [...new Set(items.map(q => (q.category || 'General')))];
    $('#cx-qrcats').innerHTML = `<span class="chip ${qrCat === '' ? 'active' : ''}" data-c="">Todas</span>` + cats.map(c => { const on = qrCat === c; return `<span class="chip ${on ? 'active' : ''}" data-c="${esc(c)}">${esc(c)}</span>`; }).join('');
    $('#cx-qrcats').querySelectorAll('.chip').forEach(ch => ch.onclick = () => { qrCat = ch.dataset.c; renderQuick(); });
    // segmento activo
    $('#cx-qrseg').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === state.qrView));
    const term = qrSearch.toLowerCase(); const box = $('#cx-qrlist');
    let filtered = items.filter(q => {
      if (state.qrView === 'fav' && !state.favs.includes(q.id)) return false;
      if (qrCat && (q.category || 'General') !== qrCat) return false;
      if (term && !(`${q.title} ${q.text} ${q.category || ''}`.toLowerCase().includes(term))) return false;
      return true;
    });
    if (state.qrView === 'freq') { filtered = filtered.filter(q => (state.usage[q.id] || 0) > 0).sort((a, b) => (state.usage[b.id] || 0) - (state.usage[a.id] || 0)).slice(0, 15); }
    if (!filtered.length) {
      box.innerHTML = `<div class="cx-empty">${state.qrView === 'fav' ? 'No tienes favoritos. Marca la <svg class="cxi" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/></svg> en una respuesta.' : state.qrView === 'freq' ? 'Aún no hay frecuentes; se llenan al usar respuestas.' : 'Sin resultados.'}</div>`;
      return;
    }
    box.innerHTML = '';
    filtered.forEach(q => {
      const fav = state.favs.includes(q.id);
      const d = document.createElement('div'); d.className = 'cx-qr cx-qrclick'; d.style.borderLeft = `4px solid var(--cx-line)`;
      const thumb = q.image ? `<img class="cx-qrimg" src="${q.image}" title="Copiar imagen (pégala en el chat)">` : '';
      d.innerHTML = `<span class="cat">${esc(q.category || 'General')}</span>
        <div class="cx-qrmain"><b>${esc(q.title)}</b><div class="qtext">${q.text ? esc(q.text) : (q.image ? '<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l5-5 4 3 2-2 4 4"/></svg> Solo imagen — toca para copiar' : '')}</div>${thumb}</div>
        <div class="qacts">
          <button class="qacts-btn ins" title="Insertar en el chat"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6"/></svg></button>
          ${q.image ? '<button class="qacts-btn img" title="Copiar imagen para pegar"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l5-5 4 3 2-2 4 4"/></svg></button>' : ''}
          <button class="qacts-btn view" title="Ver completa"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg></button>
          ${q.text ? '<button class="qacts-btn aivar" title="Mejorar con IA antes de enviar (otra redacción)"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/></svg></button>' : ''}
          <button class="qacts-btn star" title="Favorito">${fav ? '<svg class="cxi" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/></svg>' : '<svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/></svg>'}</button>
          <button class="qacts-btn edit" title="Editar" style="margin-left:auto"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M14 5l5 5-9 9H5v-5z"/></svg></button>
          <button class="qacts-btn del" title="Borrar"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button>
        </div>`;
      // Tocar cualquier parte de la tarjeta inserta la respuesta (menos los botones o la imagen)
      d.onclick = (e) => { if (e.target.closest('.qacts') || e.target.classList.contains('cx-qrimg')) return; doInsert(q); };
      d.querySelector('.ins').onclick = (e) => { e.stopPropagation(); doInsert(q); };
      const imgBtn = d.querySelector('.img'); if (imgBtn) imgBtn.onclick = (e) => { e.stopPropagation(); copyImage(q.image); };
      const imgEl = d.querySelector('.cx-qrimg'); if (imgEl) imgEl.onclick = (e) => { e.stopPropagation(); copyImage(q.image); };
      d.querySelector('.view').onclick = (e) => { e.stopPropagation(); showQrView(q); };
      const aiBtn = d.querySelector('.aivar'); if (aiBtn) aiBtn.onclick = (e) => { e.stopPropagation(); openQrAI(q); };
      d.querySelector('.star').onclick = (e) => { e.stopPropagation(); toggleFav(q.id); };
      d.querySelector('.edit').onclick = (e) => { e.stopPropagation(); openQrEditor(q); };
      d.querySelector('.del').onclick = (e) => { e.stopPropagation(); confirmModal(`¿Eliminar la respuesta "${q.title}"? Esta acción no se puede deshacer.`, async () => { await qrDelItem(q); renderQuick(); toast('Respuesta eliminada'); }); };
      box.appendChild(d);
    });
  }
  async function toggleFav(id) { const i = state.favs.indexOf(id); if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id); await store.set({ favorites: state.favs }); renderQuick(); }
  async function incUsage(id) { state.usage[id] = (state.usage[id] || 0) + 1; await store.set({ usage: state.usage }); }
  function doInsert(q) {
    const text = typeof q === 'string' ? q : (q.text || '');
    // Respuesta solo-imagen: al tocarla, copiamos la imagen para pegar
    if (!text && q && q.image) { copyImage(q.image); if (q.id) incUsage(q.id); return; }
    const ok = insertText(withSig(applyVars(text)), false);
    if (q && q.id) incUsage(q.id);
    toast(ok ? 'Insertado ✓ (revisa y envía tú)' : 'Copiado (pégalo con Cmd+V)');
  }

  // ---------- Tarifas y precios (solo lectura; se administran en el Panel) ----------
  function tarPrecio(t) {
    if (t.precio != null && t.precio !== '') { const n = Number(t.precio); return 'Bs ' + (isNaN(n) ? t.precio : n.toLocaleString('es-BO')); }
    return t.precioTexto || 'consultar';
  }
  function tarMsg(t) {
    let m = '*' + (t.nombre || 'Servicio') + '*';
    m += '\n💵 Precio: ' + tarPrecio(t);
    if (t.plazo) m += '\n🕒 Plazo: ' + t.plazo;
    if (t.descripcion) m += '\n\n' + t.descripcion;
    return m;
  }
  function doInsertTar(t) {
    const ok = insertText(applyVars(tarMsg(t)), false);
    toast(ok ? 'Precio insertado ✓ (revisa y envía tú)' : 'Copiado (pégalo con Cmd+V)');
  }
  async function renderTarifas(force) {
    if (!state.team) return;
    const box = $('#cx-tarlist'); if (!box) return;
    if (force || !state.tarCache.length) box.innerHTML = '<div class="cx-empty">Cargando tarifas…</div>';
    await tarAll(force);
    paintTarifas();
  }
  function paintTarifas() {
    const box = $('#cx-tarlist'); if (!box) return;
    const items = (state.tarCache || []).slice();
    const cats = [...new Set(items.map(t => (t.categoria || 'General')))];
    const catBox = $('#cx-tarcats');
    if (catBox) {
      catBox.innerHTML = `<span class="chip ${tarCat === '' ? 'active' : ''}" data-c="">Todas</span>` + cats.map(c => `<span class="chip ${tarCat === c ? 'active' : ''}" data-c="${esc(c)}">${esc(c)}</span>`).join('');
      catBox.querySelectorAll('.chip').forEach(ch => ch.onclick = () => { tarCat = ch.dataset.c; paintTarifas(); });
    }
    const term = tarSearch.toLowerCase();
    const filtered = items.filter(t => {
      if (tarCat && (t.categoria || 'General') !== tarCat) return false;
      if (term && !(`${t.nombre || ''} ${t.categoria || ''} ${t.descripcion || ''} ${tarPrecio(t)}`.toLowerCase().includes(term))) return false;
      return true;
    });
    if (!filtered.length) { box.innerHTML = `<div class="cx-empty">${items.length ? 'Sin resultados.' : 'No hay servicios cargados todavía. Agrégalos en el Panel → Tarifas.'}</div>`; return; }
    box.innerHTML = '';
    filtered.forEach(t => {
      const d = document.createElement('div'); d.className = 'cx-qr cx-qrclick'; d.style.borderLeft = '4px solid var(--cx-green)';
      d.innerHTML = `<span class="cat">${esc(t.categoria || 'General')}</span>
        <div class="cx-qrmain"><b>${esc(t.nombre || 'Servicio')}</b><div class="qtext" style="color:var(--cx-green);font-weight:600">${esc(tarPrecio(t))}${t.plazo ? ` · <span style="color:var(--cx-muted);font-weight:400">${esc(t.plazo)}</span>` : ''}</div></div>
        <div class="qacts">
          <button class="qacts-btn ins" title="Insertar precio en el chat"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6"/></svg></button>
          <button class="qacts-btn view" title="Ver detalle"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg></button>
          <button class="qacts-btn copy" title="Copiar" style="margin-left:auto"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button>
        </div>`;
      d.onclick = (e) => { if (e.target.closest('.qacts')) return; doInsertTar(t); };
      d.querySelector('.ins').onclick = (e) => { e.stopPropagation(); doInsertTar(t); };
      d.querySelector('.view').onclick = (e) => { e.stopPropagation(); showTarView(t); };
      d.querySelector('.copy').onclick = (e) => { e.stopPropagation(); try { navigator.clipboard.writeText(tarMsg(t)); toast('Copiado ✓'); } catch (x) { toast('No se pudo copiar'); } };
      box.appendChild(d);
    });
  }
  function showTarView(t) {
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal" style="width:360px">
      <h3><span class="cat" style="position:static;padding:2px 9px;border-radius:20px;font-size:11px;vertical-align:2px">${esc(t.categoria || 'General')}</span> ${esc(t.nombre || 'Servicio')}</h3>
      <div style="font-size:18px;font-weight:700;color:var(--cx-green);margin:2px 0 8px">${esc(tarPrecio(t))}</div>
      ${t.plazo ? `<p style="margin:0 0 6px;font-size:13px"><b>Plazo:</b> ${esc(t.plazo)}</p>` : ''}
      ${t.descripcion ? `<div class="cx-viewbox">${esc(t.descripcion)}</div>` : ''}
      <div class="mrow"><button class="cx-btn sec" id="cx-tvclose">Cerrar</button><button class="cx-btn" id="cx-tvins"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6"/></svg> Insertar</button></div>
    </div>`;
    document.body.appendChild(bgd);
    const close = () => bgd.remove();
    bgd.onclick = e => { if (e.target === bgd) close(); };
    bgd.querySelector('#cx-tvclose').onclick = close;
    bgd.querySelector('#cx-tvins').onclick = () => { doInsertTar(t); close(); };
  }

  // ---------- Leer comprobante de pago (IA Vision) ----------
  function cxCompressImg(file, cb) {
    const rd = new FileReader();
    rd.onload = () => {
      const img = new Image();
      img.onload = () => {
        const render = (maxDim, q) => {
          const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
          const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(img.width * sc)); cv.height = Math.max(1, Math.round(img.height * sc));
          const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(img, 0, 0, cv.width, cv.height);
          return cv.toDataURL('image/jpeg', q);
        };
        let dim = 1400, q = 0.85, out = render(dim, q); const kbOf = s => s.length * 0.75 / 1024;
        while (kbOf(out) > 900 && (q > 0.45 || dim > 800)) { if (q > 0.5) q -= 0.1; else { dim = Math.round(dim * 0.85); q = 0.7; } out = render(dim, q); }
        cb(out);
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  }
  let compImg = '';
  function renderComprobante() {
    const box = $('#cx-comp'); if (!box) return;
    box.innerHTML = `
      <p style="font-size:12px;color:var(--cx-muted);margin:0 0 8px">Sube o pega la captura del comprobante y la IA extrae banco, importe, depositante y destino (para verificar que el pago sea para ti y ayudar a la conciliación).</p>
      <div class="cx-row"><button class="cx-btn sec" id="cx-comp-pick"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l5-5 4 3 2-2 4 4"/></svg> Elegir imagen</button>
      <button class="cx-btn sec" id="cx-comp-paste" title="Pegar desde el portapapeles">Pegar</button></div>
      <input type="file" id="cx-comp-file" accept="image/*" style="display:none">
      <img id="cx-comp-prev" style="display:none;max-width:100%;border:1px solid var(--cx-line);border-radius:8px;margin-top:8px">
      <button class="cx-btn" id="cx-comp-read" style="width:100%;margin-top:8px;display:none">Leer comprobante con IA</button>
      <div id="cx-comp-out" style="margin-top:8px"></div>`;
    const prev = $('#cx-comp-prev'), readBtn = $('#cx-comp-read');
    const setImg = (data) => { compImg = data; prev.src = data; prev.style.display = ''; readBtn.style.display = ''; $('#cx-comp-out').innerHTML = ''; };
    $('#cx-comp-pick').onclick = () => $('#cx-comp-file').click();
    $('#cx-comp-file').onchange = () => { const f = $('#cx-comp-file').files[0]; if (f) cxCompressImg(f, setImg); };
    $('#cx-comp-paste').onclick = async () => {
      try {
        const items = await navigator.clipboard.read();
        for (const it of items) { const type = it.types.find(t => t.startsWith('image/')); if (type) { const blob = await it.getType(type); cxCompressImg(blob, setImg); return; } }
        toast('No hay imagen en el portapapeles');
      } catch (e) { toast('Copia la imagen y toca Pegar'); }
    };
    readBtn.onclick = async () => {
      if (!compImg) return;
      const out = $('#cx-comp-out'); out.innerHTML = '<div class="cx-out"><span class="cx-spin"></span> Leyendo…</div>';
      readBtn.disabled = true;
      const r = await bg({ type: 'ocrComprobante', image: compImg });
      readBtn.disabled = false;
      if (!r || r.error) { out.innerHTML = `<div class="cx-out" style="color:var(--cx-danger)">${esc((r && r.error) || 'No se pudo leer.')}</div>`; return; }
      const d = r.data || {};
      const row = (l, v) => v ? `<div style="display:flex;gap:8px;padding:2px 0;font-size:12.5px"><span style="color:var(--cx-muted);flex:0 0 96px">${l}</span><span style="flex:1;font-weight:600">${esc(v)}</span></div>` : '';
      const dest = (d.destino || '') + ' ' + (d.cuentaDestino || '');
      const paraContax = /contax|milthagor|69021969|550276028/i.test(dest);
      out.innerHTML = `<div style="background:var(--cx-panel2);border:1px solid var(--cx-line);border-radius:8px;padding:10px 12px">
        ${row('Banco', d.banco)}${row('Importe', (d.importe ? (d.moneda ? d.moneda + ' ' : 'Bs ') + d.importe : ''))}${row('Depositante', d.depositante)}${row('Cta. origen', d.cuentaOrigen)}${row('Destino', d.destino)}${row('Cta. destino', d.cuentaDestino)}${row('Fecha', [d.fecha, d.hora].filter(Boolean).join(' '))}${row('N° operación', d.nroOperacion)}${d.observacion ? row('Glosa', d.observacion) : ''}
        <div style="margin-top:8px;font-size:12px;font-weight:700;color:${paraContax ? 'var(--cx-green)' : 'var(--cx-danger)'}">${paraContax ? '✓ El destino parece ser CONTAX' : '⚠ Verifica el DESTINO: no se detecta que sea CONTAX/MILTHAGOR'}</div>
      </div>
      <div class="cx-row" style="margin-top:6px"><button class="cx-btn sec" id="cx-comp-copy" style="flex:1">Copiar datos</button></div>`;
      $('#cx-comp-copy').onclick = () => {
        const txt = `Comprobante:\nBanco: ${d.banco || '—'}\nImporte: ${d.importe || '—'}\nDepositante: ${d.depositante || '—'}\nDestino: ${d.destino || '—'}\nFecha: ${d.fecha || '—'}\nN° operación: ${d.nroOperacion || '—'}`;
        try { navigator.clipboard.writeText(txt); toast('Copiado ✓'); } catch (e) { toast('No se pudo copiar'); }
      };
    };
  }

  // ---------- Ficha del cliente (cruce con BDCONTAX) ----------
  function cxMoney(v) { const n = Number(v); return 'Bs ' + (isNaN(n) ? (v != null ? v : '0') : n.toLocaleString('es-BO')); }
  function cliDigits(s) { return String(s == null ? '' : s).replace(/\D/g, ''); }
  function cliNorm(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function cliStripPrefix(t) { if (/\s[-–]\s/.test(t)) { const p = t.split(/\s[-–]\s/); t = p[p.length - 1].trim(); } return t; }
  function matchCliente(title, list) {
    if (!title || !list.length) return null;
    const nameN = cliNorm(cliStripPrefix(title));
    const dig = cliDigits(title);
    if (dig.length >= 7) { const tail = dig.slice(-8); const byPhone = list.find(c => { const cd = cliDigits(c.telefono); return cd && cd.slice(-8) === tail; }); if (byPhone) return byPhone; }
    if (nameN) { let m = list.find(c => cliNorm(c.nombre) === nameN); if (m) return m; }
    if (nameN.length >= 4) { let m = list.find(c => { const cn = cliNorm(c.nombre); return cn && (cn.includes(nameN) || nameN.includes(cn)); }); if (m) return m; }
    return null;
  }
  function estadoColor(est) {
    const e = cliNorm(est);
    if (!e) return 'var(--cx-muted)';
    if (e.includes('activo') && !e.includes('inactiv')) return 'var(--cx-green)';
    if (e.includes('negra')) return 'var(--cx-txt)';
    return 'var(--cx-danger)';
  }
  const AVISO_TIPO = { declaracion: 'Declaración', tramite: 'Trámite', eeff: 'EEFF' };
  const ESTADOS_CLI = ['ACTIVO', 'CLIENTE INACTIVO', 'INACTIVO SOLICITADO', 'LISTA NEGRA', 'SUSCRIPCIÓN FACTURACIÓN', 'SUSCRIPCIÓN INACTIVA'];
  async function renderFicha(title) {
    const box = $('#cx-ficha'); if (!box) return;
    if (!title) { box.innerHTML = '<div class="cx-empty">Abre un chat para ver la ficha del cliente.</div>'; return; }
    box.innerHTML = '<div class="cx-empty"><span class="cx-spin"></span> Buscando en la base de datos…</div>';
    const list = await cliAll();
    const reqTitle = title;
    const cli = matchCliente(title, list);
    if (getChatTitle() !== reqTitle) return; // el usuario cambió de chat
    if (!cli) {
      box.innerHTML = `<div class="cx-empty">No se encontró <b>${esc(cliStripPrefix(title))}</b> en la base de datos de clientes (BDCONTAX).<br><span style="font-size:11px">Verifica el nombre o el número, o recarga la lista.</span></div>
        <div class="cx-row" style="margin-top:8px"><button class="cx-btn sec" id="cx-ficha-reload" style="flex:1"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4.5L20 16"/><path d="M20 20v-4h-4"/></svg> Recargar</button><button class="cx-btn" id="cx-ficha-pago" style="flex:1">Registrar pago</button></div>`;
      $('#cx-ficha-reload').onclick = async () => { box.innerHTML = '<div class="cx-empty"><span class="cx-spin"></span> Recargando…</div>'; await cliAll(true); renderFicha(getChatTitle()); };
      $('#cx-ficha-pago').onclick = () => openPagoModal(null, title);
      return;
    }
    const row = (lbl, val) => val ? `<div style="display:flex;gap:8px;padding:3px 0;font-size:12.5px"><span style="color:var(--cx-muted);flex:0 0 96px">${lbl}</span><span style="flex:1;min-width:0;word-break:break-word">${esc(val)}</span></div>` : '';
    const estado = cli.estadoUsuario || '';
    const estOpts = ESTADOS_CLI.slice();
    if (estado && !estOpts.includes(estado)) estOpts.unshift(estado);
    let html = `<div style="background:var(--cx-panel);border:1px solid var(--cx-line);border-radius:10px;padding:10px 12px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <b style="font-size:14px">${esc(cli.nombre || '—')}</b>
      </div>
      <div style="margin:6px 0 2px;display:flex;align-items:center;gap:6px">
        <span style="width:9px;height:9px;border-radius:50%;background:${estadoColor(estado)};flex:0 0 auto" title="Estado actual"></span>
        <select class="cx-input" id="cx-ficha-estado" style="margin-bottom:0;flex:1;font-weight:600;color:${estadoColor(estado)}">${estOpts.map(e => `<option ${e === estado ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select>
      </div>
      ${row('Código', cli.codigoId)}
      ${row('NIT', cli.nit)}
      ${row('Teléfono', cli.telefono)}
      ${row('Correo', cli.correo)}
      ${row('Tipo contrib.', cli.tipoContribuyente)}
      ${row('Actividad', cli.actividadPrincipal)}
      ${row('Costo mens.', cli.costoMensual ? cxMoney(cli.costoMensual) : '')}
      ${row('Matrícula', cli.estadoMatricula)}
      ${cli.comentarios ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--cx-line);font-size:12px;color:var(--cx-muted)">${esc(cli.comentarios)}</div>` : ''}
      ${cli.fileUrl ? `<a href="${esc(cli.fileUrl)}" target="_blank" class="cx-btn sec" style="display:block;text-align:center;margin-top:8px;text-decoration:none">📁 Abrir carpeta del cliente</a>` : ''}
    </div>
    <div class="cx-row" style="margin-top:8px">
      <button class="cx-btn sec" id="cx-ficha-ins" style="flex:1" title="Insertar un saludo con el nombre del cliente"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6"/></svg> Saludar</button>
      <button class="cx-btn" id="cx-ficha-pago" style="flex:1"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg> Registrar pago</button>
    </div>
    <div id="cx-ficha-avisos" style="margin-top:8px"></div>`;
    box.innerHTML = html;
    $('#cx-ficha-ins').onclick = () => { const nom = (cli.nombre || '').split(/\s+/)[0] || ''; insertText(applyVars('Estimado/a ' + nom + ', '), false); toast('Insertado ✓'); };
    $('#cx-ficha-pago').onclick = () => openPagoModal(cli, title);
    const estSel = $('#cx-ficha-estado');
    if (estSel) estSel.onchange = async () => {
      const nuevo = estSel.value, anterior = cli.estadoUsuario || '';
      if (nuevo === anterior) return;
      estSel.disabled = true;
      const r = await bg({ type: 'cliSetEstado', id: cli.id, estado: nuevo, bd: cli._bd, docid: cli._docid, estadoField: cli._estadoField });
      if (r && r.ok) {
        cli.estadoUsuario = nuevo;                       // actualiza la caché (misma referencia)
        estSel.style.color = estadoColor(nuevo);
        const dot = estSel.parentElement.querySelector('span'); if (dot) dot.style.background = estadoColor(nuevo);
        estSel.disabled = false;
        toast('Estado actualizado a "' + nuevo + '" ✓');
      } else { estSel.value = anterior; estSel.disabled = false; toast((r && r.error) || 'No se pudo cambiar el estado'); }
    };
    renderAvisos(cli);
  }
  async function renderAvisos(cli) {
    const box = $('#cx-ficha-avisos'); if (!box) return;
    const recs = await recepAll();
    const nameN = cliNorm(cli.nombre);
    const dig = cliDigits(cli.telefono).slice(-8);
    const mine = recs.filter(r => {
      const okName = nameN && cliNorm(r.clienteNombre) === nameN;
      const okTel = dig && cliDigits(r.clienteCelular).slice(-8) === dig;
      return okName || okTel;
    });
    const pend = mine.filter(r => r.tipo && (r.estado || 'pendiente') !== 'entregado');
    if (!pend.length) { box.innerHTML = ''; return; }
    box.innerHTML = `<div style="background:var(--cx-panel2);border:1px solid var(--cx-line);border-left:3px solid var(--cx-danger);border-radius:8px;padding:8px 11px">
      <div style="font-size:11.5px;font-weight:700;color:var(--cx-danger);margin-bottom:4px">⚠ Pendientes de este cliente</div>
      ${pend.map(r => `<div style="font-size:12px;padding:2px 0">• ${esc(AVISO_TIPO[r.tipo] || r.tipo)} — ${esc(r.servicioNombre || '')} <span style="color:var(--cx-muted)">(${esc(r.estado || 'pendiente')})</span></div>`).join('')}
    </div>`;
  }

  // ---------- Registrar pago desde el chat ----------
  function openPagoModal(cli, title) {
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    const serv = (state.tarCache || []);
    const servOpts = serv.map(t => `<option value="${t.id}">${esc(t.nombre)}${(t.precio != null && t.precio !== '') ? ' — ' + cxMoney(t.precio) : ''}</option>`).join('');
    const metodos = ['QR', 'Transferencia', 'Efectivo', 'Tarjeta', 'Otro'];
    const nombre = cli ? (cli.nombre || '') : cliStripPrefix(title || '');
    const correo = cli ? (cli.correo || '') : '';
    bgd.innerHTML = `<div class="cx-modal" style="width:340px;max-height:90vh;overflow:auto">
      <h3><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg> Registrar pago</h3>
      <label class="cx-h">Cliente</label>
      <input class="cx-input" id="cx-pg-nombre" value="${esc(nombre)}" placeholder="Nombre del cliente">
      <label class="cx-h">Servicio</label>
      <select class="cx-input" id="cx-pg-serv"><option value="">— elige un servicio —</option>${servOpts}</select>
      <div style="display:flex;gap:8px">
        <div style="flex:1"><label class="cx-h">Importe (Bs)</label><input class="cx-input" id="cx-pg-imp" type="number" step="0.01" placeholder="0.00"></div>
        <div style="flex:1"><label class="cx-h">Método</label><select class="cx-input" id="cx-pg-met">${metodos.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
      </div>
      <label class="cx-h">Correo (para enviar recibo)</label>
      <input class="cx-input" id="cx-pg-correo" value="${esc(correo)}" placeholder="correo@cliente.com">
      <label class="cx-h">Nota (opcional)</label>
      <input class="cx-input" id="cx-pg-nota" placeholder="Referencia / detalle">
      <div style="border:1px dashed var(--cx-line);border-radius:8px;padding:9px;margin:4px 0 8px">
        <div style="font-size:12px;font-weight:600;margin-bottom:6px">Comprobante de pago (opcional)</div>
        <div class="cx-row"><button class="cx-btn sec" id="cx-pg-foto" type="button" style="flex:1"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg> Tomar / subir foto</button></div>
        <input type="file" id="cx-pg-file" accept="image/*" capture="environment" style="display:none">
        <img id="cx-pg-prev" style="display:none;max-width:100%;border:1px solid var(--cx-line);border-radius:6px;margin-top:7px">
        <button class="cx-btn" id="cx-pg-leer" type="button" style="width:100%;margin-top:7px;display:none">Leer comprobante con IA</button>
        <div id="cx-pg-compout" style="margin-top:6px"></div>
        <div class="cx-row" style="margin-top:6px"><div style="flex:1"><label class="cx-h">Banco</label><input class="cx-input" id="cx-pg-banco" placeholder="—"></div><div style="flex:1"><label class="cx-h">N° operación</label><input class="cx-input" id="cx-pg-oper" placeholder="—"></div></div>
        <label class="cx-h">Depositante</label><input class="cx-input" id="cx-pg-depo" placeholder="—">
      </div>
      <label style="display:flex;align-items:center;gap:7px;font-size:12.5px;margin:2px 0 10px"><input type="checkbox" id="cx-pg-enviar" checked style="width:auto"> Enviar recibo en PDF al correo</label>
      <div class="mrow"><button class="cx-btn sec" id="cx-pg-cancel">Cancelar</button><button class="cx-btn" id="cx-pg-save">Registrar</button></div>
      <div class="cx-out" id="cx-pg-msg" style="display:none;margin-top:8px"></div>
    </div>`;
    document.body.appendChild(bgd);
    const close = () => bgd.remove();
    bgd.onclick = e => { if (e.target === bgd) close(); };
    bgd.querySelector('#cx-pg-cancel').onclick = close;
    // asegurar que las tarifas estén cargadas para el select
    if (!serv.length) tarAll().then(() => { const sel = bgd.querySelector('#cx-pg-serv'); if (sel) sel.innerHTML = `<option value="">— elige un servicio —</option>` + (state.tarCache || []).map(t => `<option value="${t.id}">${esc(t.nombre)}${(t.precio != null && t.precio !== '') ? ' — ' + cxMoney(t.precio) : ''}</option>`).join(''); });
    bgd.querySelector('#cx-pg-serv').onchange = (e) => {
      const t = (state.tarCache || []).find(x => x.id === e.target.value);
      if (t && t.precio != null && t.precio !== '') bgd.querySelector('#cx-pg-imp').value = t.precio;
    };
    // --- Comprobante: foto + lectura con IA ---
    let pgCompImg = '';
    const prev = bgd.querySelector('#cx-pg-prev'), leerBtn = bgd.querySelector('#cx-pg-leer');
    bgd.querySelector('#cx-pg-foto').onclick = () => bgd.querySelector('#cx-pg-file').click();
    bgd.querySelector('#cx-pg-file').onchange = () => {
      const f = bgd.querySelector('#cx-pg-file').files[0]; if (!f) return;
      cxCompressImg(f, (data) => { pgCompImg = data; prev.src = data; prev.style.display = ''; leerBtn.style.display = ''; });
    };
    leerBtn.onclick = async () => {
      if (!pgCompImg) return;
      const out = bgd.querySelector('#cx-pg-compout'); out.innerHTML = '<div style="font-size:12px;color:var(--cx-muted)"><span class="cx-spin"></span> Leyendo…</div>';
      leerBtn.disabled = true;
      const r = await bg({ type: 'ocrComprobante', image: pgCompImg });
      leerBtn.disabled = false;
      if (!r || r.error) { out.innerHTML = `<div style="font-size:12px;color:var(--cx-danger)">${esc((r && r.error) || 'No se pudo leer.')}</div>`; return; }
      const d = r.data || {};
      if (d.importe && !bgd.querySelector('#cx-pg-imp').value) bgd.querySelector('#cx-pg-imp').value = String(d.importe).replace(/[^\d.]/g, '');
      if (d.banco) bgd.querySelector('#cx-pg-banco').value = d.banco;
      if (d.nroOperacion) bgd.querySelector('#cx-pg-oper').value = d.nroOperacion;
      if (d.depositante) bgd.querySelector('#cx-pg-depo').value = d.depositante;
      const dest = (d.destino || '') + ' ' + (d.cuentaDestino || '');
      const okDest = /contax|milthagor|69021969|550276028/i.test(dest);
      out.innerHTML = `<div style="font-size:12px;font-weight:700;color:${okDest ? 'var(--cx-green)' : 'var(--cx-danger)'}">${okDest ? '✓ El destino parece ser CONTAX' : '⚠ Verifica el DESTINO (no se detecta CONTAX)'}</div>${d.destino ? `<div style="font-size:11px;color:var(--cx-muted)">Destino: ${esc(d.destino)}</div>` : ''}`;
    };
    bgd.querySelector('#cx-pg-save').onclick = async () => {
      const msg = bgd.querySelector('#cx-pg-msg');
      const nom = bgd.querySelector('#cx-pg-nombre').value.trim();
      const imp = parseFloat(bgd.querySelector('#cx-pg-imp').value);
      const servId = bgd.querySelector('#cx-pg-serv').value;
      const t = (state.tarCache || []).find(x => x.id === servId);
      if (!nom) { msg.style.display = 'block'; msg.textContent = 'Falta el nombre del cliente.'; return; }
      if (isNaN(imp) || imp <= 0) { msg.style.display = 'block'; msg.textContent = 'Pon un importe válido.'; return; }
      const now = new Date();
      const yy = String(now.getFullYear()).slice(2), mm = String(now.getMonth() + 1).padStart(2, '0'), dd = String(now.getDate()).padStart(2, '0');
      const rec = {
        fechaISO: now.getFullYear() + '-' + mm + '-' + dd,
        fechaTexto: now.toLocaleDateString('es-BO'),
        clienteNombre: nom,
        clienteCelular: cliDigits(title) || (cli ? (cli.telefono || '') : ''),
        clienteCorreo: bgd.querySelector('#cx-pg-correo').value.trim(),
        servicioId: servId || '',
        servicioNombre: t ? t.nombre : '',
        categoria: t ? (t.categoria || '') : '',
        tipo: t ? (t.tipo || '') : '',
        importe: imp,
        metodoPago: bgd.querySelector('#cx-pg-met').value,
        tipoPago: bgd.querySelector('#cx-pg-met').value,
        nota: bgd.querySelector('#cx-pg-nota').value.trim(),
        compBanco: bgd.querySelector('#cx-pg-banco').value.trim(),
        compNroOperacion: bgd.querySelector('#cx-pg-oper').value.trim(),
        compDepositante: bgd.querySelector('#cx-pg-depo').value.trim(),
        fechaPago: now.getFullYear() + '-' + mm + '-' + dd,
        reciboNro: 'CTX-' + yy + mm + dd + '-' + Math.floor(1000 + Math.random() * 9000)
      };
      const enviar = bgd.querySelector('#cx-pg-enviar').checked;
      const btn = bgd.querySelector('#cx-pg-save'); btn.disabled = true; btn.textContent = 'Registrando…';
      const r = await bg({ type: 'recepAdd', rec, enviarRecibo: enviar });
      if (r && r.ok) {
        state.recepCache = []; state.recepLoaded = false; // refrescar avisos luego
        close();
        toast(r.mailed ? 'Pago registrado y recibo enviado ✓' : 'Pago registrado ✓');
      } else { btn.disabled = false; btn.textContent = 'Registrar'; msg.style.display = 'block'; msg.textContent = (r && r.error) || 'No se pudo registrar.'; }
    };
  }
  function showQrView(q) {
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal" style="width:360px">
      <h3><span class="cat" style="position:static;padding:2px 9px;border-radius:20px;font-size:11px;vertical-align:2px">${esc(q.category || 'General')}</span> ${esc(q.title)}</h3>
      ${q.description ? `<p style="margin:-4px 0 10px">${esc(q.description)}</p>` : ''}
      <div class="cx-viewbox">${esc(q.text)}</div>
      ${q.image ? `<img class="cx-qrimg" id="cx-vimg" src="${q.image}" style="max-width:100%;max-height:220px;margin-bottom:10px" title="Copiar imagen">` : ''}
      <div class="mrow"><button class="cx-btn sec" id="cx-vclose">Cerrar</button>${q.image ? '<button class="cx-btn sec" id="cx-vimgbtn"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l5-5 4 3 2-2 4 4"/></svg> Copiar imagen</button>' : ''}<button class="cx-btn" id="cx-vins"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6"/></svg> Insertar</button></div>
    </div>`;
    document.body.appendChild(bgd);
    const close = () => bgd.remove();
    bgd.onclick = e => { if (e.target === bgd) close(); };
    bgd.querySelector('#cx-vclose').onclick = close;
    bgd.querySelector('#cx-vins').onclick = () => { doInsert(q); close(); };
    const vb = bgd.querySelector('#cx-vimgbtn'); if (vb) vb.onclick = () => copyImage(q.image);
    const vi = bgd.querySelector('#cx-vimg'); if (vi) vi.onclick = () => copyImage(q.image);
  }
  function openQrAI(q) {
    const orig = q.text || '';
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal" style="width:390px;max-width:94vw;max-height:92vh;overflow-y:auto">
      <h3><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/></svg> Mejorar con IA <span style="font-weight:400;color:var(--cx-muted)">· ${esc(q.title || '')}</span></h3>
      <p class="cx-note" style="margin:-2px 0 9px">Genera la misma respuesta con otras palabras, para no enviar siempre el texto idéntico. Revísala y ajústala antes de usar.</p>
      <div style="font-size:11px;color:var(--cx-muted);margin-bottom:3px">Original</div>
      <div class="cx-viewbox" style="max-height:88px;overflow:auto;margin-bottom:9px">${esc(orig)}</div>
      <div style="font-size:11px;color:var(--cx-muted);margin-bottom:3px">Versión de la IA (puedes editarla)</div>
      <textarea class="cx-ta" id="cx-qai-out" style="min-height:120px" placeholder="Generando…"></textarea>
      <div class="mrow" style="flex-wrap:wrap;gap:6px">
        <button class="cx-btn sec" id="cx-qai-again"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4.5L20 16"/><path d="M20 20v-4h-4"/></svg> Otra variación</button>
        <button class="cx-btn sec" id="cx-qai-new" title="Guardar como una respuesta rápida nueva"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7M8 20v-6h8v6"/></svg> Guardar como nueva</button>
        <button class="cx-btn sec" id="cx-qai-replace" title="Reemplaza el texto de esta respuesta (para todo el equipo)"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4.5L20 16"/><path d="M20 20v-4h-4"/></svg> Reemplazar</button>
        <button class="cx-btn sec" id="cx-qai-close">Cerrar</button>
        <button class="cx-btn" id="cx-qai-insert"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6"/></svg> Insertar</button>
      </div>
      <div class="cx-note" id="cx-qai-msg" style="margin-top:6px"></div>
    </div>`;
    document.body.appendChild(bgd);
    const $$ = s => bgd.querySelector(s);
    const close = () => bgd.remove();
    const out = $$('#cx-qai-out');
    bgd.onclick = e => { if (e.target === bgd) close(); };
    $$('#cx-qai-close').onclick = close;
    async function generate() {
      out.value = ''; out.placeholder = 'Generando…'; $$('#cx-qai-msg').textContent = '';
      const again = $$('#cx-qai-again'); const o = again.textContent; again.innerHTML = '<span class="cx-spin"></span>';
      const r = await ai('variar', orig, {});
      again.textContent = o;
      if (!r || r.error) { out.placeholder = ''; $$('#cx-qai-msg').textContent = '⚠ ' + ((r && r.error) || 'IA no disponible.'); return; }
      out.value = r.result;
    }
    $$('#cx-qai-again').onclick = generate;
    $$('#cx-qai-insert').onclick = () => {
      const t = out.value.trim(); if (!t) { toast('Aún no hay texto'); return; }
      const ok = insertText(withSig(applyVars(t)), false);
      if (q.id) incUsage(q.id);
      toast(ok ? 'Insertado ✓ (revisa y envía tú)' : 'Copiado (pégalo con Cmd+V)'); close();
    };
    $$('#cx-qai-new').onclick = () => {
      const t = out.value.trim(); if (!t) { toast('Aún no hay texto'); return; }
      close(); openQrEditor({ title: (q.title || '') + ' (IA)', text: t, category: q.category || 'General', description: q.description || '' });
    };
    $$('#cx-qai-replace').onclick = async () => {
      const t = out.value.trim(); if (!t) { toast('Aún no hay texto'); return; }
      const b = $$('#cx-qai-replace'); b.disabled = true; const o = b.textContent; b.textContent = 'Guardando…';
      try { await qrSaveItem({ id: q.id, title: q.title, text: t, category: q.category, description: q.description, nro: q.nro }); close(); renderQuick(); toast('Respuesta reemplazada ✓'); }
      catch (e) { b.disabled = false; b.textContent = o; toast('Error al guardar'); }
    };
    generate();
  }
  function confirmModal(msg, onYes) {
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal" style="width:300px"><h3>Confirmar</h3><p style="color:var(--cx-muted);font-size:13px;margin:0 0 16px">${esc(msg)}</p><div class="mrow"><button class="cx-btn sec" id="cx-cno">Cancelar</button><button class="cx-btn" id="cx-cyes" style="background:var(--cx-danger);color:#fff">Eliminar</button></div></div>`;
    document.body.appendChild(bgd); const close = () => bgd.remove();
    bgd.onclick = e => { if (e.target === bgd) close(); };
    bgd.querySelector('#cx-cno').onclick = close;
    bgd.querySelector('#cx-cyes').onclick = () => { close(); onYes(); };
  }
  function cxWrap(ta, a, b) {
    b = b || a;
    const s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    const sel = v.slice(s, e) || 'texto';
    ta.value = v.slice(0, s) + a + sel + b + v.slice(e);
    ta.focus(); ta.selectionStart = s + a.length; ta.selectionEnd = s + a.length + sel.length;
  }
  function openQrEditor(q) {
    const cats = [...new Set((state.qrCache || []).map(x => x.category || 'General'))];
    let curImg = q && q.image ? q.image : '';
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal" style="width:360px;max-height:92vh;overflow-y:auto">
      <h3>${q && q.id ? 'Editar' : 'Nueva'} respuesta</h3>
      <div style="display:flex;gap:8px">
        <input class="cx-input" id="e_nro" placeholder="Nro" style="width:70px" value="${q ? esc(q.nro || '') : ''}">
        <input class="cx-input" id="e_cat" placeholder="Categoría" list="e_catlist" style="flex:1" value="${q ? esc(q.category || '') : ''}">
        <datalist id="e_catlist">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
      </div>
      <input class="cx-input" id="e_title" placeholder="Nombre (ej. Saludo)" value="${q ? esc(q.title || '') : ''}">
      <input class="cx-input" id="e_desc" placeholder="Descripción breve (opcional)" value="${q ? esc(q.description || '') : ''}">
      <div style="display:flex;gap:6px;margin-bottom:6px">
        <button class="cx-btn sec" id="e_b" title="Negrita" style="padding:5px 10px"><b>N</b></button>
        <button class="cx-btn sec" id="e_i" title="Cursiva" style="padding:5px 10px"><i>C</i></button>
        <button class="cx-btn sec" id="e_s" title="Tachado" style="padding:5px 10px"><s>T</s></button>
        <button class="cx-btn sec" id="e_m" title="Monoespaciado / bloque" style="padding:5px 10px">&lt;/&gt;</button>
        <button class="cx-btn sec" id="e_mic" title="Dictar por voz" style="padding:5px 10px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
      </div>
      <textarea class="cx-ta" id="e_text" placeholder="Respuesta (opcional si adjuntas imagen)… {nombre} {estimado} {empresa} {saludo}" style="min-height:120px">${q ? esc(q.text || '') : ''}</textarea>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:2px 0 8px">
        <button class="cx-btn sec" id="e_imgbtn"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/></svg> Imagen</button>
        <button class="cx-btn sec" id="e_imgclear" style="${curImg ? '' : 'display:none'}">Quitar</button>
        <span class="cx-note" id="e_imgnote" style="margin:0">${curImg ? 'Tiene imagen guardada.' : 'Opcional (p. ej. tu QR).'}</span>
      </div>
      <img id="e_imgprev" src="${curImg || ''}" style="${curImg ? '' : 'display:none;'}max-width:140px;max-height:140px;border:1px solid var(--cx-line);border-radius:8px;background:#fff;margin-bottom:8px">
      <input type="file" id="e_imgfile" accept="image/*" style="display:none">
      <div class="mrow">
        <button class="cx-btn sec" id="e_improve"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/></svg> IA</button>
        <button class="cx-btn sec" id="e_cancel">Cancelar</button>
        <button class="cx-btn" id="e_save">Guardar</button>
      </div></div>`;
    document.body.appendChild(bgd); const close = () => bgd.remove();
    const $$ = s => bgd.querySelector(s);
    bgd.onclick = e => { if (e.target === bgd) close(); };
    $$('#e_cancel').onclick = close;
    const eta = $$('#e_text');
    $$('#e_b').onclick = () => cxWrap(eta, '*');
    $$('#e_i').onclick = () => cxWrap(eta, '_');
    $$('#e_s').onclick = () => cxWrap(eta, '~');
    $$('#e_m').onclick = () => cxWrap(eta, '```');
    $$('#e_mic').onclick = () => cxDictar($$('#e_mic'), eta);
    $$('#e_imgbtn').onclick = () => $$('#e_imgfile').click();
    $$('#e_imgclear').onclick = () => { curImg = ''; $$('#e_imgprev').style.display = 'none'; $$('#e_imgprev').src = ''; $$('#e_imgclear').style.display = 'none'; $$('#e_imgnote').textContent = 'Imagen quitada.'; };
    $$('#e_imgfile').onchange = () => {
      const file = $$('#e_imgfile').files[0]; if (!file) return;
      const rd = new FileReader();
      rd.onload = () => {
        const img = new Image();
        img.onload = () => {
          // Compresión automática: redimensiona y baja calidad hasta ~480 KB
          const render = (maxDim, q) => {
            const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
            const cv = document.createElement('canvas');
            cv.width = Math.max(1, Math.round(img.width * sc)); cv.height = Math.max(1, Math.round(img.height * sc));
            const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
            ctx.drawImage(img, 0, 0, cv.width, cv.height);
            return cv.toDataURL('image/jpeg', q);
          };
          let dim = 1280, q = 0.82, out = render(dim, q);
          const kbOf = s => s.length * 0.75 / 1024;
          while (kbOf(out) > 480 && (q > 0.42 || dim > 720)) {
            if (q > 0.5) q -= 0.1; else { dim = Math.round(dim * 0.85); q = 0.7; }
            out = render(dim, q);
          }
          curImg = out;
          $$('#e_imgprev').src = curImg; $$('#e_imgprev').style.display = '';
          $$('#e_imgclear').style.display = '';
          const kb = Math.round(kbOf(out));
          $$('#e_imgnote').textContent = `Imagen optimizada (~${kb} KB · ${dim}px)` + (kb > 700 ? ' — aún algo pesada, prueba una más simple.' : ' ✓');
        };
        img.src = rd.result;
      };
      rd.readAsDataURL(file);
    };
    $$('#e_improve').onclick = async () => {
      const t = eta.value.trim(); if (!t) { toast('Escribe primero el texto'); return; }
      const btn = $$('#e_improve'); const o = btn.textContent; btn.innerHTML = '<span class="cx-spin"></span>';
      const r = await ai('improve', t, { tone: 'cordial y profesional' }); btn.textContent = o;
      if (!r || r.error) { toast((r && r.error) || 'IA no disponible'); return; }
      eta.value = r.result; toast('Texto mejorado ✓');
    };
    $$('#e_save').onclick = async () => {
      const title = $$('#e_title').value.trim(), text = eta.value.replace(/\s+$/, '');
      const category = $$('#e_cat').value.trim() || 'General', description = $$('#e_desc').value.trim(), nro = $$('#e_nro').value.trim();
      if (!title) { toast('Ponle un nombre a la respuesta'); return; }
      if (!text && !curImg) { toast('Agrega texto o una imagen'); return; }
      const btn = $$('#e_save'); btn.disabled = true; btn.textContent = 'Guardando…';
      try {
        await qrSaveItem({ id: q ? q.id : null, title, text, category, description, nro, image: curImg || '' });
        close(); renderQuick(); toast('Guardado ✓');
      } catch (e) { btn.disabled = false; btn.textContent = 'Guardar'; toast('Error al guardar (¿imagen muy grande?)'); }
    };
  }
  $('#cx-qrnew').onclick = () => openQrEditor(null);
  $('#cx-qrsearch').addEventListener('input', () => { qrSearch = $('#cx-qrsearch').value.trim(); renderQuick(); });
  $('#cx-qrseg').querySelectorAll('button').forEach(b => b.onclick = () => { state.qrView = b.dataset.v; renderQuick(); });
  $('#cx-tarsearch').addEventListener('input', () => { tarSearch = $('#cx-tarsearch').value.trim(); paintTarifas(); });
  $('#cx-tarrefresh').onclick = () => { state.tarCache = []; renderTarifas(true); };

  // ---------- Notas + estado + asignación ----------
  let notesTimer;
  $('#cx-notes').addEventListener('input', () => { clearTimeout(notesTimer); notesTimer = setTimeout(async () => { const c = getChatTitle(); if (!c) return; await chatSaveField(c, { notes: $('#cx-notes').value }); }, 600); });
  $('#cx-notesclear').onclick = () => { const c = getChatTitle(); if (!c) { toast('Abre un chat'); return; } confirmModal('¿Vaciar las notas de este chat?', async () => { $('#cx-notes').value = ''; await chatSaveField(c, { notes: '' }); toast('Notas vaciadas ✓'); }); };
  $('#cx-status').addEventListener('change', async () => { const c = getChatTitle(); if (!c) return; await chatSaveField(c, { status: $('#cx-status').value }); toast('Estado guardado ✓'); });
  $('#cx-tipo').addEventListener('change', async () => { const c = getChatTitle(); if (!c) return; if (state.chatData) state.chatData.tipo = $('#cx-tipo').value; await chatSaveField(c, { tipo: $('#cx-tipo').value }); toast('Tipo guardado ✓'); });
  function renderAssign() {
    const box = $('#cx-assign'); box.style.display = '';
    const who = state.chatData && state.chatData.assignedToName;
    const opts = state.users.map(u => `<option value="${u.uid}">${esc(u.name)}</option>`).join('');
    box.innerHTML = `<div style="margin-bottom:6px">${who ? `Atendido por: <b>${esc(who)}</b>` : 'Sin asignar'}</div>
      <div style="display:flex;gap:8px;align-items:center">
        <a id="cx-take" style="color:var(--cx-blue);cursor:pointer;font-size:12px;white-space:nowrap">atender yo</a>
        <select id="cx-assignsel" class="cx-input" style="margin:0;flex:1;padding:5px 6px"><option value="">Traspasar a…</option>${opts}</select>
      </div>`;
    box.querySelector('#cx-take').onclick = async () => { const c = getChatTitle(); if (!c) return; await bg({ type: 'chatAssignMe', title: c }); await refreshChat(); loadMine(); toast('Lo atiendes tú ✓'); };
    box.querySelector('#cx-assignsel').onchange = async (e) => { const uid = e.target.value; if (!uid) return; const u = state.users.find(x => x.uid === uid); const c = getChatTitle(); if (!c) return; await bg({ type: 'chatAssignTo', title: c, uid, name: u ? u.name : '' }); await refreshChat(); loadMine(); toast('Chat traspasado a ' + (u ? u.name : '') + ' ✓'); };
  }

  // ---------- Etiquetas ----------
  async function addLabel(vRaw) {
    const c = getChatTitle(); if (!c) { toast('Abre un chat'); return; }
    let v = (vRaw || '').trim(); if (!v) return;
    // Normaliza a la etiqueta del equipo si coincide (evita mayúsc/minúsc y errores)
    const canon = (state.teamLabels || []).find(l => l.toLowerCase() === v.toLowerCase());
    if (canon) v = canon;
    const arr = ((state.chatData && state.chatData.labels) || []).slice();
    if (!arr.some(x => x.toLowerCase() === v.toLowerCase())) arr.push(v);
    state.chatData = state.chatData || {}; state.chatData.labels = arr;
    await chatSaveField(c, { labels: arr }); $('#cx-taginput').value = ''; renderTags();
  }
  function renderTags() {
    const list = (state.chatData && state.chatData.labels) || [];
    const box = $('#cx-taglist');
    box.innerHTML = list.length ? list.map((t, i) => `<span class="cx-tag">${esc(t)}<span class="x" data-i="${i}">×</span></span>`).join('') : '<div class="cx-empty">Sin etiquetas.</div>';
    box.querySelectorAll('.x').forEach(x => x.onclick = async () => { const c = getChatTitle(); if (!c) return; const arr = (state.chatData.labels || []).slice(); arr.splice(+x.dataset.i, 1); state.chatData.labels = arr; await chatSaveField(c, { labels: arr }); renderTags(); });
    // Sugerencias del equipo (las que no están puestas ya)
    const team = state.teamLabels || [];
    const sug = $('#cx-lblsug');
    if (sug) {
      const pending = team.filter(l => !list.some(x => x.toLowerCase() === l.toLowerCase()));
      sug.innerHTML = pending.length ? pending.map(l => `<span class="cx-lblchip" data-l="${esc(l)}">＋ ${esc(l)}</span>`).join('') : '';
      sug.querySelectorAll('.cx-lblchip').forEach(ch => ch.onclick = () => addLabel(ch.dataset.l));
    }
    const dl = $('#cx-lbllist'); if (dl) dl.innerHTML = team.map(l => `<option value="${esc(l)}">`).join('');
  }
  $('#cx-tagadd').onclick = () => addLabel($('#cx-taginput').value);
  $('#cx-taginput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#cx-tagadd').click(); });

  // ---------- IA ----------
  let lastAi = '';
  panel.querySelectorAll('.cx-ai-tools button[data-ai]').forEach(btn => btn.onclick = async () => {
    const action = btn.dataset.ai; let text = '';
    if (action === 'ask' || action === 'agent') { text = $('#cx-aiin').value.trim(); if (!text) { toast('Escribe tu pregunta arriba'); return; } }
    else if (action === 'improve' || action === 'translate') { text = $('#cx-aiin').value.trim() || getInputText(); if (!text) { toast('Escribe un borrador'); return; } }
    else {
      text = getRecentMessages(12);
      if (!text) { const m = document.querySelector('#main'); text = m ? (m.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(-25).join('\n') : ''; }
      if (!text) { toast('No pude leer el chat. Ábrelo y baja hasta el último mensaje.'); return; }
    }
    const out = $('#cx-aiout'); out.innerHTML = '<span class="cx-spin"></span> Pensando…';
    const extra = {}; if (action === 'translate') extra.lang = 'inglés'; if (action === 'suggest') extra.context = getChatTitle(); if (action === 'improve') extra.tone = 'cordial y profesional';
    // Retroalimentar al Agente y a Sugerir con las respuestas rápidas que ya existen
    if (action === 'agent' || action === 'suggest') {
      const qrs = (state.qrCache || []).slice(0, 20).map(q => `- ${q.title || ''}: ${(q.text || '').slice(0, 120)}`).join('\n');
      if (qrs) extra.qr = qrs;
    }
    const r = await ai(action, text, extra);
    if (!r || r.error) { out.textContent = '⚠ ' + ((r && r.error) || 'IA no disponible.'); lastAi = ''; return; }
    lastAi = r.result; out.textContent = r.result;
  });
  $('#cx-aiinsert').onclick = () => { if (!lastAi) { toast('Primero genera algo'); return; } const ok = insertText(withSig(lastAi), true); toast(ok ? 'Insertado ✓' : 'Copiado'); };
  $('#cx-aicopy').onclick = () => { if (!lastAi) { toast('Primero genera algo'); return; } navigator.clipboard.writeText(withSig(lastAi)); toast('Copiado ✓'); };
  $('#cx-aisave').onclick = () => { if (!lastAi) { toast('Primero genera algo con la IA'); return; } openQrEditor({ text: lastAi, category: 'IA' }); };
  $('#cx-aiclear').onclick = () => { $('#cx-aiin').value = ''; $('#cx-aiout').textContent = 'La ayuda de la IA aparecerá aquí. Tú revisas y envías.'; lastAi = ''; $('#cx-aiin').focus(); };
  $('#cx-aimic').onclick = () => cxDictar($('#cx-aimic'), $('#cx-aiin'));

  // ---------- Refresco de chat ----------
  async function refreshChat() {
    if (!state.team) return;
    const c = getChatTitle();
    const ct = $('#cx-chattitle'); if (ct) ct.textContent = c ? c : '';
    state.chatData = await chatLoad(c);
    $('#cx-notes').value = state.chatData.notes || ''; $('#cx-notes').disabled = !c;
    $('#cx-status').value = state.chatData.status || ''; $('#cx-status').disabled = !c;
    // Tipo: usa lo guardado; si no hay, detecta por el nombre
    const auto = detectTipo(c);
    const tipoVal = state.chatData.tipo || auto;
    const tipoSel = $('#cx-tipo'); if (tipoSel) { tipoSel.value = tipoVal; tipoSel.disabled = !c; }
    const autoLbl = $('#cx-tipo-auto');
    if (autoLbl) autoLbl.textContent = (!state.chatData.tipo && auto) ? '(detectado automático)' : '';
    // Si el chat ya existe (tiene datos) y no tenía tipo, guarda el detectado para el tablero
    if (c && auto && !state.chatData.tipo && state.chatData._exists) { state.chatData.tipo = auto; chatSaveField(c, { tipo: auto }); }
    renderTags(); renderAssign(); updateWait();
    renderFicha(c);
  }
  // ---------- Tablero ----------
  async function renderBoard() {
    const box = $('#cx-board'); if (!box) return;
    box.innerHTML = '<div class="cx-empty"><span class="cx-spin"></span> Cargando…</div>';
    const r = await bg({ type: 'chatList' });
    let items = (r && r.items) ? r.items : [];
    const est = $('#cx-board-estado') ? $('#cx-board-estado').value : '';
    if (est === '__none') items = items.filter(x => !x.status);
    else if (est) items = items.filter(x => x.status === est);
    if (!items.length) { box.innerHTML = '<div class="cx-empty">Aún no hay contactos marcados. Se llenan cuando pones estado, tipo, etiqueta o asignas un chat.</div>'; return; }
    const cur = getChatTitle();
    const cols = TIPO_ORDER.map(tp => {
      const list = items.filter(x => (x.tipo || '') === tp).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
      const cards = list.map(x => {
        const isCur = x.title && x.title === cur;
        return `<div class="cx-bcard${isCur ? ' cur' : ''}" data-title="${esc(x.title)}">
          <button class="cx-bdel" data-del="${esc(x.title)}" title="Quitar del tablero">✕</button>
          <b>${esc(x.title || '—')}</b>
          <div class="cx-bmeta">${statusLbl(x.status)}${x.assignedToName ? ' · ' + esc(x.assignedToName) : ''}</div>
          ${(x.labels && x.labels.length) ? `<div class="cx-bmeta"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg> ${x.labels.map(esc).join(', ')}</div>` : ''}
        </div>`;
      }).join('') || '<div class="cx-empty" style="padding:6px">—</div>';
      return `<div class="cx-bcol"><div class="cx-bcolh">${TIPOS[tp]} <span style="color:var(--cx-muted)">(${list.length})</span></div>${cards}</div>`;
    }).join('');
    box.innerHTML = `<div class="cx-bwrap">${cols}</div>
      <p class="cx-note" style="margin-top:8px">Toca una tarjeta para copiar el nombre y buscarlo en WhatsApp. Usa la ✕ para quitar una tarjeta equivocada. El tipo se pone solo por el prefijo (C, N/C, E/C, L/N) y lo corriges en <svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3v3M15 3v3M9 11h6M9 15h4"/></svg> Notas.</p>`;
    box.querySelectorAll('.cx-bcard').forEach(cd => cd.onclick = (e) => { if (e.target.closest('.cx-bdel')) return; const t = cd.dataset.title; navigator.clipboard.writeText(t).catch(() => {}); toast('“' + t + '” copiado — pégalo en el buscador de WhatsApp'); });
    box.querySelectorAll('.cx-bdel').forEach(b => b.onclick = async (e) => {
      e.stopPropagation();
      const t = b.dataset.del;
      confirmModal(`¿Quitar "${t}" del tablero?`, async () => { const r = await bg({ type: 'chatDelete', title: t }); if (r && r.error) toast('No se pudo (¿permiso de admin?)'); else { toast('Quitado ✓'); renderBoard(); } });
    });
  }
  if ($('#cx-board-estado')) $('#cx-board-estado').addEventListener('change', renderBoard);
  if ($('#cx-board-refresh')) $('#cx-board-refresh').onclick = renderBoard;
  let currentChat = '';
  setInterval(() => { const c = getChatTitle(); if (c !== currentChat) { currentChat = c; if (panel.classList.contains('open') && state.team) refreshChat(); } }, 1200);
  setInterval(() => { if (panel.classList.contains('open') && state.team) updateWait(); }, 30000);

  // ---------- Tiempo de espera del cliente (aprox) ----------
  function lastIncomingWaitMin() {
    try {
      const all = document.querySelectorAll('#main .message-in, #main .message-out');
      if (!all.length) return null;
      const last = all[all.length - 1];
      if (!last.classList.contains('message-in')) return null; // ya respondido
      const cp = last.querySelector('[data-pre-plain-text]');
      const attr = cp && cp.getAttribute('data-pre-plain-text');
      if (!attr) return null;
      const m = attr.match(/\[(\d{1,2}):(\d{2})(?::(\d{2}))?[^\d]*(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
      if (!m) return null;
      let yr = +m[6]; if (yr < 100) yr += 2000;
      const d = new Date(yr, +m[5] - 1, +m[4], +m[1], +m[2]);
      const mins = Math.floor((Date.now() - d.getTime()) / 60000);
      return (mins >= 0 && mins < 60 * 48) ? mins : null;
    } catch (e) { return null; }
  }
  function updateWait() {
    const el2 = $('#cx-wait'); const mins = lastIncomingWaitMin();
    if (mins === null) { el2.style.display = 'none'; return; }
    const txt = mins < 60 ? (mins + ' min') : (Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm');
    el2.textContent = `El cliente espera respuesta hace ${txt}.`;
    el2.style.display = '';
  }

  // ---------- Recordatorios ----------
  async function loadReminders() {
    if (!state.team) return;
    try { const r = await bg({ type: 'reminderList' }); state.reminders = ((r && r.items) || []).filter(x => !x.done); } catch (e) { state.reminders = []; }
    renderReminders();
  }
  function renderReminders() {
    const items = (state.reminders || []).slice().sort((a, b) => (a.dueAt || '').localeCompare(b.dueAt || ''));
    const b = $('#cx-rembadge'); if (items.length) { b.textContent = items.length; b.style.display = 'inline-block'; } else b.style.display = 'none';
    const box = $('#cx-remlist');
    if (!items.length) { box.innerHTML = '<div class="cx-empty">Sin recordatorios.</div>'; return; }
    box.innerHTML = items.map(r => { const when = r.dueAt ? new Date(Date.parse(r.dueAt)).toLocaleString('es') : ''; return `<div class="cx-qr"><b style="color:var(--cx-txt)">${esc(r.text)}</b><span style="color:var(--cx-muted);font-size:12px"><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.4 2"/></svg> ${esc(when)}</span><div class="qacts"><button class="qacts-btn done" data-id="${r.id}" title="Listo" style="margin-left:auto">✓ Listo</button></div></div>`; }).join('');
    box.querySelectorAll('.done').forEach(bt => bt.onclick = async () => { await bg({ type: 'reminderDone', id: bt.dataset.id }); loadReminders(); });
  }
  function checkReminders() {
    if (!state.team) return;
    const now = Date.now();
    (state.reminders || []).forEach(r => {
      if (r.done || state.firedRem.includes(r.id)) return;
      if (Date.parse(r.dueAt) <= now) {
        state.firedRem.push(r.id);
        showReminderPopup(r);
        bg({ type: 'reminderDone', id: r.id });
      }
    });
  }
  function showReminderPopup(r) {
    const bgd = document.createElement('div'); bgd.className = 'cx-modal-bg';
    bgd.innerHTML = `<div class="cx-modal" style="width:320px"><h3><svg class="cxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 1.5M5 4 3 6M19 4l2 2"/></svg> Recordatorio</h3><p style="color:var(--cx-txt);font-size:14px;margin:0 0 8px">${esc(r.text)}</p><p style="color:var(--cx-muted);font-size:12px;margin:0 0 14px">${r.dueAt ? new Date(Date.parse(r.dueAt)).toLocaleString('es') : ''}</p><div class="mrow"><button class="cx-btn" id="cx-rok" style="width:100%">Entendido</button></div></div>`;
    document.body.appendChild(bgd);
    bgd.querySelector('#cx-rok').onclick = () => bgd.remove();
  }
  $('#cx-remadd').onclick = async () => {
    const text = $('#cx-remtext').value.trim(), date = $('#cx-remdate').value, time = $('#cx-remtime').value;
    if (!text) { toast('Escribe el recordatorio'); return; }
    if (!date || !time) { toast('Elige fecha y hora'); return; }
    const dueAt = new Date(date + 'T' + time).toISOString();
    const r = await bg({ type: 'reminderAdd', text, dueAt });
    if (r && r.error) { toast(r.error); return; }
    $('#cx-remtext').value = ''; toast('Recordatorio agregado ✓'); loadReminders();
  };
  setInterval(() => { if (state.team) { checkReminders(); } }, 60000); // revisa los recordatorios ya cargados (sin leer Firestore cada vez)
  setInterval(() => { if (state.team) { loadReminders(); } }, 600000); // recarga de Firestore cada 10 min

  // ---------- Mis chats asignados ----------
  function statusLbl(s) { return ({ nuevo: 'Nuevo', proceso: 'En proceso', cerrado: 'Cerrado' })[s] || 'sin estado'; }
  async function loadMine() {
    if (!state.team) return;
    try { const r = await bg({ type: 'myChats' }); state.mine = (r && r.items) || []; } catch (e) { state.mine = []; }
    renderMine();
  }
  function renderMine() {
    const items = (state.mine || []).slice().sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    const b = $('#cx-minebadge'); if (items.length) { b.textContent = items.length; b.style.display = 'inline-block'; } else b.style.display = 'none';
    $('#cx-minecount').textContent = items.length ? ('· ' + items.length) : '';
    const box = $('#cx-minelist');
    if (!items.length) { box.innerHTML = '<div class="cx-empty">No tienes chats asignados.</div>'; return; }
    box.innerHTML = items.map(c => `<div class="cx-qr"><b style="color:var(--cx-txt)">${esc(c.title || '—')}</b><span style="color:var(--cx-muted);font-size:12px">${statusLbl(c.status)}${(c.labels && c.labels.length) ? ' · ' + c.labels.map(esc).join(', ') : ''}</span></div>`).join('');
  }

  // ---------- Atajo "/" para insertar respuestas ----------
  const slash = document.createElement('div'); slash.id = 'cx-slash'; document.body.appendChild(slash);
  let slashItems = [], slashSel = 0, slashOpen = false;
  function showSlash(q) {
    const items = (state.qrCache || []).filter(x => (`${x.title} ${x.text} ${x.category || ''}`.toLowerCase().includes(q.toLowerCase()))).slice(0, 8);
    slashItems = items; slashSel = 0;
    const box = getComposeBox();
    if (!items.length || !box) { hideSlash(); return; }
    const r = box.getBoundingClientRect();
    slash.innerHTML = items.map((x, i) => `<div class="si ${i === 0 ? 'sel' : ''}" data-i="${i}"><b>${esc(x.title)}</b><small>${esc(x.text).slice(0, 70)}</small></div>`).join('');
    slash.querySelectorAll('.si').forEach(elm => elm.onmousedown = (ev) => { ev.preventDefault(); pickSlash(+elm.dataset.i); });
    slash.style.display = 'block';
    slash.style.left = Math.max(10, r.left) + 'px';
    slash.style.top = Math.max(10, r.top - slash.offsetHeight - 6) + 'px';
    slashOpen = true;
  }
  function hideSlash() { slash.style.display = 'none'; slashOpen = false; }
  function updateSlashSel() { slash.querySelectorAll('.si').forEach((el, i) => el.classList.toggle('sel', i === slashSel)); }
  function pickSlash(i) { const q = slashItems[i]; if (!q) return; hideSlash(); if (!q.text && q.image) { copyImage(q.image); if (q.id) incUsage(q.id); return; } insertText(withSig(applyVars(q.text || '')), true); if (q.id) incUsage(q.id); toast('Insertado ✓ (revisa y envía)'); }
  function slashCheck() {
    try {
      const box = getComposeBox(); if (!box || !state.team) { hideSlash(); return; }
      const m = (box.innerText || '').match(/^\/(.*)$/s);
      if (m) showSlash(m[1]); else hideSlash();
    } catch (err) { hideSlash(); }
  }
  document.addEventListener('input', (e) => { const box = getComposeBox(); if (box && (e.target === box || box.contains(e.target))) slashCheck(); }, true);
  // keydown en WINDOW y en captura → se ejecuta ANTES que WhatsApp para poder bloquear Enter
  window.addEventListener('keydown', (e) => {
    if (!slashOpen) return;
    if (e.key === 'Escape') { hideSlash(); }
    else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.stopImmediatePropagation(); pickSlash(slashSel); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); e.stopImmediatePropagation(); slashSel = Math.min(slashItems.length - 1, slashSel + 1); updateSlashSel(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); e.stopImmediatePropagation(); slashSel = Math.max(0, slashSel - 1); updateSlashSel(); }
  }, true);

  // ---------- Init ----------
  (async () => {
    const s = await store.get(['theme', 'layout', 'appendSig', 'panelWidth', 'favorites', 'usage']);
    if (s.panelWidth) setWidth(s.panelWidth);
    state.layout = s.layout || 'side';
    state.favs = s.favorites || []; state.usage = s.usage || {};
    state.appendSig = !!s.appendSig;
    if (s.theme === 'dark') { document.documentElement.classList.add('cx-theme-dark'); $('#cx-theme').innerHTML = CX_SUN; }
    await refreshAuth();
    if (state.team) { renderQuick(); }
    else { openPanel(); } // pide iniciar sesión al arrancar
  })();
})();
