import Link from 'next/link';
import { Send, Shield, Heart, Globe, Sparkles, BookOpen, AlertCircle } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-between p-4 sm:p-8 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="w-full bg-rose-50 border border-rose-100 rounded-2xl p-3 sm:p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-rose-900 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span><b>Need immediate help?</b> National Youth & Health Hotline: <b>952 / 7711</b> | EWLA GBV: <b>9511</b></span>
        </div>
        <a
          href="tel:952"
          className="bg-rose-500 hover:bg-rose-600 text-white font-medium px-3 py-1 rounded-full text-xs transition"
        >
          Call 952 Free
        </a>
      </div>

      {/* Hero Section */}
      <div className="w-full text-center space-y-6 py-6 sm:py-12">
        <div className="inline-flex items-center gap-2 bg-lavender-100 text-lavender-600 px-4 py-1.5 rounded-full text-sm font-medium">
          <Sparkles className="w-4 h-4" />
          <span>Privacy-First Reproductive Health Assistant for Ethiopia</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight">
          Aman Care <span className="text-lavender-500">(አማን ኬር)</span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
          A confidential, judgment-free Telegram chatbot providing secondary and university students in Ethiopia with reliable health education, anonymous questions, and counselor connections.
        </p>

        {/* 6 Languages Pill */}
        <div className="flex flex-wrap justify-center items-center gap-2 max-w-xl mx-auto pt-2">
          {['🇬🇧 English', '🇪🇹 አማርኛ', '🌳 Afaan Oromoo', '🇪🇷 ትግርኛ', '🇸🇴 Soomaali', '🌾 Sidaamu Afoo'].map((lang) => (
            <span
              key={lang}
              className="bg-white/80 border border-slate-200 text-slate-700 text-xs px-3 py-1 rounded-full shadow-sm"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* Telegram Bot Action */}
        <div className="pt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-3.5 rounded-xl shadow-md transition text-base"
          >
            <Send className="w-5 h-5" />
            <span>Open Telegram Bot</span>
          </a>
          <Link
            href="/api/telegram/setup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium px-6 py-3.5 rounded-xl shadow-sm transition text-base"
          >
            <span>Webhook Status</span>
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <div className="bg-white/90 border border-lavender-100 rounded-2xl p-6 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-lavender-100 flex items-center justify-center text-lavender-600">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-lg text-slate-800">100% Anonymous</h3>
          <p className="text-sm text-slate-600">
            No registration required. We do not store your real name, phone number, or Telegram profile with your health inquiries.
          </p>
        </div>

        <div className="bg-white/90 border border-teal-100 rounded-2xl p-6 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-lg text-slate-800">AI Health Assistant</h3>
          <p className="text-sm text-slate-600">
            Powered by Google Gemini with strict clinical safety guardrails. Answers questions with compassion and zero judgment.
          </p>
        </div>

        <div className="bg-white/90 border border-rose-100 rounded-2xl p-6 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-500">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-lg text-slate-800">6 Ethiopian Languages</h3>
          <p className="text-sm text-slate-600">
            Full support for English, Amharic, Afaan Oromo, Tigirigna, Somali, and Sidama directly inside Telegram.
          </p>
        </div>
      </div>

      {/* How to use with Telegram */}
      <div className="w-full bg-white/70 border border-slate-200/60 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">How to Connect to the Bot</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600">
          <li>Add your Telegram Bot Token into <code>.env.local</code> as <code>TELEGRAM_BOT_TOKEN=...</code></li>
          <li>Add your Google Gemini API Key as <code>GEMINI_API_KEY=...</code></li>
          <li>Run <code>npm run bot:poll</code> to test locally, or deploy to Vercel and set your webhook URL!</li>
          <li>Open Telegram, search for your bot, send <code>/start</code>, and choose your preferred language!</li>
        </ol>
      </div>

      {/* Footer */}
      <footer className="w-full py-8 text-center text-xs text-slate-400">
        <p>© 2026 Aman Care (አማን ኬር). Dedicated to youth health and wellbeing in Ethiopia.</p>
        <p className="mt-1">Educational guidance only — not a replacement for clinical emergency care.</p>
      </footer>
    </main>
  );
}
