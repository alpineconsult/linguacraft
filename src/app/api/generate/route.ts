import { NextRequest, NextResponse } from "next/server";

// Language name mapping for prompts
const langNames: Record<string, string> = {
  "de-CH": "Swiss German (Schweizerdeutsch)",
  "nl": "Dutch (Nederlands)",
  "sv": "Swedish (Svenska)",
  "no": "Norwegian (Norsk)",
  "da": "Danish (Dansk)",
  "de-AT": "Austrian German (Österreichisches Deutsch)",
  "ar-AE": "Gulf Arabic (العربية الخليجية)",
};

const toneDescriptions: Record<string, string> = {
  professional: "formal, professional, and trustworthy",
  casual: "friendly, casual, and conversational",
  luxury: "elegant, premium, and aspirational",
  urgent: "action-oriented, urgent, and compelling",
};

const typeInstructions: Record<string, string> = {
  product: "Write a compelling product description. Include features, benefits, and a call to action.",
  email: "Write a professional business email. Use appropriate salutation and sign-off.",
  social: "Write an engaging social media post optimized for engagement and shares.",
  ad: "Write persuasive ad copy that drives clicks and conversions.",
  blog: "Write a short blog article (300-500 words) with a headline and subheadings.",
  landing: "Write landing page copy with headline, subheadline, key benefits, and CTA.",
};

function buildPrompt(lang: string, type: string, topic: string, tone: string): string {
  const language = langNames[lang] || lang;
  const toneDesc = toneDescriptions[tone] || "professional";
  const typeInst = typeInstructions[type] || "Write content";

  return `You are a native ${language} copywriter and marketing expert. 

Your task: ${typeInst}

TONE: ${toneDesc}
LANGUAGE: ${language} — write NATIVELY in this language. Do NOT translate from English. Use natural idioms, phrases, and cultural references that a native speaker would use.
TOPIC: ${topic}

CRITICAL RULES:
- Write directly in ${language}, not translated from English
- Use local idioms and expressions natural to native speakers
- Follow local formatting conventions (date format, currency, measurements)
- Do NOT include any English text unless it's a proper noun
- Do NOT add meta-commentary like "Here is your content" — just output the content
- Keep it concise and punchy unless blog/email type requires more detail

Output ONLY the content, no explanations.`;
}

export async function POST(request: NextRequest) {
  try {
    const { lang, type, topic, tone = "professional" } = await request.json();

    if (!lang || !type || !topic) {
      return NextResponse.json(
        { error: "Missing required fields: lang, type, topic" },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(lang, type, topic, tone);

    // Try DeepSeek API first
    const deepseekKey = process.env.DEEPSEEK_API_KEY;
    const openrouterKey = process.env.OPENROUTER_API_KEY;
    
    // Try OpenRouter first (has broader model selection)
    if (openrouterKey) {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${openrouterKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://linguacraft.app",
        },
        body: JSON.stringify({
          model: "anthropic/claude-sonnet-4",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 2048,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({ content: data.choices[0].message.content });
      }
    }

    // Fallback to DeepSeek
    if (deepseekKey) {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${deepseekKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 2048,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({ content: data.choices[0].message.content });
      }
    }

    // No API key configured — return demo content
    const demoContent = getDemoContent(lang, type, topic);
    return NextResponse.json({ 
      content: demoContent,
      demo: true,
      message: "⚠️ Free demo mode. Set OPENROUTER_API_KEY or DEEPSEEK_API_KEY in .env.local for real AI generation."
    });

  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}

function getDemoContent(lang: string, type: string, topic: string): string {
  const demos: Record<string, string> = {
    "de-CH": `🌟 ${topic}

Mir bötte neui Massstäb i dä Branche. Üses Produkt isch speziell für dini Bedürfnis entwickelt worde – mit eme Fokus uf Qualität, Zueverlässigkeit und Schwiizer Präzision.

✅ Höchsti Qualitätsstandards
✅ Persönliche Beratung uf Schwiizerdütsch
✅ Schnälli Lieferig in ganz Schwiz

Jetzt informiere und überzüge lah! 🚀`,
    "nl": `Ontdek ${topic}

Bij ons staat kwaliteit en persoonlijke service centraal. Of je nu een ervaren professional bent of net begint, wij hebben de perfecte oplossing voor jou.

✨ Waarom kiezen voor ons?
✓ Nederlandse klantenservice
✓ Snelle levering
✓ 100% tevredenheidsgarantie

Klaar om te beginnen? Neem vandaag nog contact met ons op!`,
    "sv": `Upptäck ${topic} 🚀

Vi sätter nya standarder inom branschen. Vår produkt är utvecklad med fokus på kvalitet, innovation och hållbarhet – precis som du förväntar dig.

✓ Svensk kundsupport
✓ Snabb leverans
✓ 30 dagars nöjd kund-garanti

Redo att komma igång? Kontakta oss idag!`,
    "no": `Oppdag ${topic} 🇳🇴

Vi hever standarden for hva du kan forvente. Produktet vårt er utviklet for deg som stiller krav – med norsk kvalitet og service i fokus.

✓ Norsk kundeservice
✓ Rask levering
✓ Fornøydgaranti

Klar til å starte? Ta kontakt i dag!`,
    "da": `Oplev ${topic} 🇩🇰

Vi sætter en ny standard for kvalitet og service. Vores løsning er skabt til dig, der forventer det bedste – med dansk håndværk og omtanke.

✓ Dansk kundeservice
✓ Hurtig levering
✓ 30 dages tilfredshedsgaranti

Klar til at komme i gang? Kontakt os i dag!`,
    "de-AT": `Entdecken Sie ${topic} 🇦🇹

Wir setzen neue Maßstäbe – mit österreichischer Qualität und persönlichem Service, der überzeugt. Unsere Lösung ist maßgeschneidert für Ihre Bedürfnisse.

✓ Persönliche Beratung auf Österreichisch
✓ Schnelle Lieferung
✓ Zufriedenheitsgarantie

Jetzt informieren und überzeugen lassen!`,
    "ar-AE": `اكتشف ${topic} 🇦🇪

نحن نضع معايير جديدة في مجالنا. منتجنا صمم خصيصاً لتلبية احتياجاتك، مع التركيز على الجودة والابتكار وخدمة العملاء المتميزة.

✓ دعم باللغة العربية
✓ خدمة سريعة وموثوقة
✓ ضمان رضا العملاء

مستعد للبدء؟ تواصل معنا اليوم!`,
  };

  return demos[lang] || `[${lang}] Native content generation for: ${topic}\n\nSet up your API key to unlock full AI-powered generation.`;
}
