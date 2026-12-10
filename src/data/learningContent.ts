export interface CorePillar {
  id: string;
  title: string;
  bnTitle: string;
  summary: string;
  metric: string;
  iconKey: 'signal' | 'profit' | 'bolt' | 'community';
}

export interface LearningModule {
  id: string;
  number: string;
  title: string;
  bnTitle: string;
  duration: string;
  level: string;
  overview: string;
  lessons: {
    id: string;
    title: string;
    detail: string;
    duration: string;
  }[];
  keyTakeaway: string;
}

export interface PlatformStat {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  iconKey: 'trophy' | 'members' | 'vip';
}

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'live-signal',
    title: 'Live Signal',
    bnTitle: 'লাইভ মার্কেট সিগন্যাল',
    summary:
      'দৈনিক রিয়েল-টাইম মার্কেট এন্ট্রি ও এক্সিট লেভেল বিশ্লেষণ—স্পষ্ট স্টপ-লস এবং টার্গেট জোনসহ।',
    metric: 'Daily Live Sessions',
    iconKey: 'signal',
  },
  {
    id: 'fast-support',
    title: 'Fast Support',
    bnTitle: 'তাৎক্ষণিক মেন্টর সাপোর্ট',
    summary:
      'চার্ট সেটআপ, অ্যাকাউন্ট গাইডলাইন বা ট্রেড রিভিউ—সব প্রশ্নে দ্রুত ও সরাসরি সমাধান।',
    metric: 'Active Desk Support',
    iconKey: 'bolt',
  },
  {
    id: 'profit-100',
    title: '100% Profit',
    bnTitle: 'হাই-অ্যাকুরেসি প্রফিট টার্গেট',
    summary:
      'সঠিক অ্যানালাইসিস, নির্ভুল এন্ট্রি টাইমিং ও ধারাবাহিক প্রফিট গ্রোথের জন্য প্রো-লেভেল গাইডলাইন।',
    metric: 'Pro Target Strategy',
    iconKey: 'profit',
  },
  {
    id: 'big-community',
    title: 'Big Community',
    bnTitle: 'শক্তিশালী ট্রেডিং কমিউনিটি',
    summary:
      'হাজারো সক্রিয় মেম্বারের সাথে ডেইলি মার্কেট ডিসকাশন, শেখার পরিবেশ ও অভিজ্ঞতা বিনিময়।',
    metric: '50K+ Members',
    iconKey: 'community',
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'basics',
    number: '01',
    title: 'Market Foundation',
    bnTitle: 'ট্রেডিংয়ের মূল ভিত্তি ও চার্ট পরিচিতি',
    duration: '4 Lessons · 45 Min',
    level: 'Beginner Friendly',
    overview:
      'শূন্য থেকে প্রো-লেভেল ট্রেডিং যাত্রা শুরু করুন। ক্যান্ডেলস্টিক গঠন, টাইমফ্রেম নির্বাচন এবং সেশন টাইমিং সহজ বাংলায় শিখুন।',
    lessons: [
      {
        id: 'b1',
        title: 'ক্যান্ডেলস্টিক সাইকোলজি ও মার্কেট স্ট্রাকচার',
        detail: 'বুলিশ ও বেয়ারিশ ক্যান্ডেলের উইক, বডি এবং বায়ার-সেলার প্রেসার বোঝার কৌশল।',
        duration: '12 min',
      },
      {
        id: 'b2',
        title: 'সাপোর্ট ও রেজিস্ট্যান্স জোন নির্ধারণ',
        detail: 'সঠিক প্রাইস লেভেল ড্র করা এবং ফেক ব্রেকআউট থেকে দূরে থাকার নিয়ম।',
        duration: '14 min',
      },
      {
        id: 'b3',
        title: 'সেশন টাইমিং ও ভোলাটিলিটি',
        detail: 'লন্ডন ও নিউ ইয়র্ক সেশনে হাই-প্রোবাবিলিটি সেটআপ খুঁজে পাওয়ার সময়সূচি।',
        duration: '10 min',
      },
      {
        id: 'b4',
        title: 'ডেমো থেকে লাইভ প্র্যাকটিস রোডম্যাপ',
        detail: 'ধারাবাহিক প্র্যাকটিস ও ট্রেড জার্নাল মেইনটেইন করার সম্পূর্ণ ধাপ।',
        duration: '9 min',
      },
    ],
    keyTakeaway: 'প্রতিটি ট্রেডের আগে ট্রেন্ড এবং কী-লেভেল যাচাই করার অভ্যাস গড়ে তুলুন।',
  },
  {
    id: 'price-action',
    number: '02',
    title: 'Price Action Pro',
    bnTitle: 'প্রাইস অ্যাকশন ও কনফার্মেশন',
    duration: '4 Lessons · 60 Min',
    level: 'Intermediate',
    overview:
      'অতিরিক্ত ইন্ডিকেটর ছাড়াই বিশুদ্ধ প্রাইস অ্যাকশন, ব্রেক-এন্ড-রিটেস্ট এবং ট্রেন্ড রিভার্সাল প্যাটার্ন শনাক্ত করার প্র্যাকটিক্যাল ট্রেনিং।',
    lessons: [
      {
        id: 'p1',
        title: 'ট্রেন্ডলাইন ও ডায়নামিক চ্যানেল',
        detail: 'আপট্রেন্ড ও ডাউনট্রেন্ডে সঠিক পুলব্যাক এন্ট্রি পয়েন্ট চিহ্নিত করা।',
        duration: '15 min',
      },
      {
        id: 'p2',
        title: 'ব্রেকআউট এবং রিটেস্ট কনফার্মেশন',
        detail: 'জোন ব্রেক করার পর কখন নিরাপদ এন্ট্রি নিতে হয় তার লাইভ উদাহরণ।',
        duration: '16 min',
      },
      {
        id: 'p3',
        title: 'ইংগালফিং ও পিন-বার রিজেকশন',
        detail: 'মূল সাপোর্ট-রেজিস্ট্যান্সে রিভার্সাল ক্যান্ডেল রিড করার নির্ভুল পদ্ধতি।',
        duration: '14 min',
      },
      {
        id: 'p4',
        title: 'মাল্টি-টাইমফ্রেম অ্যানালাইসিস',
        detail: 'বড় টাইমফ্রেমে দিক নির্ধারণ করে ছোট টাইমফ্রেমে প্রিসাইজ এন্ট্রি।',
        duration: '15 min',
      },
    ],
    keyTakeaway: 'হাই-প্রোবাবিলিটি এন্ট্রির জন্য সবসময় ডাবল কনফার্মেশনের অপেক্ষা করুন।',
  },
  {
    id: 'risk-control',
    number: '03',
    title: 'Risk & Mindset',
    bnTitle: 'মানি ম্যানেজমেন্ট ও ট্রেডিং সাইকোলজি',
    duration: '4 Lessons · 50 Min',
    level: 'Core Discipline',
    overview:
      'ট্রেডিংয়ে দীর্ঘমেয়াদে টিকে থাকার প্রধান চাবিকাঠি হলো ক্যাপিটাল সুরক্ষা। আবেগ নিয়ন্ত্রণ ও লস রিকভারি শৃঙ্খলা এখানে শেখানো হয়।',
    lessons: [
      {
        id: 'r1',
        title: '১–২% ক্যাপিটাল রিস্ক রুল',
        detail: 'অ্যাকাউন্ট ব্যালেন্স অনুযায়ী প্রতিটি ট্রেডে সঠিক পজিশন সাইজিং হিসাব।',
        duration: '12 min',
      },
      {
        id: 'r2',
        title: 'রিভেঞ্জ ট্রেডিং ও ফোমো (FOMO) নিয়ন্ত্রণ',
        detail: 'টানা দুই লসের পর কীভাবে চার্ট থেকে বিরতি নিয়ে ক্যাপিটাল রক্ষা করবেন।',
        duration: '14 min',
      },
      {
        id: 'r3',
        title: 'দৈনিক প্রফিট টার্গেট ও স্টপ লিমিট',
        detail: 'ডেইলি প্রফিট লক করে ওভারট্রেডিং বন্ধ করার বাস্তবসম্মত রুলস।',
        duration: '12 min',
      },
      {
        id: 'r4',
        title: 'উইকলি পারফরম্যান্স অডিট',
        detail: 'নিজের ভুল ও সফল সেটআপ রিভিউ করে উইন-রেট বাড়ানোর কৌশল।',
        duration: '12 min',
      },
    ],
    keyTakeaway: 'ক্যাপিটাল নিরাপদ থাকলে মার্কেটে সুযোগ প্রতিদিনই ফিরে আসে।',
  },
  {
    id: 'live-vip',
    number: '04',
    title: 'Live Execution',
    bnTitle: 'লাইভ সিগন্যাল ও ভিআইপি এক্সিকিউশন',
    duration: '4 Lessons · 55 Min',
    level: 'VIP Hub Track',
    overview:
      'Owner Kamrul Vai-এর লাইভ সিগন্যাল সেশন কীভাবে অনুসরণ করবেন এবং নিজের অ্যানালাইসিসের সাথে মিলিয়ে নিখুঁত ট্রেড নেবেন।',
    lessons: [
      {
        id: 'v1',
        title: 'লাইভ সিগন্যাল রিডিং ও ফাস্ট এন্ট্রি',
        detail: 'টেলিগ্রাম এলার্ট পাওয়ার পর অ্যাসেট, ডিরেকশন ও টাইম ম্যাচ করার নিয়ম।',
        duration: '13 min',
      },
      {
        id: 'v2',
        title: 'কেন এই সিগন্যাল দেওয়া হলো? (লজিক)',
        detail: 'অন্ধভাবে কপি না করে প্রতিটি সিগন্যালের পেছনের চার্ট লজিক বোঝা।',
        duration: '15 min',
      },
      {
        id: 'v3',
        title: 'মার্কেট নিউজ ও অ্যাভয়েড জোন',
        detail: 'হাই-ইমপ্যাক্ট নিউজের সময় কখন ট্রেডিং বন্ধ রাখতে হয় তা জানা।',
        duration: '12 min',
      },
      {
        id: 'v4',
        title: 'লং-টার্ম কম্পাউন্ডিং প্ল্যান',
        detail: 'ছোট ব্যালেন্স থেকে ধাপে ধাপে স্থিতিশীল গ্রোথ গাইডলাইন।',
        duration: '15 min',
      },
    ],
    keyTakeaway: 'সিগন্যালের সাথে নিজের শেখা স্কিল যুক্ত হলেই তৈরি হয় প্রকৃত স্বাধীনতা।',
  },
];

export const PLATFORM_STATS: PlatformStat[] = [
  {
    id: 'trusted',
    title: 'Trusted Platform',
    subtitle: 'Verified Signal Track',
    detail: 'স্বচ্ছ অ্যানালাইসিস ও নিয়মিত লাইভ সেশন',
    iconKey: 'trophy',
  },
  {
    id: 'members',
    title: '50K+ Members',
    subtitle: 'Active Community',
    detail: 'সারা দেশ ও প্রবাসের সক্রিয় লার্নার নেটওয়ার্ক',
    iconKey: 'members',
  },
  {
    id: 'vip-hub',
    title: 'VIP Hub',
    subtitle: 'Owner Kamrul Vai',
    detail: 'সরাসরি মেন্টরশিপ ও প্রো-লেভেল ট্রেডিং গাইডেন্স',
    iconKey: 'vip',
  },
];
