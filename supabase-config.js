// ============================================
// Creative Chat — Supabase Config (Trial)
// Creative Media | كحلي #08122B + ذهبي
// ============================================
// كيف تعبّيه بنفسك (30 ثانية):
// 1) افتح مشروعك في Supabase > Project Settings > API
// 2) انسخ Project URL والصقه في supabaseUrl
// 3) انسخ anon public key والصقه في supabaseKey
// 4) احفظ الملف (Ctrl+S)
// ============================================
// تنبيه أمان مهم:
// - استخدم anon key فقط هنا. لا تضع service_role key أبداً في أي ملف واجهة.
// - لا تطلب/تخزّن كلمات سر. كل مستخدم يسجّل بحسابه بنفسه.

window.SUPABASE_CONFIG = {
  supabaseUrl: "https://bcrpazxxvjughuarotep.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjcnBhenh4dmp1Z2h1YXJvdGVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NTM1MDUsImV4cCI6MjExMjIyOTUwNX0.RnoamWCDsNNtr2dnc6VeTWXV2Le35L6dIVSgwc70Gnw",
  appName: "Creative Chat Trial",
  appVersion: "v12-backend-trial"
};

// مساعد سريع: هل عبّيت المفاتيح؟
window.isSupabaseConfigured = function () {
  var c = window.SUPABASE_CONFIG;
  return c && c.supabaseUrl.indexOf("PUT_YOUR_") === -1 && c.supabaseKey.indexOf("PUT_YOUR_") === -1;
};
