import React, { useState } from 'react';
import {
  BadgeCheck,
  BarChart3,
  TrendingUp,
  Zap,
  Users,
  Send,
  ArrowRight,
  Check,
  Trophy,
  Star,
  Headset,
  Radio,
  Youtube,
  Facebook,
} from 'lucide-react';
import { RKLogo } from './components/RKLogo';
import { CandlestickBackdrop } from './components/CandlestickBackdrop';
import { CurriculumSection } from './components/CurriculumSection';
import { CORE_PILLARS, PLATFORM_STATS, CorePillar, PlatformStat } from './data/learningContent';

const TELEGRAM_GROUP_URL = 'https://t.me/+whyUldUdfU1mZTdl';
const TELEGRAM_SUPPORT_URL = 'https://t.me/Kamrul7495';

export default function App() {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(CORE_PILLARS[0].id);
  const [activeSocialNotice, setActiveSocialNotice] = useState<string | null>(null);

  const selectedPillar =
    CORE_PILLARS.find((p) => p.id === selectedPillarId) ?? CORE_PILLARS[0];

  const renderPillarIcon = (iconKey: CorePillar['iconKey']) => {
    switch (iconKey) {
      case 'signal':
        return <BarChart3 className="w-7 h-7 text-[#EAB338]" />;
      case 'profit':
        return <TrendingUp className="w-7 h-7 text-[#10B981]" />;
      case 'bolt':
        return <Zap className="w-7 h-7 text-[#EAB338]" />;
      case 'community':
        return <Users className="w-7 h-7 text-[#10B981]" />;
    }
  };

  const renderStatIcon = (iconKey: PlatformStat['iconKey']) => {
    switch (iconKey) {
      case 'trophy':
        return <Trophy className="w-7 h-7 text-[#EAB338]" />;
      case 'members':
        return <Users className="w-7 h-7 text-[#10B981]" />;
      case 'vip':
        return <Star className="w-7 h-7 text-[#EAB338]" />;
    }
  };

  const handleSocialClick = (platform: string) => {
    setActiveSocialNotice(`${platform} · @RK_BRAND_OFFICIAL`);
    setTimeout(() => {
      setActiveSocialNotice((prev) =>
        prev === `${platform} · @RK_BRAND_OFFICIAL` ? null : prev
      );
    }, 3500);
  };

  const selectedPillarHref =
    selectedPillar.id === 'fast-support' ? TELEGRAM_SUPPORT_URL : TELEGRAM_GROUP_URL;

  return (
    <div className="min-h-screen bg-[#050A0D] text-[#F4F7F6] flex flex-col">
      {/* Three-zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#050A0D]/90 backdrop-blur-md border-b border-white/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark + Emblem */}
          <a
            href="#top"
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB338] rounded-lg"
          >
            <RKLogo size="sm" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
              RK BRAND OFFICIAL
            </span>
          </a>

          {/* Zone 2: Single-line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#pillars"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#learning-path"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Learning Path
            </a>
            <a
              href="#milestones"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Highlights
            </a>
            <a
              href="#community"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Community
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={TELEGRAM_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#EAB338] hover:bg-[#F5C54C] text-[#050A0D] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              Join Telegram
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Centerpiece matching the reference layout in Emerald-Obsidian-Gold */}
        <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <CandlestickBackdrop />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="mb-5">
              <RKLogo size="hero" showOuterCrown />
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight gold-gradient-text text-balance">
              RK BRAND OFFICIAL
            </h1>

            {/* Unboxed Clean Owner & Tagline Metadata (Zero-Pill Discipline) */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <BadgeCheck className="w-4 h-4 text-[#10B981]" />
                Owner Kamrul Vai
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-[#EAB338] font-medium">VIP Hub</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-300">Dream Big · Earn Big</span>
            </div>

            {/* Telegram Group Join Bar & Support Join Bar right below RK BRAND logo */}
            <div className="mt-7 max-w-xl mx-auto space-y-3">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full rounded-xl bg-gradient-to-r from-[#10B981]/20 via-[#0C1D1A] to-[#EAB338]/20 border border-[#10B981]/45 hover:border-[#10B981] px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#10B981] text-[#050A0D] flex items-center justify-center shrink-0">
                    <Send className="w-5 h-5" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-display font-bold text-sm sm:text-base text-white truncate">
                      TELEGRAM GROUP JOIN
                    </div>
                    <div className="text-xs text-slate-300 truncate">
                      ফ্রি লাইভ সিগন্যাল ও আপডেট পেতে অফিসিয়াল টেলিগ্রাম গ্রুপে জয়েন করুন
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#10B981] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full rounded-xl bg-gradient-to-r from-[#EAB338]/20 via-[#151209] to-[#10B981]/15 border border-[#EAB338]/45 hover:border-[#EAB338] px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#EAB338] text-[#050A0D] flex items-center justify-center shrink-0">
                    <Headset className="w-5 h-5" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-display font-bold text-sm sm:text-base text-white truncate">
                      SUPPORT JOIN
                    </div>
                    <div className="text-xs text-slate-300 truncate">
                      ট্রেডিং গাইডলাইন ও যেকোনো হেল্পের জন্য সাপোর্ট ডেস্কে জয়েন করুন
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#EAB338] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Bengali Hero Proposition */}
            <div className="mt-8 max-w-2xl mx-auto space-y-2">
              <p className="text-xl sm:text-3xl font-bold text-white leading-snug text-balance">
                প্রো লেভেল ট্রেডিং প্ল্যাটফর্ম{' '}
                <span className="text-[#EAB338]">RK BRAND OFFICIAL</span>-এর সাথে
              </p>
              <p className="text-base sm:text-2xl font-semibold text-slate-200 leading-relaxed text-balance">
                ফ্রি লাইভ সিগন্যাল নিন ও লাইভ করুন আপনার{' '}
                <span className="text-[#10B981]">ট্রেডিং ও আর্নিং স্কিল</span>
              </p>
            </div>

            {/* Icons Section (Risk Guard removed; Live Signal & Fast Support above, LIVE SIGNAL BAR below, 100% Profit & Big Community side by side) */}
            <div id="pillars" className="mt-9 max-w-2xl mx-auto space-y-3.5">
              {/* Row 1: Live Signal & Fast Support */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {CORE_PILLARS.filter(
                  (p) => p.id === 'live-signal' || p.id === 'fast-support'
                ).map((pillar) => {
                  const isSelected = pillar.id === selectedPillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`group rounded-2xl p-4 sm:p-5 border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2.5 ${
                        isSelected
                          ? 'bg-[#0C181E] border-[#EAB338]/70 shadow-[0_10px_28px_rgba(234,179,56,0.12)]'
                          : 'bg-[#081116]/90 border-white/10 hover:border-[#10B981]/50 hover:bg-[#0B161B]'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#050A0D] border border-white/8 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {renderPillarIcon(pillar.iconKey)}
                      </div>
                      <div>
                        <div className="font-display font-semibold text-sm sm:text-base text-white">
                          {pillar.title}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                          {pillar.metric}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* LIVE SIGNAL BAR */}
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full rounded-xl bg-gradient-to-r from-[#0A221B] via-[#0B151B] to-[#231A07] border border-[#10B981]/50 hover:border-[#EAB338] px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3 transition-all shadow-[0_10px_28px_rgba(16,185,129,0.12)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center shrink-0">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-display font-bold text-sm sm:text-base text-white tracking-tight truncate">
                      LIVE SIGNAL BAR
                    </div>
                    <div className="text-xs text-slate-300 truncate">
                      রিয়েল-টাইম লাইভ সিগন্যাল ও ট্রেডিং এন্ট্রি অ্যালার্ট চালু আছে
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EAB338] whitespace-nowrap shrink-0">
                  Join Signal
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>

              {/* Row 2: 100% Profit & Big Community side by side */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {CORE_PILLARS.filter(
                  (p) => p.id === 'profit-100' || p.id === 'big-community'
                ).map((pillar) => {
                  const isSelected = pillar.id === selectedPillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`group rounded-2xl p-4 sm:p-5 border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2.5 ${
                        isSelected
                          ? 'bg-[#0C181E] border-[#EAB338]/70 shadow-[0_10px_28px_rgba(234,179,56,0.12)]'
                          : 'bg-[#081116]/90 border-white/10 hover:border-[#10B981]/50 hover:bg-[#0B161B]'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#050A0D] border border-white/8 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {renderPillarIcon(pillar.iconKey)}
                      </div>
                      <div>
                        <div className="font-display font-semibold text-sm sm:text-base text-white">
                          {pillar.title}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                          {pillar.metric}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Pillar Live Explanation Panel */}
            <div className="mt-4 rounded-xl bg-[#081116]/95 border border-white/10 px-5 py-4 text-left max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#EAB338]">
                  {selectedPillar.title} · {selectedPillar.bnTitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  {selectedPillar.summary}
                </p>
              </div>
              <a
                href={selectedPillarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#10B981] hover:text-[#34D399] whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                অ্যাক্সেস নিন →
              </a>
            </div>

            {/* Philosophy Statement matching the screenshot's middle Bengali paragraph */}
            <p className="mt-8 max-w-2xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed text-balance">
              ট্রেডিং কোনো জুয়ার খেলা নয়, এটি একটি সঠিক দিকনির্দেশিত বিজয়ী হওয়ার সুযোগ। আমাদের সাথে থাকুন, শিখুন এবং নিজের ট্রেডিং ক্যারিয়ারকে আরও উন্নত করুন।
            </p>

            {/* Primary Sovereign Gold & Emerald Action CTA */}
            <div className="mt-8 flex flex-col items-center">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full max-w-xl rounded-2xl bg-gradient-to-r from-[#10B981] via-[#27B87D] to-[#EAB338] p-[1px] shadow-[0_14px_40px_rgba(16,185,129,0.22)] hover:shadow-[0_18px_48px_rgba(234,179,56,0.28)] transition-all"
              >
                <div className="rounded-[15px] bg-gradient-to-r from-[#0A251E] via-[#0E241C] to-[#261D07] px-5 py-4 sm:px-7 sm:py-5 flex items-center justify-between gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#10B981] text-[#050A0D] flex items-center justify-center shrink-0">
                    <Send className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="font-display font-extrabold text-base sm:text-xl text-white tracking-tight truncate">
                      JOIN RK BRAND OFFICIAL
                    </div>
                    <div className="text-xs sm:text-sm text-slate-200 mt-0.5 truncate">
                      এক্সক্লুসিভ সিগন্যাল ও লার্নিং সেশনের জন্য এখনই জয়েন করুন
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#EAB338] text-[#050A0D] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </a>

              {/* Three Inline Trust Markers */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#10B981]" />
                  Free Signal
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#10B981]" />
                  Pro Trading Tips
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#10B981]" />
                  Expert Guidance
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Learning & Live Class Section */}
        <CurriculumSection />

        {/* Platform Proof & Milestones Row */}
        <section
          id="milestones"
          className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-white/8 bg-[#070D11]"
        >
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {PLATFORM_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl bg-[#0B1318] border border-white/10 p-6 text-center flex flex-col items-center justify-center gap-2.5"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#050A0D] border border-white/8 flex items-center justify-center">
                    {renderStatIcon(stat.iconKey)}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white tabular-nums">
                    {stat.title}
                  </h3>
                  <p className="text-xs font-medium text-[#EAB338]">{stat.subtitle}</p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Follow Strip (Matching Follow Us On + Trade Smart, Grow Bigger) */}
        <section
          id="community"
          className="py-10 px-4 sm:px-6 lg:px-8 border-t border-white/8"
        >
          <div className="max-w-5xl mx-auto rounded-2xl bg-[#091217] border border-white/10 px-6 py-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <span className="text-sm font-medium text-slate-300 whitespace-nowrap">
                Follow Us On
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSocialClick('YouTube')}
                  aria-label="RK Brand Official YouTube"
                  className="w-11 h-11 rounded-full bg-[#161E24] hover:bg-rose-600/20 border border-white/10 hover:border-rose-500/60 text-rose-500 inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Youtube className="w-5 h-5" />
                </button>
                <a
                  href={TELEGRAM_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RK Brand Official Telegram"
                  className="w-11 h-11 rounded-full bg-[#161E24] hover:bg-[#10B981]/20 border border-white/10 hover:border-[#10B981]/60 text-[#10B981] inline-flex items-center justify-center transition-colors"
                >
                  <Send className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleSocialClick('Facebook')}
                  aria-label="RK Brand Official Facebook"
                  className="w-11 h-11 rounded-full bg-[#161E24] hover:bg-[#EAB338]/20 border border-white/10 hover:border-[#EAB338]/60 text-[#EAB338] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Facebook className="w-5 h-5" />
                </button>
              </div>
              {activeSocialNotice && (
                <span className="text-xs font-mono text-[#10B981]">
                  {activeSocialNotice}
                </span>
              )}
            </div>

            <div className="hidden md:block h-8 w-px bg-white/10" aria-hidden="true" />

            <div className="text-center md:text-right">
              <div className="font-display font-bold text-base sm:text-lg text-white">
                Trade Smart
              </div>
              <div className="font-display font-extrabold text-base sm:text-lg text-[#EAB338]">
                Grow Bigger
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/8 py-6 px-4 text-center text-xs text-slate-400">
        © 2026 RK BRAND OFFICIAL. All Rights Reserved.
      </footer>
    </div>
  );
}
