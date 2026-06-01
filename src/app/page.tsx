"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const languages = [
  { code: "de-CH", name: "Swiss German", flag: "🇨🇭", desc: "Switzerland", speakers: "5M" },
  { code: "nl", name: "Dutch", flag: "🇳🇱", desc: "Netherlands", speakers: "24M" },
  { code: "sv", name: "Swedish", flag: "🇸🇪", desc: "Sweden", speakers: "10M" },
  { code: "no", name: "Norwegian", flag: "🇳🇴", desc: "Norway", speakers: "5M" },
  { code: "da", name: "Danish", flag: "🇩🇰", desc: "Denmark", speakers: "6M" },
  { code: "de-AT", name: "Austrian German", flag: "🇦🇹", desc: "Austria", speakers: "9M" },
  { code: "ar-AE", name: "Arabic (Gulf)", flag: "🇦🇪", desc: "UAE / Gulf", speakers: "30M+" },
];

const contentTypes = [
  { id: "product", label: "Product Description", icon: "🛍️" },
  { id: "email", label: "Business Email", icon: "📧" },
  { id: "social", label: "Social Media Post", icon: "📱" },
  { id: "ad", label: "Ad Copy", icon: "📢" },
  { id: "blog", label: "Blog Article", icon: "📝" },
  { id: "landing", label: "Landing Page Copy", icon: "🌐" },
];

export default function Home() {
  const router = useRouter();
  const [selectedLang, setSelectedLang] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");

  const handleGenerate = () => {
    if (!selectedLang || !selectedType || !topic.trim()) return;
    const params = new URLSearchParams({
      lang: selectedLang,
      type: selectedType,
      topic: topic.trim(),
      tone,
    });
    router.push(`/generate?${params}`);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="border-b border-[#1e293b] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            <span className="text-xl font-bold gradient-text">LinguaCraft</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>AI-powered content for small language markets</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            Speak Their{" "}
            <span className="gradient-text">Language</span>
            <br />
            Win Their Market
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Generate native-quality marketing content in small language markets
            where English tools fall short. Swiss German, Dutch, Swedish, Norwegian, Danish & more.
          </p>
        </div>

        {/* Step 1: Choose Language */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4 text-gray-300">
            1. Choose your target language
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code)}
                className={`card-hover p-4 rounded-xl border text-left cursor-pointer ${
                  selectedLang === lang.code
                    ? "border-[#6366f1] bg-[#6366f1]/10 glow"
                    : "border-[#1e293b] bg-[#1e293b]/50 hover:border-[#334155]"
                }`}
              >
                <div className="text-2xl mb-2">{lang.flag}</div>
                <div className="font-medium">{lang.name}</div>
                <div className="text-sm text-gray-400">{lang.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Content Type */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4 text-gray-300">
            2. What type of content?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {contentTypes.map((ct) => (
              <button
                key={ct.id}
                onClick={() => setSelectedType(ct.id)}
                className={`card-hover p-4 rounded-xl border text-left cursor-pointer ${
                  selectedType === ct.id
                    ? "border-[#6366f1] bg-[#6366f1]/10 glow"
                    : "border-[#1e293b] bg-[#1e293b]/50 hover:border-[#334155]"
                }`}
              >
                <div className="text-xl mb-1">{ct.icon}</div>
                <div className="font-medium text-sm">{ct.label}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 3: Topic & Tone */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4 text-gray-300">
            3. Describe what you need
          </h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder='e.g. "Organic coffee beans from Colombia" or "Invitation to a tech conference in Zurich"'
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-4 rounded-xl border border-[#1e293b] bg-[#1e293b]/50 text-white placeholder-gray-500 focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]"
            />
            <div className="flex gap-3">
              {[
                { id: "professional", label: "Professional" },
                { id: "casual", label: "Casual" },
                { id: "luxury", label: "Luxury" },
                { id: "urgent", label: "Urgent / Action" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTone(t.id)}
                  className={`px-4 py-2 rounded-lg text-sm cursor-pointer border ${
                    tone === t.id
                      ? "border-[#6366f1] bg-[#6366f1]/20 text-white"
                      : "border-[#1e293b] text-gray-400 hover:border-[#334155]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Generate Button */}
        <div className="text-center">
          <button
            onClick={handleGenerate}
            disabled={!selectedLang || !selectedType || !topic.trim()}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#22d3ee] text-white font-semibold text-lg cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#6366f1]/25 transition-all"
          >
            ✨ Generate Content
          </button>
          <p className="text-sm text-gray-500 mt-3">
            Free preview — no account needed
          </p>
        </div>

        {/* Features */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "🎯", title: "Native Quality", desc: "Content that sounds like it was written by a local, not machine-translated from English" },
            { icon: "🌍", title: "Small Language Focus", desc: "Swiss German, Dutch, Swedish, Norwegian — markets big tech ignores" },
            { icon: "⚡", title: "Fast & Simple", desc: "Pick a language, describe what you need, get publish-ready content in seconds" },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-xl border border-[#1e293b] bg-[#1e293b]/30 text-center">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e293b] px-6 py-6 text-center text-sm text-gray-500">
        LinguaCraft — Made with ❤️ for small language markets
      </footer>
    </div>
  );
}
