// Read-only trip page for family: route + journal. The token in the link is the only key;
// the server returns no money, documents or personal details.
(async function () {
  const out = document.getElementById("out");
  const cfg = window.BACKPACK_CONFIG || {};
  const tok = decodeURIComponent(location.hash.slice(1));
  function el(tag, props = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) { if (v == null || v === false) continue; if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v); }
    for (const c of kids) if (c != null && c !== false) e.append(c);
    return e;
  }
  const flag = c => /^[A-Z]{2}$/.test(c || "") ? String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt(0))) : "📍";
  const hDate = (s, o = { day: "numeric", month: "long" }) => s ? new Date(s + "T00:00").toLocaleDateString("he-IL", o) : "";
  const iso = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
  const dayDiff = (a, b) => Math.round((new Date(b + "T00:00") - new Date(a + "T00:00")) / 864e5);
  const fail = t => out.replaceChildren(el("p", { class: "sh-msg", text: t }));

  if (!/^[A-Za-z0-9_-]{20,64}$/.test(tok)) return fail("הקישור לא שלם. בקשו מהמטייל/ת לשלוח אותו שוב.");
  let d;
  try {
    const sb = supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await sb.functions.invoke("daily-reminders", { body: { share: tok } });
    if (error || !data?.ok) return fail(navigator.onLine ? "הקישור הזה כבר לא פעיל." : "אין חיבור לאינטרנט.");
    d = data;
  } catch (e) { console.error(e); return fail("לא הצלחנו לטעון. נסו שוב בעוד רגע."); }

  const t = iso(new Date()), name = d.name || "";
  document.title = (name ? `הטיול של ${name}` : "הטיול") + " · Backpack";
  let status = "";
  if (d.start) {
    const n = dayDiff(t, d.start);
    if (n > 0) status = n === 1 ? "טסים מחר! ✈️" : `עוד ${n} ימים להמראה ✈️`;
    else if (!d.end || t <= d.end) status = `יום ${1 - n} בטיול 🌏`;
    else status = "חזרו הביתה 🏠";
  }
  const pls = d.places || [], vis = pls.filter(p => p.visited);
  const here = vis[vis.length - 1];
  const kids = [
    el("h1", { text: name ? `הטיול של ${name}` : "הטיול" }),
    d.route ? el("p", { class: "sh-route", text: d.route.toUpperCase() }) : null,
    (sub => sub ? el("p", { class: "sh-sub", text: sub }) : null)([status, here ? `עכשיו ב${here.name} ${flag(here.country)}` : ""].filter(Boolean).join(" · ")),
  ];
  if (pls.length) kids.push(el("article", { class: "card tape lagoon" }, el("h2", { class: "card-h", text: "המסלול" }),
    ...pls.map(p => el("div", { class: "sh-pl" + (p.visited ? " on" : "") }, el("span", { text: flag(p.country) }), el("b", { text: p.name }),
      el("small", { text: p.visited ? "✓ " + (p.date ? hDate(p.date, { day: "numeric", month: "numeric" }) : "") : "בהמשך" })))));
  const j = d.journal || [];
  kids.push(el("article", { class: "card tape" }, el("h2", { class: "card-h", text: "מהיומן" }),
    ...(j.length ? j.map(e => el("div", { class: "sh-e" },
      el("div", { class: "sh-e-h" }, el("b", { text: hDate(e.date, { weekday: "long", day: "numeric", month: "long" }) }), e.place ? el("span", { text: "📍 " + e.place }) : null),
      ...(() => { const ps = (Array.isArray(e.photos) && e.photos.length ? e.photos : e.photo ? [e.photo] : []).filter(Boolean);
        return ps.length > 1 ? [el("div", { class: "sh-ph" }, ...ps.map(u => el("img", { src: u, alt: "", loading: "lazy" })))] : ps.map(u => el("img", { src: u, alt: "", loading: "lazy" })); })(),
      e.text ? el("p", { text: e.text }) : null)) : [el("p", { class: "muted", text: "עוד אין דפים ביומן." })])));
  kids.push(el("p", { class: "sh-foot", text: "הדף מתעדכן לבד. רעננו כדי לראות דפים חדשים." }));
  out.replaceChildren(...kids.filter(Boolean));
})();
