// ============================================================
// 华工锦集 · 一口价拍卖 —— 配置文件（部署前必须填这里）
// ============================================================
// 把下面两个占位符换成你自己 Supabase 项目的值：
//   SUPABASE_URL      : Supabase 后台 → Project Settings → API → Project URL
//                       形如 https://xxxxxxxxxxxx.supabase.co
//   SUPABASE_ANON_KEY : 同一页里的 anon / publishable key（可以公开的那一串）
//
// ⚠️ 绝对不要把 Secret Key / service_role key 填到这个文件里。
//    那个 key 权限极高，只能留在 Supabase 后台，不能出现在网页代码里，
//    也不要通过聊天发送给任何人。
//
// 如果这里还是占位符，网站会自动进入「演示模式」：
// 用浏览器本地数据模拟注册和出价，方便先预览和自测流程，
// 但数据只存在你这一台设备的浏览器里，别人看不到。
window.HGJ_CONFIG = {
  SUPABASE_URL: "https://rkhtbwfzmiekcbngjqyy.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_aEFmioQv7aPCzT_vkEBlPA_U3myMEn2",
};
