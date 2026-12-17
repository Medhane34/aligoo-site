// app/api/strategy-session-telegram/route.ts
import { NextResponse } from "next/server";

type Answer = {
  fieldKey?: string;
  label?: string;
  value?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  try {
    let data: any;

    try {
      data = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid request body: Expected JSON" },
        { status: 400 },
      );
    }

    let answers: Answer[] = [];

    if (Array.isArray(data?.answers)) {
      answers = data.answers.filter(
        (item: Answer) => item && typeof item === "object",
      );
    } else {
      // Backward compatibility: old flat payload.
      const legacyKeys = [
        "name",
        "email",
        "position",
        "company",
        "product",
        "industry",
        "years",
        "employees",
        "strengths",
        "marketing",
        "online",
        "challenge",
        "pastSolutions",
        "timeline",
        "phone",
      ];

      answers = legacyKeys
        .filter((key) => data?.[key] !== undefined && data?.[key] !== "")
        .map((key) => ({
          fieldKey: key,
          label: key,
          value: String(data[key]),
        }));
    }

    if (answers.length === 0) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    const legacyRequired = [
      "name",
      "position",
      "company",
      "product",
      "industry",
      "years",
      "employees",
      "challenge",
      "timeline",
      "phone",
    ];
    const legacyMode = !Array.isArray(data?.answers);

    if (legacyMode) {
      const missing = legacyRequired.some((key) => !data?.[key]);

      if (missing) {
        return NextResponse.json(
          { message: "Missing required fields" },
          { status: 400 },
        );
      }
    }

    const lang = data?.lang === "am" ? "Amharic" : "English";
    const source = escapeHtml(String(data?.source || "strategy-session"));

    const lines = answers
      .map((answer) => {
        const label = escapeHtml(
          String(answer.label || answer.fieldKey || "Answer"),
        );
        const value = escapeHtml(String(answer.value ?? "").trim() || "N/A");

        return `• <b>${label}:</b> ${value}`;
      })
      .join("\n");

    const telegramMessage = `
<b>New Strategy Session Submission</b>
🌐 Language: ${lang}
📍 Source: ${source}

${lines}
    `.trim();

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return NextResponse.json(
        { message: "Telegram bot token or chat ID not configured" },
        { status: 500 },
      );
    }

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage,
          parse_mode: "HTML",
        }),
      },
    );

    if (!telegramResponse.ok) {
      let errorDescription = "Unknown error";

      try {
        const errorData = await telegramResponse.json();

        errorDescription = errorData.description || errorDescription;
      } catch (jsonError) {
        console.error("Failed to parse Telegram API error:", jsonError);
      }

      return NextResponse.json(
        { message: `Failed to send message to Telegram: ${errorDescription}` },
        { status: 500 },
      );
    }

    return NextResponse.json({ message: "" }, { status: 200 });
  } catch (error) {
    console.error("Error in /api/strategy-session-telegram:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
