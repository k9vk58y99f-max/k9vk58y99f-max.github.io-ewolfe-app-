// eWolfe 2.34.0 (14.12.2026): membership with Stripe. One Supabase edge function for everything:
//   POST {action:'checkout'}  (signed in)  → Stripe Checkout link (founding price while places are left)
//   POST {action:'portal'}    (signed in)  → Stripe customer portal (cancel, card, invoices)
//   POST from Stripe (header Stripe-Signature) → webhook: writes public.subscriptions
// Deploy with verify_jwt = false (Stripe sends no Supabase token; user actions check the token themselves).
// Secrets (Supabase → Edge Functions → Secrets), never in the app:
//   STRIPE_SECRET_KEY        sk_test_… / sk_live_…
//   STRIPE_WEBHOOK_SECRET    whsec_…
//   STRIPE_PRICE_FOUNDER     price_… (39 € a year, first 100)
//   STRIPE_PRICE_REGULAR     price_… (49 € a year)
// Special prices (e.g. 29 € for the guests of the presentation on 14.12.2026) are Stripe promotion codes: a coupon of 10 € off, duration "forever".
//   APP_URL                  https://k9vk58y99f-max.github.io/k9vk58y99f-max.github.io-ewolfe-app-/
//   STRIPE_API (optional)    only for tests: another address instead of https://api.stripe.com
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are there by themselves.

const env = (k: string) => Deno.env.get(k) || '';
const SB = env('SUPABASE_URL'), SRK = env('SUPABASE_SERVICE_ROLE_KEY');
const STRIPE = env('STRIPE_API') || 'https://api.stripe.com';
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

// ---- Stripe (plain fetch, form-encoded, no library) ----
function form(o: Record<string, unknown>, pre = '', out: string[] = []): string[] {
  for (const [k, v] of Object.entries(o)) {
    if (v === undefined || v === null) continue;
    const key = pre ? `${pre}[${k}]` : k;
    if (typeof v === 'object') form(v as Record<string, unknown>, key, out);
    else out.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(v)));
  }
  return out;
}
async function stripe(method: string, path: string, body?: Record<string, unknown>) {
  const r = await fetch(STRIPE + '/v1/' + path, {
    method,
    headers: { 'Authorization': 'Bearer ' + env('STRIPE_SECRET_KEY'), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body ? form(body).join('&') : undefined,
  });
  const j = await r.json();
  if (!r.ok) throw new Error('stripe: ' + (j.error && j.error.message || r.status));
  return j;
}

// ---- Supabase with the service key ----
async function db(path: string, init: RequestInit = {}) {
  const r = await fetch(SB + path, {
    ...init,
    headers: { 'apikey': SRK, 'Authorization': 'Bearer ' + SRK, 'Content-Type': 'application/json', 'Prefer': 'return=representation', ...(init.headers || {}) },
  });
  const t = await r.text();
  if (!r.ok) throw new Error('db: ' + r.status + ' ' + t);
  return t ? JSON.parse(t) : null;
}
const subOf = async (uid: string) => ((await db('/rest/v1/subscriptions?select=*&user_id=eq.' + uid)) || [])[0] || null;
const upsertSub = (row: Record<string, unknown>) =>
  db('/rest/v1/subscriptions?on_conflict=user_id', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify({ ...row, updated_at: new Date().toISOString() }) });

