"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, Suspense } from "react";

const langNames: Record<string, string> = {
  "de-CH": "Swiss German", "nl": "Dutch", "sv": "Swedish",
  "no": "Norwegian", "da": "Danish", "de-AT": "Austrian German", "ar-AE": "Gulf Arabic",
};
const langFlags: Record<string, string> = {
  "de-CH": "🇨🇭", "nl": "🇳🇱", "sv": "🇸🇪",
  "no": "🇳🇴", "da": "🇩🇰", "de-AT": "🇦🇹", "ar-AE": "🇦🇪",
};
const typeIcons: Record<string, string> = {
  product: "🛍️", email: "📧", social: "📱", ad: "📢", blog: "📝", landing: "🌐",
};
const typeLabels: Record<string, string> = {
  product: "Product Description", email: "Business Email", social: "Social Media Post",
  ad: "Ad Copy", blog: "Blog Article", landing: "Landing Page",
};

function GenerateContent() {
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") || "";
  const type = searchParams.get("type") || "";
  const topic = searchParams.get("topic") || "";
  const tone = searchParams.get("tone") || "professional";

  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [isDemo, setIsDemo] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lang || !type || !topic) return;
    
    const fetchContent = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang, type, topic, tone }),
        });
        const data = await res.json();
        if (data.error) {
          setError(data.error);
        } else {
          setContent(data.content);
          setIsDemo(data.demo || false);
        }
      } catch {
        setError("Failed to generate. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [lang, type, topic, tone]);

  const copyToClipboard = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col">
      <header className="border-b border-[#1e293b] px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl">🌍</span>
            <span className="text-lg font-bold gradient-text">LinguaCraft</span>
          </a>
          <a href="/" className="text-sm text-[#6366f1] hover:underline cursor-pointer">
            ← New Generation
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
        {/* Info bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
          <span className="text-2xl">{langFlags[lang]}</span>
          <span className="font-semibold">{langNames[lang] || lang}</span>
          <span className="text-gray-500">•</span>
          <span>{typeIcons[type]} {typeLabels[type] || type}</span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-400 truncate max-w-xs">{topic}</span>
          <span className="text-gray-500">•</span>
          <span className="capitalize text-gray-400">{tone}</span>
        </div>

        {/* Demo notice */}
        {isDemo && (
          <div className="mb-6 p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-sm">
            ⚠️ <strong>Free Demo Mode</strong> — This is sample content. 
            Configure an API key to unlock real AI generation.
          </div>
        )}

        {/* Content area */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-10 h-10 border-2 border-[#6366f1] border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-gray-400">Generating native content...</p>
            <p className="text-gray-500 text-sm mt-2">Crafting {langNames[lang] || "content"} that sounds truly local</p>
          </div>
        ) : error ? (
          <div className="p-6 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300">
            {error}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Generated Content</h2>
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 rounded-lg border border-[#1e293b] text-sm text-gray-300 hover:border-[#6366f1] cursor-pointer transition-colors"
              >
                {copied ? "✅ Copied!" : "📋 Copy"}
              </button>
            </div>

            <div
              ref={contentRef}
              className="p-6 rounded-xl border border-[#1e293b] bg-[#1e293b]/50 whitespace-pre-wrap font-mono text-sm leading-relaxed"
            >
              {content}
            </div>

            {/* Regenerate / New */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 rounded-xl border border-[#1e293b] text-gray-300 hover:border-[#6366f1] cursor-pointer transition-colors"
              >
                🔄 Regenerate
              </button>
              <a
                href="/"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#22d3ee] text-white font-medium cursor-pointer inline-block"
              >
                ✨ Create New
              </a>
            </div>
          </div>
        )}

        {/* Upgrade CTA */}
        {isDemo && !loading && (
          <div className="mt-12 p-8 rounded-xl border border-[#1e293b] bg-gradient-to-br from-[#6366f1]/5 to-[#22d3ee]/5 text-center">
            <h3 className="text-xl font-bold mb-2">🚀 Unlock Full Power</h3>
            <p className="text-gray-400 mb-4">
              Get unlimited real AI generations in all 7 languages — no limits, no demo watermarks.
            </p>
            <p className="text-sm text-gray-500">
              Coming soon: Pay-as-you-go or monthly subscription
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-2 border-[#6366f1] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <GenerateContent />
    </Suspense>
  );
}
