// Local fixtures only. Every simulated endpoint returns an in-browser response.
const Demo = (() => {
  const email = "shopper@demo.invalid";
  const code = "246810";
  const stateKey = "storefront-demo-data";
  const defaultShop = structuredClone(SHOP);
  const sampleDiscount = { code: "DEMO10", kind: "percent", value: 10, active: true, featured: true, note: "Demo offer" };
  const now = Date.now();
  const sampleOrders = [
    { id: "DEMO-1001", product: "pro", email, method: "card", amount: 2500, status: "paid", created: now - 86400000, paidAt: now - 86400000, key: "DEMO-PRO-1001" },
    { id: "DEMO-1002", product: "starter", email, method: "usdt", network: "ton", amount: 10000000, status: "paid", created: now - 3600000, paidAt: now - 3600000 },
    { id: "DEMO-1003", product: "ultimate", email: "guest@demo.invalid", method: "card", amount: 6000, status: "pending", created: now, key: "DEMO-ULTIMATE-1003" },
  ];
  // A fingerprint of shop.js. When the template owner edits shop.js, the shop saved in this browser is dropped
  // so the new copy, prices, and packs show up for returning visitors too.
  const base = JSON.stringify(defaultShop);
  let state = {
    base, shop: defaultShop, orders: sampleOrders, discounts: [sampleDiscount], buyer: false, admin: false,
    keys: { pro: ["DEMO-PRO-1001", "DEMO-PRO-2001"], ultimate: ["DEMO-ULTIMATE-1003", "DEMO-ULTIMATE-2001"] },
  };
  try {
    const saved = JSON.parse(localStorage.getItem(stateKey));
    if (saved) state = saved.base === base ? saved : { ...saved, base, shop: defaultShop };
  } catch {}
  // Orders that were cancelled or refunded no longer use up a limited discount code.
  const counts = o => o.status !== "cancelled" && o.status !== "refunded";
  const uses = code => state.orders.filter(o => o.discount === code && counts(o)).length;
  Object.assign(SHOP, state.shop);

  function save() {
    try { localStorage.setItem(stateKey, JSON.stringify(state)); } catch {}
  }

  const product = id => state.shop.products.find(p => p.id === id);
  const order = id => state.orders.find(o => o.id === id);
  const ref = o => o.id;
  function accent() {
    let custom;
    try { custom = localStorage.getItem("storefront-demo-accent"); } catch {}
    return /^#[0-9a-f]{6}$/i.test(custom) ? custom : SHOP.accent;
  }
  function buyerView(o) {
    return { ...o, ref: ref(o), needsKey: !!product(o.product)?.key, hasKey: !!o.key && o.status === "paid", key: o.revealedAt ? o.key : null };
  }
  function discount(code, pack) {
    const item = state.discounts.find(d => d.code === String(code).trim().toUpperCase() && d.active
      && (!d.expires || d.expires > Date.now()) && (d.limit == null || uses(d.code) < d.limit));
    if (!item || !pack) return null;
    const price = item.kind === "amount" ? pack.price - item.value : pack.price * (1 - item.value / 100);
    const label = item.kind === "amount" ? "$" + item.value + " off" : item.value + "% off";
    return { code: item.code, price: Math.round(Math.max(.01, price) * 100) / 100, label, note: item.note };
  }
  function stock() {
    return Object.fromEntries(state.shop.products.map(p => [
      p.id, p.key ? (state.keys[p.id] || []).filter(k => !state.orders.some(o => o.key === k && o.status !== "cancelled")).length : null,
    ]));
  }
  function placeOrder({ pack, method, network, guest, promo, amount }) {
    const id = "DEMO-" + crypto.getRandomValues(new Uint32Array(1))[0].toString(16).toUpperCase();
    const key = pack.key && (state.keys[pack.id] || []).find(k => !state.orders.some(o => o.key === k && o.status !== "cancelled"));
    const created = Date.now();
    const next = {
      id, product: pack.id, method, network, email: guest ? null : email, status: "paid", created, paidAt: created,
      amount: amount ?? Math.round((promo?.price ?? pack.price) * 100), discount: promo?.code, key: key || null,
    };
    state.orders.unshift(next);
    save();
    return { ref: ref(next), handle: id, licence: key ? { reveal: () => reveal(next) } : null };
  }
  function reveal(item) {
    if (!item || item.status !== "paid" || !item.key) return null;
    item.revealedAt ||= Date.now();
    save();
    return { key: item.key, revealedAt: item.revealedAt };
  }
  const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
  const fail = (message, status = 400) => json({ error: message }, status);

  function adminRequest(action, body) {
    if (action === "login") { state.admin = true; save(); return json({ ok: true }); }
    if (!state.admin) return fail("Open the demo admin first.", 401);
    switch (action) {
      case "logout":
        state.admin = false;
        break;
      case "state":
        return json({
          shop: state.shop, orders: state.orders, cardsLive: false, emailLive: false, webhookLive: false,
          keys: Object.fromEntries(Object.entries(state.keys).map(([id, list]) => [id, list.map(key => {
            const holder = state.orders.find(o => o.key === key && o.status !== "cancelled");
            return { key, order: holder?.id, status: holder ? ({ pending: "held", refunded: "used" }[holder.status] || "sold") : "free" };
          })])),
          discounts: state.discounts.map(d => ({ ...d, used: uses(d.code) })),
        });
      case "keys": {
        const current = state.keys[body.product] || [];
        if (body.remove && state.orders.some(o => o.key === body.remove && o.status !== "cancelled"))
          return fail("This sample key belongs to a demo order.");
        const list = current.filter(key => key !== body.remove);
        const taken = new Set(Object.values(state.keys).flat());
        const added = [...new Set((body.add || []).map(k => String(k).trim()).filter(k => k && !taken.has(k)))];
        state.keys[body.product] = [...list, ...added];
        save();
        return json({ added: added.length });
      }
      case "discounts":
        state.discounts = state.discounts.filter(d => d.code !== (body.remove || body.save?.code));
        if (body.save) state.discounts.push(body.save);
        break;
      case "order": {
        const item = order(body.id);
        if (!item) return fail("Demo order not found.", 404);
        if (body.action === "cancel" && item.status === "pending") item.status = "cancelled";
        else if (body.action === "refund" && item.status === "paid" && !item.revealedAt) {
          item.status = "refunded";
          item.refundedAt = Date.now();
        } else return fail("This action is unavailable for the demo order.");
        break;
      }
      case "shop":
        if (!body.products?.length || !body.help?.length) return fail("Keep at least one pack and one support topic in the demo.");
        state.shop = { ...body, stripePublishableKey: "", usdtTon: "", usdtEth: "", usdtSol: "", siteUrl: "", emailFrom: "", supportEmail: "support@demo.invalid" };
        Object.assign(SHOP, state.shop);
        break;
      case "usdt-check":
        return json({ networks: ["TON", "Ethereum", "Solana"].map(name => ({ name, set: true, ok: true, recent: 0 })) });
      default:
        return fail("Demo action not found.", 404);
    }
    save();
    return json({ ok: true });
  }

  async function request(path, options = {}) {
    const url = new URL(path, "https://storefront.demo.invalid");
    const body = options.body ? JSON.parse(options.body) : {};
    if (url.pathname.startsWith("/api/admin/")) return adminRequest(url.pathname.split("/").at(-1), body);
    switch (url.pathname) {
      case "/api/stock": {
        const offer = state.discounts.find(d => d.featured && d.active);
        return json({ live: true, stock: stock(), offer: offer && discount(offer.code, SHOP.products[0]) });
      }
      case "/api/discount": {
        const offer = discount(body.code, product(body.p));
        return offer ? json(offer) : json({ error: "That demo code is unavailable. Try DEMO10.", badCode: true }, 400);
      }
      case "/api/login/code":
        return json({ demoCode: code });
      case "/api/login/verify":
        if (body.code !== code) return fail("Use the demo code shown on this page.");
        state.buyer = true;
        save();
        return json({ ok: true });
      case "/api/logout":
        state.buyer = false;
        save();
        return json({ ok: true });
      case "/api/me":
        return state.buyer ? json({ email, orders: state.orders.filter(o => o.email === email && ["paid", "refunded"].includes(o.status)).map(buyerView) }) : fail("Sign in first.", 401);
      case "/api/order": {
        const item = order(url.searchParams.get("o"));
        return item ? json({ orders: [buyerView(item)] }) : fail("Demo order not found in this browser.", 404);
      }
      case "/api/reveal": {
        const result = reveal(order(body.o || body.id));
        return result ? json(result) : fail("This demo order has no available key.", 404);
      }
      default:
        return fail("Demo action not found.", 404);
    }
  }
  return { accent, email, placeOrder, request };
})();