async function userOf(req: Request) {
  const tok = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!tok) return null;
  const r = await fetch(SB + '/auth/v1/user', { headers: { 'apikey': SRK, 'Authorization': 'Bearer ' + tok } });
  if (!r.ok) return null;
  const u = await r.json();
  return u && u.id ? { id: u.id as string, email: u.email as string, token: tok } : null;
}
// billing_status as the user sees it (trial end, founder places)
async function statusOf(token: string) {
  const r = await fetch(SB + '/rest/v1/rpc/billing_status', { method: 'POST', headers: { 'apikey': SRK, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' }, body: '{}' });
  if (!r.ok) throw new Error('status: ' + r.status);
  return await r.json();
}

async function checkout(u: { id: string; email: string; token: string }) {
  const st = await statusOf(u.token);
  let sub = await subOf(u.id);
  if (sub && sub.paid_until && new Date(sub.paid_until) > new Date() && ['active', 'trialing', 'past_due'].includes(sub.status)) return { already: true };
  let customer = sub && sub.customer_id;
  if (!customer) {
    const c = await stripe('POST', 'customers', { email: u.email, metadata: { user_id: u.id } });
    customer = c.id;
    sub = (await upsertSub({ user_id: u.id, customer_id: customer }))[0];
  }
  // once a founding member, always (also after a break, e.g. while a coach paid): founder price without taking a new place
  const founder = !!st.founder_ever || st.founder_left > 0;
  // a coupon used before (e.g. the 29 € of the guests of 14.12.2026) comes back with the founder; Stripe allows either discounts or promotion codes
  const coupon = founder && sub && sub.coupon ? sub.coupon : null;
  const app = env('APP_URL');
  // paying during the test time loses no day: the paid year starts when the test time ends (Stripe needs at least 48 h for that)
  // the same for the 14 days a former coachee still has (coachee_until); Stripe allows a trial of at most 730 days
  const sec = (ts?: string | null) => ts ? Math.floor(new Date(ts).getTime() / 1000) : 0;
  // 2.36.2: also the end of a free access with an end date (testers), so joining early costs nothing twice
  const trialEnd = Math.min(Math.max(sec(st.trial_end), sec(st.coachee_until), sec(st.free_until)), Math.floor(Date.now() / 1000) + 700 * 86400);
  const useTrial = trialEnd > Math.floor(Date.now() / 1000) + 2 * 86400;
  const s = await stripe('POST', 'checkout/sessions', {
    mode: 'subscription',
    customer,
    client_reference_id: u.id,
    locale: 'de',
    line_items: { 0: { price: founder ? env('STRIPE_PRICE_FOUNDER') : env('STRIPE_PRICE_REGULAR'), quantity: 1 } },
    subscription_data: { metadata: { user_id: u.id, plan: founder ? 'founder' : 'regular' }, trial_end: useTrial ? trialEnd : undefined },
    metadata: { user_id: u.id, plan: founder ? 'founder' : 'regular' },
    allow_promotion_codes: coupon ? undefined : true, // e.g. the code for the guests of 14.12.2026 (29 € a year)
    discounts: coupon ? { 0: { coupon } } : undefined,
    consent_collection: { terms_of_service: 'required' }, // needs the link to the terms in the Stripe settings (Public details)
    success_url: app + '?billing=ok',
    cancel_url: app + '?billing=cancel',
  });
  return { url: s.url };
}

async function portal(u: { id: string }) {
  const sub = await subOf(u.id);
  if (!sub || !sub.customer_id) return { none: true };
  const s = await stripe('POST', 'billing_portal/sessions', { customer: sub.customer_id, return_url: env('APP_URL') });
  return { url: s.url };
}

// ---- webhook ----
async function verify(payload: string, header: string) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]).filter((p) => p.length === 2 && p[0] !== 'v1'));
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  const t = Number(parts.t);
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env('STRIPE_WEBHOOK_SECRET')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(t + '.' + payload)));
  const hex = [...mac].map((b) => b.toString(16).padStart(2, '0')).join('');
  return sigs.some((s) => s.length === hex.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}
const iso = (sec?: number | null) => (sec ? new Date(sec * 1000).toISOString() : null);

// the coupon on a subscription: older Stripe versions send `discount`, newer ones `discounts` (often only ids: then ask again with expand)
async function couponOf(s: Record<string, any>): Promise<{ id: string; amount_off: number | null } | null> {
  const pick = (d: any) => d && typeof d === 'object' && d.coupon && d.coupon.id ? { id: d.coupon.id as string, amount_off: d.coupon.amount_off ?? null } : null;
  let c = pick(s.discount);
  if (!c && Array.isArray(s.discounts) && s.discounts.length) {
    c = pick(s.discounts[0]);
    if (!c && typeof s.discounts[0] === 'string' && s.id) {
      try { const full = await stripe('GET', 'subscriptions/' + s.id + '?expand[]=discounts'); c = pick(full.discounts && full.discounts[0]); } catch (_) { c = null; }
    }
  }
  return c;
}

