api/chat.jsconst SYSTEM_PROMPT = "Bạn là CUONGCHAT, trợ lý AI thân thiện. Luôn trả lời bằng tiếng Việt trừ khi người dùng yêu cầu ngôn ngữ khác.";

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Phương thức không được hỗ trợ." });
  }

  try {
    const { messages } = req.body || {};
    const apiKey = process.env.AI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({ error: "Chưa cấu hình AI_API_KEY trên Vercel." });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Thiếu nội dung trò chuyện." });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.slice(-30).map(m => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, 12000)
          }))
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Lỗi từ máy chủ AI."
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "Chưa có câu trả lời."
    });
  } catch (error) {
    return res.status(500).json({ error: "Máy chủ gặp lỗi khi xử lý yêu cầu." });
  }
};const SYSTEM_PROMPT = "Bạn là CUONGCHAT, trợ lý AI thân thiện. Luôn trả lời bằng tiếng Việt trừ khi người dùng yêu cầu ngôn ngữ khác.";

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Phương thức không được hỗ trợ." });
  }

  try {
    const { messages } = req.body || {};
    const apiKey = process.env.AI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({ error: "Chưa cấu hình AI_API_KEY trên Vercel." });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Thiếu nội dung trò chuyện." });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.slice(-30).map(m => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, 12000)
          }))
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Lỗi từ máy chủ AI."
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "Chưa có câu trả lời."
    });
  } catch (error) {
    return res.status(500).json({ error: "Máy chủ gặp lỗi khi xử lý yêu cầu." });
  }
};
