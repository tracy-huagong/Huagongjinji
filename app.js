// 华工锦集 · 一口价拍卖 —— 前端逻辑
// 两种模式：
//  1) Supabase 模式：config.js 填了真实 Project URL + anon key 时启用。
//  2) 演示模式：config 还是占位符时，用 localStorage 本地模拟，方便先自测流程。
//     演示数据只在本机浏览器，别人看不到，不要当正式数据。
(function () {
  const cfg = window.HGJ_CONFIG || {};
  const live = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-PROJECT-REF")
    && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR-ANON");
  const sb = live ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  document.getElementById("modeNote").textContent = live ? "" :
    "演示模式（未连接 Supabase）：注册/出价只存在本机浏览器，部署时请按 README 填 config.js。";

  const $ = (id) => document.getElementById(id);
  // ---------------- 中英双语（买家界面；卖家视图保持中文） ----------------
  let lang = localStorage.getItem("hgj_lang") || (((navigator.language || "").toLowerCase().startsWith("en")) ? "en" : "zh");
  const I18N = {
    zh: {
      tagline: "中国古董拍卖 · 浏览不需要注册 · 不收押金 · 页面内不付款，验货满意后再付款",
      register: "注册", login: "登录", logout: "退出登录", authHint: "出价前请先注册或登录",
      pinSetHint: "你的账号还没设 PIN 码，设置后登录需要 PIN，更安全：", pinLabel: "PIN 码（4–6 位数字）", pinLabelShort: "PIN 码", setPin: "设置 PIN",
      addrTitle: "收货地址（出价前填写，只有卖家能看到，你可随时修改）",
      street: "街道", city: "城市", state: "州 / 省", postal: "邮编", country: "国家", saveAddress: "保存地址",
      name: "姓名", phone: "电话", email: "邮箱", regPinLabel: "PIN 码（4–6 位数字，登录时要用）",
      loginHint: "输入注册时用的邮箱或电话 + PIN 码：", idPlaceholder: "邮箱或电话",
      back: "← 返回列表",
      footerRule: "每位买家对每件藏品只有一次出价机会。提交只算意向登记，卖家联系确认后才正式生效；48 小时未回复作废，最高价者联系不上时按价格顺序联系下一位。",
      contactSeller: "联系卖家",
      backupContact: '备用联系方式：Instagram <a href="https://www.instagram.com/tracy.wears.history" target="_blank" rel="noopener">@tracy.wears.history</a>',
      sellerEntry: "卖家入口", addrLabel: "地址", editInfo: "编辑注册信息", saveInfo: "保存修改",
  curPin: "当前 PIN（确认身份；还没设 PIN 可留空）",
  editOk: "注册信息已更新。", editDup: "这个邮箱或电话已被其他买家使用。", editFail: "保存失败：",
      pinHintReg: "PIN 是你自己设的登录密码（4–6 位数字），下次用邮箱或电话 + PIN 登录。请记住它 — 卖家看不到你的 PIN，忘了只能联系卖家处理。",
      pinHintLogin: "PIN 是注册时你自己设的 4–6 位数字。还没设过 PIN 的老买家：先直接登录，登录后首页会出现「设置 PIN」的框，设好即可。",
      msgNeedLogin: "留言需要先登录，这样卖家回复后你能在这里看到。", goLogin: "去登录",
      msgNoAccount: "还没有账号？请先在首页「注册」。", msgItemLabel: "相关藏品", msgNoItem: "（不指定藏品）",
      msgBodyLabel: "留言", msgPlaceholder: "有什么问题想问卖家？", send: "发送",
      bidding: "竞价中", photoSlot: "照片槽<br>（待放真实照片）",
      photoSlotLong: "照片槽（待放真实照片，首图为封面，最多 20 张 + 1 段约 1 分钟视频）",
      refPrice: "参考价：", noRef: "没有参考价", curHigh: "当前最高：", noBids: "暂无出价",
      bidders: (n) => ` · 已有 ${n} 位买家出价`,
      closed: "出价已截止", countdown: (d, ts) => `距出价截止还剩 ${d} 天 ${ts}`,
      watchVideo: "▶ 看视频介绍（Instagram）",
      era: "年代", category: "类别", condition: "品相", deadline: "出价截止：", source: "来源",
      bidStatus: "出价情况", bidStatusLine: (n, a) => `已有 ${n} 位买家出价 · 当前最高 ${a}`,
      bidTitle: "出价",
      bidNote: "出价只有一次机会，请慎重出价。提交只算意向登记，卖家联系确认后才正式生效；48 小时未回复作废。不收押金、页面内不付款，验货满意后再付款。",
      expired: "已到期，不再接受新出价。", bidAmount: "出价（USD）", submitBid: "提交出价",
      loginFirst: "请先注册或登录。", addrFirst: "出价前请先在首页填写收货地址。", invalidAmount: "请输入有效金额。",
      alreadyBid: "你已对这件藏品出过价，出价只有一次机会。", addrRequiredBid: "出价前请先填写收货地址。",
      itemClosed: "这件藏品已截止或下架。", bidOk: "已提交。卖家会联系你确认，确认后才正式生效。",
      submitFail: "提交失败：", loadItemsFail: "读取藏品失败：",
      regRequired: "姓名、电话、邮箱都必填。", pinRule: "请设置 4–6 位数字 PIN 码。", regFail: "注册失败：",
      alreadyReg: "这个邮箱或电话已注册，PIN 不对。请直接用「登录」，或输入注册时设的 PIN。",
      pinWrong: "PIN 不正确。", buyerNotFound: "没找到这个买家，请先注册。", buyerNotFoundPin: "没找到这个买家，或 PIN 不正确。",
      pinRuleShort: "请输入 4–6 位数字 PIN。", pinSetFail: "设置失败：账号可能已设过 PIN（如需修改请联系卖家）。",
      addrRequired: "地址请至少填街道、城市、国家。", addrSaved: "地址已保存。",
      seller: "卖家", me: "我", noMessages: "还没有留言，在下面写第一条吧。",
      msgLoadFail: "读取留言失败：", msgEmpty: "请先写留言内容。", msgSent: "已发送，卖家会回复你。", sendFail: "发送失败："
    },
    en: {
      tagline: "Chinese Antique Auction · Browsing is open, no registration needed · No deposit · No payment on this page — pay after inspection",
      register: "Register", login: "Log in", logout: "Log out", authHint: "Please register or log in before bidding",
      pinSetHint: "Your account has no PIN yet. Set one — you will need it to log in, which is safer:", pinLabel: "PIN (4–6 digits)", pinLabelShort: "PIN", setPin: "Set PIN",
      addrTitle: "Shipping address (fill in before bidding; only the seller can see it, editable anytime)",
      street: "Street", city: "City", state: "State / Province", postal: "ZIP / Postal code", country: "Country", saveAddress: "Save address",
      name: "Name", phone: "Phone", email: "Email", regPinLabel: "PIN (4–6 digits, needed to log in)",
      loginHint: "Enter the email or phone you registered with + your PIN:", idPlaceholder: "Email or phone",
      back: "← Back to list",
      footerRule: "Each buyer gets only one bid per item. A submitted bid is an expression of interest only — it becomes official after the seller contacts you to confirm. No reply within 48 hours voids it; if the highest bidder cannot be reached, the next highest is contacted in order.",
      contactSeller: "Contact Seller",
      backupContact: 'Backup contact: Instagram <a href="https://www.instagram.com/tracy.wears.history" target="_blank" rel="noopener">@tracy.wears.history</a>',
      sellerEntry: "Seller entry", addrLabel: "Address", editInfo: "Edit my info", saveInfo: "Save changes",
  curPin: "Current PIN (to verify it is you; leave blank if you have not set one)",
  editOk: "Your information has been updated.", editDup: "That email or phone is already used by another buyer.", editFail: "Save failed: ",
      pinHintReg: "Your PIN is a login password you choose yourself (4–6 digits). Next time, log in with your email or phone + PIN. Please remember it — the seller cannot see your PIN; if you forget it, contact the seller.",
      pinHintLogin: "Your PIN is the 4–6 digit number you set when registering. If you registered before PINs existed, just log in first — a \u201cSet PIN\u201d box will appear on the home page.",
      msgNeedLogin: "Please log in to leave a message, so you can see the seller's reply here.", goLogin: "Go to log in",
      msgNoAccount: "No account yet? Please register on the home page first.", msgItemLabel: "Related item", msgNoItem: "(No specific item)",
      msgBodyLabel: "Message", msgPlaceholder: "What would you like to ask the seller?", send: "Send",
      bidding: "Bidding", photoSlot: "Photo slot<br>(real photos coming)",
      photoSlotLong: "Photo slot (real photos coming — first photo is the cover, up to 20 photos + 1 short video)",
      refPrice: "Reference price: ", noRef: "No reference price", curHigh: "Current highest: ", noBids: "No bids yet",
      bidders: (n) => ` · ${n} bidder${n > 1 ? "s" : ""} so far`,
      closed: "Bidding closed", countdown: (d, ts) => `Ends in ${d} day${d === 1 ? "" : "s"} ${ts}`,
      watchVideo: "▶ Watch the video (Instagram)",
      era: "Era", category: "Category", condition: "Condition", deadline: "Bidding deadline: ", source: "Source",
      bidStatus: "Bidding status", bidStatusLine: (n, a) => `${n} bidder${n > 1 ? "s have" : " has"} bid · Current highest ${a}`,
      bidTitle: "Place a bid",
      bidNote: "You get only one bid — please bid carefully. A submitted bid is an expression of interest only; it becomes official after the seller contacts you to confirm. No reply within 48 hours voids it. No deposit and no payment on this page — pay after you have inspected the item and are satisfied.",
      expired: "This item has expired and no longer accepts bids.", bidAmount: "Your bid (USD)", submitBid: "Submit bid",
      loginFirst: "Please register or log in first.", addrFirst: "Please fill in your shipping address on the home page before bidding.", invalidAmount: "Please enter a valid amount.",
      alreadyBid: "You have already bid on this item — each buyer gets one bid only.", addrRequiredBid: "Please fill in your shipping address before bidding.",
      itemClosed: "This item is closed or delisted.", bidOk: "Submitted. The seller will contact you to confirm; the bid is official only after confirmation.",
      submitFail: "Submission failed: ", loadItemsFail: "Could not load items: ",
      regRequired: "Name, phone, and email are all required.", pinRule: "Please set a 4–6 digit PIN.", regFail: "Registration failed: ",
      alreadyReg: "This email or phone is already registered, but the PIN does not match. Please use Log in, or enter the PIN you set when registering.",
      pinWrong: "Incorrect PIN.", buyerNotFound: "Buyer not found. Please register first.", buyerNotFoundPin: "Buyer not found, or incorrect PIN.",
      pinRuleShort: "Please enter a 4–6 digit PIN.", pinSetFail: "Could not set PIN: this account may already have one (contact the seller to change it).",
      addrRequired: "Please fill in at least street, city, and country.", addrSaved: "Address saved.",
      seller: "Seller", me: "Me", noMessages: "No messages yet — write the first one below.",
      msgLoadFail: "Could not load messages: ", msgEmpty: "Please write your message first.", msgSent: "Sent. The seller will reply here.", sendFail: "Send failed: "
    }
  };
  const t = (k, ...a) => { const v = I18N[lang][k]; return typeof v === "function" ? v(...a) : (v != null ? v : k); };
  function applyI18n() {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = lang === "en" ? "HuaGong JinJi · Fixed-Price Auction" : "华工锦集 · 一口价拍卖";
    document.querySelectorAll("[data-i18n]").forEach(el => { const v = I18N[lang][el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { const v = I18N[lang][el.dataset.i18nHtml]; if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const v = I18N[lang][el.dataset.i18nPh]; if (typeof v === "string") el.placeholder = v; });
    const lt = $("langToggle"); if (lt) lt.textContent = lang === "en" ? "中文" : "EN";
  }

  const fmt = (n) => n == null ? t("noRef") : "$" + Number(n).toLocaleString("en-US");
  // 公开显示的价格只给约数：向下取整到千（不足千取整到百）再加 +，如 8999 → $8,000+，不露具体金额
  const fmtApprox = (n) => { const v = Number(n); const step = v >= 1000 ? 1000 : 100; return "$" + (Math.floor(v / step) * step).toLocaleString("en-US") + "+"; };
  const itemLabel = (n) => "Item #" + String(n).padStart(3, "0");
  const paddleLabel = (n) => "Buyer #" + String(n).padStart(3, "0");

  // ---------------- 演示模式本地数据 ----------------
  const demoSeed = () => ({
    items: [{
      id: "demo-1", item_no: 1, title: "清代三蓝绣马面裙", era: "清代", category: "服饰",
      condition: "见详情照片", description: "三蓝绣马面裙。照片槽待替换为真实照片。",
      starting_price: null, reference_price: 14788, cover_url: null, photos: [],
      status: "bidding", listed_at: "2026-12-05", deadline: "2027-02-05",
      comps: [
        { title: "（占位）同类记录 1 — 部署前替换为管理 app 里已保存的真实 comp", price: 0, source_name: "待替换", source_url: "https://example.com/replace-me-1" },
        { title: "（占位）同类记录 2 — 部署前替换", price: 0, source_name: "待替换", source_url: "https://example.com/replace-me-2" },
        { title: "（占位）同类记录 3 — 部署前替换", price: 0, source_name: "待替换", source_url: "https://example.com/replace-me-3" },
      ],
    }],
    buyers: [{ id: "demo-b1", paddle_no: 1, name: "", phone: "", email: "buyer001@placeholder.local",
               address_street: null, address_city: null, address_state: null, address_postal: null, address_country: null }],
    bids: [{ item_id: "demo-1", buyer_id: "demo-b1", amount: 5999, status: "pending", created_at: "2026-12-05" }],
    messages: [],
    nextItemNo: 2, nextPaddle: 2,
  });
  const loadDemo = () => { try { return JSON.parse(localStorage.getItem("hgj_demo")) || demoSeed(); } catch { return demoSeed(); } };
  const saveDemo = (d) => localStorage.setItem("hgj_demo", JSON.stringify(d));

  // ---------------- 通用数据访问（屏蔽两种模式差异） ----------------
  let items = [], buyer = null;
  try { buyer = JSON.parse(localStorage.getItem("hgj_buyer") || "null"); } catch {}

  async function fetchItems() {
    if (!live) { const d = loadDemo(); return d.items; }
    const { data, error } = await sb.from("items").select("*").order("item_no");
    if (error) { alert(t("loadItemsFail") + error.message); return []; }
    for (const it of data) {
      const { data: comps } = await sb.from("reference_comps").select("*").eq("item_id", it.id).order("price", { ascending: false });
      it.comps = comps || [];
    }
    return data;
  }
  async function fetchPublicBids(itemId) {
    if (!live) {
      const d = loadDemo();
      return d.bids.filter(b => b.item_id === itemId).map(b => ({
        amount: b.amount, status: b.status,
        bidder_label: paddleLabel((d.buyers.find(x => x.id === b.buyer_id) || {}).paddle_no || 0),
      })).sort((a, b) => b.amount - a.amount);
    }
    const { data } = await sb.from("public_bid_records").select("*").eq("item_id", itemId).order("amount", { ascending: false });
    return data || [];
  }
  function itemState(it) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dl = new Date(it.deadline + "T23:59:59");
    return { expired: today > dl, deadlineDate: dl };
  }

  // ---------------- 网格 ----------------
  async function renderGrid() {
    items = await fetchItems();
    const grid = $("grid"); grid.innerHTML = "";
    for (const it of items) {
      const bids = await fetchPublicBids(it.id);
      const top = bids.length ? Math.max(...bids.map(b => Number(b.amount))) : null;
      const { expired } = itemState(it);
      if (it.status !== "bidding") continue;
      if (expired && !bids.length) continue; // 到期无人出价：自动下架，不显示
      const card = document.createElement("div"); card.className = "item-card";
      card.innerHTML = `
        <div class="cover">${it.cover_url ? `<img src="${it.cover_url}" alt="">` : t("photoSlot")}</div>
        <div class="body">
          <span class="badge">${t("bidding")}</span>
          <p class="meta">${itemLabel(it.item_no)}</p>
          <h3>${it.title}</h3>
          <p class="meta">${t("refPrice")}${fmt(it.reference_price)}</p>
          <p class="meta">${t("curHigh")}${top == null ? t("noBids") : fmtApprox(top)}${bids.length ? t("bidders", bids.length) : ""}</p>
          <p class="meta countdown" data-deadline="${it.deadline}"></p>
        </div>`;
      card.onclick = () => showDetail(it.id);
      grid.appendChild(card);
    }
    tickCountdowns();
  }
  function tickCountdowns() {
    document.querySelectorAll(".countdown").forEach(el => {
      const dl = new Date(el.dataset.deadline + "T23:59:59");
      const ms = dl - new Date();
      el.textContent = ms <= 0 ? t("closed") :
        t("countdown", Math.floor(ms / 864e5), `${String(Math.floor(ms / 36e5) % 24).padStart(2, "0")}:${String(Math.floor(ms / 6e4) % 60).padStart(2, "0")}:${String(Math.floor(ms / 1e3) % 60).padStart(2, "0")}`);
    });
  }
  setInterval(tickCountdowns, 1000);

  // ---------------- 详情 + 出价 ----------------
  let currentDetailId = null;
  async function showDetail(id) {
    const it = items.find(x => x.id === id); if (!it) return;
    currentDetailId = id;
    const bids = await fetchPublicBids(id);
    const { expired } = itemState(it);
    $("gridView").classList.add("hidden"); $("detailView").classList.remove("hidden");
    $("detail").innerHTML = `
      <div class="detail-photo">${it.cover_url ? `<img src="${it.cover_url}" style="max-width:100%">` : t("photoSlotLong")}</div>
      <span class="badge">${t("bidding")}</span> <span class="meta">${itemLabel(it.item_no)}</span>
      <h2>${it.title}</h2>
      ${it.video_url ? `<p><a href="${it.video_url}" target="_blank" rel="noopener">${t("watchVideo")}</a></p>` : ""}
      <p class="meta">${t("era")}：${it.era || ""} · ${t("category")}：${it.category || ""} · ${t("condition")}：${it.condition || ""}</p>
      <p>${it.description || ""}</p>
      <p>${t("deadline")}${it.deadline} <span class="countdown" data-deadline="${it.deadline}"></span></p>
      <p>${t("refPrice")}${fmt(it.reference_price)}</p>
      <ul>${(it.comps || []).map(c => `<li><a href="${c.source_url}" target="_blank" rel="noopener">${c.title} ↗</a> — ${fmt(c.price)}（${t("source")}：${c.source_name || ""}）</li>`).join("")}</ul>
      <h3>${t("bidStatus")}</h3>
      <p>${bids.length ? t("bidStatusLine", bids.length, fmtApprox(Math.max(...bids.map(b => Number(b.amount))))) : t("noBids")}</p>
      <h3>${t("bidTitle")}</h3>
      <p class="meta">${t("bidNote")}</p>
      ${expired ? `<p class='msg'>${t("expired")}</p>` : `
      <label>${t("bidAmount")} <input id="bidAmount" type="number" min="1"></label>
      <button id="bidBtn">${t("submitBid")}</button> <span id="bidMsg" class="msg"></span>`}
    `;
    tickCountdowns();
    const btn = $("bidBtn");
    if (btn) btn.onclick = () => placeBid(it);
  }
  $("backBtn").onclick = () => { currentDetailId = null; $("detailView").classList.add("hidden"); $("gridView").classList.remove("hidden"); renderGrid(); };

  async function placeBid(it) {
    const msg = $("bidMsg");
    if (!buyer) { msg.textContent = t("loginFirst"); return; }
    const amount = Number($("bidAmount").value);
    if (!amount || amount <= 0) { msg.textContent = t("invalidAmount"); return; }
    if (!live) {
      const d = loadDemo();
      if (d.bids.some(b => b.item_id === it.id && b.buyer_id === buyer.id && b.status !== "void")) { msg.textContent = t("alreadyBid"); return; }
      d.bids.push({ item_id: it.id, buyer_id: buyer.id, amount, status: "pending", created_at: new Date().toISOString() });
      saveDemo(d); msg.textContent = "已提交（演示模式）。正式流程：卖家联系确认后才生效。";
      return;
    }
    const { data, error } = await sb.rpc("place_bid", { p_buyer_id: buyer.id, p_item_id: it.id, p_amount: amount });
    if (error) { msg.textContent = t("submitFail") + error.message; return; }
    msg.textContent = { ok: t("bidOk"),
      already_bid: t("alreadyBid"),
      address_required: t("addrRequiredBid"), item_closed: t("itemClosed") }[data] || data;
    if (data === "ok") showDetail(it.id);
  }

  // ---------------- 注册 / 登录 / 地址 ----------------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }
  $("openRegBtn").onclick = () => openModal("regModal");
  $("openLoginBtn").onclick = () => openModal("loginModal");
  document.querySelectorAll(".modal-close").forEach(b => b.onclick = () => closeModal(b.dataset.close));
  document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); }));
  function showBuyer() {
    const has = !!buyer;
    $("authBar").classList.toggle("hidden", has);
    $("userBar").classList.toggle("hidden", !has);
    $("buyerBox").classList.toggle("hidden", !has);
    $("pinBox").classList.toggle("hidden", !(has && !buyer.pin_set));
    if (has) {
      const addr = [buyer.address_street, buyer.address_city, buyer.address_state, buyer.address_postal, buyer.address_country].filter(Boolean).join(", ");
      $("buyerInfo").textContent = `${buyer.name} · ${paddleLabel(buyer.paddle_no)} · ${buyer.email} · ${buyer.phone}` + (addr ? ` · ${t("addrLabel")}：${addr}` : "");
    }
  }
  function setBuyer(b) { buyer = b; localStorage.setItem("hgj_buyer", JSON.stringify(b)); closeModal("regModal"); closeModal("loginModal"); showBuyer(); }
  $("regBtn").onclick = async () => {
    const name = $("regName").value.trim(), phone = $("regPhone").value.trim(), email = $("regEmail").value.trim();
    const pin = $("regPin").value.trim();
    if (!name || !phone || !email) { $("regMsg").textContent = t("regRequired"); return; }
    if (!/^\d{4,6}$/.test(pin)) { $("regMsg").textContent = t("pinRule"); return; }
    if (!live) {
      const d = loadDemo(); let b = d.buyers.find(x => x.email === email || x.phone === phone);
      if (b && b.pin && b.pin !== pin) { $("regMsg").textContent = t("alreadyReg"); return; }
      if (!b) { b = { id: "demo-b" + d.nextPaddle, paddle_no: d.nextPaddle++, name, phone, email, pin: null, pin_set: false, address_street: null, address_city: null, address_state: null, address_postal: null, address_country: null }; d.buyers.push(b); }
      if (!b.pin) { b.pin = pin; b.pin_set = true; }
      saveDemo(d); setBuyer(b); return;
    }
    const { data, error } = await sb.rpc("register_buyer", { p_name: name, p_phone: phone, p_email: email, p_pin: pin });
    if (error) { $("regMsg").textContent = t("regFail") + error.message; return; }
    if (!data || !data.length) { $("regMsg").textContent = t("alreadyReg"); return; }
    setBuyer(data[0]);
  };
  $("idBtn").onclick = async () => {
    const v = $("idInput").value.trim(); if (!v) return;
    const pin = $("idPin").value.trim();
    if (!live) {
      const b = loadDemo().buyers.find(x => x.email === v || x.phone === v);
      if (b && b.pin && b.pin !== pin) { $("loginMsg").textContent = t("pinWrong"); return; }
      if (b) { setBuyer(b); } else $("loginMsg").textContent = t("buyerNotFound");
      return;
    }
    const { data } = await sb.rpc("get_buyer", { p_identifier: v, p_pin: pin });
    if (data && data.length) { setBuyer(data[0]); }
    else $("loginMsg").textContent = t("buyerNotFoundPin");
  };
  $("setPinBtn").onclick = async () => {
    if (!buyer) return;
    const pin = $("setPinInput").value.trim();
    if (!/^\d{4,6}$/.test(pin)) { $("pinMsg").textContent = t("pinRuleShort"); return; }
    if (!live) {
      const d = loadDemo(); const b = d.buyers.find(x => x.id === buyer.id);
      if (b) { b.pin = pin; b.pin_set = true; saveDemo(d); }
      buyer.pin_set = true; setBuyer(buyer); return;
    }
    const { data, error } = await sb.rpc("set_buyer_pin", { p_buyer_id: buyer.id, p_pin: pin });
    if (error || !data) { $("pinMsg").textContent = t("pinSetFail"); return; }
    buyer.pin_set = true; setBuyer(buyer);
  };
  $("logoutBuyer").onclick = () => { buyer = null; localStorage.removeItem("hgj_buyer"); showBuyer(); };
  if ($("openEditInfoBtn")) $("openEditInfoBtn").onclick = () => {
    if (!buyer) return;
    $("eiName").value = buyer.name || ""; $("eiPhone").value = buyer.phone || ""; $("eiEmail").value = buyer.email || "";
    $("eiPin").value = ""; $("eiMsg").textContent = "";
    openModal("editInfoModal");
  };
  if ($("eiSave")) $("eiSave").onclick = async () => {
    if (!buyer) return;
    const name = $("eiName").value.trim(), phone = $("eiPhone").value.trim(), email = $("eiEmail").value.trim();
    if (!name || !phone || !email) { $("eiMsg").textContent = t("regRequired"); return; }
    if (!live) {
      const d = loadDemo();
      if (d.buyers.some(b => b.id !== buyer.id && (b.email.toLowerCase() === email.toLowerCase() || b.phone === phone))) { $("eiMsg").textContent = t("editDup"); return; }
      const rec = d.buyers.find(b => b.id === buyer.id);
      if (rec) { rec.name = name; rec.phone = phone; rec.email = email; saveDemo(d); }
      setBuyer({ ...buyer, name, phone, email });
      closeModal("editInfoModal");
      return;
    }
    const { data: r, error } = await sb.rpc("update_buyer_info", {
      p_buyer_id: buyer.id, p_name: name, p_phone: phone, p_email: email, p_pin: $("eiPin").value.trim() || null
    });
    if (error) { $("eiMsg").textContent = t("editFail") + error.message; return; }
    if (r === "duplicate") { $("eiMsg").textContent = t("editDup"); return; }
    if (r === "pin_wrong") { $("eiMsg").textContent = t("pinWrong"); return; }
    if (r !== "ok") { $("eiMsg").textContent = t("editFail") + r; return; }
    setBuyer({ ...buyer, name, phone, email: email.toLowerCase() });
    closeModal("editInfoModal");
    alert(t("editOk"));
  };

  // ---------------- 联系卖家（站内留言） ----------------
  function renderThread(el, rows) {
    el.innerHTML = rows.length ? rows.map(m => `
      <div class="bubble ${m.sender === "seller" ? "from-seller" : "from-buyer"}">
        <p>${m.body}</p>
        <p class="meta">${m.sender === "seller" ? t("seller") : t("me")}${m.item_no ? " · " + itemLabel(m.item_no) : ""} · ${new Date(m.created_at).toLocaleString()}</p>
      </div>`).join("") : `<p class='msg'>${t("noMessages")}</p>`;
    el.scrollTop = el.scrollHeight;
  }
  async function loadMyThread() {
    if (!buyer) return;
    let rows = [];
    if (!live) {
      const d = loadDemo();
      rows = (d.messages || []).filter(m => m.buyer_id === buyer.id)
        .map(m => ({ ...m, item_no: (d.items.find(x => x.id === m.item_id) || {}).item_no || null }));
    } else {
      const { data, error } = await sb.rpc("get_my_messages", { p_buyer_id: buyer.id });
      if (error) { $("msgMsg").textContent = t("msgLoadFail") + error.message; return; }
      rows = data || [];
    }
    renderThread($("msgThread"), rows);
  }
  $("contactBtn").onclick = async () => {
    openModal("msgModal");
    const logged = !!buyer;
    $("msgNeedLogin").classList.toggle("hidden", logged);
    $("msgMain").classList.toggle("hidden", !logged);
    if (logged) {
      const sel = $("msgItem");
      sel.innerHTML = `<option value=''>${t("msgNoItem")}</option>` +
        items.map(it => `<option value="${it.id}">${itemLabel(it.item_no)} — ${it.title}</option>`).join("");
      await loadMyThread();
    }
  };
  $("msgGoLogin").onclick = () => { closeModal("msgModal"); openModal("loginModal"); };
  $("msgSend").onclick = async () => {
    if (!buyer) return;
    const body = $("msgBody").value.trim();
    if (!body) { $("msgMsg").textContent = t("msgEmpty"); return; }
    const itemId = $("msgItem").value || null;
    if (!live) {
      const d = loadDemo(); if (!d.messages) d.messages = [];
      d.messages.push({ buyer_id: buyer.id, item_id: itemId, sender: "buyer", body, created_at: new Date().toISOString() });
      saveDemo(d);
    } else {
      const { data, error } = await sb.rpc("send_message", { p_buyer_id: buyer.id, p_item_id: itemId, p_body: body });
      if (error || data !== "ok") { $("msgMsg").textContent = t("sendFail") + (error ? error.message : data); return; }
    }
    $("msgBody").value = ""; $("msgMsg").textContent = t("msgSent");
    loadMyThread();
  };

  // 卖家收件箱（密码就是进入卖家视图用的那个密码，只存内存，不落盘）
  let sellerPw = null;
  async function loadSellerInbox() {
    const box = $("sellerInbox");
    if (!live) {
      const d = loadDemo();
      const byBuyer = {};
      (d.messages || []).forEach(m => { (byBuyer[m.buyer_id] = byBuyer[m.buyer_id] || []).push(m); });
      const ids = Object.keys(byBuyer);
      box.innerHTML = ids.length ? "" : "<p class='msg'>还没有买家留言。</p>";
      for (const bid of ids) {
        const b = d.buyers.find(x => x.id === bid) || {};
        const rows = byBuyer[bid].map(m => ({ ...m, item_no: (d.items.find(x => x.id === m.item_id) || {}).item_no || null }));
        const div = document.createElement("div"); div.className = "thread-box";
        div.innerHTML = `<h4>${b.name || ""} · ${paddleLabel(b.paddle_no || 0)}</h4><div class="thread"></div>
          <label>回复 <textarea rows="2"></textarea></label> <button>发送回复</button> <span class="msg"></span>`;
        renderThread(div.querySelector(".thread"), rows);
        div.querySelector("button").onclick = () => {
          const body = div.querySelector("textarea").value.trim(); if (!body) return;
          const dd = loadDemo(); if (!dd.messages) dd.messages = [];
          dd.messages.push({ buyer_id: bid, item_id: rows.length ? rows[rows.length - 1].item_id : null, sender: "seller", body, created_at: new Date().toISOString() });
          saveDemo(dd); loadSellerInbox();
        };
        box.appendChild(div);
      }
      return;
    }
    const { data, error } = await sb.rpc("seller_list_messages", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取留言失败：" + error.message + "（如果还没运行 fix-messages.sql，或留言密码和这里输入的不一致，就会这样。）</p>"; return; }
    const byBuyer = {};
    (data || []).forEach(m => { (byBuyer[m.buyer_id] = byBuyer[m.buyer_id] || []).push(m); });
    const ids = Object.keys(byBuyer);
    box.innerHTML = ids.length ? "" : "<p class='msg'>还没有买家留言。</p>";
    for (const bid of ids) {
      const rows = byBuyer[bid];
      const first = rows[0];
      const div = document.createElement("div"); div.className = "thread-box";
      div.innerHTML = `<h4>${first.buyer_name || ""} · ${paddleLabel(first.paddle_no || 0)}</h4><div class="thread"></div>
        <label>回复 <textarea rows="2"></textarea></label> <button>发送回复</button> <span class="msg"></span>`;
      renderThread(div.querySelector(".thread"), rows);
      div.querySelector("button").onclick = async () => {
        const body = div.querySelector("textarea").value.trim(); if (!body) return;
        const lastItem = [...rows].reverse().find(m => m.item_no);
        const itemId = lastItem ? (items.find(x => x.item_no === lastItem.item_no) || {}).id || null : null;
        const { data: r, error: e2 } = await sb.rpc("seller_reply", { p_password: sellerPw, p_buyer_id: bid, p_item_id: itemId, p_body: body });
        if (e2 || r !== "ok") { div.querySelector(".msg").textContent = "发送失败：" + (e2 ? e2.message : r); return; }
        loadSellerInbox();
      };
      box.appendChild(div);
    }
  }

  // ---------------- 卖家出价管理（作废价格，记录保留） ----------------
  async function loadSellerBids() {
    const box = $("sellerBids");
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：出价管理只在正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_list_bids", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取出价失败：" + error.message + "</p>"; return; }
    if (!data || !data.length) { box.innerHTML = "<p class='msg'>还没有任何出价。</p>"; return; }
    box.innerHTML = "";
    const statusZh = { pending: "待确认", confirmed: "已确认", void: "已作废", unreachable: "联系不上" };
    for (const b of data) {
      const div = document.createElement("div"); div.className = "thread-box";
      div.innerHTML = `<p>${itemLabel(b.item_no)} ${b.item_title || ""} · ${paddleLabel(b.paddle_no || 0)} ${b.buyer_name || ""} · $${Number(b.amount).toLocaleString("en-US")} · ${statusZh[b.status] || b.status} · ${new Date(b.created_at).toLocaleString()}</p>`;
      if (b.status === "pending" || b.status === "confirmed") {
        const btn = document.createElement("button"); btn.textContent = "作废这笔出价"; btn.className = "btn-secondary";
        btn.onclick = async () => {
          if (!confirm("确定作废这笔出价？作废后买家页不再显示这笔价格，但后台记录保留。")) return;
          const { data: r, error: e2 } = await sb.rpc("seller_void_bid", { p_password: sellerPw, p_bid_id: b.bid_id });
          if (e2 || r !== "ok") { alert("作废失败：" + (e2 ? e2.message : r)); return; }
          loadSellerBids(); renderGrid();
        };
        div.appendChild(btn);
      }
      box.appendChild(div);
    }
  }

  // ---------------- 卖家主页：藏品三分类 / 编辑 / 买家汇总评价 ----------------
  let editingItemId = null;
  const statusZhFull = { pending: "待确认", confirmed: "已确认", void: "已作废", unreachable: "联系不上" };
  async function loadSellerItems() {
    const box = $("sellerItems");
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：卖家主页只在正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_list_items", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取藏品失败：" + error.message + "（如果还没运行 fix-seller-dashboard.sql，就会这样。）</p>"; return; }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const groups = { active: [], inactive: [], sold: [] };
    for (const it of data || []) {
      if (it.status === "sold") groups.sold.push(it);
      else if (it.status === "bidding" && new Date(it.deadline + "T23:59:59") >= today) groups.active.push(it);
      else groups.inactive.push(it);
    }
    const renderRow = (it, editable) => {
      const div = document.createElement("div"); div.className = "thread-box";
      div.innerHTML = `<p>${it.cover_url ? `<img src="${it.cover_url}" style="width:64px;height:64px;object-fit:cover;vertical-align:middle"> ` : ""}<strong>${itemLabel(it.item_no)} ${it.title}</strong></p>
        <p class="meta">年代：${it.era || ""} · 起拍价：${it.starting_price == null ? "" : "$" + Number(it.starting_price).toLocaleString("en-US")} · 参考价：${it.reference_price == null ? "没有参考价" : "$" + Number(it.reference_price).toLocaleString("en-US")} · 截止：${it.deadline}</p>
        <p class="meta">出价：${Number(it.bid_count) || 0} 笔${it.top_amount != null ? " · 最高 $" + Number(it.top_amount).toLocaleString("en-US") : ""}</p>
        ${it.seller_remarks ? `<p class="meta">备注：${it.seller_remarks}</p>` : ""}`;
      if (editable) {
        const mk = (label, fn) => { const b = document.createElement("button"); b.textContent = label; b.className = "btn-secondary"; b.onclick = fn; div.appendChild(b); div.appendChild(document.createTextNode(" ")); };
        mk("编辑", () => openItemEditor(it));
        mk("标记已成交", async () => { if (!confirm("确定把这件藏品标记为已成交？标记后不能再编辑。")) return; await setItemStatus(it, "sold"); });
        mk("下架", async () => { if (!confirm("确定下架这件藏品？下架后归入未售出，不能再编辑。")) return; await setItemStatus(it, "delisted"); });
      }
      return div;
    };
    box.innerHTML = "";
    const section = (title, rows, editable) => {
      const h = document.createElement("h4"); h.textContent = title + "（" + rows.length + "）"; box.appendChild(h);
      if (!rows.length) { const p = document.createElement("p"); p.className = "msg"; p.textContent = "暂无。"; box.appendChild(p); }
      rows.forEach(it => box.appendChild(renderRow(it, editable)));
    };
    section("Active Listings（竞价中）", groups.active, true);
    section("Inactive Listings（未售出）", groups.inactive, false);
    section("Sold Items（已成交）", groups.sold, false);
  }
  async function setItemStatus(it, status) {
    const { data: r, error } = await sb.rpc("seller_set_item_status", { p_password: sellerPw, p_item_id: it.id, p_status: status });
    if (error || r !== "ok") { alert("操作失败：" + (error ? error.message : r)); return; }
    loadSellerItems(); renderGrid();
  }
  function openItemEditor(it) {
    editingItemId = it.id;
    $("editTitle").value = it.title || ""; $("editEra").value = it.era || "";
    $("editCategory").value = it.category || ""; $("editCondition").value = it.condition || "";
    $("editSize").value = it.size || ""; $("editDesc").value = it.description || "";
    $("editStart").value = it.starting_price == null ? "" : it.starting_price;
    $("editRef").value = it.reference_price == null ? "" : it.reference_price;
    $("editVideo").value = it.video_url || ""; $("editRemarks").value = it.seller_remarks || "";
    $("editMsg").textContent = "";
    $("itemEditBox").classList.remove("hidden");
    $("itemEditBox").scrollIntoView({ behavior: "smooth" });
  }
  if ($("editCancelBtn")) $("editCancelBtn").onclick = () => { editingItemId = null; $("itemEditBox").classList.add("hidden"); };
  if ($("editSaveBtn")) $("editSaveBtn").onclick = async () => {
    if (!editingItemId) return;
    const title = $("editTitle").value.trim();
    if (!title) { $("editMsg").textContent = "名称不能为空。"; return; }
    const num = (id) => { const v = $(id).value.trim(); return v === "" ? null : Number(v); };
    const { data: r, error } = await sb.rpc("seller_update_item", {
      p_password: sellerPw, p_item_id: editingItemId, p_title: title,
      p_era: $("editEra").value.trim(), p_category: $("editCategory").value.trim(),
      p_condition: $("editCondition").value.trim(), p_size: $("editSize").value.trim(),
      p_description: $("editDesc").value.trim(),
      p_starting_price: num("editStart"), p_reference_price: num("editRef"),
      p_video_url: $("editVideo").value.trim(), p_seller_remarks: $("editRemarks").value.trim()
    });
    if (error || r !== "ok") { $("editMsg").textContent = "保存失败：" + (error ? error.message : (r === "not_active" ? "这件藏品不是竞价中状态，不能编辑。" : r)); return; }
    editingItemId = null; $("itemEditBox").classList.add("hidden");
    loadSellerItems(); renderGrid();
  };
  async function loadSellerBuyers() {
    const box = $("sellerBuyers");
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：买家汇总只在正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_list_buyers", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取买家失败：" + error.message + "</p>"; return; }
    if (!data || !data.length) { box.innerHTML = "<p class='msg'>还没有注册买家。</p>"; return; }
    box.innerHTML = "";
    for (const b of data) {
      const div = document.createElement("div"); div.className = "thread-box";
      const bids = Array.isArray(b.bids) ? b.bids : [];
      div.innerHTML = `<h4>${paddleLabel(b.paddle_no || 0)} ${b.buyer_name || ""}</h4>
        <p class="meta">${b.email || ""} · ${b.phone || ""}</p>
        <p class="meta">出价汇总：共 ${Number(b.total_bids) || 0} 笔（待确认 ${Number(b.pending_count) || 0} · 已确认 ${Number(b.confirmed_count) || 0} · 已作废 ${Number(b.void_count) || 0}）${b.max_amount != null ? " · 最高出价 $" + Number(b.max_amount).toLocaleString("en-US") : ""}</p>
        ${bids.length ? `<ul>${bids.map(x => `<li>${itemLabel(x.item_no)} ${x.title || ""} — $${Number(x.amount).toLocaleString("en-US")} · ${statusZhFull[x.status] || x.status} · ${new Date(x.created_at).toLocaleString()}</li>`).join("")}</ul>` : "<p class='meta'>暂无出价记录。</p>"}
        <label>评分
          <select class="revRating">
            <option value="">未评</option>
            ${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${b.rating === n ? "selected" : ""}>${n} 分</option>`).join("")}
          </select>
        </label>
        <label>评价 <textarea class="revComment" rows="2" placeholder="只有你能看到">${b.review_comment || ""}</textarea></label>
        <button class="btn-secondary revSave">保存评价</button> <span class="msg revMsg"></span>`;
      div.querySelector(".revSave").onclick = async () => {
        const rating = div.querySelector(".revRating").value;
        const comment = div.querySelector(".revComment").value.trim();
        const { data: r, error: e2 } = await sb.rpc("seller_set_buyer_review", {
          p_password: sellerPw, p_buyer_id: b.buyer_id,
          p_rating: rating === "" ? null : Number(rating), p_comment: comment
        });
        div.querySelector(".revMsg").textContent = (e2 || r !== "ok") ? ("保存失败：" + (e2 ? e2.message : r)) : "评价已保存。";
      };
      box.appendChild(div);
    }
  }

  // ---------------- 卖家入口（底部小字，密码门） ----------------
  $("sellerEntry").onclick = async (e) => {
    e.preventDefault();
    const pw = prompt("请输入卖家密码");
    if (!pw) return;
    let ok = false;
    try {
      const r = await fetch("/api/seller-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      ok = (await r.json()).ok === true;
    } catch {}
    if (!ok && !live) {
      // 演示/本地模式：第一次使用时由卖家在此设置密码（与 Muse 版行为一致）
      const saved = localStorage.getItem("hgj_seller_pw");
      if (!saved) { localStorage.setItem("hgj_seller_pw", pw); ok = true; alert("已设置卖家密码（仅本机演示模式）。正式部署请用 Vercel 环境变量 SELLER_PASSWORD。"); }
      else ok = pw === saved;
    }
    if (!ok) { alert("密码不正确。"); return; }
    sellerPw = pw;
    $("buyerView").classList.add("hidden"); $("sellerView").classList.remove("hidden");
    loadSellerInbox(); loadSellerBids(); loadSellerItems(); loadSellerBuyers();
    $("sellerData").innerHTML = live
      ? "<p>已通过密码门。出价确认、买家联系方式与地址请在 Supabase 后台 Table Editor 里处理（bids 表改 status 为 confirmed / void；buyers 表看联系方式），或按 README 给卖家账号加 authenticated 策略后再扩展本页。</p>"
      : "<p>演示模式：本地数据在浏览器 localStorage（hgj_demo）里，可在开发者工具查看。正式卖家数据请在 Supabase 后台处理。</p>";
  };
  $("sellerLogout").onclick = () => { sellerPw = null; $("sellerView").classList.add("hidden"); $("buyerView").classList.remove("hidden"); };
  $("newItemBtn").onclick = async () => {
    const title = $("newTitle").value.trim(); if (!title) { $("sellerMsg").textContent = "请填名称。"; return; }
    const listed = new Date(); const deadline = new Date(listed); deadline.setMonth(deadline.getMonth() + 2);
    const iso = (d) => d.toISOString().slice(0, 10);
    if (!live) {
      const d = loadDemo();
      d.items.push({ id: "demo-" + d.nextItemNo, item_no: d.nextItemNo++, title, era: $("newEra").value.trim(),
        category: "", condition: "", description: "", starting_price: Number($("newStart").value) || null,
        reference_price: null, cover_url: null, photos: [], video_url: ($("newVideo") && $("newVideo").value.trim()) || null,
        status: "bidding", listed_at: iso(listed), deadline: iso(deadline), comps: [] });
      saveDemo(d); $("sellerMsg").textContent = "已上架（演示模式），编号自动生成，截止 = 上架 + 2 个月。"; renderGrid(); return;
    }
    // 照片先传到 Supabase Storage 的 items 桶（公开读），拿到 URL 再上架。
    const files = [...(($("newPhotos") && $("newPhotos").files) || [])].slice(0, 20);
    const urls = [];
    for (const f of files) {
      $("sellerMsg").textContent = "正在上传照片 " + (urls.length + 1) + "/" + files.length + "…";
      const safe = (f.name || "photo.jpg").replace(/[^\w.\-]+/g, "_");
      const path = "item-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "-" + safe;
      const { error: upErr } = await sb.storage.from("items").upload(path, f, { contentType: f.type || "image/jpeg" });
      if (upErr) { $("sellerMsg").textContent = "照片上传失败：" + upErr.message + "（如果提示没有权限，说明 fix-seller-v2.sql 还没运行）"; return; }
      urls.push(sb.storage.from("items").getPublicUrl(path).data.publicUrl);
    }
    // 上架走 seller_add_item 函数：服务端先核对卖家密码（seller_auth），通过才插入。
    // 需要先在 Supabase 运行 fix-seller-v2.sql。items 表本身仍只开公开读。
    const { data: newNo, error } = await sb.rpc("seller_add_item", {
      p_password: sellerPw,
      p_title: title,
      p_era: $("newEra").value.trim(),
      p_starting_price: Number($("newStart").value) || null,
      p_cover_url: urls[0] || null,
      p_photos: urls,
      p_video_url: ($("newVideo") && $("newVideo").value.trim()) || null
    });
    $("sellerMsg").textContent = error ? ("上架失败：" + error.message) : ("已上架，编号 Item #" + String(newNo).padStart(3, "0") + "，截止 = 上架 + 2 个月。");
    if (!error) renderGrid();
  };

  $("langToggle").onclick = () => {
    lang = lang === "en" ? "zh" : "en";
    localStorage.setItem("hgj_lang", lang);
    applyI18n(); showBuyer(); renderGrid();
    if (currentDetailId) showDetail(currentDetailId);
  };
  applyI18n();
  showBuyer(); renderGrid();
})();