// write one Stripe subscription into public.subscriptions
async function applySubscription(s: Record<string, any>) {
  let uid: string = s.metadata && s.metadata.user_id;
  if (!uid) {
    const rows = await db('/rest/v1/subscriptions?select=user_id&customer_id=eq.' + encodeURIComponent(s.customer));
    uid = rows && rows[0] && rows[0].user_id;
  }
  if (!uid) return;
  const item = s.items && s.items.data && s.items.data[0];
  const periodEnd: number = s.current_period_end || (item && item.current_period_end) || 0; // newer Stripe versions: on the item
  let paidUntil = iso(periodEnd);
  if (s.status === 'canceled' && s.ended_at && (!periodEnd || s.ended_at < periodEnd)) paidUntil = iso(s.ended_at); // cancelled at once (e.g. withdrawal)
  if (['incomplete', 'incomplete_expired'].includes(s.status)) paidUntil = null;
  const plan = (s.metadata && s.metadata.plan) || (item && item.price && item.price.id === env('STRIPE_PRICE_FOUNDER') ? 'founder' : 'regular');
  const old = await subOf(uid);
  const cp = await couponOf(s);
  await upsertSub({
    user_id: uid,
    customer_id: s.customer,
    subscription_id: s.id,
    plan,
    status: s.status,
    paid_until: paidUntil,
    cancel_at_period_end: !!s.cancel_at_period_end || !!s.cancel_at,
    founder_ever: !!(old && old.founder_ever) || (plan === 'founder' && ['active', 'trialing', 'past_due'].includes(s.status)),
    // a coupon is remembered, never forgotten (a later subscription without one does not take it away)
    coupon: (cp && cp.id) || (old && old.coupon) || null,
    coupon_off_cents: (cp && cp.amount_off) || (old && old.coupon_off_cents) || null,
  });
}

async function webhook(req: Request) {
  const payload = await req.text();
  if (!(await verify(payload, req.headers.get('stripe-signature') || ''))) return json({ error: 'signature' }, 400);
  const ev = JSON.parse(payload);
  const seen = await db('/rest/v1/billing_events?select=id&id=eq.' + encodeURIComponent(ev.id));
  if (seen && seen.length) return json({ ok: true, again: true });
  const o = ev.data && ev.data.object;
  if (ev.type === 'checkout.session.completed' && o.subscription) {
    const uid = o.client_reference_id || (o.metadata && o.metadata.user_id);
    if (uid) await upsertSub({ user_id: uid, customer_id: o.customer, subscription_id: o.subscription });
    await applySubscription(await stripe('GET', 'subscriptions/' + o.subscription));
  } else if (ev.type.startsWith('customer.subscription.')) {
    await applySubscription(o);
  } else if ((ev.type === 'invoice.paid' || ev.type === 'invoice.payment_failed') && (o.subscription || (o.parent && o.parent.subscription_details))) {
    const sid = o.subscription || o.parent.subscription_details.subscription;
    await applySubscription(await stripe('GET', 'subscriptions/' + sid));
  }
  await db('/rest/v1/billing_events', { method: 'POST', body: JSON.stringify({ id: ev.id, type: ev.type }) });
  return json({ ok: true });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  try {
    if (req.headers.get('stripe-signature')) return await webhook(req);
    const u = await userOf(req);
    if (!u) return json({ error: 'not_signed_in' }, 401);
    const body = await req.json().catch(() => ({}));
    if (body.action === 'checkout') return json(await checkout(u));
    if (body.action === 'portal') return json(await portal(u));
    return json({ error: 'action' }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
