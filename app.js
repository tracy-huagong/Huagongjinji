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
  const fmt = (n) => n == null ? "没有参考价" : "$" + Number(n).toLocaleString("en-US");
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
    if (error) { alert("读取藏品失败：" + error.message); return []; }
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
        <div class="cover">${it.cover_url ? `<img src="${it.cover_url}" alt="">` : "照片槽<br>（待放真实照片）"}</div>
        <div class="body">
          <span class="badge">竞价中</span>
          <p class="meta">${itemLabel(it.item_no)}</p>
          <h3>${it.title}</h3>
          <p class="meta">参考价：${it.reference_price == null ? "没有参考价" : fmt(it.reference_price)}</p>
          <p class="meta">当前最高：${top == null ? "暂无出价" : fmtApprox(top)}${bids.length ? ` · 已有 ${bids.length} 位买家出价` : ""}</p>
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
      el.textContent = ms <= 0 ? "出价已截止" :
        `距出价截止还剩 ${Math.floor(ms / 864e5)} 天 ${String(Math.floor(ms / 36e5) % 24).padStart(2, "0")}:${String(Math.floor(ms / 6e4) % 60).padStart(2, "0")}:${String(Math.floor(ms / 1e3) % 60).padStart(2, "0")}`;
    });
  }
  setInterval(tickCountdowns, 1000);

  // ---------------- 详情 + 出价 ----------------
  async function showDetail(id) {
    const it = items.find(x => x.id === id); if (!it) return;
    const bids = await fetchPublicBids(id);
    const { expired } = itemState(it);
    $("gridView").classList.add("hidden"); $("detailView").classList.remove("hidden");
    $("detail").innerHTML = `
      <div class="detail-photo">${it.cover_url ? `<img src="${it.cover_url}" style="max-width:100%">` : "照片槽（待放真实照片，首图为封面，最多 20 张 + 1 段约 1 分钟视频）"}</div>
      <span class="badge">竞价中</span> <span class="meta">${itemLabel(it.item_no)}</span>
      <h2>${it.title}</h2>
      <p class="meta">年代：${it.era || ""} · 类别：${it.category || ""} · 品相：${it.condition || ""}</p>
      <p>${it.description || ""}</p>
      <p>出价截止：${it.deadline} <span class="countdown" data-deadline="${it.deadline}"></span></p>
      <p>参考价：${it.reference_price == null ? "没有参考价" : fmt(it.reference_price)}</p>
      <ul>${(it.comps || []).map(c => `<li><a href="${c.source_url}" target="_blank" rel="noopener">${c.title} ↗</a> — ${fmt(c.price)}（来源：${c.source_name || ""}）</li>`).join("")}</ul>
      <h3>出价情况</h3>
      <p>${bids.length ? `已有 ${bids.length} 位买家出价 · 当前最高 ${fmtApprox(Math.max(...bids.map(b => Number(b.amount))))}` : "暂无出价"}</p>
      <h3>出价</h3>
      <p class="meta">出价只有一次机会，请慎重出价。提交只算意向登记，卖家联系确认后才正式生效；48 小时未回复作废。不收押金、页面内不付款，验货满意后再付款。</p>
      ${expired ? "<p class='msg'>已到期，不再接受新出价。</p>" : `
      <label>出价（USD） <input id="bidAmount" type="number" min="1"></label>
      <button id="bidBtn">提交出价</button> <span id="bidMsg" class="msg"></span>`}
    `;
    tickCountdowns();
    const btn = $("bidBtn");
    if (btn) btn.onclick = () => placeBid(it);
  }
  $("backBtn").onclick = () => { $("detailView").classList.add("hidden"); $("gridView").classList.remove("hidden"); renderGrid(); };

  async function placeBid(it) {
    const msg = $("bidMsg");
    if (!buyer) { msg.textContent = "请先注册或登录。"; return; }
    if (!buyer.address_street) { msg.textContent = "出价前请先在首页填写收货地址。"; return; }
    const amount = Number($("bidAmount").value);
    if (!amount || amount <= 0) { msg.textContent = "请输入有效金额。"; return; }
    if (!live) {
      const d = loadDemo();
      if (d.bids.some(b => b.item_id === it.id && b.buyer_id === buyer.id)) { msg.textContent = "你已对这件藏品出过价，出价只有一次机会。"; return; }
      d.bids.push({ item_id: it.id, buyer_id: buyer.id, amount, status: "pending", created_at: new Date().toISOString() });
      saveDemo(d); msg.textContent = "已提交（演示模式）。正式流程：卖家联系确认后才生效。";
      return;
    }
    const { data, error } = await sb.rpc("place_bid", { p_buyer_id: buyer.id, p_item_id: it.id, p_amount: amount });
    if (error) { msg.textContent = "提交失败：" + error.message; return; }
    msg.textContent = { ok: "已提交。卖家会联系你确认，确认后才正式生效。",
      already_bid: "你已对这件藏品出过价，出价只有一次机会。",
      address_required: "出价前请先填写收货地址。", item_closed: "这件藏品已截止或下架。" }[data] || data;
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
    $("buyerBox").classList.toggle("hidden", !has);
    $("pinBox").classList.toggle("hidden", !(has && !buyer.pin_set));
    if (has) {
      $("buyerInfo").textContent = `${buyer.name} · ${paddleLabel(buyer.paddle_no)} · ${buyer.email} · ${buyer.phone}`;
      $("addrStreet").value = buyer.address_street || ""; $("addrCity").value = buyer.address_city || "";
      $("addrState").value = buyer.address_state || ""; $("addrPostal").value = buyer.address_postal || "";
      $("addrCountry").value = buyer.address_country || "";
    }
  }
  function setBuyer(b) { buyer = b; localStorage.setItem("hgj_buyer", JSON.stringify(b)); closeModal("regModal"); closeModal("loginModal"); showBuyer(); }
  $("regBtn").onclick = async () => {
    const name = $("regName").value.trim(), phone = $("regPhone").value.trim(), email = $("regEmail").value.trim();
    const pin = $("regPin").value.trim();
    if (!name || !phone || !email) { $("regMsg").textContent = "姓名、电话、邮箱都必填。"; return; }
    if (!/^\d{4,6}$/.test(pin)) { $("regMsg").textContent = "请设置 4–6 位数字 PIN 码。"; return; }
    if (!live) {
      const d = loadDemo(); let b = d.buyers.find(x => x.email === email || x.phone === phone);
      if (b && b.pin && b.pin !== pin) { $("regMsg").textContent = "这个邮箱或电话已注册，PIN 不对。请直接用「登录」。"; return; }
      if (!b) { b = { id: "demo-b" + d.nextPaddle, paddle_no: d.nextPaddle++, name, phone, email, pin: null, pin_set: false, address_street: null, address_city: null, address_state: null, address_postal: null, address_country: null }; d.buyers.push(b); }
      if (!b.pin) { b.pin = pin; b.pin_set = true; }
      saveDemo(d); setBuyer(b); return;
    }
    const { data, error } = await sb.rpc("register_buyer", { p_name: name, p_phone: phone, p_email: email, p_pin: pin });
    if (error) { $("regMsg").textContent = "注册失败：" + error.message; return; }
    if (!data || !data.length) { $("regMsg").textContent = "这个邮箱或电话已注册，PIN 不对。请直接用「登录」，或输入注册时设的 PIN。"; return; }
    setBuyer(data[0]);
  };
  $("idBtn").onclick = async () => {
    const v = $("idInput").value.trim(); if (!v) return;
    const pin = $("idPin").value.trim();
    if (!live) {
      const b = loadDemo().buyers.find(x => x.email === v || x.phone === v);
      if (b && b.pin && b.pin !== pin) { $("loginMsg").textContent = "PIN 不正确。"; return; }
      if (b) { setBuyer(b); } else $("loginMsg").textContent = "没找到这个买家，请先注册。";
      return;
    }
    const { data } = await sb.rpc("get_buyer", { p_identifier: v, p_pin: pin });
    if (data && data.length) { setBuyer(data[0]); }
    else $("loginMsg").textContent = "没找到这个买家，或 PIN 不正确。";
  };
  $("setPinBtn").onclick = async () => {
    if (!buyer) return;
    const pin = $("setPinInput").value.trim();
    if (!/^\d{4,6}$/.test(pin)) { $("pinMsg").textContent = "请输入 4–6 位数字 PIN。"; return; }
    if (!live) {
      const d = loadDemo(); const b = d.buyers.find(x => x.id === buyer.id);
      if (b) { b.pin = pin; b.pin_set = true; saveDemo(d); }
      buyer.pin_set = true; setBuyer(buyer); return;
    }
    const { data, error } = await sb.rpc("set_buyer_pin", { p_buyer_id: buyer.id, p_pin: pin });
    if (error || !data) { $("pinMsg").textContent = "设置失败：账号可能已设过 PIN（如需修改请联系卖家）。"; return; }
    buyer.pin_set = true; setBuyer(buyer);
  };
  $("addrBtn").onclick = async () => {
    if (!buyer) return;
    const a = { address_street: $("addrStreet").value.trim(), address_city: $("addrCity").value.trim(),
      address_state: $("addrState").value.trim(), address_postal: $("addrPostal").value.trim(), address_country: $("addrCountry").value.trim() };
    if (!a.address_street || !a.address_city || !a.address_country) { $("addrMsg").textContent = "地址请至少填街道、城市、国家。"; return; }
    Object.assign(buyer, a);
    if (!live) { const d = loadDemo(); const b = d.buyers.find(x => x.id === buyer.id); if (b) Object.assign(b, a); saveDemo(d); }
    else await sb.rpc("update_buyer_address", { p_buyer_id: buyer.id, p_street: a.address_street, p_city: a.address_city, p_state: a.address_state, p_postal: a.address_postal, p_country: a.address_country });
    setBuyer(buyer); $("addrMsg").textContent = "地址已保存。";
  };
  $("logoutBuyer").onclick = () => { buyer = null; localStorage.removeItem("hgj_buyer"); showBuyer(); };

  // ---------------- 联系卖家（站内留言） ----------------
  function renderThread(el, rows) {
    el.innerHTML = rows.length ? rows.map(m => `
      <div class="bubble ${m.sender === "seller" ? "from-seller" : "from-buyer"}">
        <p>${m.body}</p>
        <p class="meta">${m.sender === "seller" ? "卖家" : "我"}${m.item_no ? " · " + itemLabel(m.item_no) : ""} · ${new Date(m.created_at).toLocaleString()}</p>
      </div>`).join("") : "<p class='msg'>还没有留言，在下面写第一条吧。</p>";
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
      if (error) { $("msgMsg").textContent = "读取留言失败：" + error.message; return; }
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
      sel.innerHTML = "<option value=''>（不指定藏品）</option>" +
        items.map(it => `<option value="${it.id}">${itemLabel(it.item_no)} — ${it.title}</option>`).join("");
      await loadMyThread();
    }
  };
  $("msgGoLogin").onclick = () => { closeModal("msgModal"); openModal("loginModal"); };
  $("msgSend").onclick = async () => {
    if (!buyer) return;
    const body = $("msgBody").value.trim();
    if (!body) { $("msgMsg").textContent = "请先写留言内容。"; return; }
    const itemId = $("msgItem").value || null;
    if (!live) {
      const d = loadDemo(); if (!d.messages) d.messages = [];
      d.messages.push({ buyer_id: buyer.id, item_id: itemId, sender: "buyer", body, created_at: new Date().toISOString() });
      saveDemo(d);
    } else {
      const { data, error } = await sb.rpc("send_message", { p_buyer_id: buyer.id, p_item_id: itemId, p_body: body });
      if (error || data !== "ok") { $("msgMsg").textContent = "发送失败：" + (error ? error.message : data); return; }
    }
    $("msgBody").value = ""; $("msgMsg").textContent = "已发送，卖家会回复你。";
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
    loadSellerInbox();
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
        reference_price: null, cover_url: null, photos: [], status: "bidding", listed_at: iso(listed), deadline: iso(deadline), comps: [] });
      saveDemo(d); $("sellerMsg").textContent = "已上架（演示模式），编号自动生成，截止 = 上架 + 2 个月。"; renderGrid(); return;
    }
    // 上架走 seller_add_item 函数：服务端先核对卖家密码（seller_auth），通过才插入。
    // 需要先在 Supabase 运行 fix-seller-add-item.sql。items 表本身仍只开公开读。
    const { data: newNo, error } = await sb.rpc("seller_add_item", {
      p_password: sellerPw,
      p_title: title,
      p_era: $("newEra").value.trim(),
      p_starting_price: Number($("newStart").value) || null
    });
    $("sellerMsg").textContent = error ? ("上架失败：" + error.message) : ("已上架，编号 Item #" + String(newNo).padStart(3, "0") + "，截止 = 上架 + 2 个月。");
    if (!error) renderGrid();
  };

  showBuyer(); renderGrid();
})();
