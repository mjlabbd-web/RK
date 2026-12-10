import React from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';

const TELEGRAM_SUPPORT_URL = 'https://t.me/Kamrul7495';

export const CurriculumSection: React.FC = () => {
  return (
    <section
      id="learning-path"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl bg-[#081015] border border-white/10 p-6 sm:p-10 text-center space-y-6">
          <p className="text-xs font-semibold tracking-wider text-[#10B981]">
            Structured Trading Curriculum
          </p>

          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            ধাপে ধাপে শিখুন, <span className="gold-gradient-text">দক্ষ ট্রেডার হয়ে উঠুন</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            ট্রেডিং কোনো জুয়ার খেলা নয়—সঠিক শিক্ষা, প্রাইস অ্যাকশন ও ডিসিপ্লিনের মাধ্যমেই তৈরি হয় নিয়মিত সাফল্য।
          </p>

          <div className="rounded-xl bg-[#050A0D] border border-white/8 p-5 max-w-xl mx-auto text-left">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#EAB338] mb-1.5">
              <BookOpen className="w-4 h-4" />
              <span>মূল শিক্ষা (Key Principle)</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              প্রতিটি ট্রেডের আগে ট্রেন্ড এবং কী-লেভেল যাচাই করার অভ্যাস গড়ে তুলুন—সঠিক গাইডলাইন ও লাইভ ক্লাসের জন্য সরাসরি সাপোর্টে যোগাযোগ করুন।
            </p>
          </div>

          <div className="pt-2">
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10B981] hover:bg-[#14C98D] text-[#050A0D] font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
            >
              <span>লাইভ ক্লাসে জয়েন করুন</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
