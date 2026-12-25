// Netlify invokes this handler after verifying and storing the submission.
export default {
  async formSubmitted({ data }) {
    if (data?.["Форма"] !== "contact" || data["bot-field"] || !data.agree) return;
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chat = process.env.TELEGRAM_CHAT_ID;
    if (!token || !/^[1-9]\d+$/.test(chat ?? "")) {
      throw new Error("Telegram private chat is not configured");
    }

    const field = (name, limit) => String(data[name] ?? "").replace(/\s+/g, " ").trim().slice(0, limit);
    const phone = field("Телефон", 32);
    if (!/^\+?[\d ().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) return;
    const text = [
      "Новая заявка с сайта · Маркетри",
      "",
      "Имя: " + field("Имя", 80),
      "Телефон: " + phone,
      "Задача: " + (field("Сообщение", 1500) || "Уточнить по телефону"),
      "",
      "Источник: " + field("Источник", 800),
    ].join("\n");

    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          chat_id: chat, text, protect_content: true,
          link_preview_options: { is_disabled: true },
        }),
      });
      if (response.ok && (await response.json()).ok) {
        console.info("Telegram accepted contact notification");
        return;
      }
    } catch {
      // Avoid exposing the request URL (bot token) or customer data in logs.
    }
    throw new Error("Telegram notification failed. Check Netlify Forms.");
  },
};
