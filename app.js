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
if (document.addEventListener) document.addEventListener("click", (e) => {
  const t = e.target.closest(".wxToggle");
  if (!t) return;
  e.preventDefault();
  document.querySelectorAll(".wxQr").forEach(q => q.classList.toggle("hidden"));
});
  // ---------------- 中英双语（买家界面；卖家视图保持中文） ----------------
  let lang = localStorage.getItem("hgj_lang") || (((navigator.language || "").toLowerCase().startsWith("en")) ? "en" : "zh");
  const I18N = {
    zh: {
      tagline: "中国古董拍卖 · 浏览不需要注册 · 不收押金 · 不收买家佣金 · 页面内不付款，验货满意后再付款",
      register: "注册", login: "登录", logout: "退出登录", authHint: "出价前请先注册或登录",
      pinSetHint: "你的账号还没设 PIN 码，设置后登录需要 PIN，更安全：", pinLabel: "PIN 码（4–6 位数字）", pinLabelShort: "PIN 码", setPin: "设置 PIN",
      addrTitle: "收货地址（出价前填写，只有卖家能看到，你可随时修改）",
      street: "街道", city: "城市", state: "州 / 省", postal: "邮编", country: "国家", saveAddress: "保存地址",
      name: "姓名", phone: "电话", email: "邮箱", regPinLabel: "PIN 码（4–6 位数字，登录时要用）",
      loginHint: "输入注册时用的邮箱或电话 + PIN 码：", idPlaceholder: "邮箱或电话",
      back: "← 返回列表",
      footerRule: "每位买家对每件藏品只有一次出价机会。提交只算意向登记，卖家联系确认后才正式生效；48 小时未回复作废，最高价者联系不上时按价格顺序联系下一位。",
      contactSeller: "联系卖家",
      backupContact: '备用联系方式：Instagram <a href="https://www.instagram.com/tracy.wears.history" target="_blank" rel="noopener">@tracy.wears.history</a> · 微信：<a href="#" class="wxToggle">Tracy</a>（点击显示二维码）',
      sellerEntry: "卖家入口", addrLabel: "地址", editInfo: "编辑注册信息", saveInfo: "保存修改",
  curPin: "当前 PIN（确认身份；还没设 PIN 可留空）",
  editOk: "注册信息已更新。", editDup: "这个邮箱或电话已被其他买家使用。", editFail: "保存没有成功，请稍后再试。",
      pinHintReg: "PIN 是你自己设的登录密码（4–6 位数字），下次用邮箱或电话 + PIN 登录。请记住它 — 卖家看不到你的 PIN，忘了只能联系卖家处理。",
      pinHintLogin: "PIN 是注册时你自己设的 4–6 位数字。还没设过 PIN 的老买家：先直接登录，登录后首页会出现「设置 PIN」的框，设好即可。", forgotPin: "忘记 PIN？", newBadge: "新", newTitle: "新上市（本周新品）", myBids: "我的出价", myFavs: "我的收藏", savePhoto: "⬇ 保存照片（带水印）", savePhotoBusy: "正在生成带水印照片…", savePhotoFail: "保存失败：这张照片暂时无法生成带水印版本，请稍后再试。", fav: "♡ 收藏", faved: "♥ 已收藏", addCal: "📅 加入日历", soldTitle: "已售出（成交价公开）", museumTitle: "华工锦集博物馆", museumBack: "← 返回首页", backToMuseum: "← 返回博物馆", museumAll: "总览", museumEmpty: "这个分类暂时还没有藏品。", stSold: "已售出", stUnsold: "未售出", stDelisted: "已下架", stClosed: "已截止", museumOverview: (n,b,s2) => `馆藏共 ${n} 件 · 竞价中 ${b} 件 · 已售出 ${s2} 件（收录所有录入过的藏品，含已售与下架）`, museumCats: { textile: "织物", porcelain: "瓷器", jade: "玉器", misc: "杂项" }, museumCount: (n) => `${n} 件`, museumNote: "这件藏品已不在竞价中，仅作博物馆展示。", soldPriceLabel: "成交价：", shareItem: "分享这件藏品", linkCopied: "链接已复制，可以粘贴发送。", similarTitle: "你可能还喜欢", catSub: "关注类别", catSubTitle: "关注类别", catSubHint: "勾选你感兴趣的类别：有新品上架、或关注/收藏的藏品快到截止时，会在「提醒」里出现。", myAlerts: "提醒", noAlerts: "暂时没有新提醒。", alertNew: "新上架", alertDeadline: "快截止了", alertNoBid: "🔴 你收藏的藏品明天截止，你还没有出价", noCategories: "目前还没有可关注的类别。", reviewsTitle: "买家评价", noReviews: "暂时还没有买家评价。", reviewLoginMsg: "完成购买的买家登录后，可以在这里评价整体购买体验。", reviewEligibleNone: "只有完成购买的买家可以评价整体购买体验。", reviewFormTitle: "评价你的购买体验", reviewRating: "整体评分", reviewComment: "评价（可选）", reviewSubmit: "提交评价", reviewPendingMsg: "已提交，卖家审核后会公开显示。", reviewNeedRating: "请选择 1–5 星评分。", noMyBids: "你还没有出价记录。", noMyFavs: "你还没有收藏任何藏品。点进藏品详情页，点「♡ 收藏」即可加入。", needLogin: "请先登录后使用。", bidStPending: "待卖家确认", bidStConfirmed: "已确认", bidStVoid: "已作废", resetTitle: "找回 PIN", resetHint: "输入注册时用的邮箱，我们会把重置链接和重置码发到这个邮箱（几分钟内到，请也看一下垃圾邮件箱）。点邮件里的链接，或在下面输入重置码，设一个新 PIN 即可。", resetSubmit: "发送重置邮件", resetDone: "重置邮件正在发送，几分钟内到你的邮箱（请也看垃圾邮件箱）。点邮件里的链接，或把邮件里的重置码填到下面，设新 PIN。重置码 60 分钟内有效。", emailPlaceholder: "注册邮箱", goRegister: "去注册", resetNotReg: "这个邮箱没有被注册过，要不要重新注册？", loginNotReg: "这个邮箱没有被注册过，要不要重新注册？", loginNotRegPhone: "这个电话没有被注册过，要不要重新注册？", resetCodeLabel: "重置码（邮件里那串）", resetNewPinLabel: "新 PIN 码（4–6 位数字）", resetDo: "设置新 PIN", resetOk: "新 PIN 已设置，请用新 PIN 登录。", resetInvalid: "重置码不对，请检查邮件里的重置码再试（输错 5 次作废）。", resetExpired: "重置码已过期，请重新发送重置邮件。", resetNeedEmail: "请先输入注册时用的邮箱。", resetBadEmail: "找回 PIN 要用注册邮箱，请填邮箱地址。",
      msgNeedLogin: "留言需要先登录，这样卖家回复后你能在这里看到。", goLogin: "去登录",
      msgNoAccount: "还没有账号？请先在首页「注册」。", msgItemLabel: "相关藏品", msgNoItem: "（不指定藏品）",
      msgBodyLabel: "留言", msgPlaceholder: "有什么问题想问卖家？", send: "发送",
      generalChat: "通用咨询", aboutItem: "对应藏品：",
      bidding: "竞价中", photoSlot: "照片槽<br>（待放真实照片）",
      photoSlotLong: "照片槽（待放真实照片，首图为封面，最多 20 张 + 1 段约 1 分钟视频）",
      refPrice: "参考价：", noRef: "没有参考价", curHigh: "当前最高：", noBids: "暂无出价", searchPh: "🔍 搜索藏品：名称、编号、类别、年代…", noResults: "没有找到符合的藏品，换个关键词试试。",
      bidders: (n) => ` · 已有 ${n} 位买家出价`,
      closed: "出价已截止", countdown: (d, ts) => `距出价截止还剩 ${d} 天 ${ts}`,
      watchVideo: "▶ 看视频介绍（Instagram）",
      watchVideoWechat: "▶ 看视频介绍（微信视频号）",
      wechatScan: "微信扫码添加：Tracy华州房产经纪人",
      era: "年代", category: "类别", condition: "品相", deadline: "出价截止：", source: "来源",
      bidStatus: "出价情况", bidStatusLine: (n, a) => `已有 ${n} 位买家出价 · 当前最高 ${a}`,
      bidTitle: "出价",
      bidNote: "出价只有一次机会，请慎重出价。提交只算意向登记，卖家联系确认后才正式生效；48 小时未回复作废。不收押金、页面内不付款，验货满意后再付款。",
      expired: "已到期，不再接受新出价。", bidAmount: "出价（USD）", submitBid: "提交出价",
      taxNote: "提示：你位于华盛顿州 — 华州境内交付或自提，成交时按 Kirkland 销售税 10.4% 在出价之外另加税款；如改为寄往外州交付，则不加华州销售税。",
      taxLine: (tax, total) => `税款（10.4%）：${tax} · 含税总价：${total}`,
      loginFirst: "请先注册或登录。", addrFirst: "出价前请先在首页填写收货地址。", invalidAmount: "请输入有效金额。",
      alreadyBid: "你已出价 — 每位买家对每件藏品只有一次出价机会。", bidFailGeneric: "提交没有成功，请稍后再试，或联系卖家。", addrRequiredBid: "出价前请先填写收货地址。",
      itemClosed: "这件藏品已截止或下架。", bidOk: "出价成功！卖家会联系你确认，确认后才正式生效。",
      submitFail: "提交没有成功，请稍后再试。", loadItemsFail: "藏品加载失败，请刷新页面重试。",
      regRequired: "姓名、电话、邮箱都必填。", pinRule: "请设置 4–6 位数字 PIN 码。", regFail: "注册没有成功，请稍后再试。",
      alreadyReg: "这个邮箱或电话已注册，PIN 不对。请直接用「登录」，或输入注册时设的 PIN。",
      pinWrong: "PIN 不正确。", buyerNotFound: "没找到这个买家，请先注册。", buyerNotFoundPin: "没找到这个买家，或 PIN 不正确。",
      pinRuleShort: "请输入 4–6 位数字 PIN。", pinSetFail: "设置失败：账号可能已设过 PIN（如需修改请联系卖家）。",
      addrRequired: "地址请至少填街道、城市、国家。", addrSaved: "地址已保存。",
      seller: "卖家", me: "我", noMessages: "还没有留言，在下面写第一条吧。",
      msgLoadFail: "留言加载失败，请稍后再试。", msgEmpty: "请先写留言内容。", msgSent: "已发送，卖家会回复你。", sendFail: "发送没有成功，请稍后再试。"
    },
    en: {
      tagline: "Chinese Antique Auction · Browsing is open, no registration needed · No deposit · No buyer's premium · No payment on this page — pay after inspection",
      register: "Register", login: "Log in", logout: "Log out", authHint: "Please register or log in before bidding",
      pinSetHint: "Your account has no PIN yet. Set one — you will need it to log in, which is safer:", pinLabel: "PIN (4–6 digits)", pinLabelShort: "PIN", setPin: "Set PIN",
      addrTitle: "Shipping address (fill in before bidding; only the seller can see it, editable anytime)",
      street: "Street", city: "City", state: "State / Province", postal: "ZIP / Postal code", country: "Country", saveAddress: "Save address",
      name: "Name", phone: "Phone", email: "Email", regPinLabel: "PIN (4–6 digits, needed to log in)",
      loginHint: "Enter the email or phone you registered with + your PIN:", idPlaceholder: "Email or phone",
      back: "← Back to list",
      footerRule: "Each buyer gets only one bid per item. A submitted bid is an expression of interest only — it becomes official after the seller contacts you to confirm. No reply within 48 hours voids it; if the highest bidder cannot be reached, the next highest is contacted in order.",
      contactSeller: "Contact Seller",
      backupContact: 'Backup contact: Instagram <a href="https://www.instagram.com/tracy.wears.history" target="_blank" rel="noopener">@tracy.wears.history</a> · WeChat: <a href="#" class="wxToggle">Tracy</a> (tap to show QR code)',
      sellerEntry: "Seller entry", addrLabel: "Address", editInfo: "Edit my info", saveInfo: "Save changes",
  curPin: "Current PIN (to verify it is you; leave blank if you have not set one)",
  editOk: "Your information has been updated.", editDup: "That email or phone is already used by another buyer.", editFail: "Save didn't go through. Please try again later.",
      pinHintReg: "Your PIN is a login password you choose yourself (4–6 digits). Next time, log in with your email or phone + PIN. Please remember it — the seller cannot see your PIN; if you forget it, contact the seller.",
      pinHintLogin: "Your PIN is the 4–6 digit number you set when registering. If you registered before PINs existed, just log in first — a \u201cSet PIN\u201d box will appear on the home page.", forgotPin: "Forgot your PIN?", newBadge: "NEW", newTitle: "New this week", myBids: "My bids", myFavs: "My favorites", savePhoto: "⬇ Save photo (watermarked)", savePhotoBusy: "Adding watermark…", savePhotoFail: "Could not create the watermarked copy of this photo. Please try again later.", fav: "♡ Save", faved: "♥ Saved", addCal: "📅 Add to calendar", soldTitle: "Sold (final prices shown)", museumTitle: "Huagong Jinji Museum", museumBack: "← Back to home", backToMuseum: "← Back to museum", museumAll: "All", museumEmpty: "No items in this category yet.", stSold: "Sold", stUnsold: "Unsold", stDelisted: "Delisted", stClosed: "Closed", museumOverview: (n,b,s2) => `${n} items in the collection · ${b} bidding · ${s2} sold (every item ever listed, including sold and delisted)`, museumCats: { textile: "Textiles", porcelain: "Porcelain", jade: "Jade", misc: "Miscellaneous" }, museumCount: (n) => `${n} item${n===1?"":"s"}`, museumNote: "This item is no longer up for bidding; shown for the museum collection only.", soldPriceLabel: "Sold for: ", shareItem: "Share this item", linkCopied: "Link copied — you can paste it anywhere.", similarTitle: "You may also like", catSub: "Follow categories", catSubTitle: "Follow categories", catSubHint: "Pick categories you like: new listings and upcoming deadlines for followed or saved items will show under Alerts.", myAlerts: "Alerts", noAlerts: "No new alerts.", alertNew: "New listing", alertDeadline: "Ending soon", alertNoBid: "🔴 Ends tomorrow · you have not bid yet", noCategories: "No categories to follow yet.", reviewsTitle: "Buyer reviews", noReviews: "No buyer reviews yet.", reviewLoginMsg: "Buyers who completed a purchase can log in and rate the overall buying experience here.", reviewEligibleNone: "Only buyers who completed a purchase can rate the buying experience.", reviewFormTitle: "Rate your buying experience", reviewRating: "Overall rating", reviewComment: "Review (optional)", reviewSubmit: "Submit review", reviewPendingMsg: "Submitted. It will appear publicly after the seller approves it.", reviewNeedRating: "Please choose a 1–5 star rating.", noMyBids: "You have not placed any bids yet.", noMyFavs: "No favorites yet. Open an item and tap “♡ Save”.", needLogin: "Please log in first.", bidStPending: "Pending seller confirmation", bidStConfirmed: "Confirmed", bidStVoid: "Voided", resetTitle: "Reset PIN", resetHint: "Enter the email you registered with and we will email you a reset link and code (within a few minutes — please also check spam). Tap the link in the email, or enter the code below, to set a new PIN.", resetSubmit: "Send reset email", resetDone: "Your reset email is on its way and should arrive within a few minutes (please also check spam). Tap the link in the email, or enter the code below, to set a new PIN. The code is valid for 60 minutes.", emailPlaceholder: "Registered email", goRegister: "Register", resetNotReg: "This email has not been registered. Would you like to register?", loginNotReg: "This email has not been registered. Would you like to register?", loginNotRegPhone: "This phone number has not been registered. Would you like to register?", resetCodeLabel: "Reset code (from the email)", resetNewPinLabel: "New PIN (4–6 digits)", resetDo: "Set new PIN", resetOk: "Your new PIN is set. Please log in with it.", resetInvalid: "That reset code does not match. Please check the code in the email and try again (5 wrong tries void it).", resetExpired: "That reset code has expired. Please send a new reset email.", resetNeedEmail: "Please enter the email you registered with.", resetBadEmail: "PIN reset works by email — please enter your email address.",
      msgNeedLogin: "Please log in to leave a message, so you can see the seller's reply here.", goLogin: "Go to log in",
      msgNoAccount: "No account yet? Please register on the home page first.", msgItemLabel: "Related item", msgNoItem: "(No specific item)",
      msgBodyLabel: "Message", msgPlaceholder: "What would you like to ask the seller?", send: "Send",
      generalChat: "General inquiry", aboutItem: "About: ",
      bidding: "Bidding", photoSlot: "Photo slot<br>(real photos coming)",
      photoSlotLong: "Photo slot (real photos coming — first photo is the cover, up to 20 photos + 1 short video)",
      refPrice: "Reference price: ", noRef: "No reference price", curHigh: "Current highest: ", noBids: "No bids yet", searchPh: "🔍 Search: name, number, category, era…", noResults: "No items match your search — try another keyword.",
      bidders: (n) => ` · ${n} bidder${n > 1 ? "s" : ""} so far`,
      closed: "Bidding closed", countdown: (d, ts) => `Ends in ${d} day${d === 1 ? "" : "s"} ${ts}`,
      watchVideo: "▶ Watch the video (Instagram)",
      watchVideoWechat: "▶ Watch the video (WeChat Channels)",
      wechatScan: "Add on WeChat — scan the QR code: Tracy华州房产经纪人",
      era: "Era", category: "Category", condition: "Condition", deadline: "Bidding deadline: ", source: "Source",
      bidStatus: "Bidding status", bidStatusLine: (n, a) => `${n} bidder${n > 1 ? "s have" : " has"} bid · Current highest ${a}`,
      bidTitle: "Place a bid",
      bidNote: "You get only one bid — please bid carefully. A submitted bid is an expression of interest only; it becomes official after the seller contacts you to confirm. No reply within 48 hours voids it. No deposit and no payment on this page — pay after you have inspected the item and are satisfied.",
      expired: "This item has expired and no longer accepts bids.", bidAmount: "Your bid (USD)", submitBid: "Submit bid",
      taxNote: "Note: you are visiting from Washington State — for delivery or pickup within Washington, Kirkland sales tax of 10.4% will be added on top of the winning bid; if the item is shipped and delivered outside Washington instead, no WA sales tax is charged.",
      taxLine: (tax, total) => `Tax (10.4%): ${tax} · Total incl. tax: ${total}`,
      loginFirst: "Please register or log in first.", addrFirst: "Please fill in your shipping address on the home page before bidding.", invalidAmount: "Please enter a valid amount.",
      alreadyBid: "You have already bid — each buyer gets one bid per item.", bidFailGeneric: "Your bid didn't go through. Please try again later, or contact the seller.", addrRequiredBid: "Please fill in your shipping address before bidding.",
      itemClosed: "This item is closed or delisted.", bidOk: "Bid placed successfully! The seller will contact you to confirm; it becomes official after confirmation.",
      submitFail: "Submission didn't go through. Please try again later.", loadItemsFail: "Could not load items. Please refresh and try again.",
      regRequired: "Name, phone, and email are all required.", pinRule: "Please set a 4–6 digit PIN.", regFail: "Registration didn't go through. Please try again later.",
      alreadyReg: "This email or phone is already registered, but the PIN does not match. Please use Log in, or enter the PIN you set when registering.",
      pinWrong: "Incorrect PIN.", buyerNotFound: "Buyer not found. Please register first.", buyerNotFoundPin: "Buyer not found, or incorrect PIN.",
      pinRuleShort: "Please enter a 4–6 digit PIN.", pinSetFail: "Could not set PIN: this account may already have one (contact the seller to change it).",
      addrRequired: "Please fill in at least street, city, and country.", addrSaved: "Address saved.",
      seller: "Seller", me: "Me", noMessages: "No messages yet — write the first one below.",
      msgLoadFail: "Could not load messages. Please try again later.", msgEmpty: "Please write your message first.", msgSent: "Sent. The seller will reply here.", sendFail: "Send didn't go through. Please try again later."
    }
  };
  const t = (k, ...a) => { const v = I18N[lang][k]; return typeof v === "function" ? v(...a) : (v != null ? v : k); };
  function applyI18n() {
    if ($("itemSearch")) $("itemSearch").placeholder = t("searchPh");
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = lang === "en" ? "HuaGong JinJi · Fixed-Price Auction" : "华工锦集 · 一口价拍卖";
    document.querySelectorAll("[data-i18n]").forEach(el => { const v = I18N[lang][el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { const v = I18N[lang][el.dataset.i18nHtml]; if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { const v = I18N[lang][el.dataset.i18nPh]; if (typeof v === "string") el.placeholder = v; });
    const lt = $("langToggle"); if (lt) lt.textContent = lang === "en" ? "中文" : "EN";
    const mlt = $("museumLangToggle"); if (mlt) mlt.textContent = lang === "en" ? "中文" : "EN";
  }

  const fmt = (n) => n == null ? t("noRef") : "$" + Number(n).toLocaleString("en-US");
  // 公开显示的价格只给约数：向下取整到千（不足千取整到百）再加 +，如 8999 → $8,000+，不露具体金额
  const fmtApprox = (n) => { const v = Number(n); const step = v >= 1000 ? 1000 : 100; return "$" + (Math.floor(v / step) * step).toLocaleString("en-US") + "+"; };
  // Kirkland, WA combined sales tax (WA DOR location 1716: 6.5% state + 3.9% local = 10.4%, 2026). 税率调整时只改这一处。
  const TAX_RATE = 0.104;
  const fmtTax = (n) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const taxOf = (amount) => Number(amount) * TAX_RATE;
  const inclTax = (amount) => Number(amount) * (1 + TAX_RATE);
  const itemLabel = (n) => "Item #" + String(n).padStart(3, "0");
  const itemTitle = (it) => (it && lang === "en" && it.title_en) ? it.title_en : (it ? (it.title || "") : "");
  // ---------------- 单件藏品分享链接 ----------------
  const SITE_BASE = "https://huagongjinji.vercel.app";
  function itemShareUrl(it) { return SITE_BASE + "/?item=" + String(it.item_no).padStart(3, "0"); }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand && document.execCommand("copy");
      ta.remove(); return !!ok;
    } catch { return false; }
  }
  function upsertMeta(attr, key, content) {
    if (!content || !document.head) return;
    let el = document.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute("content", content);
  }
  function setShareMeta(it) {
    const title = itemLabel(it.item_no) + " " + itemTitle(it) + " · 华工锦集";
    const desc = (it.description || "") + " " + t("refPrice") + fmt(it.reference_price);
    try { document.title = title; } catch {}
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", desc.trim());
    upsertMeta("property", "og:image", it.cover_url || "");
    upsertMeta("property", "og:url", itemShareUrl(it));
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", desc.trim());
    upsertMeta("name", "twitter:image", it.cover_url || "");
  }
  async function shareItem(it, msgEl) {
    const url = itemShareUrl(it);
    const title = itemLabel(it.item_no) + " " + itemTitle(it) + " · 华工锦集";
    if (navigator.share) {
      try { await navigator.share({ title, text: title + " · " + t("refPrice") + fmt(it.reference_price) + "\n" + url, url }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    const ok = await copyText(url);
    if (msgEl) msgEl.textContent = ok ? t("linkCopied") : url;
  }
  // 访客地区：先用 IP 归属地判断（ipapi.co 免费接口），拿不到时用时区兜底。
  // 中国大陆（CN）买家看微信视频号链接，其他地区看 Instagram 链接；
  // 首选链接没填时自动用另一个兜底。地区判断是异步的，先按非中国渲染，
  // 判断出是中国后自动重渲染把链接换过来。
  let regionCC = "";
  let visitorState = ""; // 访客所在州（美国州代码，如 "WA"）；拿不到为空。税费提示只对华州访客显示（Tracy 2026-12-09 定）。
  async function detectRegion() {
    try {
      const ctrl = new AbortController(); const to = setTimeout(() => ctrl.abort(), 2500);
      const r = await fetch("https://ipapi.co/json/", { signal: ctrl.signal }); clearTimeout(to);
      if (r && r.ok) { const j = await r.json(); if (j && j.country_code) return { cc: String(j.country_code).toUpperCase(), state: String(j.region_code || "").toUpperCase() }; }
    } catch {}
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (["Asia/Shanghai", "Asia/Chongqing", "Asia/Chungking", "Asia/Harbin", "Asia/Urumqi", "Asia/Kashgar"].includes(tz)) return { cc: "CN", state: "" };
      if (tz === "America/Los_Angeles") return { cc: "", state: "WA" }; // 时区兜底：该时区基本对应华州，仅用于税费提示是否显示
    } catch {}
    return { cc: "", state: "" };
  }
  const isWAVisitor = () => visitorState === "WA";
  function pickVideo(it) {
    if (!it) return null;
    if (regionCC === "CN" && it.video_url_wechat) return { url: it.video_url_wechat, key: "watchVideoWechat" };
    if (it.video_url) return { url: it.video_url, key: "watchVideo" };
    if (it.video_url_wechat) return { url: it.video_url_wechat, key: "watchVideoWechat" };
    return null;
  }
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
  let items = [], allItemsCache = [], buyer = null;
  try { buyer = JSON.parse(localStorage.getItem("hgj_buyer") || "null"); } catch {}

  async function fetchItems() {
    if (!live) { const d = loadDemo(); return d.items; }
    const data = [];
    for (let off = 0; ; off += 1000) {
      const { data: page, error } = await sb.from("items").select("*").order("item_no").range(off, off + 999);
      if (error) { console.error(error); alert(t("loadItemsFail")); return []; }
      data.push(...(page || []));
      if (!page || page.length < 1000) break;
    }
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
  // ---------------- 访问统计 ----------------
  // 访客来源识别：链接标记 utm_source 优先（如 ?utm_source=instagram），
  // 其次看来路域名（Instagram / Facebook / Google 等），都没有记为 direct。
  // 同一会话内记住来源，详情浏览也归到进入网站的那个渠道。
  function detectSource() {
    try {
      const norm = (s) => ({ ig: "instagram", insta: "instagram", fb: "facebook", wx: "wechat", weixin: "wechat" }[s] || s);
      const qs0 = new URLSearchParams(location.search);
      const utm = (qs0.get("utm_source") || qs0.get("s") || "").toLowerCase().trim();
      if (utm) {
        const v = norm(utm).slice(0, 24);
        try { sessionStorage.setItem("hgj_source", v); } catch {}
        return v;
      }
      let saved = null;
      try { saved = sessionStorage.getItem("hgj_source"); } catch {}
      if (saved) return saved;
      let src = "direct";
      // App 内置浏览器打开时，来路信息常被去掉，但浏览器标识里带 App 名字，可据此识别渠道。
      const ua = (navigator.userAgent || "").toLowerCase();
      if (ua.includes("micromessenger")) src = "wechat";
      else if (ua.includes("instagram")) src = "instagram";
      else if (ua.includes("fban") || ua.includes("fbav") || ua.includes("fb_iab")) src = "facebook";
      else if (ua.includes("tiktok") || ua.includes("musical_ly")) src = "tiktok";
      else if (ua.includes("xiaohongshu") || ua.includes("xhs")) src = "xiaohongshu";
      const ref = document.referrer || "";
      if (ref) {
        let host = "";
        try { host = new URL(ref).hostname.toLowerCase(); } catch {}
        if (src === "direct" && host && host !== location.hostname) {
          if (host.includes("instagram")) src = "instagram";
          else if (host.includes("facebook") || host === "fb.com") src = "facebook";
          else if (host.includes("google.")) src = "google";
          else if (host.includes("bing.")) src = "bing";
          else if (host.includes("weixin") || host.includes("qq.com")) src = "wechat";
          else if (host.includes("xiaohongshu") || host.includes("xhslink")) src = "xiaohongshu";
          else if (host.includes("youtube") || host === "youtu.be") src = "youtube";
          else src = host.replace(/^www\./, "").slice(0, 24);
        }
      }
      try { sessionStorage.setItem("hgj_source", src); } catch {}
      return src;
    } catch { return "direct"; }
  }
  function logSiteEvent(itemId) {
    if (!live) return;
    // 带地区+来源写入（地区只存国家/州代码，不存 IP）；新函数还没上线时自动回退到旧函数，保证计数不断。
    const payload = { p_item_id: itemId || null, p_country: regionCC || null, p_region: visitorState || null, p_source: detectSource() };
    try {
      sb.rpc("log_site_event_s", payload).then(({ error }) => {
        if (error) {
          try {
            sb.rpc("log_site_event_r", { p_item_id: itemId || null, p_country: regionCC || null, p_region: visitorState || null }).then(({ error: e2 }) => {
              if (e2) { try { sb.rpc("log_site_event", { p_item_id: itemId || null }).then(() => {}, () => {}); } catch {} }
            }, () => {});
          } catch {}
        }
      }, () => {});
    } catch {}
  }
  let viewCounts = {}; // item_id -> 详情访问次数（买家页排序用）
  async function refreshViewCounts() {
    if (!live) return;
    try {
      const { data } = await sb.rpc("get_item_view_counts");
      const m = {};
      (data || []).forEach(r => { m[r.item_id] = Number(r.views) || 0; });
      viewCounts = m;
    } catch {}
  }
  // ---------------- 日历（.ics 下载） ----------------
  function downloadICS(it) {
    const d = String(it.deadline || "").replace(/-/g, "");
    if (!d) return;
    const esc = (x) => String(x || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//HuaGongJinJi//Auction//CN", "BEGIN:VEVENT",
      "UID:item-" + it.item_no + "@huagongjinji", "DTSTART:" + d + "T230000", "DTEND:" + d + "T235959",
      "SUMMARY:" + esc(itemLabel(it.item_no) + " " + (it.title || "") + " 出价截止"),
      "DESCRIPTION:" + esc("华工锦集藏品出价截止日。Item #" + String(it.item_no).padStart(3, "0") + " " + (it.title || "") + " — https://huagongjinji.vercel.app"),
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:出价明天截止", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "item-" + String(it.item_no).padStart(3, "0") + "-deadline.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  // ---------------- 收藏 ----------------
  let myFavIds = new Set();
  async function loadMyFavs() {
    myFavIds = new Set();
    if (!live || !buyer) return;
    try { const { data } = await sb.rpc("get_my_favorites", { p_buyer_id: buyer.id }); (data || []).forEach(r => myFavIds.add(r.item_id)); } catch {}
  }
  let gridQuery = "";
  let sellerQuery = "";
  function itemMatches(it, q) {
    const query = (q || "").trim().toLowerCase();
    if (!query) return true;
    const hay = [it.title || "", it.title_en || "", it.category || "", it.era || "", it.description || "", String(it.item_no || ""), itemLabel(it.item_no || 0)].join(" ").toLowerCase();
    return query.split(/\s+/).every(w => hay.includes(w));
  }
  let gridSeq = 0;
  // 上市未满 7 天 = 新上市；满 7 天自动按普通藏品处理
  function isNewItem(it) {
    if (!it.listed_at) return false;
    const age = Date.now() - new Date(it.listed_at + "T00:00:00").getTime();
    return age >= 0 && age < 7 * 864e5;
  }
  // 买家页排序：浏览量最高的 2 件在最前，其后是新上市（按浏览量），再其后是其余藏品（按浏览量）
  function orderForBuyers(rows) {
    const head = rows.slice(0, 2);
    const rest = rows.slice(2);
    return [...head, ...rest.filter(isNewItem), ...rest.filter(x => !isNewItem(x))];
  }
  function newBadgeHtml(it) { return isNewItem(it) ? ` <span class="new-badge">${t("newBadge")}</span>` : ""; }
  // 详情页标题旁图标（Tracy 2026-12-09 指定款式：纸飞机分享 + 空心爱心收藏，放在名称/新徽章之后）
  const PLANE_SVG = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 L11 13"/><path d="M22 2 L15 22 L11 13 L2 9 Z"/></svg>`;
  const HEART_SVG = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  const HEART_FULL_SVG = `<svg viewBox="0 0 24 24" width="21" height="21" fill="#c0392b" stroke="#c0392b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  function heartSvg(on) { return on ? HEART_FULL_SVG : HEART_SVG; }
  async function renderGrid() {
    // 防重复：renderGrid 会被初始化、语言切换、地区识别多次触发。
    // 旧写法边查出价边逐个 append，两次渲染交错时同一藏品会出现两次。
    // 新写法：先把数据全部查好，最后一次性同步写入，且只认最后一次渲染。
    const seq = ++gridSeq;
    const allRows = await fetchItems();
    allItemsCache = allRows;
    await refreshViewCounts();
    if (seq !== gridSeq) return;
    const baseSorted = allRows.filter(it => itemMatches(it, gridQuery))
      .sort((a, b) => ((viewCounts[b.id] || 0) - (viewCounts[a.id] || 0)) || (a.item_no - b.item_no)); // 先按访问次数排
    const rows = orderForBuyers(baseSorted); // 再把新上市的挪到第 3 位起
    items = rows;
    const prepared = [];
    for (const it of rows) {
      const bids = await fetchPublicBids(it.id);
      if (seq !== gridSeq) return;
      const top = bids.length ? Math.max(...bids.map(b => Number(b.amount))) : null;
      const { expired } = itemState(it);
      if (it.status !== "bidding") continue;
      if (expired && !bids.length) continue; // 到期无人出价：自动下架，不显示
      prepared.push({ it, top, bidCount: bids.length });
    }
    if (seq !== gridSeq) return;
    const grid = $("grid"); grid.innerHTML = "";
    if (!prepared.length) { grid.innerHTML = "<p class='msg'>" + (gridQuery ? t("noResults") : t("noItems")) + "</p>"; tickCountdowns(); renderMuseum(allRows); renderSold(); return; }
    for (const { it, top, bidCount } of prepared) {
      const card = document.createElement("div"); card.className = "item-card";
      card.innerHTML = `
        <div class="cover">${it.cover_url ? `<img src="${it.cover_url}" alt="">` : t("photoSlot")}</div>
        <div class="body">
          <span class="badge">${t("bidding")}</span>
          <h3>${itemTitle(it)}${newBadgeHtml(it)} <button class="icon-btn favBtn${myFavIds.has(it.id) ? " faved" : ""}" title="${t("fav")}" aria-label="${t("fav")}">${myFavIds.has(it.id) ? "♥" : "♡"}</button></h3>
          ${(() => { const v = pickVideo(it); return v ? `<p class="meta"><a href="${v.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${t(v.key)}</a></p>` : ""; })()}
          <p class="meta">${t("refPrice")}${fmt(it.reference_price)}</p>
          <p class="meta">${t("curHigh")}${top == null ? t("noBids") : fmtApprox(top)}${bidCount ? t("bidders", bidCount) : ""}</p>
          <p class="meta countdown" data-deadline="${it.deadline}"></p>
        </div>`;
      const fbtn = card.querySelector(".favBtn");
      fbtn.onclick = async (e) => {
        e.stopPropagation();
        if (!buyer) { openModal("loginModal"); return; }
        if (!live) { myFavIds.has(it.id) ? myFavIds.delete(it.id) : myFavIds.add(it.id); }
        else {
          const { data: r, error } = await sb.rpc("toggle_favorite", { p_buyer_id: buyer.id, p_item_id: it.id });
          if (error) return;
          if (r === "added") myFavIds.add(it.id); else myFavIds.delete(it.id);
        }
        const on = myFavIds.has(it.id);
        fbtn.textContent = on ? "♥" : "♡"; fbtn.classList.toggle("faved", on);
      };
      card.onclick = () => showDetail(it.id);
      grid.appendChild(card);
    }
    // 新上市专区：仅登录买家可见；一周内的新品集中展示，满一周自动回到普通列表逻辑
    const nsec = $("newSection"), ngrid = $("newGrid");
    if (nsec && ngrid) {
      const news = (buyer && !gridQuery) ? prepared.filter(x => isNewItem(x.it)) : [];
      nsec.classList.toggle("hidden", !news.length);
      ngrid.innerHTML = "";
      for (const { it, top, bidCount } of news) {
        const c2 = document.createElement("div"); c2.className = "item-card";
        c2.innerHTML = `
        <div class="cover">${it.cover_url ? `<img src="${it.cover_url}" alt="">` : t("photoSlot")}</div>
        <div class="body">
          <span class="badge">${t("bidding")}</span>
          <h3>${itemTitle(it)}${newBadgeHtml(it)} <button class="icon-btn favBtn${myFavIds.has(it.id) ? " faved" : ""}" title="${t("fav")}" aria-label="${t("fav")}">${myFavIds.has(it.id) ? "♥" : "♡"}</button></h3>
          <p class="meta">${t("refPrice")}${fmt(it.reference_price)}</p>
          <p class="meta">${t("curHigh")}${top == null ? t("noBids") : fmtApprox(top)}${bidCount ? t("bidders", bidCount) : ""}</p>
          <p class="meta countdown" data-deadline="${it.deadline}"></p>
        </div>`;
        const f2 = c2.querySelector(".favBtn");
        f2.onclick = async (e) => {
          e.stopPropagation();
          if (!buyer) { openModal("loginModal"); return; }
          if (!live) { myFavIds.has(it.id) ? myFavIds.delete(it.id) : myFavIds.add(it.id); }
          else {
            const { data: r, error } = await sb.rpc("toggle_favorite", { p_buyer_id: buyer.id, p_item_id: it.id });
            if (error) return;
            if (r === "added") myFavIds.add(it.id); else myFavIds.delete(it.id);
          }
          const on = myFavIds.has(it.id);
          f2.textContent = on ? "♥" : "♡"; f2.classList.toggle("faved", on);
        };
        c2.onclick = () => showDetail(it.id);
        ngrid.appendChild(c2);
      }
    }
    tickCountdowns();
    renderMuseum(allRows);
    renderSold();
    openDeepLink();
  }
  // 分享链接 ?item=NNN：等藏品数据真正加载完成后再打开详情。
  // 第一版只在初始化检查一次，数据没到就静默失效；第二版每次渲染后补检查，
  // 但 showDetail 内部若有一步请求失败也会静默断掉。终版用看门狗：
  // 每秒重试一次，直到详情页真的显示出来为止（最多 30 次），失败自动再试。
  let deepLinkTimer = null, deepLinkBusy = false;
  function openDeepLink() {
    let n;
    try { n = parseInt(new URLSearchParams(window.location.search).get("item") || "", 10); } catch { return; }
    if (!Number.isFinite(n) || deepLinkTimer) return;
    let tries = 0;
    deepLinkTimer = setInterval(() => {
      tries++;
      const dv = $("detailView");
      if ((dv && !dv.classList.contains("hidden")) || tries > 30) { clearInterval(deepLinkTimer); deepLinkTimer = null; return; }
      if (deepLinkBusy) return;
      const pool = (typeof allItemsCache !== "undefined" && allItemsCache && allItemsCache.length) ? allItemsCache : items;
      const it = (pool || []).find(x => x.item_no === n);
      if (it && it.status === "bidding") {
        deepLinkBusy = true;
        Promise.resolve(showDetail(it.id)).catch(() => {}).finally(() => { deepLinkBusy = false; });
      }
    }, 1000);
  }

  // ---------------- 华工锦集博物馆（Tracy 2026-12-14） ----------------
  // 收录所有录入过的 items：竞价中 / 已售 / 未售 / 下架全部进馆。
  // 四大分类框框同仕途雅玩：织物 / 瓷器 / 玉器 / 杂项，映射现有类别：
  // 服饰·配饰·织绣 -> 织物；瓷器 -> 瓷器；玉器 -> 玉器；书画·文玩杂项·其他/未分类 -> 杂项。
  let museumFilter = "all";
  let museumOpen = false;        // 博物馆独立页是否打开（含从博物馆进的详情）
  let detailFromMuseum = false;  // 当前详情是否从博物馆进入，决定详情返回去向
  let homeScrollY = 0, museumScrollY = 0;
  function openMuseum() {
    homeScrollY = window.scrollY || 0;
    museumOpen = true; detailFromMuseum = false;
    document.body.classList.add("museum-mode");
    $("gridView").classList.add("hidden");
    $("detailView").classList.add("hidden");
    $("museumView").classList.remove("hidden");
    try { const u = new URL(window.location.href); u.searchParams.delete("item"); u.hash = "museum"; history.replaceState(null, "", u.toString()); } catch {}
    renderMuseum();
    window.scrollTo(0, 0);
  }
  function closeMuseum() {
    museumOpen = false; detailFromMuseum = false;
    document.body.classList.remove("museum-mode");
    $("museumView").classList.add("hidden");
    $("detailView").classList.add("hidden");
    $("gridView").classList.remove("hidden");
    try { const u = new URL(window.location.href); u.searchParams.delete("item"); u.hash = ""; history.replaceState(null, "", u.toString()); } catch {}
    renderGrid();
    window.scrollTo(0, homeScrollY);
  }
  if ($("museumToggle")) $("museumToggle").onclick = openMuseum;
  if ($("museumBackBtn")) $("museumBackBtn").onclick = closeMuseum;
  // 博物馆页顶部中/EN 切换：复用首页语言切换（标题/分类/状态/总览/返回全变），再立即重渲染博物馆
  if ($("museumLangToggle")) $("museumLangToggle").onclick = () => {
    const lt = $("langToggle"); if (lt) lt.click();
    if (museumOpen && !currentDetailId) renderMuseum();
  };
  function museumCatOf(it) {
    const c = (it.category || "").trim();
    if (["服饰", "配饰", "织绣", "织物"].includes(c)) return "textile";
    if (c === "瓷器") return "porcelain";
    if (c === "玉器") return "jade";
    return "misc";
  }
  function museumStatusLabel(it) {
    if (it.status === "sold") return t("stSold");
    if (it.status === "unsold") return t("stUnsold");
    if (it.status === "delisted") return t("stDelisted");
    if (it.status === "bidding") return itemState(it).expired ? t("stClosed") : t("bidding");
    return it.status || "";
  }
  // 博物馆卡片上的年代/原类别：英文模式下也翻成英文（标题用 title_en，状态/分类框已走 i18n）
  function museumEraLabel(era) {
    if (lang !== "en") return era;
    const map = { "清代": "Qing dynasty", "清": "Qing dynasty", "清末": "Late Qing", "清末民国": "Late Qing / Republic", "民国": "Republic of China", "明代": "Ming dynasty", "明": "Ming dynasty", "明末清初": "Late Ming / early Qing", "宋代": "Song dynasty", "唐代": "Tang dynasty", "元代": "Yuan dynasty", "汉代": "Han dynasty" };
    return map[(era || "").trim()] || era;
  }
  function museumCatLabel(cat) {
    if (lang !== "en") return cat;
    const map = { "服饰": "Clothing", "配饰": "Accessories", "织绣": "Textiles & embroidery", "织物": "Textiles", "瓷器": "Porcelain", "玉器": "Jade", "书画": "Painting & calligraphy", "文玩杂项": "Miscellaneous", "杂项": "Miscellaneous", "其他": "Other" };
    return map[(cat || "").trim()] || cat;
  }
  function renderMuseum(allRows) {
    const sec = $("museumView"); if (!sec) return;
    const rows = (allRows || allItemsCache || []).slice().sort((x, y) => (x.item_no || 0) - (y.item_no || 0));
    const cats = [
      { key: "all", ch: lang === "en" ? "All" : "总", name: t("museumAll") },
      { key: "textile", ch: "织", name: t("museumCats").textile },
      { key: "porcelain", ch: "瓷", name: t("museumCats").porcelain },
      { key: "jade", ch: "玉", name: t("museumCats").jade },
      { key: "misc", ch: "杂", name: t("museumCats").misc },
    ];
    const countOf = (k) => k === "all" ? rows.length : rows.filter(it => museumCatOf(it) === k).length;
    const ov = $("museumOverview");
    if (ov) ov.textContent = t("museumOverview", rows.length,
      rows.filter(it => it.status === "bidding" && !itemState(it).expired).length,
      rows.filter(it => it.status === "sold").length);
    const catBox = $("museumCats"); catBox.innerHTML = "";
    for (const c of cats) {
      const b = document.createElement("button"); b.type = "button";
      b.className = "museum-cat" + (museumFilter === c.key ? " active" : "");
      b.innerHTML = `<span class="museum-cat-ch">${c.ch}</span><span class="museum-cat-name">${c.name}</span><span class="museum-cat-count">${t("museumCount", countOf(c.key))}</span>`;
      b.onclick = () => { museumFilter = c.key; renderMuseum(rows); };
      catBox.appendChild(b);
    }
    const grid = $("museumGrid"); grid.innerHTML = "";
    const shown = museumFilter === "all" ? rows : rows.filter(it => museumCatOf(it) === museumFilter);
    if (!shown.length) { grid.innerHTML = "<p class='msg'>" + t("museumEmpty") + "</p>"; return; }
    for (const it of shown) {
      const card = document.createElement("div"); card.className = "item-card";
      card.innerHTML = `
        <div class="cover">${it.cover_url ? `<img src="${it.cover_url}" alt="">` : t("photoSlot")}</div>
        <div class="body">
          <span class="badge">${museumStatusLabel(it)}</span>
          <h3>${esc(itemTitle(it))}</h3>
          <p class="meta">${itemLabel(it.item_no)}${it.era ? " · " + esc(museumEraLabel(it.era)) : ""}${it.category ? " · " + esc(museumCatLabel(it.category)) : ""}</p>
          <p class="meta">${t("refPrice")}${fmt(it.reference_price)}</p>
        </div>`;
      card.onclick = () => { museumScrollY = window.scrollY || 0; showDetail(it.id); };
      grid.appendChild(card);
    }
  }
  async function renderSold() {
    const box = $("soldGrid"); if (!box) return;
    if (!live) { box.innerHTML = ""; return; }
    try {
      const { data } = await sb.rpc("get_sold_items");
      box.innerHTML = "";
      (data || []).forEach(it => {
        const card = document.createElement("div"); card.className = "item-card";
        card.innerHTML = `<div class="cover">${it.cover_url ? `<img src="${it.cover_url}" alt="">` : t("photoSlot")}</div>
          <div class="body"><span class="badge">${lang === "en" ? "Sold" : "已售出"}</span>
          <h3>${itemTitle(it)}</h3>
          <p class="meta">${it.sold_price == null ? "" : t("soldPriceLabel") + fmt(it.sold_price)}</p></div>`;
        box.appendChild(card);
      });
      const sec = $("soldSection"); if (sec) sec.classList.toggle("hidden", !(data && data.length));
    } catch {}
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
  // 浏览记录：登录买家在某件藏品详情页停留满 3 秒记一次；离开时回填最长停留秒数。
  // 未登录浏览无法归属到买家，不记录（浏览本身仍开放）。
  let detailViewTimer = null, detailOpenedAt = null, detailRecordedId = null;
  const viewRecordedKeys = new Set();
  function clearDetailViewTimer() { if (detailViewTimer) { clearTimeout(detailViewTimer); detailViewTimer = null; } }
  async function flushDetailViewDuration() {
    if (!detailRecordedId || !detailOpenedAt) return;
    const secs = Math.floor((Date.now() - detailOpenedAt) / 1000);
    const itemId = detailRecordedId; detailRecordedId = null;
    if (secs < 3 || !buyer) return;
    if (!live) {
      const d = loadDemo(); const v = (d.views || []).find(x => x.buyer_id === buyer.id && x.item_id === itemId);
      if (v) { v.max_dwell_seconds = Math.max(Number(v.max_dwell_seconds) || 0, secs); saveDemo(d); }
      return;
    }
    try { await sb.rpc("update_item_view_duration", { p_buyer_id: buyer.id, p_item_id: itemId, p_seconds: secs }); } catch {}
  }
  function startDetailViewTracking(it) {
    clearDetailViewTimer(); detailOpenedAt = Date.now();
    if (!buyer) return;
    const key = buyer.id + ":" + it.id;
    if (viewRecordedKeys.has(key)) { detailRecordedId = it.id; return; }
    detailViewTimer = setTimeout(async () => {
      viewRecordedKeys.add(key); detailRecordedId = it.id;
      if (!live) {
        const d = loadDemo(); d.views = d.views || [];
        const v = d.views.find(x => x.buyer_id === buyer.id && x.item_id === it.id);
        if (v) { v.view_count = (Number(v.view_count) || 0) + 1; v.last_viewed_at = new Date().toISOString(); v.max_dwell_seconds = Math.max(Number(v.max_dwell_seconds) || 0, 3); }
        else d.views.push({ buyer_id: buyer.id, item_id: it.id, item_no: it.item_no, title: it.title, view_count: 1, first_viewed_at: new Date().toISOString(), last_viewed_at: new Date().toISOString(), max_dwell_seconds: 3 });
        saveDemo(d); return;
      }
      try { await sb.rpc("record_item_view", { p_buyer_id: buyer.id, p_item_id: it.id }); } catch {}
    }, 3000);
  }
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  async function showDetail(id) {
    const it = items.find(x => x.id === id) || (allItemsCache || []).find(x => x.id === id); if (!it) return;
    // 判断详情来源：从博物馆列表进来 -> 返回回博物馆；从首页进来 -> 返回回首页；
    // 详情内点相似藏品/出价后刷新/切语言重渲染时保持原来源不变。
    const mv = $("museumView"), dv0 = $("detailView");
    if (mv && !mv.classList.contains("hidden")) detailFromMuseum = true;
    else if (dv0 && dv0.classList.contains("hidden")) detailFromMuseum = false;
    currentDetailId = id;
    try { const u = new URL(window.location.href); u.searchParams.set("item", String(it.item_no).padStart(3, "0")); u.hash = ""; history.replaceState(null, "", u.toString()); } catch {}
    setShareMeta(it);
    logSiteEvent(id); // 记一次详情访问（所有访客）
    const bids = await fetchPublicBids(id);
    const { expired } = itemState(it);
    $("gridView").classList.add("hidden");
    if ($("museumView")) $("museumView").classList.add("hidden");
    $("detailView").classList.remove("hidden");
    $("backBtn").textContent = detailFromMuseum ? t("backToMuseum") : t("back");
    window.scrollTo(0, 0);
    $("detail").innerHTML = `
      ${(() => { const ph = (Array.isArray(it.photos) && it.photos.length) ? it.photos : (it.cover_url ? [it.cover_url] : []); return ph.length ? `
      <div class="detail-photo"><img id="detailMain" src="${ph[0]}" style="max-width:100%"></div>
      ${ph.length > 1 ? `<div class="thumb-row">${ph.map(u => `<img class="thumb" src="${u}" alt="">`).join("")}</div>` : ""}` : `<div class="detail-photo">${t("photoSlotLong")}</div>`; })()}
      <span class="badge">${museumStatusLabel(it)}</span> <span class="meta">${itemLabel(it.item_no)}</span>
      <h2>${itemTitle(it)}${newBadgeHtml(it)} <button id="shareBtn" class="icon-btn" title="${t("shareItem")}" aria-label="${t("shareItem")}">${PLANE_SVG}</button> <button id="favBtn" class="icon-btn${myFavIds.has(it.id) ? " faved" : ""}" title="${t("fav")}" aria-label="${t("fav")}">${heartSvg(myFavIds.has(it.id))}</button></h2>
      <p><span id="shareMsg" class="msg"></span></p>
      ${(() => { const v = pickVideo(it); return v ? `<p><a href="${v.url}" target="_blank" rel="noopener">${t(v.key)}</a></p>` : ""; })()}
      <p class="meta">${t("era")}：${it.era || ""} · ${t("category")}：${it.category || ""} · ${t("condition")}：${it.condition || ""}</p>
      <p>${it.description || ""}</p>
      <p>${t("deadline")}${it.deadline} <span class="countdown" data-deadline="${it.deadline}"></span> <button id="calBtn" class="icon-btn" title="${t("addCal")}" aria-label="${t("addCal")}">📅</button></p>
      <p>${t("refPrice")}${fmt(it.reference_price)}</p>
      <ul>${(it.comps || []).map(c => `<li><a href="${c.source_url}" target="_blank" rel="noopener">${c.title} ↗</a> — ${fmt(c.price)}（${t("source")}：${c.source_name || ""}）</li>`).join("")}</ul>
      <h3>${t("bidStatus")}</h3>
      <p>${bids.length ? t("bidStatusLine", bids.length, fmtApprox(Math.max(...bids.map(b => Number(b.amount))))) : t("noBids")}</p>
      <h3>${t("bidTitle")}</h3>
      <p class="meta">${t("bidNote")}</p>
      ${isWAVisitor() ? `<p class="meta">${t("taxNote")}</p>` : ""}
      ${it.status !== "bidding" ? `<p class='msg'>${t("museumNote")}</p>` : expired ? `<p class='msg'>${t("expired")}</p>` : `
      <label>${t("bidAmount")} <input id="bidAmount" type="number" min="1"></label>
      <button id="bidBtn">${t("submitBid")}</button> <span id="bidMsg" class="msg"></span>
      <p class="meta" id="taxPreview"></p>`}
    `;
    tickCountdowns();
    startDetailViewTracking(it);
    // 相似藏品推荐：同类别优先，其次同年代；只推竞价中未到期的，按访问量排序，最多 4 件
    const simBox = $("similarBox");
    if (simBox) {
      const pool = (allItemsCache.length ? allItemsCache : items).filter(x => x.id !== it.id && x.status === "bidding" && !itemState(x).expired);
      const score = x => (it.category && x.category === it.category ? 2 : 0) + (it.era && x.era === it.era ? 1 : 0);
      const sims = pool.map(x => ({ x, sc: score(x) })).filter(o => o.sc > 0)
        .sort((p, q) => (q.sc - p.sc) || ((viewCounts[q.x.id] || 0) - (viewCounts[p.x.id] || 0)) || (p.x.item_no - q.x.item_no))
        .slice(0, 4).map(o => o.x);
      if (sims.length) {
        simBox.innerHTML = "<h3>" + t("similarTitle") + "</h3><div class='grid'>" + sims.map(x => `<div class="item-card sim-card" data-sim="${x.id}">${x.cover_url ? `<img src="${x.cover_url}" alt="">` : ""}<p><strong>${esc(itemTitle(x))}</strong></p><p class="meta">${t("refPrice")}${fmt(x.reference_price)}</p></div>`).join("") + "</div>";
        simBox.querySelectorAll(".sim-card").forEach(c => c.onclick = () => showDetail(c.dataset.sim));
      } else simBox.innerHTML = "";
    }
    const btn = $("bidBtn");
    if (btn) btn.onclick = () => placeBid(it);
    const baIn = $("bidAmount");
    if (baIn) baIn.oninput = () => { const tp = $("taxPreview"); if (!tp) return; const v = Number(baIn.value); tp.textContent = (isWAVisitor() && v > 0) ? t("taxLine", fmtTax(taxOf(v)), fmtTax(inclTax(v))) : ""; };
    document.querySelectorAll("#detail .thumb").forEach(th => th.onclick = () => { const m = $("detailMain"); if (m) m.src = th.src; });
    const mainImg = $("detailMain");
    if (mainImg) mainImg.onclick = () => { const lb = $("lightbox"); if (lb) { lb.querySelector("img").src = mainImg.src; lb.classList.remove("hidden"); } };
    const cb = $("calBtn"); if (cb) cb.onclick = () => downloadICS(it);
    const fb = $("favBtn");
    if (fb) fb.onclick = async () => {
      if (!buyer) { openModal("loginModal"); return; }
      if (!live) { myFavIds.has(it.id) ? myFavIds.delete(it.id) : myFavIds.add(it.id); fb.innerHTML = heartSvg(myFavIds.has(it.id)); fb.classList.toggle("faved", myFavIds.has(it.id)); return; }
      const { data: r, error } = await sb.rpc("toggle_favorite", { p_buyer_id: buyer.id, p_item_id: it.id });
      if (error) return;
      if (r === "added") myFavIds.add(it.id); else myFavIds.delete(it.id);
      fb.innerHTML = heartSvg(myFavIds.has(it.id)); fb.classList.toggle("faved", myFavIds.has(it.id));
    };
    const shb = $("shareBtn");
    if (shb) shb.onclick = () => shareItem(it, $("shareMsg"));
  }
  $("backBtn").onclick = async () => {
    await flushDetailViewDuration(); clearDetailViewTimer(); currentDetailId = null;
    if (detailFromMuseum && museumOpen) {
      // 从博物馆进的详情：返回博物馆独立页（保留分类筛选和滚动位置）
      try { const u = new URL(window.location.href); u.searchParams.delete("item"); u.hash = "museum"; history.replaceState(null, "", u.toString()); } catch {}
      $("detailView").classList.add("hidden");
      $("museumView").classList.remove("hidden");
      renderMuseum();
      window.scrollTo(0, museumScrollY);
      return;
    }
    detailFromMuseum = false;
    document.body.classList.remove("museum-mode");
    try { const u = new URL(window.location.href); u.searchParams.delete("item"); u.hash = ""; history.replaceState(null, "", u.toString()); } catch {}
    $("detailView").classList.add("hidden");
    if ($("museumView")) $("museumView").classList.add("hidden");
    $("gridView").classList.remove("hidden");
    renderGrid();
  };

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
    if (error) { console.error(error); msg.textContent = /unique|duplicate/i.test(error.message || "") ? t("alreadyBid") : t("bidFailGeneric"); return; }
    msg.textContent = { ok: t("bidOk"),
      already_bid: t("alreadyBid"),
      address_required: t("addrRequiredBid"), item_closed: t("itemClosed") }[data] || data;
    if (data === "ok") showDetail(it.id);
  }

  // ---------------- 注册 / 登录 / 地址 ----------------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }
  $("openRegBtn").onclick = () => { try { const gp = JSON.parse(localStorage.getItem("mingdai-game-player-v1") || "null"); if (gp && !$("regName").value) { $("regName").value = gp.name || ""; $("regEmail").value = gp.email || ""; $("regPhone").value = gp.phone || ""; } } catch(e){} openModal("regModal"); };
  $("openLoginBtn").onclick = () => openModal("loginModal");
  if ($("forgotPinLink")) $("forgotPinLink").onclick = () => { closeModal("loginModal"); openModal("resetModal"); };
  if ($("lightbox")) $("lightbox").onclick = () => $("lightbox").classList.add("hidden");
  // 买家保存照片：通过大图查看器里的保存按钮下载，下载的照片会打上「华工锦集」水印（Tracy 2026-12-09 要求）
  async function saveWatermarkedPhoto(url) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    // 莲花透明二维码水印（Tracy 2026-12-10 定稿）：右下角，宽约照片 22%；加载失败则用下面的橙色方章兜底
    try {
      const wm = new Image();
      await new Promise((res, rej) => { wm.onload = res; wm.onerror = rej; wm.src = "data:image/png;base64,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"; });
      const W2 = Math.round(c.width * 0.22);
      const m2 = Math.round(c.width * 0.02);
      g.drawImage(wm, c.width - W2 - m2, c.height - W2 - m2, W2, W2);
    } catch (e) {
    const S = Math.round(c.width / 5.5);
    const mgn = Math.round(c.width * 0.035);
    const x0 = c.width - S - mgn, y0 = c.height - S - mgn;
    g.save();
    g.globalAlpha = 0.95;
    g.strokeStyle = "#FF7A00";
    g.lineWidth = Math.max(3, Math.round(S * 0.03));
    g.strokeRect(x0, y0, S, S);
    g.fillStyle = "#FF7A00";
    g.font = "bold " + Math.round(S * 0.36) + "px sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    const chars = ["华", "工", "锦", "集"];
    const cells = [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]];
    chars.forEach((ch, i) => g.fillText(ch, x0 + S * cells[i][0], y0 + S * cells[i][1]));
    g.restore();
    }
    const blob = await new Promise(res => c.toBlob(res, "image/jpeg", 0.92));
    if (!blob) throw new Error("canvas toBlob failed");
    // 优先用系统分享面板保存：iPhone 上会显示照片缩略图，点「存储图像」进相册；
    // 直接 download 在 iOS 上预览是空白占位图（Tracy 2026-12-10 反馈）。
    const file = new File([blob], "huagongjinji-photo.jpg", { type: "image/jpeg" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (e) { if (e && e.name === "AbortError") return; /* 用户取消不算失败；其他错误走下面的下载兜底 */ }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "huagongjinji-photo.jpg";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  if ($("lbSave")) $("lbSave").onclick = async (e) => {
    e.stopPropagation();
    const lb = $("lightbox"); const im = lb ? lb.querySelector("img") : null;
    if (!im || !im.src) return;
    const btn = $("lbSave"); const old = btn.textContent;
    btn.disabled = true; btn.textContent = t("savePhotoBusy");
    try { await saveWatermarkedPhoto(im.src); } catch { alert(t("savePhotoFail")); }
    btn.disabled = false; btn.textContent = old;
  };
  document.querySelectorAll(".modal-close").forEach(b => b.onclick = () => closeModal(b.dataset.close));
  document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); }));
  function showBuyer() {
    const has = !!buyer;
    // 语言切换按钮排在注册按钮前面；登录后 authBar 隐藏，把按钮移到 userBar 最前面，保证登录后也能切换
    const lt = $("langToggle");
    if (lt) { const host = $("authBar"); if (host && lt.parentElement !== host) host.prepend(lt); }
    $("authBar").classList.toggle("hidden", false);
    const reg=$("openRegBtn"), log=$("openLoginBtn");
    if(reg) reg.classList.toggle("hidden", has);
    if(log) log.classList.toggle("hidden", has);
    ["openEditInfoBtn","logoutBuyer"].forEach(id=>{const b=$(id); if(b){ if(has){$("authBar").appendChild(b);} else {$("userBar").appendChild(b);} }});
    $("userBar").classList.toggle("hidden", !has); const uc=$("userCard"); if(uc) uc.classList.toggle("hidden", !has);
    $("buyerBox").classList.toggle("hidden", !has);
    $("pinBox").classList.toggle("hidden", !(has && !buyer.pin_set));
    if (has) {
      const addr = [buyer.address_street, buyer.address_city, buyer.address_state, buyer.address_postal, buyer.address_country].filter(Boolean).join(", ");
      const bi=$("buyerInfo");
      bi.innerHTML="";
      const hi=document.createElement("button"); hi.style.cssText="display:block;width:100%;text-align:left;background:none;border:none;color:#3a2a1a;padding:4px 2px;font:inherit;cursor:pointer"; hi.textContent="Hi, "+buyer.name;
      const detail=document.createElement("span"); detail.className="hidden";
      detail.textContent=` ${paddleLabel(buyer.paddle_no)} · ${buyer.email} · ${buyer.phone}` + (addr ? ` · ${t("addrLabel")}：${addr}` : "");
      hi.onclick=()=>detail.classList.toggle("hidden");
      bi.appendChild(hi); bi.appendChild(detail);
    }
  }
  function setBuyer(b) { buyer = b; localStorage.setItem("hgj_buyer", JSON.stringify(b)); closeModal("regModal"); closeModal("loginModal"); showBuyer(); loadMyFavs(); renderReviews(); loadMySubs(); }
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
    if (error) { console.error(error); $("regMsg").textContent = t("regFail"); return; }
    if (!data || !data.length) { $("regMsg").textContent = t("alreadyReg"); return; }
    setBuyer(data[0]);
  };
  $("idBtn").onclick = async () => {
    const v = $("idInput").value.trim(); if (!v) return;
    const pin = $("idPin").value.trim();
    if (!live) {
      const b = loadDemo().buyers.find(x => x.email === v || x.phone === v);
      if (b && b.pin && b.pin !== pin) { $("loginMsg").textContent = t("pinWrong"); return; }
      if (b) { setBuyer(b); } else { $("loginMsg").textContent = v.includes("@") ? t("loginNotReg") : t("loginNotRegPhone"); const gr = $("loginGoRegBtn"); if (gr) { gr.classList.remove("hidden"); gr.onclick = () => goRegisterPrefill(v); } }
      return;
    }
    const { data } = await sb.rpc("get_buyer", { p_identifier: v, p_pin: pin });
    if (data && data.length) { setBuyer(data[0]); return; }
    // 没注册过的邮箱/电话：不报「没找到买家/PIN 不正确」，提示去注册并预填
    let exists = true;
    try { const { data: ex, error: exErr } = await sb.rpc("buyer_identifier_exists", { p_identifier: v }); if (!exErr) exists = ex === true; } catch {}
    if (!exists) {
      $("loginMsg").textContent = v.includes("@") ? t("loginNotReg") : t("loginNotRegPhone");
      const gr = $("loginGoRegBtn"); if (gr) { gr.classList.remove("hidden"); gr.onclick = () => goRegisterPrefill(v); }
    } else {
      $("loginMsg").textContent = t("pinWrong");
      const gr = $("loginGoRegBtn"); if (gr) gr.classList.add("hidden");
    }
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
  $("logoutBuyer").onclick = () => { buyer = null; localStorage.removeItem("hgj_buyer"); showBuyer(); renderReviews(); loadMySubs(); };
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
    if (error) { console.error(error); $("eiMsg").textContent = t("editFail"); return; }
    if (r === "duplicate") { $("eiMsg").textContent = t("editDup"); return; }
    if (r === "pin_wrong") { $("eiMsg").textContent = t("pinWrong"); return; }
    if (r !== "ok") { $("eiMsg").textContent = t("editFail"); return; }
    setBuyer({ ...buyer, name, phone, email: email.toLowerCase() });
    closeModal("editInfoModal");
    alert(t("editOk"));
  };

  // ---------------- 联系卖家（站内留言） ----------------
  function renderThread(el, rows, names) {
    const nm = names || { seller: t("seller"), buyer: t("me") };
    el.innerHTML = rows.length ? rows.map(m => `
      <div class="bubble ${m.sender === "seller" ? "from-seller" : "from-buyer"}">
        <p>${m.body}</p>
        <p class="meta">${m.sender === "seller" ? nm.seller : nm.buyer}${m.item_no ? " · " + itemLabel(m.item_no) : ""} · ${new Date(m.created_at).toLocaleString()}</p>
      </div>`).join("") : `<p class='msg'>${t("noMessages")}</p>`;
    el.scrollTop = el.scrollHeight;
  }
  // ---------------- 对话弹窗（买卖双方共用，按藏品分对话） ----------------
  let chatCtx = null; // { mode: 'buyer'|'seller', buyerId, buyerLabel, itemId, itemNo }
  function chatItemText(itemNo) {
    if (!itemNo) return t("generalChat");
    const it = items.find(x => x.item_no === itemNo);
    const nm = it ? ((chatCtx && chatCtx.mode === "buyer") ? itemTitle(it) : it.title) : "";
    return itemLabel(itemNo) + (it ? " — " + nm : "");
  }
  function openChat(ctx) {
    chatCtx = ctx;
    $("chatTitle").textContent = ctx.mode === "seller" ? ctx.buyerLabel : t("contactSeller");
    $("chatItemLabel").textContent = t("aboutItem") + chatItemText(ctx.itemNo);
    $("chatItemRow").classList.toggle("hidden", ctx.mode !== "buyer");
    $("chatNeedLogin").classList.add("hidden");
    $("chatMain").classList.remove("hidden");
    $("chatBody").value = ""; $("chatMsg").textContent = "";
    openModal("chatModal");
    refreshChatThread();
  }
  async function fetchChatRows() {
    const ctx = chatCtx; if (!ctx) return [];
    if (!live) {
      const d = loadDemo();
      return (d.messages || []).filter(m => m.buyer_id === ctx.buyerId && (m.item_id || null) === (ctx.itemId || null))
        .map(m => ({ ...m, item_no: (d.items.find(x => x.id === m.item_id) || {}).item_no || null }));
    }
    if (ctx.mode === "buyer") {
      const { data, error } = await sb.rpc("get_my_messages", { p_buyer_id: buyer.id });
      if (error) { console.error(error); $("chatMsg").textContent = t("msgLoadFail"); return []; }
      return (data || []).filter(m => (m.item_no || null) === (ctx.itemNo || null));
    }
    const { data, error } = await sb.rpc("seller_list_messages", { p_password: sellerPw });
    if (error) { console.error(error); $("chatMsg").textContent = t("msgLoadFail"); return []; }
    return (data || []).filter(m => m.buyer_id === ctx.buyerId && (m.item_no || null) === (ctx.itemNo || null));
  }
  async function refreshChatThread() {
    if (!chatCtx) return;
    const rows = await fetchChatRows();
    const names = chatCtx.mode === "seller" ? { seller: t("me"), buyer: "买家" } : { seller: t("seller"), buyer: t("me") };
    renderThread($("chatThread"), rows, names);
    if (chatCtx.mode === "buyer") refreshAlertsBadge(); // 打开留言即已读（get_my_messages 已标记），刷新角标
  }
  $("chatSend").onclick = async () => {
    const ctx = chatCtx; if (!ctx) return;
    const body = $("chatBody").value.trim();
    if (!body) { $("chatMsg").textContent = t("msgEmpty"); return; }
    if (!live) {
      const d = loadDemo(); if (!d.messages) d.messages = [];
      d.messages.push({ buyer_id: ctx.buyerId, item_id: ctx.itemId || null, sender: ctx.mode === "seller" ? "seller" : "buyer", body, created_at: new Date().toISOString() });
      saveDemo(d);
    } else if (ctx.mode === "buyer") {
      const { data, error } = await sb.rpc("send_message", { p_buyer_id: buyer.id, p_item_id: ctx.itemId || null, p_body: body });
      if (error || data !== "ok") { console.error(error || data); $("chatMsg").textContent = t("sendFail"); return; }
    } else {
      const { data, error } = await sb.rpc("seller_reply", { p_password: sellerPw, p_buyer_id: ctx.buyerId, p_item_id: ctx.itemId || null, p_body: body });
      if (error || data !== "ok") { console.error(error || data); $("chatMsg").textContent = t("sendFail"); return; }
    }
    $("chatBody").value = ""; $("chatMsg").textContent = t("msgSent");
    refreshChatThread();
    if (ctx.mode === "seller") loadSellerInbox();
  };
  $("chatItemSel").onchange = () => {
    if (!chatCtx || chatCtx.mode !== "buyer") return;
    const id = $("chatItemSel").value || null;
    const it = items.find(x => x.id === id);
    chatCtx.itemId = id; chatCtx.itemNo = it ? it.item_no : null;
    $("chatItemLabel").textContent = t("aboutItem") + chatItemText(chatCtx.itemNo);
    refreshChatThread();
  };
  $("contactBtn").onclick = async () => {
    if (!buyer) {
      chatCtx = null;
      openModal("chatModal");
      $("chatTitle").textContent = t("contactSeller");
      $("chatItemLabel").textContent = "";
      $("chatNeedLogin").classList.remove("hidden");
      $("chatMain").classList.add("hidden");
      return;
    }
    const sel = $("chatItemSel");
    sel.innerHTML = `<option value=''>${t("msgNoItem")}</option>` +
      items.map(it => `<option value="${it.id}">${itemLabel(it.item_no)} — ${itemTitle(it)}</option>`).join("");
    const pre = currentDetailId ? items.find(x => x.id === currentDetailId) : null;
    if (pre) sel.value = pre.id;
    openChat({ mode: "buyer", buyerId: buyer.id, itemId: sel.value || null, itemNo: pre ? pre.item_no : null });
  };
  $("chatGoLogin").onclick = () => { closeModal("chatModal"); openModal("loginModal"); };

  // 卖家收件箱（密码就是进入卖家视图用的那个密码，只存内存，不落盘）
  let sellerPw = null;

  // ---------------- 出价跟进状态（P3，2026-12-11） ----------------
  // 跟进状态是卖家自己的记录（待联系→已联系→验货中→已成交/联系不上），
  // 与 bids.status（待确认/已确认/作废，影响买家页）互不影响。
  // 数据来自 fix-bid-followup.sql 的两个新 RPC；SQL 未运行时 followupMap=false，
  // 界面不显示跟进下拉，其余功能照常（降级不报错）。
  const FOLLOWUP_ZH = { to_contact: "待联系", contacted: "已联系", inspecting: "验货中", done: "已成交", unreachable: "联系不上" };
  let followupMap = null; // null=还没查；false=SQL 未运行；对象=bid_id -> {follow_up, follow_up_at}
  async function loadFollowups() {
    if (!live) { followupMap = false; return followupMap; }
    try {
      const { data, error } = await sb.rpc("seller_list_bid_followups", { p_password: sellerPw });
      if (error) { followupMap = false; return followupMap; }
      followupMap = {};
      (data || []).forEach(r => { followupMap[r.bid_id] = r; });
    } catch { followupMap = false; }
    return followupMap;
  }
  function bidFollowup(b) {
    return (followupMap && followupMap[b.bid_id]) || { follow_up: "to_contact", follow_up_at: null };
  }
  // 最高出价停在待联系/已联系超过 48 小时未推进的藏品（48 小时规则：联系不上就递补下一位）
  function overdueTopBids(allBids) {
    const byItem = {};
    (allBids || []).filter(b => b.status === "pending" || b.status === "confirmed")
      .forEach(b => { (byItem[b.item_no] = byItem[b.item_no] || []).push(b); });
    const out = [];
    Object.values(byItem).forEach(list => {
      list.sort((a, b) => Number(b.amount) - Number(a.amount));
      const top = list[0], fu = bidFollowup(top);
      if (top.status === "confirmed") return; // 已确认=有效，等截止后成交，不提醒推进
      if (fu.follow_up !== "to_contact" && fu.follow_up !== "contacted") return;
      const since = new Date(fu.follow_up_at || top.created_at).getTime();
      if (Date.now() - since > 48 * 3600 * 1000) out.push({ item_no: top.item_no, top, next: list[1] || null });
    });
    return out;
  }
  function overdueWarningEl(o) {
    const p = document.createElement("p");
    p.style.cssText = "color:#c0392b;font-weight:700;font-size:13px;margin:4px 0";
    p.textContent = `⚠ 最高出价（${paddleLabel(o.top.paddle_no || 0)} $${Number(o.top.amount).toLocaleString("en-US")}）已超 48 小时未推进` +
      (o.next ? `，建议联系下一位：${paddleLabel(o.next.paddle_no || 0)} ${o.next.buyer_name || ""} $${Number(o.next.amount).toLocaleString("en-US")}` : "，且没有下一位出价者");
    return p;
  }
  // 跟进状态下拉（手机好点的大字号 select）；SQL 未运行时返回 null，界面不显示
  function followupSelectEl(b, onDone) {
    if (!followupMap) return null;
    const wrap = document.createElement("span");
    wrap.style.cssText = "display:inline-block;margin:2px 6px 2px 0";
    const lab = document.createElement("span"); lab.className = "meta"; lab.textContent = "跟进：";
    const sel = document.createElement("select");
    sel.style.cssText = "font-size:14px;padding:6px 8px;border-radius:6px";
    Object.keys(FOLLOWUP_ZH).forEach(k => {
      const op = document.createElement("option"); op.value = k; op.textContent = FOLLOWUP_ZH[k]; sel.appendChild(op);
    });
    sel.value = bidFollowup(b).follow_up;
    sel.onchange = async () => {
      const prev = bidFollowup(b).follow_up, val = sel.value;
      sel.disabled = true;
      try {
        const { data: r, error } = await sb.rpc("seller_set_bid_followup", { p_password: sellerPw, p_bid_id: b.bid_id, p_follow_up: val });
        if (error || r !== "ok") throw new Error(error ? error.message : r);
        followupMap[b.bid_id] = { bid_id: b.bid_id, follow_up: val, follow_up_at: new Date().toISOString() };
        if (onDone) onDone(val);
      } catch (e) {
        sel.value = prev;
        alert("保存跟进状态失败：" + e.message + "（如果还没运行 fix-bid-followup.sql，就会这样。）");
      }
      sel.disabled = false;
    };
    wrap.appendChild(lab); wrap.appendChild(sel);
    return wrap;
  }

  // ---------------- 卖家待办汇总条（P1，2026-12-11） ----------------
  // 打开卖家页第一眼看到今天要处理什么；每一项可点，展开对应分区并滚过去。
  // 数据全部复用已有 RPC，不新增 SQL。没有待办时整条隐藏，不打扰。
  function expandSellerSection(wrapId) {
    const w = $(wrapId); if (!w) return;
    w.classList.remove("hidden");
    const hd = document.querySelector('.collapse-head[data-target="' + wrapId + '"]');
    if (hd) { const ar = hd.querySelector(".arrow"); if (ar) ar.textContent = "▾"; hd.scrollIntoView({ behavior: "smooth" }); }
    else w.scrollIntoView({ behavior: "smooth" });
  }
  async function loadSellerTodos() {
    const bar = $("sellerTodos"); if (!bar || !live || !sellerPw) return;
    const chips = [];
    try {
      const { data: bids } = await sb.rpc("seller_list_bids", { p_password: sellerPw });
      await loadFollowups();
      const pending = (bids || []).filter(b => b.status === "pending");
      if (pending.length) {
        const oldest = pending.reduce((m, b) => b.created_at < m ? b.created_at : m, pending[0].created_at);
        const hrs = Math.floor((Date.now() - new Date(oldest).getTime()) / 3600000);
        chips.push({
          text: `🔔 待确认出价 ${pending.length} 笔（最久等了 ${hrs >= 24 ? Math.floor(hrs / 24) + " 天" : hrs + " 小时"}）`,
          go: () => expandSellerSection("sellerBidsWrap")
        });
      }
      const overdue = overdueTopBids(bids || []);
      if (overdue.length) chips.push({
        text: `⏰ ${overdue.length} 件藏品的最高出价已超 48 小时未推进（点开看建议联系的下一位）`,
        go: () => expandSellerSection("sellerBidsWrap")
      });
    } catch {}
    try {
      const { data } = await sb.rpc("seller_unread_count", { p_password: sellerPw });
      const n = Number(data) || 0;
      if (n) chips.push({ text: `💬 未回买家留言 ${n} 条`, go: () => expandSellerSection("sellerInboxWrap") });
    } catch {}
    try {
      const { data: allItems } = await sb.rpc("seller_list_items", { p_password: sellerPw });
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const soon = (allItems || []).filter(it => {
        if (it.status !== "bidding" || Number(it.bid_count) > 0) return false;
        const left = new Date(it.deadline + "T23:59:59") - today;
        return left >= 0 && left <= 7 * 86400000;
      });
      if (soon.length) chips.push({
        text: `⚠ ${soon.length} 件藏品 7 天内截止且无人出价（${soon.map(it => itemLabel(it.item_no)).join("、")}）`,
        go: () => {
          const hd = document.querySelector('#sellerItems .collapse-head[data-mode="active"]');
          if (hd && hd.nextElementSibling) {
            hd.nextElementSibling.classList.remove("hidden");
            const ar = hd.querySelector(".arrow"); if (ar) ar.textContent = "▾";
          }
          ($("sellerItems") || hd || bar).scrollIntoView({ behavior: "smooth" });
        }
      });
    } catch {}
    try {
      const { data: pins } = await sb.rpc("seller_list_pin_resets", { p_password: sellerPw });
      if (pins && pins.length) chips.push({
        text: `🔑 PIN 重置申请 ${pins.length} 个`,
        go: () => expandSellerSection("sellerPinResetsWrap")
      });
    } catch {}
    bar.innerHTML = "";
    if (!chips.length) { bar.classList.add("hidden"); return; }
    bar.classList.remove("hidden");
    const title = document.createElement("strong"); title.textContent = "📌 今日待办";
    bar.appendChild(title);
    chips.forEach(c => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = c.text;
      b.style.cssText = "display:block;width:100%;text-align:left;margin:6px 0 0;padding:10px 12px;font-size:14px;background:#fff8e6;border:1px solid #e0b34c;border-radius:8px;cursor:pointer;color:#333";
      b.onclick = c.go;
      bar.appendChild(b);
    });
  }

  async function loadSellerInbox() {
    const box = $("sellerInbox");
    let groups = {};
    const addGroup = (key, g) => { groups[key] = groups[key] || g; return groups[key]; };
    if (!live) {
      const d = loadDemo();
      (d.messages || []).forEach(m => {
        const b = d.buyers.find(x => x.id === m.buyer_id) || {};
        const it = d.items.find(x => x.id === m.item_id);
        const g = addGroup(m.buyer_id + "|" + (m.item_id || ""), {
          buyer_id: m.buyer_id, buyer_name: b.name || "", paddle_no: b.paddle_no || 0,
          item_id: m.item_id || null, item_no: it ? it.item_no : null, rows: []
        });
        g.rows.push(m);
      });
    } else {
      const { data, error } = await sb.rpc("seller_list_messages", { p_password: sellerPw });
      if (error) { box.innerHTML = "<p class='msg'>读取留言失败：" + error.message + "（如果还没运行 fix-messages.sql，或留言密码和这里输入的不一致，就会这样。）</p>"; return; }
      (data || []).forEach(m => {
        const g = addGroup(m.buyer_id + "|" + (m.item_no || ""), {
          buyer_id: m.buyer_id, buyer_name: m.buyer_name || "", paddle_no: m.paddle_no || 0,
          item_id: null, item_no: m.item_no || null, rows: []
        });
        g.rows.push(m);
      });
      Object.values(groups).forEach(g => {
        const it = g.item_no ? items.find(x => x.item_no === g.item_no) : null;
        g.item_id = it ? it.id : null;
      });
    }
    const list = Object.values(groups)
      .sort((a, b) => new Date(b.rows[b.rows.length - 1].created_at) - new Date(a.rows[a.rows.length - 1].created_at));
    box.innerHTML = list.length ? "" : "<p class='msg'>还没有买家留言。</p>";
    let totalUnread = 0;
    for (const g of list) {
      const last = g.rows[g.rows.length - 1];
      const unread = g.rows.filter(r => r.sender === "buyer" && r.seller_read === false).length;
      totalUnread += unread;
      const div = document.createElement("div"); div.className = "thread-box convo-row";
      div.innerHTML = `<h4>${g.buyer_name || ""} · ${paddleLabel(g.paddle_no || 0)}${unread ? ` <span class="new-tag">● ${unread} 条新留言</span>` : ""}</h4>
        <p class="meta">${chatItemText(g.item_no)} · ${new Date(last.created_at).toLocaleString()}</p>
        <p>${last.sender === "seller" ? "卖家：" : "买家："}${last.body}</p>
        <p class="meta">共 ${g.rows.length} 条留言 — 点这里打开对话框</p>`;
      div.onclick = async () => {
        openChat({
          mode: "seller", buyerId: g.buyer_id,
          buyerLabel: (g.buyer_name || "") + " · " + paddleLabel(g.paddle_no || 0),
          itemId: g.item_id, itemNo: g.item_no
        });
        if (live && unread) {
          try { await sb.rpc("seller_mark_conversation_read", { p_password: sellerPw, p_buyer_id: g.buyer_id, p_item_no: g.item_no || null }); } catch {}
          setTimeout(() => loadSellerInbox(), 600); // 标已读后立刻重刷收件箱：新留言标记、标题角标、顶部红条当场消失（旧代码调用了不存在的 loadSellerMessages，标记要等重新进卖家页才消失）
        }
      };
      box.appendChild(div);
    }
    const badge = $("msgBadge");
    if (badge) { badge.textContent = totalUnread ? "● " + totalUnread + " 条新留言" : ""; badge.classList.toggle("hidden", !totalUnread); }
    // 同步到桌面图标角标，并把计数缓存到本地（卖家下次打开网站时先贴上缓存值）
    try { localStorage.setItem("hgj_seller_device", "1"); localStorage.setItem("hgj_seller_unread", String(totalUnread)); } catch {}
    if (!buyer) updateAppBadge(totalUnread);
    refreshMsgTopBar();
    loadSellerTodos();
  }

  // 买家已回复标记（Muse 查 Gmail 后写入 bid_replies，卖家页读取显示红点）
  let bidReplies = [];
  async function loadBidReplies() {
    try { const { data } = await sb.rpc("seller_list_bid_replies", { p_password: sellerPw }); bidReplies = data || []; }
    catch { bidReplies = []; }
  }
  function buyerReplied(b) {
    if (!b.buyer_email) return null;
    return bidReplies.find(r => r.item_no === b.item_no && (r.buyer_email || "").toLowerCase() === b.buyer_email.toLowerCase()) || null;
  }

  // 联系买家组件：展开名字/电话/email，可一键打开确认邮件草稿或复制 email（出价管理与 Active Listings 共用）
  function bidContactEl(b) {
    const wrap = document.createElement("span");
    // 联系买家：展开名字/电话/email，可一键打开确认邮件草稿或复制 email
    {
      const contactBox = document.createElement("div"); contactBox.className = "hidden";
      const amt = "$" + Number(b.amount).toLocaleString("en-US");
      const subject = `华工锦集 · 请确认您的出价 / Please confirm your bid — ${itemLabel(b.item_no)} ${b.item_title || ""}`;
      const body = [
        `${b.buyer_name || ""} 您好，`,
        ``,
        `感谢您在华工锦集出价。想跟您核实一下：`,
        `拍品：${itemLabel(b.item_no)} ${b.item_title || ""}`,
        `您的出价：${amt}`,
        ``,
        `请回复确认：这是您确认的最终出价吗？`,
        `确认后这笔出价即正式生效。按规则，如 48 小时内未收到回复，该出价将作废。`,
        ``,
        `谢谢！`,
        `Tracy · 华工锦集`,
        `https://huagongjinji.vercel.app`,
        ``,
        `— — —`,
        `Hello ${b.buyer_name || ""},`,
        ``,
        `Thank you for bidding at 华工锦集. Please confirm your bid:`,
        `Item: ${itemLabel(b.item_no)} ${b.item_title || ""}`,
        `Your bid: ${amt}`,
        ``,
        `Is this your confirmed final bid? Once confirmed, the bid becomes formal. Per our rules, if we don't hear back within 48 hours, the bid will be voided.`,
        ``,
        `Thank you!`,
        `Tracy · 华工锦集`,
      ].join("\n");
      const info = document.createElement("p"); info.className = "meta";
      info.textContent = `买家：${b.buyer_name || ""}（${paddleLabel(b.paddle_no || 0)}） · 电话：${b.buyer_phone || "（未提供）"} · Email：${b.buyer_email || "（未提供）"}`;
      contactBox.appendChild(info);
      if (b.buyer_email) {
        const mailBtn = document.createElement("button"); mailBtn.textContent = "✉️ 发确认邮件"; mailBtn.className = "btn-secondary";
        mailBtn.onclick = () => { location.href = `mailto:${b.buyer_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; };
        contactBox.appendChild(mailBtn); contactBox.appendChild(document.createTextNode(" "));
        const copyBtn = document.createElement("button"); copyBtn.textContent = "复制 Email"; copyBtn.className = "btn-secondary";
        copyBtn.onclick = async () => {
          try { await navigator.clipboard.writeText(b.buyer_email); copyBtn.textContent = "已复制 ✓"; setTimeout(() => copyBtn.textContent = "复制 Email", 2000); }
          catch { prompt("复制这个 email：", b.buyer_email); }
        };
        contactBox.appendChild(copyBtn); contactBox.appendChild(document.createTextNode(" "));
        const copyTpl = document.createElement("button"); copyTpl.textContent = "复制邮件全文"; copyTpl.className = "btn-secondary";
        copyTpl.onclick = async () => {
          try { await navigator.clipboard.writeText(subject + "\n\n" + body); copyTpl.textContent = "已复制 ✓"; setTimeout(() => copyTpl.textContent = "复制邮件全文", 2000); }
          catch { prompt("复制邮件全文：", subject + "\n\n" + body); }
        };
        contactBox.appendChild(copyTpl);
      } else {
        const hint = document.createElement("p"); hint.className = "meta";
        hint.textContent = "（还没读到买家 email：请先在 Supabase 运行 fix-bid-buyer-contact.sql）";
        contactBox.appendChild(hint);
      }
      const toggle = document.createElement("button"); toggle.textContent = "联系买家"; toggle.className = "btn-secondary";
      toggle.onclick = () => { contactBox.classList.toggle("hidden"); toggle.textContent = contactBox.classList.contains("hidden") ? "联系买家" : "收起联系方式"; };
      const rep = buyerReplied(b);
      if (rep && b.status === "pending") {
        const flag = document.createElement("span");
        flag.textContent = "🔴 买家已回复 ";
        flag.style.cssText = "color:#c0392b;font-weight:700";
        flag.title = "回复时间：" + new Date(rep.replied_at).toLocaleString() + (rep.note ? "；" + rep.note : "");
        wrap.appendChild(flag);
      }
      wrap.appendChild(toggle); wrap.appendChild(document.createTextNode(" "));
      wrap.appendChild(contactBox);
      return wrap;
    }
  }


  // ---------------- 卖家出价管理（作废价格，记录保留） ----------------
  async function loadSellerBids() {
    const box = $("sellerBids");
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：出价管理只在正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_list_bids", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取出价失败：" + error.message + "</p>"; return; }
    try { const mx = (data || []).reduce((m, b) => b.created_at > m ? b.created_at : m, ""); if (mx) localStorage.setItem("hgj_bids_seen_at", mx); } catch {}
    newBidCount = 0; refreshMsgTopBar();
    if (!data || !data.length) { box.innerHTML = "<p class='msg'>还没有任何出价。</p>"; loadSellerTodos(); return; }
    await loadFollowups(); await loadBidReplies();
    box.innerHTML = "";
    const statusZh = { pending: "待确认", confirmed: "已确认", void: "已作废", unreachable: "联系不上" };
    // 每件藏品最高出价超 48 小时未推进的提醒（挂在该笔出价行下面）
    const warnByBid = {};
    overdueTopBids(data).forEach(o => { warnByBid[o.top.bid_id] = overdueWarningEl(o); });
    for (const b of data) {
      const div = document.createElement("div"); div.className = "thread-box";
      div.innerHTML = `<p>${itemLabel(b.item_no)} ${b.item_title || ""} · ${paddleLabel(b.paddle_no || 0)} ${b.buyer_name || ""} · $${Number(b.amount).toLocaleString("en-US")}（含税 ${fmtTax(inclTax(b.amount))}） · ${statusZh[b.status] || b.status} · ${new Date(b.created_at).toLocaleString()}</p>`;
      if (warnByBid[b.bid_id]) div.appendChild(warnByBid[b.bid_id]);
      const fuSel = followupSelectEl(b, val => {
        if (warnByBid[b.bid_id] && val !== "to_contact" && val !== "contacted") warnByBid[b.bid_id].remove();
        loadSellerTodos();
      });
      if (fuSel) div.appendChild(fuSel);
      div.appendChild(bidContactEl(b));
      if (b.status === "pending" || b.status === "confirmed") {
        const cbtn = document.createElement("button");
        cbtn.textContent = b.status === "pending" ? "✓ 确认出价" : "取消确认";
        cbtn.className = "btn-secondary";
        if (b.status === "pending") cbtn.style.cssText = "background:#7a1f1f;color:#fff;border-color:#7a1f1f;font-weight:600";
        cbtn.onclick = async () => {
          const target = b.status === "pending" ? "confirmed" : "pending";
          if (target === "confirmed" && !confirm("确认这笔出价？确认后即正式生效（你已联系买家并得到确认）。")) return;
          const { data: r, error: e2 } = await sb.rpc("seller_set_bid_status", { p_password: sellerPw, p_bid_id: b.bid_id, p_status: target });
          if (e2 || r !== "ok") { alert("操作失败：" + (e2 ? e2.message + "（如果还没运行 fix-seller-confirm-bid.sql，就会这样）" : r)); return; }
          loadSellerBids(); loadSellerItems(); renderGrid();
        };
        div.appendChild(cbtn); div.appendChild(document.createTextNode(" "));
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
    loadSellerTodos();
  }

  document.querySelectorAll(".collapse-head[data-target]").forEach(hd => {
    hd.onclick = () => {
      const w = $(hd.dataset.target); if (!w) return;
      w.classList.toggle("hidden");
      const ar = hd.querySelector(".arrow");
      if (ar) ar.textContent = w.classList.contains("hidden") ? "▸" : "▾";
    };
  });

  // ---------------- 卖家页分组排序（Tracy 自行调整，顺序存本机 localStorage） ----------------
  const SELLER_UNITS = ["inbox", "stats", "pin", "reviews", "items", "bids", "buyers"];
  const GROUP_MODES = ["active", "inactive", "unsold", "sold"];
  let sellerReorderOn = false;
  function readOrder(key, all) {
    try { const a = JSON.parse(localStorage.getItem(key) || "null"); if (Array.isArray(a)) { const m = a.filter(k => all.includes(k)); all.forEach(k => { if (!m.includes(k)) m.push(k); }); return m; } } catch {}
    return all.slice();
  }
  function sellerOrder() { return readOrder("hgj_seller_order", SELLER_UNITS); }
  function sellerGroupOrder() { return readOrder("hgj_seller_group_order", GROUP_MODES); }
  function unitNodes(key) {
    const head = t => document.querySelector('.collapse-head[data-target="' + t + '"]');
    switch (key) {
      case "inbox": return [head("sellerInboxWrap"), $("sellerInboxWrap")];
      case "stats": return [head("sellerStatsWrap"), $("sellerStatsWrap")];
      case "pin": return [head("sellerPinResetsWrap"), $("sellerPinResetsWrap")];
      case "reviews": return [head("sellerReviewsWrap"), $("sellerReviewsWrap")];
      case "bids": return [head("sellerBidsWrap"), $("sellerBidsWrap")];
      case "buyers": return [head("sellerBuyersWrap"), $("sellerBuyersWrap")];
      case "items": { const p = $("addItemBtn") ? $("addItemBtn").closest("p") : null; const h = p ? p.nextElementSibling : null; const s = $("sellerSearch") ? $("sellerSearch").closest("p") : null; return [p, h, s, $("sellerItems"), $("itemEditBox"), $("addItemBox")].filter(Boolean); }
    }
    return [];
  }
  function unitHead(key) { const ns = unitNodes(key); return key === "items" ? (ns[1] || ns[0]) : ns[0]; }
  function applySellerOrder(order, skipDecorate) {
    const sv = $("sellerView"); if (!sv) return;
    (order || sellerOrder()).forEach(k => unitNodes(k).forEach(n => { if (n) sv.appendChild(n); }));
    const lo = $("sellerLogout"); if (lo) sv.appendChild(lo);
    if (!skipDecorate) decorateReorder();
  }
  // 拖动排序：按住 ⠿ 手柄拖动分组，松手自动保存（指针事件，手机触摸可用）
  // 关键原则：拖动过程中绝不移动任何 DOM 节点。iPhone Safari 里，被触摸捕获的元素一旦在 DOM 里被搬动，
  // 拖动就会断掉、顺序停在半路（表现为别的分组“弹回去”）；而且 pointerup 丢失会让旧版的 justDragged
  // 标记永远卡住，把之后所有点击（包括 ↑↓ 箭头）全吞掉。所以：拖动中只算目标位置，松手时一次性应用。
  let dragEndAt = 0;
  if ($("sellerView")) $("sellerView").addEventListener("click", e => { if (Date.now() - dragEndAt < 250) { e.stopPropagation(); e.preventDefault(); } }, true);
  function dragSpan(kind, k) {
    let first = null, last = null;
    if (kind === "unit") { const ns = unitNodes(k).filter(Boolean); if (!ns.length) return null; first = ns[0]; last = ns[ns.length - 1]; }
    else { first = document.querySelector('#sellerItems .collapse-head[data-mode="' + k + '"]'); if (!first) return null; last = first.nextElementSibling || first; }
    const a = first.getBoundingClientRect(), b = last.getBoundingClientRect();
    return { top: a.top, bottom: b.bottom };
  }
  function attachDrag(handle, kind, key, headEl) {
    handle.addEventListener("pointerdown", e => {
      e.preventDefault(); e.stopPropagation();
      const pid = e.pointerId, startY = e.clientY;
      let moved = false;
      const work = (kind === "unit" ? sellerOrder() : sellerGroupOrder()).slice();
      let target = work.indexOf(key);
      try { handle.setPointerCapture(pid); } catch {}
      const onMove = ev => {
        if (ev.pointerId !== pid) return;
        if (!moved && Math.abs(ev.clientY - startY) < 6) return;
        if (!moved && headEl) headEl.classList.add("dragging");
        moved = true;
        if (ev.clientY < 80) window.scrollBy(0, -14); else if (ev.clientY > window.innerHeight - 80) window.scrollBy(0, 14);
        // 只计算目标位置，不动 DOM、不保存——布局全程不变，位置测量始终一致
        const others = work.filter(k => k !== key);
        let idx = others.length;
        for (let i = 0; i < others.length; i++) { const s = dragSpan(kind, others[i]); if (s && ev.clientY < (s.top + s.bottom) / 2) { idx = i; break; } }
        target = idx;
      };
      const onUp = ev => {
        if (ev.pointerId !== pid) return;
        handle.removeEventListener("pointermove", onMove); handle.removeEventListener("pointerup", onUp); handle.removeEventListener("pointercancel", onUp);
        if (headEl) headEl.classList.remove("dragging");
        if (moved) {
          dragEndAt = Date.now();
          const cur = work.indexOf(key);
          if (target !== cur) {
            work.splice(cur, 1); work.splice(target, 0, key);
            try { localStorage.setItem(kind === "unit" ? "hgj_seller_order" : "hgj_seller_group_order", JSON.stringify(work)); } catch {}
          }
          if (kind === "unit") applySellerOrder(); else loadSellerItems();
        } else if (kind === "unit") decorateReorder();
      };
      handle.addEventListener("pointermove", onMove);
      handle.addEventListener("pointerup", onUp);
      handle.addEventListener("pointercancel", onUp);
    });
  }
  function moveUnit(key, dir) {
    const a = sellerOrder(); const i = a.indexOf(key); const j = i + dir;
    if (i < 0 || j < 0 || j >= a.length) return;
    const t = a[i]; a[i] = a[j]; a[j] = t;
    try { localStorage.setItem("hgj_seller_order", JSON.stringify(a)); } catch {}
    applySellerOrder();
  }
  function moveGroup(mode, dir) {
    const a = sellerGroupOrder(); const i = a.indexOf(mode); const j = i + dir;
    if (i < 0 || j < 0 || j >= a.length) return;
    const t = a[i]; a[i] = a[j]; a[j] = t;
    try { localStorage.setItem("hgj_seller_group_order", JSON.stringify(a)); } catch {}
    loadSellerItems();
  }
  function decorateReorder() {
    document.querySelectorAll("#sellerView .sec-move").forEach(e => e.remove());
    if (!sellerReorderOn) return;
    const mk = (kind, key, hd, upFn, dnFn) => {
      const sp = document.createElement("span"); sp.className = "sec-move";
      const grip = document.createElement("span"); grip.className = "sec-drag"; grip.textContent = "⠿"; grip.title = "按住拖动";
      attachDrag(grip, kind, key, hd);
      const b1 = document.createElement("button"); b1.type = "button"; b1.textContent = "↑"; b1.onclick = e => { e.stopPropagation(); upFn(); };
      const b2 = document.createElement("button"); b2.type = "button"; b2.textContent = "↓"; b2.onclick = e => { e.stopPropagation(); dnFn(); };
      sp.appendChild(grip); sp.appendChild(b1); sp.appendChild(b2); return sp;
    };
    sellerOrder().forEach(k => { const hd = unitHead(k); if (hd) hd.appendChild(mk("unit", k, hd, () => moveUnit(k, -1), () => moveUnit(k, 1))); });
    document.querySelectorAll("#sellerItems .collapse-head[data-mode]").forEach(hd => { const m = hd.dataset.mode; hd.appendChild(mk("group", m, hd, () => moveGroup(m, -1), () => moveGroup(m, 1))); });
  }
  if ($("sellerOrderBtn")) $("sellerOrderBtn").onclick = () => {
    sellerReorderOn = !sellerReorderOn;
    $("sellerOrderBtn").textContent = sellerReorderOn ? "✓ 完成排序" : "↕ 调整分组顺序";
    const hint = $("sellerOrderHint"); if (hint) hint.classList.toggle("hidden", !sellerReorderOn);
    decorateReorder();
  };

  // ---------------- 卖家主页：藏品三分类 / 编辑 / 买家汇总评价 ----------------
  let editingItemId = null;
  let editPhotoWorking = [];
  function renderEditPhotoList() {
    const box = $("editPhotoList"); if (!box) return;
    box.innerHTML = "";
    editPhotoWorking.forEach((u, idx) => {
      const wrap = document.createElement("span"); wrap.className = "photo-drag"; wrap.style.cssText = "position:relative;display:inline-block";
      wrap.innerHTML = `<img class="thumb" src="${u}" alt="" draggable="false">`;
      if (idx === 0) { const tag = document.createElement("span"); tag.className = "photo-cover-tag"; tag.textContent = "封面"; wrap.appendChild(tag); }
      const x = document.createElement("button"); x.textContent = "×"; x.className = "btn-secondary photo-del";
      x.style.cssText = "position:absolute;top:-6px;right:-6px;padding:0 6px;border-radius:50%";
      x.title = "删除这张";
      x.onclick = () => { editPhotoWorking.splice(idx, 1); renderEditPhotoList(); };
      wrap.appendChild(x); box.appendChild(wrap);
      attachPhotoDrag(wrap, idx);
    });
    if ($("editPhotoInfo")) $("editPhotoInfo").textContent = "现有照片 " + editPhotoWorking.length + " 张（按住照片拖动可调整顺序，第一张为封面；点右上角 × 删除；下面选的新照片会追加到后面）。";
  }
  // 编辑照片拖动排序：拖动中只用 transform 跟随手指、只算目标位置，松手才改数组并重画
  // （与卖家分组排序同一修法：拖动中不搬 DOM 节点，避免 iOS 把触摸跟踪弄断）
  function attachPhotoDrag(wrap, idx) {
    wrap.addEventListener("pointerdown", e => {
      if (e.target.closest(".photo-del")) return;
      e.preventDefault();
      const pid = e.pointerId, startX = e.clientX, startY = e.clientY;
      let moved = false, target = idx;
      try { wrap.setPointerCapture(pid); } catch {}
      const onMove = ev => {
        if (ev.pointerId !== pid) return;
        const dx = ev.clientX - startX, dy = ev.clientY - startY;
        if (!moved && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (!moved) { wrap.style.zIndex = "10"; wrap.style.opacity = ".85"; }
        moved = true;
        wrap.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.07)";
        const box = $("editPhotoList"); if (!box) return;
        const others = [...box.children].filter((w, i) => i !== idx);
        let n = 0;
        for (const el of others) {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          if (cy < ev.clientY - r.height / 2) n++;
          else if (Math.abs(cy - ev.clientY) <= r.height / 2 && cx < ev.clientX) n++;
        }
        target = n;
      };
      const onUp = ev => {
        if (ev.pointerId !== pid) return;
        wrap.removeEventListener("pointermove", onMove); wrap.removeEventListener("pointerup", onUp); wrap.removeEventListener("pointercancel", onUp);
        wrap.style.transform = ""; wrap.style.zIndex = ""; wrap.style.opacity = "";
        if (moved) {
          if (target !== idx) { const u = editPhotoWorking.splice(idx, 1)[0]; editPhotoWorking.splice(target, 0, u); }
          renderEditPhotoList();
        }
      };
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerup", onUp);
      wrap.addEventListener("pointercancel", onUp);
    });
  }
  const statusZhFull = { pending: "待确认", confirmed: "已确认", void: "已作废", unreachable: "联系不上" };
  async function loadSellerItems() {
    const box = $("sellerItems");
    // 编辑框如果被移进列表里了，先把它挪回原位并收起，否则重渲染会把它清掉
    const eb = $("itemEditBox");
    if (eb && eb.parentElement && eb.parentElement.id !== "sellerView") {
      box.after(eb); eb.classList.add("hidden"); editingItemId = null;
    }
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：卖家主页只在正式站可用。</p>"; return; }
    const data = [];
    let pageError = null;
    for (let off = 0; ; off += 1000) {
      const { data: page, error } = await sb.rpc("seller_list_items", { p_password: sellerPw }).range(off, off + 999);
      if (error) { pageError = error; break; }
      data.push(...(page || []));
      if (!page || page.length < 1000) break;
    }
    if (pageError) { box.innerHTML = "<p class='msg'>读取藏品失败：" + pageError.message + "（如果还没运行 fix-seller-dashboard.sql，就会这样。）</p>"; return; }
    let bidsByItem = {};
    try {
      const { data: allBids } = await sb.rpc("seller_list_bids", { p_password: sellerPw });
      await loadBidReplies();
      (allBids || []).forEach(b => { (bidsByItem[b.item_no] = bidsByItem[b.item_no] || []).push(b); });
    } catch {}
    // 每件藏品收藏数（P2，fix-seller-favorites-count.sql）；SQL 未运行时 favByItem=null，漏斗不显示收藏
    let favByItem = null;
    try {
      const { data: favs, error: favErr } = await sb.rpc("seller_favorite_counts", { p_password: sellerPw });
      if (!favErr && favs) { favByItem = {}; favs.forEach(r => { favByItem[r.item_no] = Number(r.fav_count) || 0; }); }
    } catch {}
    await loadFollowups();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const groups = { active: [], inactive: [], unsold: [], sold: [] };
    const visibleData = (data || []).filter(it => itemMatches(it, sellerQuery));
    for (const it of visibleData) {
      if (it.status === "sold") groups.sold.push(it);
      else if (it.status === "unsold") groups.unsold.push(it);
      else if (it.status === "delisted") groups.inactive.push(it);
      else if (it.status === "bidding" && new Date(it.deadline + "T23:59:59") >= today) groups.active.push(it);
      else if (it.status === "bidding" && it.min_price != null && Number(it.bid_count) > 0 && Number(it.top_amount) < Number(it.min_price)) { it._auto = "unsold_low"; groups.unsold.push(it); } // 到期：最高出价低于最低售出价 → 自动归 Unsold
      else if (it.status === "bidding" && it.min_price != null && Number(it.bid_count) > 0) { it._auto = "inactive_high"; groups.inactive.push(it); } // 到期：最高出价达到最低售出价 → Inactive，等买家付款
      else groups.inactive.push(it); // 到期：自动下架，归入 Inactive 等待处理
    }
    const renderRow = (it, mode) => {
      const div = document.createElement("div"); div.className = "thread-box";
      // 漏斗：浏览 → 收藏 → 出价（收藏数拿不到时省略收藏一级）
      const funnelTxt = `浏览 ${Number(it.view_count) || 0}${favByItem ? ` → 收藏 ${favByItem[it.item_no] || 0}` : ""} → 出价 ${Number(it.bid_count) || 0}`;
      // 截止预警（P4）：竞价中显示还剩几天，≤7 天标红加 ⚠
      const daysLeft = Math.ceil((new Date(it.deadline + "T23:59:59") - new Date()) / 86400000);
      const deadlineHtml = mode !== "active" ? "" :
        (daysLeft <= 0 ? ` · <span style="color:#c0392b;font-weight:700">⚠ 今天截止</span>`
          : daysLeft <= 7 ? ` · <span style="color:#c0392b;font-weight:700">⚠ 还剩 ${daysLeft} 天截止</span>`
          : ` · 还剩 ${daysLeft} 天截止`);
      // 价格差距（P4）：最高价与最低售出价比；没填最低价或没出价时不显示
      const gapTxt = (it.min_price != null && it.top_amount != null)
        ? (Number(it.top_amount) >= Number(it.min_price)
            ? " · 已达到最低售出价 ✓"
            : ` · 距最低售出价还差 $${(Number(it.min_price) - Number(it.top_amount)).toLocaleString("en-US")}`)
        : "";
      div.innerHTML = `<p>${it.cover_url ? `<img src="${it.cover_url}" style="width:64px;height:64px;object-fit:cover;vertical-align:middle"> ` : ""}<strong>${itemLabel(it.item_no)} ${it.title}</strong></p>
        <p class="meta">英文名：${it.title_en || "（未填，英文界面暂时显示中文名）"}</p>
        ${it.video_url ? `<p class="meta"><a href="${it.video_url}" target="_blank" rel="noopener">▶ 看视频介绍（Instagram）</a></p>` : ""}
        ${it.video_url_wechat ? `<p class="meta"><a href="${it.video_url_wechat}" target="_blank" rel="noopener">▶ 看视频介绍（微信视频号）</a></p>` : ""}
        <p class="meta">年代：${it.era || ""} · 起拍价：${it.starting_price == null ? "" : "$" + Number(it.starting_price).toLocaleString("en-US")} · 参考价：${it.reference_price == null ? "没有参考价" : "$" + Number(it.reference_price).toLocaleString("en-US")} · 截止：${it.deadline}</p>
        <p class="meta">出价：${Number(it.bid_count) || 0} 笔${it.top_amount != null ? " · 最高 $" + Number(it.top_amount).toLocaleString("en-US") : ""}${gapTxt}${deadlineHtml}</p>
        <p class="meta">${funnelTxt}（浏览为详情页打开次数）</p>
        ${(it.cost_price != null || it.min_price != null) ? `<p class="meta">成本价：${it.cost_price == null ? "未填" : "$" + Number(it.cost_price).toLocaleString("en-US")} · 最低售出价：${it.min_price == null ? "未填" : "$" + Number(it.min_price).toLocaleString("en-US")}（仅卖家可见）</p>` : ""}
        ${it._auto === "unsold_low" ? `<p class="meta">到期自动归类：最高出价低于最低售出价。如与买家谈妥可重新上架，或在「出价管理」里继续联系。</p>` : ""}
        ${it._auto === "inactive_high" ? `<p class="meta">到期自动归类：最高出价已达到最低售出价。买家付款后点「标记已售出」即进入 Sold。</p>` : ""}
        ${it.seller_remarks ? `<p class="meta">备注：${it.seller_remarks}</p>` : ""}`;
      const mk = (label, fn) => { const b = document.createElement("button"); b.textContent = label; b.className = "btn-secondary"; b.onclick = fn; div.appendChild(b); div.appendChild(document.createTextNode(" ")); return b; };
      if (mode === "active") {
        mk("编辑", () => openItemEditor(it, div));
        mk("标记已成交", async () => { if (!confirm("确定把这件藏品标记为已成交？成交后归入 Sold Items，不能再编辑。")) return; await setItemStatus(it, "sold"); });
        mk("下架", async () => { if (!confirm("确定下架这件藏品？下架后归入 Inactive，可以编辑、可以重新上架。")) return; await setItemStatus(it, "delisted"); });
      } else if (mode === "unsold" && it._auto === "unsold_low") {
        mk("编辑", () => openItemEditor(it, div));
        mk("重新上架", async () => {
          if (!confirm("确定重新上架？将开启新的 2 个月竞价期（从今天算起）。")) return;
          const { data: r, error } = await sb.rpc("seller_relist_item", { p_password: sellerPw, p_item_id: it.id });
          if (error || r !== "ok") { alert("重新上架失败：" + (error ? error.message : r)); return; }
          loadSellerItems(); renderGrid();
        });
      } else if (mode === "inactive") {
        mk("编辑", () => openItemEditor(it, div));
        mk("标记已售出", async () => { if (!confirm("确定这件藏品已经售出？将移入 Sold Items，不能再编辑。")) return; await setItemStatus(it, "sold"); });
        mk("标记未售出", async () => { if (!confirm("确定这件藏品没卖掉？将移入 Unsold Items，不能再编辑。")) return; await setItemStatus(it, "unsold"); });
        mk("重新上架", async () => {
          if (!confirm("确定重新上架？将开启新的 2 个月竞价期（从今天算起）。")) return;
          const { data: r, error } = await sb.rpc("seller_relist_item", { p_password: sellerPw, p_item_id: it.id });
          if (error || r !== "ok") { alert("重新上架失败：" + (error ? error.message : r)); return; }
          loadSellerItems(); renderGrid();
        });
      }
      const itemBids = bidsByItem[it.item_no] || [];
      if (itemBids.length) {
        const listBox = document.createElement("div"); listBox.className = "hidden";
        const stZh = { pending: "待确认", confirmed: "已确认", void: "已作废", unreachable: "联系不上" };
        overdueTopBids(itemBids).forEach(o => listBox.appendChild(overdueWarningEl(o)));
        itemBids.slice().sort((a, b) => Number(b.amount) - Number(a.amount)).forEach(b => {
          const p = document.createElement("p"); p.className = "meta";
          p.textContent = `🔔 ${paddleLabel(b.paddle_no || 0)} ${b.buyer_name || ""} · $${Number(b.amount).toLocaleString("en-US")} · ${stZh[b.status] || b.status} · ${new Date(b.created_at).toLocaleString()} `;
          const fuSel = followupSelectEl(b, () => loadSellerTodos());
          if (fuSel) p.appendChild(fuSel);
          p.appendChild(bidContactEl(b));
          listBox.appendChild(p);
        });
        const vb = mk(`看谁出价（${itemBids.length} 笔）`, () => { listBox.classList.toggle("hidden"); vb.textContent = listBox.classList.contains("hidden") ? `看谁出价（${itemBids.length} 笔）` : "收起出价名单"; });
        div.appendChild(listBox);
      }
      if (mode === "active" || mode === "inactive" || it._auto === "unsold_low") {
        const cb = mk("复制链接", async () => { const ok = await copyText(itemShareUrl(it)); cb.textContent = ok ? "已复制" : itemShareUrl(it); setTimeout(() => { cb.textContent = "复制链接"; }, 2200); });
      }
      return div;
    };
    box.innerHTML = "";
    const section = (title, rows, mode) => {
      const open = false; // 四个分组默认全部收起，点标题才展开（Tracy 2026-12-09 定）
      const h = document.createElement("h4"); h.className = "collapse-head"; h.dataset.mode = mode;
      const groupBids = rows.reduce((sum, it) => sum + (bidsByItem[it.item_no] || []).filter(b => b.status === "pending" || b.status === "confirmed").length, 0);
      h.innerHTML = title + "（" + rows.length + "）" + (groupBids ? " · 🔔 共 " + groupBids + " 笔出价" : "") + " <span class='arrow'>" + (open ? "▾" : "▸") + "</span>";
      const body = document.createElement("div");
      if (!open) body.classList.add("hidden");
      if (!rows.length) { const p = document.createElement("p"); p.className = "msg"; p.textContent = "暂无。"; body.appendChild(p); }
      rows.forEach(it => body.appendChild(renderRow(it, mode)));
      h.onclick = () => {
        body.classList.toggle("hidden");
        h.querySelector(".arrow").textContent = body.classList.contains("hidden") ? "▸" : "▾";
      };
      box.appendChild(h); box.appendChild(body);
    };
    const groupTitles = { active: "Active Listings（竞价中）", inactive: "Inactive（已下架 / 已到期，可编辑可重新上架）", unsold: "Unsold Items（未售出）", sold: "Sold Items（已成交）" };
    sellerGroupOrder().forEach(m => section(groupTitles[m], groups[m], m));
    decorateReorder();
  }
  async function setItemStatus(it, status) {
    const { data: r, error } = await sb.rpc("seller_set_item_status", { p_password: sellerPw, p_item_id: it.id, p_status: status });
    if (error || r !== "ok") { alert("操作失败：" + (error ? error.message : r)); return; }
    loadSellerItems(); renderGrid(); loadSellerTodos();
  }
  function openItemEditor(it, rowEl) {
    editingItemId = it.id;
    if (rowEl && rowEl.after) rowEl.after($("itemEditBox"));
    $("editTitle").value = it.title || ""; if ($("editTitleEn")) $("editTitleEn").value = it.title_en || (items.find(x => x.id === it.id) || {}).title_en || ""; $("editEra").value = it.era || "";
    const ecSel = $("editCategory"); const catVal = it.category || "";
    if (catVal && ![...ecSel.options].some(o => o.value === catVal)) { const op = document.createElement("option"); op.value = catVal; op.textContent = catVal; ecSel.appendChild(op); }
    ecSel.value = catVal; $("editCondition").value = it.condition || "";
    $("editSize").value = it.size || ""; $("editDesc").value = it.description || "";
    $("editStart").value = it.starting_price == null ? "" : it.starting_price;
    $("editRef").value = it.reference_price == null ? "" : it.reference_price;
    if ($("editCost")) $("editCost").value = it.cost_price == null ? "" : it.cost_price;
    if ($("editMin")) $("editMin").value = it.min_price == null ? "" : it.min_price;
    $("editVideo").value = it.video_url || ""; if ($("editVideoWechat")) $("editVideoWechat").value = it.video_url_wechat || (items.find(x => x.id === it.id) || {}).video_url_wechat || ""; $("editRemarks").value = it.seller_remarks || "";
    const pub = items.find(x => x.id === it.id);
    editPhotoWorking = pub && Array.isArray(pub.photos) && pub.photos.length ? [...pub.photos] : (it.cover_url ? [it.cover_url] : []);
    renderEditPhotoList();
    if ($("editPhotos")) $("editPhotos").value = "";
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
    const files = [...(($("editPhotos") && $("editPhotos").files) || [])].slice(0, Math.max(0, 20 - editPhotoWorking.length));
    const finalPhotos = [...editPhotoWorking];
    if (files.length) {
      $("editMsg").textContent = "正在上传照片…";
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const ext = ((f.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "")) || "jpg";
        const path = `edit-${Date.now()}-${i}.${ext}`;
        const { error: upErr } = await sb.storage.from("items").upload(path, f, { contentType: f.type || "image/jpeg" });
        if (upErr) { $("editMsg").textContent = "照片上传失败：" + upErr.message; return; }
        finalPhotos.push(sb.storage.from("items").getPublicUrl(path).data.publicUrl);
      }
    }
    const coverUrl = finalPhotos.length ? finalPhotos[0] : null;
    const photosJson = finalPhotos;
    const { data: r, error } = await sb.rpc("seller_update_item", {
      p_password: sellerPw, p_item_id: editingItemId, p_title: title,
      p_title_en: ($("editTitleEn") && $("editTitleEn").value.trim()) || null,
      p_era: $("editEra").value.trim(), p_category: $("editCategory").value.trim(),
      p_condition: $("editCondition").value.trim(), p_size: $("editSize").value.trim(),
      p_description: $("editDesc").value.trim(),
      p_starting_price: num("editStart"), p_reference_price: num("editRef"),
      p_cost_price: num("editCost"), p_min_price: num("editMin"),
      p_video_url: $("editVideo").value.trim(), p_seller_remarks: $("editRemarks").value.trim(),
      p_video_url_wechat: ($("editVideoWechat") && $("editVideoWechat").value.trim()) || null,
      p_cover_url: coverUrl, p_photos: photosJson
    });
    if (error || r !== "ok") { $("editMsg").textContent = "保存失败：" + (error ? error.message : (r === "not_editable" ? "这件藏品当前状态不能编辑（只有竞价中和已下架的能编辑）。" : r)); return; }
    editingItemId = null; $("itemEditBox").classList.add("hidden");
    loadSellerItems(); renderGrid();
  };
  async function loadSellerBuyers() {
    const box = $("sellerBuyers");
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：会员列表只在正式站可用。</p>"; return; }
    let { data, error } = await sb.rpc("seller_list_members", { p_password: sellerPw });
    let needSql = false;
    if (error) { // 未跑新 SQL 时回退旧 RPC（无收藏/关注类别）
      const old = await sb.rpc("seller_list_buyers", { p_password: sellerPw });
      if (old.error) { box.innerHTML = "<p class='msg'>读取会员失败：" + esc(error.message) + "</p>"; return; }
      data = old.data; needSql = true;
    }
    data = data || [];
    const fmtTime = (v) => v ? new Date(v).toLocaleString() : "";
    const arr = (v) => Array.isArray(v) ? v : [];
    const catsOf = (b) => [...new Set([...arr(b.favorites).map(x => x.category), ...arr(b.followed_categories)].filter(Boolean))];
    const now = Date.now(), day = 864e5;
    const regIn = (n) => data.filter(b => b.registered_at && now - new Date(b.registered_at) <= n * day).length;
    const allCats = [...new Set(data.flatMap(catsOf))].sort();
    let filterCat = "", query = "", openId = null;
    box.innerHTML = `
      <p><strong>会员总数：${data.length}</strong> · 近 7 天注册 ${regIn(7)} · 近 30 天注册 ${regIn(30)}</p>
      ${needSql ? "<p class='msg'>收藏/关注类别需先在 Supabase 运行 fix-seller-members.sql 后显示。</p>" : ""}
      <p class="searchbar"><input type="search" class="memberSearch" placeholder="🔍 搜索会员：名字、编号、邮箱、电话…"></p>
      <p class="memberCats"></p><div class="memberList"></div><div class="memberDetail"></div>`;
    const listEl = box.querySelector(".memberList"), detailEl = box.querySelector(".memberDetail"), catsEl = box.querySelector(".memberCats");
    function renderCats() {
      catsEl.innerHTML = "";
      ["", ...allCats].forEach(c => {
        const n = c ? data.filter(b => catsOf(b).includes(c)).length : data.length;
        const btn = document.createElement("button"); btn.className = "btn-secondary";
        btn.textContent = (c || "全部类别") + "（" + n + "）";
        if (filterCat === c) btn.style.cssText = "background:#7a2e1f;color:#fff";
        btn.onclick = () => { filterCat = c; renderCats(); renderList(); };
        catsEl.appendChild(btn); catsEl.appendChild(document.createTextNode(" "));
      });
    }
    function renderList() {
      const q = query.toLowerCase();
      const rows = data.filter(b => (!filterCat || catsOf(b).includes(filterCat)) &&
        (!q || [b.buyer_name, b.email, b.phone, paddleLabel(b.paddle_no || 0)].join(" ").toLowerCase().includes(q)));
      listEl.innerHTML = rows.length ? "" : "<p class='msg'>没有符合的会员。</p>";
      for (const b of rows) {
        const div = document.createElement("div"); div.className = "thread-box"; div.style.cursor = "pointer";
        const tags = catsOf(b).map(c => `<span class="new-tag">${esc(c)}</span>`).join(" ");
        div.innerHTML = `<h4>${paddleLabel(b.paddle_no || 0)} ${esc(b.buyer_name || "")} ${tags}</h4>
          <p class="meta">注册时间：${b.registered_at ? fmtTime(b.registered_at) : "—"} · 收藏 ${arr(b.favorites).length} · 正在出价/购买中 ${arr(b.in_progress).length} · 已购买 ${arr(b.purchases).length} · 出价 ${Number(b.total_bids) || 0} 笔 · 对话 ${arr(b.chats).length} 条</p>
          <p class="meta">点开查看详情 ▸</p>`;
        div.onclick = () => { openId = openId === b.buyer_id ? null : b.buyer_id; renderDetail(); };
        listEl.appendChild(div);
      }
    }
    function section(title, rows, empty) {
      return `<h4>${title}</h4>` + (rows.length ? `<ul>${rows.join("")}</ul>` : `<p class="meta">${empty}</p>`);
    }
    function renderDetail() {
      const b = data.find(x => x.buyer_id === openId);
      if (!b) { detailEl.innerHTML = ""; return; }
      const addr = [b.address_street, b.address_city, b.address_state, b.address_postal, b.address_country].filter(Boolean).join(", ");
      const itemLine = (x, extra) => `<li>${itemLabel(x.item_no)} ${esc(x.title || "")}${x.category ? " · " + esc(x.category) : ""}${extra || ""}</li>`;
      detailEl.innerHTML = `<div class="thread-box">
        <h3>${paddleLabel(b.paddle_no || 0)} ${esc(b.buyer_name || "")} · 会员详情</h3>
        <h4>个人信息</h4>
        <p class="meta">${esc(b.email || "")} · ${esc(b.phone || "")}${addr ? " · 地址：" + esc(addr) : ""}</p>
        <p class="meta">注册时间：${b.registered_at ? fmtTime(b.registered_at) : "—"}${arr(b.followed_categories).length ? " · 关注类别：" + arr(b.followed_categories).map(esc).join("、") : ""}</p>
        ${section("正在出价 / 购买中", arr(b.in_progress).map(x => itemLine(x, ` — $${Number(x.amount).toLocaleString("en-US")} · ${statusZhFull[x.status] || x.status}${x.is_highest ? " · 当前最高" : ""}${x.deadline ? " · 截止 " + esc(x.deadline) : ""}`)), "暂无正在进行中的出价。")}
        ${section("收藏的藏品", arr(b.favorites).map(x => itemLine(x, x.created_at ? " · 收藏于 " + fmtTime(x.created_at) : "")), needSql ? "运行 fix-seller-members.sql 后显示。" : "暂无收藏。")}
        ${section("购买记录", arr(b.purchases).map(x => itemLine(x, x.amount != null ? " — 成交出价 $" + Number(x.amount).toLocaleString("en-US") : "")), "暂无已完成购买。")}
        <h4>出价记录</h4>
        <p class="meta">共 ${Number(b.total_bids) || 0} 笔（待确认 ${Number(b.pending_count) || 0} · 已确认 ${Number(b.confirmed_count) || 0} · 已作废 ${Number(b.void_count) || 0}）${b.max_amount != null ? " · 最高 $" + Number(b.max_amount).toLocaleString("en-US") : ""}</p>
        ${arr(b.bids).length ? `<ul>${arr(b.bids).map(x => itemLine(x, ` — $${Number(x.amount).toLocaleString("en-US")} · ${statusZhFull[x.status] || x.status} · ${fmtTime(x.created_at)}`)).join("")}</ul>` : "<p class='meta'>暂无出价记录。</p>"}
        ${section("历史对话记录", arr(b.chats).map(x => `<li>[${x.sender === "seller" ? "卖家" : "买家"}] ${x.item_no != null ? itemLabel(x.item_no) + " " + esc(x.title || "") : "通用咨询"} · ${fmtTime(x.created_at)}<br>${esc(x.body || "")}</li>`), "暂无对话记录。")}
        ${section("浏览过的藏品（停留超过 3 秒）", arr(b.viewed_items).map(x => itemLine(x, ` · 看过 ${Number(x.view_count) || 1} 次 · 最近 ${fmtTime(x.last_viewed_at)}`)), "暂无记录。")}
        <label>评分 <select class="revRating"><option value="">未评</option>
          ${[1,2,3,4,5].map(n => `<option value="${n}" ${b.rating === n ? "selected" : ""}>${n} 分</option>`).join("")}</select></label>
        <label>评价 <textarea class="revComment" rows="2" placeholder="只有你能看到">${esc(b.review_comment || "")}</textarea></label>
        <button class="btn-secondary revSave">保存评价</button> <span class="msg revMsg"></span>
        <p><button class="btn-secondary pinResetBtn">重置该会员 PIN</button> <span class="msg pinResetMsg"></span></p>
      </div>`;
      detailEl.scrollIntoView({ behavior: "smooth", block: "start" });
      detailEl.querySelector(".pinResetBtn").onclick = async () => {
        if (!confirm("确定重置这个会员的 PIN？重置前请先核对对方身份。")) return;
        const { data: r, error: e2 } = await sb.rpc("seller_reset_buyer_pin", { p_password: sellerPw, p_buyer_id: b.buyer_id });
        detailEl.querySelector(".pinResetMsg").textContent = (e2 || r !== "ok") ? ("重置失败：" + (e2 ? e2.message : r)) : "已重置。请通知会员用邮箱/电话直接登录并设置新 PIN。";
        if (!e2 && r === "ok") loadPinResets();
      };
      detailEl.querySelector(".revSave").onclick = async () => {
        const rating = detailEl.querySelector(".revRating").value;
        const { data: r, error: e2 } = await sb.rpc("seller_set_buyer_review", {
          p_password: sellerPw, p_buyer_id: b.buyer_id,
          p_rating: rating === "" ? null : Number(rating), p_comment: detailEl.querySelector(".revComment").value.trim()
        });
        detailEl.querySelector(".revMsg").textContent = (e2 || r !== "ok") ? ("保存失败：" + (e2 ? e2.message : r)) : "评价已保存。";
      };
    }
    box.querySelector(".memberSearch").oninput = (e) => { query = e.target.value.trim(); renderList(); };
    renderCats(); renderList();
  }

  // ---------------- 我的出价 / 我的收藏 ----------------
  if ($("myBidsBtn")) $("myBidsBtn").onclick = async () => {
    openModal("myBidsModal");
    const box = $("myBidsList");
    if (!buyer) { box.innerHTML = "<p class='msg'>" + t("needLogin") + "</p>"; return; }
    if (!live) { box.innerHTML = "<p class='msg'>" + t("noMyBids") + "</p>"; return; }
    const { data, error } = await sb.rpc("get_my_bids", { p_buyer_id: buyer.id });
    if (error || !data || !data.length) { box.innerHTML = "<p class='msg'>" + t("noMyBids") + "</p>"; return; }
    const stMap = { pending: t("bidStPending"), confirmed: t("bidStConfirmed"), void: t("bidStVoid") };
    box.innerHTML = data.map(x => `<div class="thread-box"><p><strong>${itemLabel(x.item_no)} ${esc(itemTitle(x))}</strong></p><p class="meta">${fmt(x.amount)} · ${stMap[x.status] || x.status} · ${new Date(x.created_at).toLocaleString()}</p></div>`).join("");
  };
  if ($("myFavsBtn")) $("myFavsBtn").onclick = () => {
    openModal("myFavsModal");
    const box = $("myFavsList");
    if (!buyer) { box.innerHTML = "<p class='msg'>" + t("needLogin") + "</p>"; return; }
    const favs = items.filter(x => myFavIds.has(x.id));
    if (!favs.length) { box.innerHTML = "<p class='msg'>" + t("noMyFavs") + "</p>"; return; }
    box.innerHTML = "";
    favs.forEach(it => {
      const div = document.createElement("div"); div.className = "thread-box";
      div.innerHTML = `<p><strong>${itemLabel(it.item_no)} ${esc(itemTitle(it))}</strong></p><p class="meta">${t("refPrice")}${fmt(it.reference_price)} · ${t("deadline")}${it.deadline}</p>`;
      const b = document.createElement("button"); b.className = "btn-secondary";
      b.textContent = r.kind === "no_bid_deadline" ? (lang === "en" ? "Bid now" : "去出价") : (lang === "en" ? "View" : "查看");
      b.onclick = () => { closeModal("myFavsModal"); showDetail(it.id); };
      div.appendChild(b);
      box.appendChild(div);
    });
  };
  // ---------------- 买家评价（整体购买体验，公开在页面底部） ----------------
  // 规则：只有完成过购买的买家能提交（一人一条，可修改）；提交后先待审核，
  // 卖家在卖家页「买家评价审核」里通过后才公开。所有访客都能看到已通过的评价。
  function starText(n) { const v = Math.max(0, Math.min(5, Math.round(Number(n) || 0))); return "★".repeat(v) + "☆".repeat(5 - v); }
  async function renderReviews() {
    const list = $("reviewsList"), summary = $("reviewsSummary");
    if (!list) return;
    if (!live) { list.innerHTML = "<p class='msg'>" + t("noReviews") + "</p>"; if (summary) summary.textContent = ""; await renderReviewForm(); return; }
    try {
      const [r1, r2] = await Promise.all([sb.rpc("get_public_reviews"), sb.rpc("get_review_summary")]);
      const revs = r1.data || [], sums = r2.data || [];
      const sm = sums[0];
      if (summary) summary.textContent = (sm && Number(sm.review_count) > 0) ? (starText(sm.avg_rating) + " " + Number(sm.avg_rating).toFixed(1) + " · " + sm.review_count + (lang === "en" ? " reviews" : " 条评价")) : "";
      list.innerHTML = revs.length ? revs.map(r => `<div class="review-card"><p><strong>${starText(r.rating)}</strong> <span class="meta">${paddleLabel(r.paddle_no)} · ${new Date(r.created_at).toLocaleDateString()}</span></p>${r.comment ? `<p>${esc(r.comment)}</p>` : ""}</div>`).join("") : "<p class='msg'>" + t("noReviews") + "</p>";
    } catch { list.innerHTML = "<p class='msg'>" + t("noReviews") + "</p>"; }
    await renderReviewForm();
  }
  async function renderReviewForm() {
    const box = $("reviewFormBox"); if (!box) return;
    if (!buyer) { box.innerHTML = "<p class='meta'>" + t("reviewLoginMsg") + "</p>"; return; }
    if (!live) { box.innerHTML = "<p class='meta'>" + t("reviewEligibleNone") + "</p>"; return; }
    let mine = null;
    try { const { data } = await sb.rpc("get_my_purchase_review", { p_buyer_id: buyer.id }); mine = (data || [])[0] || null; } catch {}
    if (!mine || !mine.eligible) { box.innerHTML = "<p class='meta'>" + t("reviewEligibleNone") + "</p>"; return; }
    box.innerHTML = `<h4>${t("reviewFormTitle")}</h4>
      ${mine.status ? `<p class="meta">${mine.status === "approved" ? (lang === "en" ? "Your review is public. You can update it; updates go back to pending." : "你的评价已公开。你可以修改，修改后会重新待审核。") : (lang === "en" ? "Your review is pending seller approval." : "你的评价正在等待卖家审核。")}</p>` : ""}
      <label>${t("reviewRating")} <select id="reviewRatingSel"><option value="">--</option>${[5, 4, 3, 2, 1].map(n => `<option value="${n}"${Number(mine.rating) === n ? " selected" : ""}>${"★".repeat(n)}</option>`).join("")}</select></label>
      <label>${t("reviewComment")} <textarea id="reviewCommentInput" rows="3">${esc(mine.comment || "")}</textarea></label>
      <button id="reviewSubmitBtn">${t("reviewSubmit")}</button> <span id="reviewMsg" class="msg"></span>`;
    $("reviewSubmitBtn").onclick = async () => {
      const rating = Number($("reviewRatingSel").value);
      const comment = $("reviewCommentInput").value.trim();
      const msg = $("reviewMsg");
      if (!rating) { msg.textContent = t("reviewNeedRating"); return; }
      const { data: r, error } = await sb.rpc("submit_buyer_rating", { p_buyer_id: buyer.id, p_rating: rating, p_comment: comment || null });
      if (error || r !== "ok") { msg.textContent = r === "not_purchased" ? t("reviewEligibleNone") : t("submitFail"); return; }
      msg.textContent = t("reviewPendingMsg");
      renderReviews();
    };
  }
  // ---------------- 卖家：买家评价审核 ----------------
  async function loadSellerReviews() {
    const box = $("sellerReviews"); if (!box) return;
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_list_buyer_ratings", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取买家评价失败：" + error.message + "（如果还没运行 fix-share-reviews.sql，就会这样。）</p>"; return; }
    if (!data || !data.length) { box.innerHTML = "<p class='msg'>暂无买家评价。</p>"; return; }
    box.innerHTML = "";
    for (const r of data) {
      const div = document.createElement("div"); div.className = "thread-box";
      const stZh = { pending: "待审核", approved: "已公开", rejected: "已拒绝" }[r.status] || r.status;
      div.innerHTML = `<p><strong>${starText(r.rating)}</strong> ${paddleLabel(r.paddle_no || 0)} ${esc(r.buyer_name || "")} · ${stZh}</p>
        ${r.comment ? `<p>${esc(r.comment)}</p>` : ""}
        <p class="meta">${new Date(r.created_at).toLocaleString()}${r.updated_at && r.updated_at !== r.created_at ? " · 更新于 " + new Date(r.updated_at).toLocaleString() : ""}</p>`;
      const mkS = (label, st) => { const b = document.createElement("button"); b.className = "btn-secondary"; b.textContent = label; b.onclick = async () => { const { data: rr, error: e2 } = await sb.rpc("seller_set_buyer_rating_status", { p_password: sellerPw, p_rating_id: r.id, p_status: st }); if (e2 || rr !== "ok") { alert("操作失败：" + (e2 ? e2.message : rr)); return; } loadSellerReviews(); renderReviews(); }; div.appendChild(b); div.appendChild(document.createTextNode(" ")); };
      if (r.status !== "approved") mkS("通过并公开", "approved");
      if (r.status !== "rejected") mkS("拒绝", "rejected");
      if (r.status !== "pending") mkS("改回待审核", "pending");
      box.appendChild(div);
    }
  }
  if ($("reviewsToggle")) $("reviewsToggle").onclick = () => { openModal("reviewsModal"); renderReviews(); };
  // ---------------- 关注类别 + 站内提醒 ----------------
  // 说明：本站没有邮件/短信发送服务，提醒是站内的——买家登录打开网站时，
  // 「提醒」按钮会带数字角标，点开能看到：关注类别的新品 + 关注/收藏藏品的临近截止。
  let mySubs = new Set();
  async function loadMySubs() {
    mySubs = new Set();
    if (!buyer || !live) { refreshAlertsBadge(); return; }
    try { const { data } = await sb.rpc("get_my_category_subs", { p_buyer_id: buyer.id }); (data || []).forEach(r => mySubs.add(r.category)); } catch {}
    refreshAlertsBadge();
  }
  // 桌面图标数字角标：把提醒条数同步到买家手机桌面上的 app 图标（装到主屏幕后有效）
  function updateAppBadge(n) {
    try {
      if (!("setAppBadge" in navigator)) return;
      const p = n > 0 ? navigator.setAppBadge(n) : (navigator.clearAppBadge ? navigator.clearAppBadge() : navigator.setAppBadge(0));
      if (p && p.catch) p.catch(() => {});
    } catch {}
  }
  // 「联系卖家」按钮上的未读回复数字角标（JS 动态添加，不用改 index.html）
  try { const cb0 = $("contactBtn"); if (cb0 && !$("contactBadge")) { const s = document.createElement("span"); s.id = "contactBadge"; s.className = "unread-badge hidden"; cb0.appendChild(s); } } catch {}
  // ---------------- 留言未读角标（买家：卖家回复数；卖家：买家留言数） ----------------
  // 桌面图标角标 = 站内提醒数 + 未读卖家回复数（买家）；卖家在这台设备登录过卖家页后，
  // 图标角标改由未读买家留言数驱动（密码只在本次会话里有，计数缓存到本地，打开网站时重贴）。
  // 注意：角标在打开网站/切回前台时刷新；网站完全关闭时来新留言，角标不会自己变（那需要 Web Push，未做）。
  let myUnreadReplies = 0;
  const sellerDeviceMode = () => { try { return localStorage.getItem("hgj_seller_device") === "1"; } catch { return false; } };
  function applyCachedSellerBadgeOrZero() {
    if (sellerDeviceMode()) { let n = 0; try { n = Number(localStorage.getItem("hgj_seller_unread")) || 0; } catch {} updateAppBadge(n); }
    else updateAppBadge(0);
    checkNewBids();
  }
  function ensureContactBadge() {
    // 「联系卖家」按钮上的数字角标：语言切换会重写按钮文字、把角标冲掉，所以每次刷新时
    // 先确认角标还在，不在就重建（样式用内联，不依赖 styles.css 里有没有这个类）。
    let b = $("contactBadge");
    if (!b) {
      const cb = $("contactBtn"); if (!cb) return null;
      b = document.createElement("span"); b.id = "contactBadge";
      cb.appendChild(b);
    }
    b.style.cssText = "display:none;background:#c0392b;color:#fff;border-radius:999px;font-size:11px;padding:1px 7px;margin-left:6px;vertical-align:middle";
    return b;
  }
  async function refreshMsgBadge() {
    const b = ensureContactBadge();
    if (!buyer || !live) { myUnreadReplies = 0; if (b) { b.style.display = "none"; b.textContent = ""; } return; }
    try { const { data } = await sb.rpc("get_my_unread_replies", { p_buyer_id: buyer.id }); myUnreadReplies = Number(data) || 0; } catch { myUnreadReplies = 0; }
    if (b) { b.textContent = myUnreadReplies ? String(myUnreadReplies) : ""; b.style.display = myUnreadReplies ? "inline-block" : "none"; }
  }
  // ---------------- 顶部悬浮留言提示条（主页最上方，卖家/买家共用） ----------------
  // 卖家：这台设备登录过卖家页后，主页顶部浮出「有 N 条买家留言未读」（本次会话已进卖家页时
  // 用实时数，否则用上次缓存数；点查看走密码门进卖家收件箱）。
  // 买家：登录后有未读卖家回复时浮出「卖家回复了你的留言（N 条未读）」，点查看打开留言框。
  // 卖家优先（Tracy 的手机可能同时登录着测试买家）。点 × 关掉后，未读数变多时才会再弹。
  let msgBarKind = "", msgBarCount = 0, msgBarDismissedFor = -1;
  let newBidCount = 0;
  // 新出价检查（仅卖家设备）：与本地「已看时间」比对公开出价记录；进出价管理即标记已看。
  async function checkNewBids() {
    if (!live || !sellerDeviceMode()) { newBidCount = 0; return; }
    try {
      let seen = localStorage.getItem("hgj_bids_seen_at");
      if (!seen) { seen = new Date(Date.now() - 24 * 3600 * 1000).toISOString(); localStorage.setItem("hgj_bids_seen_at", seen); }
      const { data } = await sb.from("public_bid_records").select("created_at").gt("created_at", seen);
      newBidCount = (data || []).length;
    } catch { newBidCount = 0; }
    refreshMsgTopBar();
  }
  function ensureMsgTopBar() {
    let bar = $("msgTopBar");
    if (bar) return bar;
    bar = document.createElement("div");
    bar.id = "msgTopBar";
    bar.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:800;background:#7a1f1f;color:#fff;display:none;align-items:center;justify-content:center;gap:10px;padding:9px 12px;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.25)";
    const txt = document.createElement("span"); txt.id = "msgTopBarText";
    const btn = document.createElement("button"); btn.id = "msgTopBarBtn"; btn.textContent = lang === "en" ? "View" : "查看";
    btn.style.cssText = "background:#fff;color:#7a1f1f;border:none;border-radius:999px;padding:3px 14px;font-size:13px;cursor:pointer";
    const x = document.createElement("button"); x.textContent = "×"; x.setAttribute("aria-label", "close");
    x.style.cssText = "background:none;border:none;color:#fff;font-size:18px;cursor:pointer;line-height:1;padding:0 2px";
    x.onclick = () => { msgBarDismissedFor = msgBarCount; bar.style.display = "none"; };
    btn.onclick = () => {
      if (msgBarKind === "bids") {
        if (sellerPw) {
          $("buyerView").classList.add("hidden"); $("sellerView").classList.remove("hidden");
          document.body.classList.add("seller-mode");
          loadSellerBids();
          const sb2 = $("sellerBids"); if (sb2) sb2.scrollIntoView({ behavior: "smooth" });
        } else { const se = $("sellerEntry"); if (se) se.click(); }
      } else if (msgBarKind === "seller") {
        if (sellerPw) {
          $("buyerView").classList.add("hidden"); $("sellerView").classList.remove("hidden");
          document.body.classList.add("seller-mode");
          const ib = $("sellerInbox"); if (ib) ib.scrollIntoView({ behavior: "smooth" });
        } else { const se = $("sellerEntry"); if (se) se.click(); }
      } else { const cb = $("contactBtn"); if (cb) cb.click(); }
    };
    bar.appendChild(txt); bar.appendChild(btn); bar.appendChild(x);
    document.body.appendChild(bar);
    return bar;
  }
  function refreshMsgTopBar() {
    const bar = ensureMsgTopBar(); if (!bar) return;
    let sellerN = 0;
    if (sellerPw || sellerDeviceMode()) { try { sellerN = Number(localStorage.getItem("hgj_seller_unread")) || 0; } catch {} }
    let kind = "", n = 0;
    if (newBidCount > 0 && sellerDeviceMode()) { kind = "bids"; n = newBidCount; }
    else if (sellerN > 0) { kind = "seller"; n = sellerN; }
    else if (myUnreadReplies > 0) { kind = "buyer"; n = myUnreadReplies; }
    msgBarKind = kind; msgBarCount = n;
    if (!kind || n <= msgBarDismissedFor) { bar.style.display = "none"; return; }
    const txt = $("msgTopBarText");
    if (txt) txt.textContent = kind === "bids"
      ? (lang === "en" ? `🔔 ${n} new bid${n > 1 ? "s" : ""} on your auction` : `🔔 华工锦集有 ${n} 笔新出价`)
      : kind === "seller"
      ? (lang === "en" ? `💬 ${n} unread buyer message${n > 1 ? "s" : ""}` : `💬 有 ${n} 条买家留言未读`)
      : (lang === "en" ? `💬 The seller replied to you (${n} unread)` : `💬 卖家回复了你的留言（${n} 条未读）`);
    bar.style.display = "flex";
  }
  async function refreshAlertsBadge() {
    const badge = $("alertsBadge"); if (!badge) return;
    if (!buyer || !live) { badge.classList.add("hidden"); badge.textContent = ""; const b0 = $("contactBadge"); if (b0) { b0.classList.add("hidden"); b0.textContent = ""; } applyCachedSellerBadgeOrZero(); refreshMsgTopBar(); return; }
    await refreshMsgBadge();
    try {
      const { data } = await sb.rpc("get_my_alerts", { p_buyer_id: buyer.id });
      const n = (data || []).length;
      badge.textContent = n ? String(n) : "";
      badge.classList.toggle("hidden", !n);
      updateAppBadge(n + myUnreadReplies);
    } catch { badge.classList.add("hidden"); }
    refreshMsgTopBar();
  }
  try {
    if (typeof document.addEventListener === "function") document.addEventListener("visibilitychange", async () => {
      if (document.visibilityState !== "visible") return;
      checkNewBids();
      if (buyer) refreshAlertsBadge();
      if (sellerPw && live) {
        try {
          const { data } = await sb.rpc("seller_unread_count", { p_password: sellerPw });
          const n = Number(data) || 0;
          try { localStorage.setItem("hgj_seller_unread", String(n)); } catch {}
          if (!buyer) updateAppBadge(n);
          refreshMsgTopBar();
        } catch {}
      }
    });
  } catch {}
  if ($("catSubBtn")) $("catSubBtn").onclick = async () => {
    if (!buyer) { openModal("loginModal"); return; }
    openModal("catSubModal");
    const box = $("catSubList");
    const cats = [...new Set((allItemsCache.length ? allItemsCache : items).map(x => (x.category || "").trim()).filter(Boolean))].sort();
    if (!cats.length) { box.innerHTML = "<p class='msg'>" + t("noCategories") + "</p>"; return; }
    box.innerHTML = "";
    cats.forEach(cat => {
      const row = document.createElement("label"); row.className = "catsub-row";
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = mySubs.has(cat);
      cb.onchange = async () => {
        if (!live) { cb.checked = !cb.checked; return; }
        const { data: r, error } = await sb.rpc("toggle_category_sub", { p_buyer_id: buyer.id, p_category: cat });
        if (error) { cb.checked = !cb.checked; return; }
        if (r === "added") mySubs.add(cat); else if (r === "removed") mySubs.delete(cat);
        cb.checked = mySubs.has(cat);
        refreshAlertsBadge();
      };
      row.appendChild(cb); row.appendChild(document.createTextNode(" " + cat));
      box.appendChild(row);
    });
  };
  if ($("alertsBtn")) $("alertsBtn").onclick = async () => {
    if (!buyer) { openModal("loginModal"); return; }
    openModal("alertsModal");
    const box = $("alertsList");
    if (!live) { box.innerHTML = "<p class='msg'>" + t("noAlerts") + "</p>"; return; }
    const { data, error } = await sb.rpc("get_my_alerts", { p_buyer_id: buyer.id });
    if (error || !data || !data.length) { box.innerHTML = "<p class='msg'>" + t("noAlerts") + "</p>"; return; }
    box.innerHTML = "";
    data.forEach(r => {
      const div = document.createElement("div"); div.className = "thread-box";
      const tag = r.kind === "new" ? t("alertNew") : r.kind === "no_bid_deadline" ? t("alertNoBid") : t("alertDeadline");
      div.innerHTML = `<p><strong>${tag} · ${itemLabel(r.item_no)} ${esc(itemTitle(r))}</strong></p><p class="meta">${t("deadline")}${r.deadline}</p>`;
      const b = document.createElement("button"); b.className = "btn-secondary"; b.textContent = lang === "en" ? "View" : "查看";
      b.onclick = () => { closeModal("alertsModal"); showDetail(r.item_id); };
      div.appendChild(b);
      box.appendChild(div);
    });
    refreshAlertsBadge();
  };
  // ---------------- 找回 PIN（邮件重置码，2026-12-14） ----------------
  function goRegisterPrefill(ident) {
    closeModal("loginModal"); closeModal("resetModal");
    if (ident && ident.includes("@")) $("regEmail").value = ident;
    else if (ident) $("regPhone").value = ident;
    openModal("regModal");
  }
  if ($("resetPinBtn")) $("resetPinBtn").onclick = async () => {
    const email = $("resetIdent").value.trim();
    const gr = $("resetGoRegBtn"); if (gr) gr.classList.add("hidden");
    if (!email) { $("resetMsg").textContent = t("resetNeedEmail"); return; }
    if (!email.includes("@")) { $("resetMsg").textContent = t("resetBadEmail"); return; }
    if (!live) { $("resetMsg").textContent = t("resetDone"); $("resetCodeBox").classList.remove("hidden"); return; }
    const { data: r, error } = await sb.rpc("request_pin_reset_email", { p_email: email });
    if (error) { $("resetMsg").textContent = lang === "en" ? "Something went wrong — please contact the seller." : "提交失败，请直接联系卖家。"; return; }
    if (r === "not_registered") {
      $("resetMsg").textContent = t("resetNotReg");
      if (gr) { gr.classList.remove("hidden"); gr.onclick = () => goRegisterPrefill(email); }
      return;
    }
    $("resetMsg").textContent = t("resetDone");
    $("resetCodeBox").classList.remove("hidden");
  };
  if ($("resetDoBtn")) $("resetDoBtn").onclick = async () => {
    const email = $("resetIdent").value.trim();
    const code = $("resetCode").value.trim();
    const pin = $("resetNewPin").value.trim();
    if (!email.includes("@")) { $("resetCodeMsg").textContent = t("resetNeedEmail"); return; }
    if (!/^\d{4,6}$/.test(pin)) { $("resetCodeMsg").textContent = t("pinRuleShort"); return; }
    if (!code) { $("resetCodeMsg").textContent = t("resetInvalid"); return; }
    if (!live) { $("resetCodeMsg").textContent = t("resetOk"); return; }
    const { data: r, error } = await sb.rpc("reset_pin_with_code", { p_email: email, p_code: code, p_new_pin: pin });
    if (error) { $("resetCodeMsg").textContent = lang === "en" ? "Something went wrong — please contact the seller." : "提交失败，请直接联系卖家。"; return; }
    if (r === "ok") {
      closeModal("resetModal");
      $("idInput").value = email; $("idPin").value = "";
      $("loginMsg").textContent = t("resetOk");
      openModal("loginModal");
    } else if (r === "expired") $("resetCodeMsg").textContent = t("resetExpired");
    else $("resetCodeMsg").textContent = t("resetInvalid");
  };
  // 邮件链接 ?reset=码&email=邮箱：打开找回框并预填
  try {
    const qs = new URLSearchParams(location.search);
    const rc = qs.get("reset");
    if (rc) {
      if (qs.get("email")) $("resetIdent").value = qs.get("email");
      $("resetCode").value = rc;
      $("resetCodeBox").classList.remove("hidden");
      openModal("resetModal");
      qs.delete("reset"); qs.delete("email");
      history.replaceState(null, "", location.pathname + (qs.toString() ? "?" + qs.toString() : ""));
    }
  } catch {}
  async function loadSellerStats() {
    const box = $("sellerStats");
    if (!box) return;
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_site_stats", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取数据监测失败：" + error.message + "（如果还没运行 fix-analytics.sql，就会这样。）</p>"; return; }
    const ranking = Array.isArray(data.ranking) ? data.ranking : [];
    const byHour = Array.isArray(data.by_hour) ? data.by_hour : null;
    const byRegion = Array.isArray(data.by_region) ? data.by_region : null;
    const bySource = Array.isArray(data.by_source) ? data.by_source : null;
    const CC_NAMES = { US: "美国", CN: "中国", CA: "加拿大", GB: "英国", AU: "澳大利亚", JP: "日本", KR: "韩国", SG: "新加坡", TW: "台湾", HK: "香港", DE: "德国", FR: "法国", NZ: "新西兰", IN: "印度", VN: "越南", TH: "泰国", MY: "马来西亚", PH: "菲律宾" };
    const byCategory = Array.isArray(data.by_category) ? data.by_category : null;
    const itemHours = Array.isArray(data.item_hours) ? data.item_hours : null;
    const hbar = (label, n, max, suffix) => {
      const pct = Math.max(2, Math.round((Number(n) || 0) / Math.max(max, 1) * 100));
      return `<div style="display:flex;align-items:center;gap:6px;font-size:12px;margin:2px 0"><span style="width:86px;flex:none">${label}</span><span style="display:inline-block;height:10px;background:#7a1f1f;width:${pct}%"></span><span>${suffix}</span></div>`;
    };
    let hourHtml = "";
    if (byHour && byHour.length) {
      const maxH = Math.max(...byHour.map(x => Number(x.events) || 0), 1);
      const peak = byHour.reduce((a, b) => ((Number(b.events) || 0) > (Number(a.events) || 0) ? b : a), byHour[0]);
      hourHtml = `<p class="meta"><strong>📊 网站访问时段图</strong>（美西时间，访问+详情浏览合计；最热时段 ${String(peak.hour).padStart(2, "0")}:00）</p>` +
        byHour.slice().sort((a, b) => a.hour - b.hour).map(x => hbar(String(x.hour).padStart(2, "0") + ":00", x.events, maxH, String(Number(x.events) || 0))).join("");
    }
    let catHtml = "";
    if (byCategory && byCategory.length) {
      const maxC = Math.max(...byCategory.map(x => Number(x.views) || 0), 1);
      catHtml = `<p class="meta"><strong>📊 类别热度对比</strong>（按详情浏览次数，条越长越受欢迎）</p>` +
        byCategory.map(x => hbar(esc(x.category || "未分类"), x.views, maxC, `${Number(x.views) || 0} 次 · 共 ${Number(x.items) || 0} 件`)).join("");
    }
    let itemHourHtml = "";
    if (itemHours && itemHours.length) {
      const blocks = itemHours.map(it => {
        const slots = new Array(24).fill(0);
        (it.hours || []).forEach(h => { const hh = Number(h.hour); if (hh >= 0 && hh < 24) slots[hh] = Number(h.views) || 0; });
        const total = slots.reduce((a, b) => a + b, 0);
        if (!total) return "";
        const mx = Math.max(...slots, 1);
        const peakH = slots.indexOf(Math.max(...slots));
        const cols = slots.map((n, hh) => `<div title="${String(hh).padStart(2, "0")}:00 · ${n} 次" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:44px"><div style="background:${n ? "#7a1f1f" : "#e5ddd5"};height:${n ? Math.max(8, Math.round(n / mx * 100)) : 8}%;min-height:2px"></div></div>`).join("");
        return `<div style="margin:8px 0"><p class="meta" style="margin:2px 0">${itemLabel(it.item_no)} ${esc(it.title || "")} — 共 ${total} 次 · 最热 ${String(peakH).padStart(2, "0")}:00</p><div style="display:flex;gap:1px;align-items:flex-end">${cols}</div><div style="display:flex;justify-content:space-between;font-size:10px;color:#888"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:00</span></div></div>`;
      }).join("");
      if (blocks) itemHourHtml = `<p class="meta"><strong>📊 每件藏品的访问时段图</strong>（美西时间，柱子越高，该时段看这件的人越多）</p>` + blocks;
    }
    let regionHtml = "";
    if (byRegion && byRegion.length) {
      regionHtml = `<p class="meta"><strong>访客地区分布</strong>（按 IP 归属地估算，只存国家/州，不存 IP；地区从本次更新后开始记录，之前的显示为未知）</p><ul>` +
        byRegion.map(x => {
          const cc = (x.country || "").toUpperCase();
          const name = cc ? (CC_NAMES[cc] || cc) : "未知";
          const reg = x.region ? " · " + esc(x.region) : "";
          return `<li>${esc(name)}${reg} — 访问 ${Number(x.visits) || 0} 次 · 详情浏览 ${Number(x.views) || 0} 次</li>`;
        }).join("") + "</ul>";
    }
    let sourceHtml = "";
    if (bySource && bySource.length) {
      const SRC_NAMES = { instagram: "Instagram", wechat: "微信", facebook: "Facebook", google: "Google 搜索", bing: "Bing 搜索", qr: "二维码", xiaohongshu: "小红书", youtube: "YouTube", tiktok: "TikTok", threads: "Threads", direct: "直接访问", unknown: "更新前记录" };
      const totV = bySource.reduce((a, x) => a + (Number(x.visits) || 0), 0);
      const maxS = Math.max(...bySource.map(x => Number(x.visits) || 0), 1);
      sourceHtml = `<p class="meta"><strong>📊 访客来源分布</strong>（按进入网站的渠道统计；来源从本次更新后开始记录，之前的显示为「更新前记录」。微信内打开通常不带来源信息，用带标记的链接分享才能统计到微信）</p>` +
        bySource.map(x => {
          const key = String(x.source || "unknown").toLowerCase();
          const label = SRC_NAMES[key] || key;
          const v = Number(x.visits) || 0;
          const pct = totV ? Math.round(v / totV * 100) : 0;
          return hbar(esc(label), v, maxS, `访问 ${v} 次（${pct}%）· 详情浏览 ${Number(x.views) || 0} 次`);
        }).join("");
    }
    box.innerHTML = `<p class="meta">网站总访问：${Number(data.total_visits) || 0} 次（按浏览器会话计，同一会话只记一次） · 藏品详情总浏览：${Number(data.total_item_views) || 0} 次</p>
      <p class="meta">统计从本功能上线后开始累计；不记录 IP 和个人信息。买家页按访问次数从高到低排序；卖家页保持编号顺序。</p>
      ${ranking.length ? `<ul>${ranking.map((x, i) => `<li>第 ${i + 1} 名：${itemLabel(x.item_no)} ${esc(x.title || "")} — ${Number(x.views) || 0} 次</li>`).join("")}</ul>` : "<p class='msg'>暂无数据。</p>"}
      ${hourHtml}${catHtml}${itemHourHtml}${regionHtml}${sourceHtml}`;
  }
  async function loadPinResets() {
    const box = $("sellerPinResets");
    if (!box) return;
    if (!live) { box.innerHTML = "<p class='msg'>演示模式：正式站可用。</p>"; return; }
    const { data, error } = await sb.rpc("seller_list_pin_resets", { p_password: sellerPw });
    if (error) { box.innerHTML = "<p class='msg'>读取重置申请失败：" + error.message + "（如果还没运行 fix-pin-reset.sql，就会这样。）</p>"; return; }
    if (!data || !data.length) { box.innerHTML = "<p class='msg'>暂无待处理的 PIN 重置申请。</p>"; loadSellerTodos(); return; }
    box.innerHTML = "";
    for (const r of data) {
      const div = document.createElement("div"); div.className = "thread-box";
      div.innerHTML = `<p><strong>${paddleLabel(r.paddle_no || 0)} ${esc(r.buyer_name || "")}</strong></p>
        <p class="meta">${esc(r.email || "")} · ${esc(r.phone || "")}</p>
        <p class="meta">申请时间：${new Date(r.created_at).toLocaleString()} · 买家填写的联系方式：${esc(r.identifier || "")}</p>
        <p class="meta">重置前请先通过微信/电话核对对方身份。重置后该买家可用邮箱/电话直接登录（免 PIN），再自行设置新 PIN。</p>`;
      const b = document.createElement("button"); b.className = "btn-secondary"; b.textContent = "已核对身份，重置该买家 PIN";
      b.onclick = async () => {
        if (!confirm("确定已核对身份并重置这个买家的 PIN？")) return;
        const { data: rr, error: e2 } = await sb.rpc("seller_reset_buyer_pin", { p_password: sellerPw, p_buyer_id: r.buyer_id });
        if (e2 || rr !== "ok") { alert("重置失败：" + (e2 ? e2.message : rr)); return; }
        loadPinResets(); loadSellerBuyers();
      };
      div.appendChild(b);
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
    document.body.classList.add("seller-mode");
    applySellerOrder();
    loadSellerInbox(); loadSellerBids(); loadSellerItems(); loadSellerBuyers(); loadPinResets(); loadSellerStats(); loadSellerReviews(); loadSellerTodos();
    // 卖家视图顶部提示段落已按 Tracy 要求隐藏（2026-12-09），原文保留在此备查：
    // 正式版："已通过密码门。出价确认、买家联系方式与地址请在 Supabase 后台 Table Editor 里处理（bids 表改 status 为 confirmed / void；buyers 表看联系方式），或按 README 给卖家账号加 authenticated 策略后再扩展本页。"
    // 演示版："演示模式：本地数据在浏览器 localStorage（hgj_demo）里，可在开发者工具查看。正式卖家数据请在 Supabase 后台处理。"
    $("sellerData").innerHTML = "";
  };
  $("sellerLogout").onclick = () => { sellerPw = null; $("sellerView").classList.add("hidden"); $("buyerView").classList.remove("hidden"); document.body.classList.remove("seller-mode"); try { localStorage.removeItem("hgj_seller_device"); localStorage.removeItem("hgj_seller_unread"); } catch {} refreshAlertsBadge(); };
  if ($("addItemBtn")) $("addItemBtn").onclick = () => {
    const box = $("addItemBox"); if (!box) return;
    if (box.classList.contains("hidden")) {
      $("addItemBtn").after(box);
      box.classList.remove("hidden");
      box.scrollIntoView({ behavior: "smooth" });
    } else box.classList.add("hidden");
  };
  async function uploadNewPhotos() {
    const files = [...(($("newPhotos") && $("newPhotos").files) || [])].slice(0, 20);
    const urls = [];
    for (const f of files) {
      const safe = (f.name || "photo.jpg").replace(/[^\w.\-]+/g, "_");
      const path = "item-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "-" + safe;
      const { error: upErr } = await sb.storage.from("items").upload(path, f, { contentType: f.type || "image/jpeg" });
      if (upErr) throw upErr;
      urls.push(sb.storage.from("items").getPublicUrl(path).data.publicUrl);
    }
    return urls;
  }
  $("newItemBtn").onclick = async () => {
    const title = $("newTitle").value.trim(); if (!title) { $("sellerMsg").textContent = "请填名称。"; return; }
    const listed = new Date(); const deadline = new Date(listed); deadline.setMonth(deadline.getMonth() + 2);
    const iso = (d) => d.toISOString().slice(0, 10);
    if (!live) {
      const d = loadDemo();
      d.items.push({ id: "demo-" + d.nextItemNo, item_no: d.nextItemNo++, title, title_en: ($("newTitleEn") && $("newTitleEn").value.trim()) || null, era: $("newEra").value.trim(),
        category: ($("newCategory") && $("newCategory").value) || "", condition: "", description: "", starting_price: Number($("newStart").value) || null,
        reference_price: null, cover_url: null, photos: [], video_url: ($("newVideo") && $("newVideo").value.trim()) || null, video_url_wechat: ($("newVideoWechat") && $("newVideoWechat").value.trim()) || null,
        status: "bidding", listed_at: iso(listed), deadline: iso(deadline), comps: [] });
      saveDemo(d); $("sellerMsg").textContent = "已上架（演示模式），编号自动生成，截止 = 上架 + 2 个月。"; renderGrid(); return;
    }
    // 照片先传到 Supabase Storage 的 items 桶（公开读），拿到 URL 再上架。
    let urls;
    try { urls = await uploadNewPhotos(); }
    catch (upErr) { $("sellerMsg").textContent = "照片上传失败：" + upErr.message + "（如果提示没有权限，说明 fix-seller-v2.sql 还没运行）"; return; }
    // 上架走 seller_add_item 函数：服务端先核对卖家密码（seller_auth），通过才插入。
    // 需要先在 Supabase 运行 fix-seller-v2.sql。items 表本身仍只开公开读。
    const { data: newNo, error } = await sb.rpc("seller_add_item", {
      p_password: sellerPw,
      p_title: title,
      p_era: $("newEra").value.trim(),
      p_starting_price: Number($("newStart").value) || null,
      p_cover_url: urls[0] || null,
      p_photos: urls,
      p_video_url: ($("newVideo") && $("newVideo").value.trim()) || null,
      p_video_url_wechat: ($("newVideoWechat") && $("newVideoWechat").value.trim()) || null,
      p_title_en: ($("newTitleEn") && $("newTitleEn").value.trim()) || null,
      p_cost_price: ($("newCost") && Number($("newCost").value)) || null,
      p_min_price: ($("newMin") && Number($("newMin").value)) || null,
      p_category: ($("newCategory") && $("newCategory").value) || null
    });
    $("sellerMsg").textContent = error ? ("上架失败：" + error.message) : ("已上架，编号 Item #" + String(newNo).padStart(3, "0") + "，截止 = 上架 + 2 个月。");
    if (!error) { renderGrid(); loadSellerItems(); }
  };

  let searchTimer = null;
  if ($("itemSearch")) $("itemSearch").addEventListener("input", e => { gridQuery = e.target.value; clearTimeout(searchTimer); searchTimer = setTimeout(renderGrid, 250); });
  if ($("sellerSearch")) $("sellerSearch").addEventListener("input", e => { sellerQuery = e.target.value; clearTimeout(searchTimer); searchTimer = setTimeout(loadSellerItems, 300); });
  $("langToggle").onclick = () => {
    lang = lang === "en" ? "zh" : "en";
    localStorage.setItem("hgj_lang", lang);
    applyI18n(); showBuyer(); renderGrid();
    if (museumOpen && !currentDetailId) renderMuseum();
    if (currentDetailId) showDetail(currentDetailId);
  };
  // 网站访问计数：等地区判断回来再记（这样这条记录带地区）；4 秒还没回来就用已知信息先记，不丢计数。
  let visitLogged = false;
  function logVisitOnce() {
    if (visitLogged) return;
    visitLogged = true;
    try { if (sessionStorage.getItem("hgj_visit_logged")) return; sessionStorage.setItem("hgj_visit_logged", "1"); } catch {}
    logSiteEvent(null);
  }
  setTimeout(logVisitOnce, 4000);
  // ---------------- 添加到手机主屏幕（PWA） ----------------
  try { if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {}); } catch {}
  let deferredInstallPrompt = null;
  if (typeof window.addEventListener === "function") window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstallPrompt = e; maybeShowInstallBar(); });
  function isStandalone() { try { return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; } catch { return false; } }
  function maybeShowInstallBar() {
    const bar = $("installBar"); if (!bar) return;
    let dismissed = false; try { dismissed = !!localStorage.getItem("hgj_install_dismissed"); } catch {}
    if (dismissed || isStandalone()) return;
    const ua = navigator.userAgent || "";
    const isIOS = /iphone|ipad|ipod/i.test(ua);
    const isAndroid = /android/i.test(ua);
    if (!isIOS && !isAndroid && !deferredInstallPrompt) return;
    $("installText").textContent = "";
    const btn = $("installBtn");
    if (isIOS) {
      btn.textContent = lang === "en" ? "Add to Home Screen" : "加到主屏幕";
      btn.onclick = () => { const it=$("installText"); it.textContent = lang === "en" ? "Steps: 1. Open https://huagongjinji.vercel.app in Safari; 2. Tap the Share button; 3. Choose Add to Home Screen; 4. Tap Add." : "操作步骤：1. 在 Safari 打开 https://huagongjinji.vercel.app；2. 点浏览器下方「分享」按钮；3. 向下滑动，选「添加到主屏幕」；4. 点「添加」，桌面出现华工锦集图标，下次点图标直接打开。"; const cb=document.createElement("button"); cb.textContent=lang==="en"?"Copy link":"复制网址"; cb.style.cssText="margin-left:8px;padding:4px 10px;border-radius:999px;border:1px solid #5a3d12;background:#fff8ea;color:#3a2a1a;font-weight:600;cursor:pointer"; cb.onclick=async()=>{const ok=await copyText("https://huagongjinji.vercel.app"); cb.textContent=ok?(lang==="en"?"Copied":"已复制"):"https://huagongjinji.vercel.app";}; const parts=it.textContent.split("https://huagongjinji.vercel.app"); it.textContent=parts[0]+"https://huagongjinji.vercel.app"; it.appendChild(cb); it.appendChild(document.createTextNode(parts[1]||"")); btn.classList.add("hidden"); };
    } else {
      btn.textContent = lang === "en" ? "Add to Home Screen" : "加到主屏幕";
      btn.onclick = async () => {
        if (deferredInstallPrompt) { try { await deferredInstallPrompt.prompt(); } catch {} deferredInstallPrompt = null; bar.classList.add("hidden"); }
        else { $("installText").textContent = lang === "en" ? "Open your browser menu and choose “Add to Home screen” / “Install app”." : "点浏览器右上角菜单，选「添加到主屏幕」或「安装应用」，桌面上就会出现华工锦集图标。"; btn.classList.add("hidden"); }
      };
    }
    bar.classList.remove("hidden");
  }
  if ($("installClose")) $("installClose").onclick = () => { $("installBar").classList.add("hidden"); try { localStorage.setItem("hgj_install_dismissed", "1"); } catch {} };
  setTimeout(maybeShowInstallBar, 1500);
  loadMyFavs(); loadMySubs();
  applyI18n();
  showBuyer(); renderReviews();
  renderGrid().then(() => {
    openDeepLink();
    try { if (window.location.hash === "#museum" && !new URLSearchParams(window.location.search).get("item")) openMuseum(); } catch {}
  });
  detectRegion().then(res => { if (!res) return; const changed = (res.cc && res.cc !== regionCC) || (res.state && res.state !== visitorState); if (res.cc) regionCC = res.cc; if (res.state) visitorState = res.state; logVisitOnce(); if (changed) { renderGrid(); if (currentDetailId) showDetail(currentDetailId); } });
})();

/* 藏品照片防长按/右键保存原图（存图走带水印按钮）；截图无法阻止 */
(function () {
  if (typeof document === 'undefined' || !document.addEventListener) return;
  document.addEventListener('contextmenu', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.preventDefault();
  });
})();
