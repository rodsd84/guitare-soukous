// Synchronisation entre appareils via Supabase.
// Fonctionne seulement si supabaseUrl et supabaseAnonKey sont renseignés dans config.js.
// Principe : toute la progression est stockée dans une ligne JSON par utilisateur (table « progress »).
// La version la plus récente (updatedAt) gagne.
import { CONFIG } from './config.js';
import { getState, replaceState, onChange } from './store.js';

let client = null;
let user = null;
let pushTimer = null;
let status = 'off'; // off | signed-out | syncing | ok | error
const statusListeners = new Set();
function setStatus(s) { status = s; statusListeners.forEach((f) => f(s, user)); }
export function onSyncStatus(f) { statusListeners.add(f); f(status, user); }
export function syncEnabled() { return !!(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey); }

export async function initSync() {
  if (!syncEnabled()) return;
  try {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
    client = createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey);
    const { data } = await client.auth.getSession();
    user = data.session?.user || null;
    client.auth.onAuthStateChange((_e, session) => {
      const was = user;
      user = session?.user || null;
      if (user && !was) pull();
      setStatus(user ? 'ok' : 'signed-out');
    });
    setStatus(user ? 'ok' : 'signed-out');
    if (user) await pull();
    onChange(() => schedulePush());
    window.addEventListener('online', () => user && pull());
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && user) pull(); });
  } catch (e) {
    console.error(e);
    setStatus('error');
  }
}

export async function signIn(email) {
  if (!client) throw new Error('Synchronisation non configurée');
  const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw error;
}
// Connexion par mot de passe : fonctionne dans l'appli installée sur iPhone/iPad (pas besoin d'ouvrir un e-mail).
export async function signInPassword(email, password) {
  if (!client) throw new Error('Synchronisation non configurée');
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw error;
}
// Définir (ou changer) le mot de passe du compte, une fois connecté (par exemple via le lien sur l'ordinateur).
export async function setPassword(password) {
  if (!client) throw new Error('Synchronisation non configurée');
  const { error } = await client.auth.updateUser({ password });
  if (error) throw error;
}

// Connexion avec le code reçu par e-mail : fonctionne dans l'appli installée sur iPhone/iPad,
// sans avoir à ouvrir le lien (qui, lui, s'ouvre dans Safari).
export async function verifyCode(email, code) {
  if (!client) throw new Error('Synchronisation non configurée');
  const { error } = await client.auth.verifyOtp({ email, token: code.replace(/\s/g, ''), type: 'email' });
  if (error) throw error;
}
export async function signOut() { if (client) await client.auth.signOut(); }

async function pull() {
  if (!client || !user) return;
  setStatus('syncing');
  const { data, error } = await client.from('progress').select('data, updated_at').eq('user_id', user.id).maybeSingle();
  if (error) { setStatus('error'); return; }
  const local = getState();
  if (data?.data && (data.data.updatedAt || 0) > (local.updatedAt || 0)) replaceState(data.data);
  else if (!data || (local.updatedAt || 0) > (data.data?.updatedAt || 0)) await push();
  setStatus('ok');
}

function schedulePush() {
  if (!client || !user) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(push, 1500);
}

async function push() {
  if (!client || !user) return;
  setStatus('syncing');
  const { error } = await client.from('progress').upsert({ user_id: user.id, data: getState(), updated_at: new Date().toISOString() });
  setStatus(error ? 'error' : 'ok');
}
