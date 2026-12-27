/* Collegamento a Firebase, senza librerie. La parola d'ordine non viene mai salvata. */
const C = window.PARCHEGGI || {};
export const attiva = !!(C.projectId && C.apiKey);
const DOC = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(C.projectId) + '/databases/(default)/documents/parcheggi/dati';
let gettone = null, versione = null;
const chiama = (u, o = {}) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); return fetch(u, { cache: 'no-store', signal: c.signal, ...o }).finally(() => clearTimeout(t)); };
export const esci = () => { gettone = null; };
export const leggi = async () => {
  const r = await chiama(DOC + '?key=' + C.apiKey);
  if (r.status === 404) { versione = null; return null; }
  if (!r.ok) throw new Error('lettura ' + r.status);
  const d = await r.json(); versione = d.updateTime; return d.fields && d.fields.json ? d.fields.json.stringValue : null;
};
const IMPRONTA = '051a1b2f6e777333087efca73737440e948c1b6de7223fe8ec1127d4a85ee231';
export const entra = async (p) => {
  if (!attiva) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('chimirri|' + p)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('') === IMPRONTA ? 'ok' : 'no'; }
  try {
    const r = await chiama('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + C.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: C.email, password: p, returnSecureToken: true }) }), d = await r.json();
    if (r.ok) { gettone = d.idToken; return 'ok'; }
    const m = (d.error && d.error.message) || ''; return /INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m) ? 'no' : /TOO_MANY/.test(m) ? 'troppi' : 'errore';
  } catch (e) { return 'rete'; }
};
export const salva = async (json) => {
  if (!attiva) return 'ok';
  if (!gettone) return 'accesso';
  try {
    const q = versione ? 'currentDocument.updateTime=' + encodeURIComponent(versione) : 'currentDocument.exists=false';
    const r = await chiama(DOC + '?key=' + C.apiKey + '&' + q, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + gettone }, body: JSON.stringify({ fields: { json: { stringValue: json } } }) });
    if (r.ok) { versione = (await r.json()).updateTime; return 'ok'; }
    if (r.status === 401 || r.status === 403) return 'accesso';
    const d = await r.json().catch(() => ({})), s = (d.error && d.error.status) || ''; return /PRECONDITION|ALREADY_EXISTS|ABORTED/.test(s) ? 'cambiato' : 'errore';
  } catch (e) { return 'rete'; }
};
