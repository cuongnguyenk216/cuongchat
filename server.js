require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body || {};
    if (!process.env.AI_API_KEY) {
      return res.status(503).json({
        error: "Chưa cấu hình AI_API_KEY. Hãy tạo file .env theo hướng dẫn trong README."
      });
    }
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Thiếu nội dung trò chuyện." });
    }

    const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.AI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: "Bạn là CUONGCHAT, trợ lý AI thân thiện. Luôn trả lời bằng tiếng Việt trừ khi người dùng yêu cầu ngôn ngữ khác." },
          ...messages.slice(-30).map(m => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, 12000)
          }))
        ],
        temperature: 0.7
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "Nhà cung cấp AI trả về lỗi. Kiểm tra API key, model và địa chỉ API."
      });
    }
    res.json({ reply: data?.choices?.[0]?.message?.content || "Mình chưa tạo được câu trả lời." });
  } catch (err) {
    res.status(500).json({ error: "Không kết nối được máy chủ AI. Hãy thử lại." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`CUONGCHAT đang chạy tại http://localhost:${port}`));
