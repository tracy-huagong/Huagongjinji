// Vercel Serverless Function：卖家密码校验
// 在 Vercel 后台 → Project → Settings → Environment Variables 里设置
//   SELLER_PASSWORD = （Tracy 自己设的卖家密码，不要写进代码、不要提交到 GitHub）
// 限制：这只校验「知道密码」这件事，本身不发放登录凭证；
// 真正的买家联系方式/地址读取必须靠 Supabase 后台登录或 service role，
// 不能只靠这个门。见 README「安全限制」一节。
export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const expected = process.env.SELLER_PASSWORD;
  if (!expected) return res.status(500).json({ ok: false, error: "SELLER_PASSWORD not set" });
  const { password } = req.body || {};
  return res.status(200).json({ ok: typeof password === "string" && password === expected });
}
