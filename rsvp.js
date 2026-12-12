// =====================================================================
// هاي الدالة تشتغل على سيرفر Netlify (مو بمتصفح الضيف).
// تستلم تأكيد الحضور من الموقع وتبعثه لبوت تليكرام.
//
// ⚠️ لا تكتب الـ token هنا! نخزنه بإعدادات Netlify:
//    Site configuration > Environment variables، وتضيف متغيرين:
//      BOT_TOKEN = التوكن اللي يعطيك إياه @BotFather
//      CHAT_ID   = رقم المحادثة حق العريس
// =====================================================================

exports.handler = async (event) => {
  // نقبل POST بس
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  let d;
  try { d = JSON.parse(event.body || "{}"); }
  catch { return { statusCode: 400, body: "Bad JSON" }; }

  // فخ البوتات: الحقل هذا مخفي بالفورم، إذا انملأ يعني بوت. نرد "ok" ونتجاهل.
  if (d.website) return { statusCode: 200, body: "ok" };

  // ننظف المدخلات ونحدد طولها (ما نثق بأي شي يجي من المتصفح)
  const name  = String(d.name  || "").trim().slice(0, 60);
  const note  = String(d.note  || "").trim().slice(0, 300);
  const yes   = d.status === "yes";
  const count = Math.min(Math.max(parseInt(d.count, 10) || 0, 0), 20);

  if (!name) return { statusCode: 400, body: "Name required" };

  const { BOT_TOKEN, CHAT_ID } = process.env;
  if (!BOT_TOKEN || !CHAT_ID) {
    return { statusCode: 500, body: "Server not configured" };
  }

  // نص الرسالة اللي توصل للعريس (نص عادي بدون parse_mode حتى ما يخرب بأسماء فيها رموز)
  const text =
    (yes ? "✅ تأكيد حضور جديد" : "❌ اعتذار عن الحضور") + "\n" +
    "الاسم: " + name + "\n" +
    (yes ? "العدد: " + count + "\n" : "") +
    (note ? "الرسالة: " + note : "");

  try {
    const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text })
    });
    if (!r.ok) return { statusCode: 502, body: "Telegram error" };
    return { statusCode: 200, body: "ok" };
  } catch {
    return { statusCode: 502, body: "Network error" };
  }
};
