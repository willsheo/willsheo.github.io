import type { Locale } from "./pages";

export const ACADEMIC_PRESENTATIONS = [
    { year: 2026, names: ["Jeonbuk National University", "KIEA Winter Conference"] },
];

export const PRESENTATION_LABELS = {
    en: { academic: "Academic Presentations", policy: "Policy Presentations", empty: "No presentations listed yet.", event: "Event", organizer: "Organizer", date: "Date", location: "Location", source: "Event information", slides: "Slides" },
    ko: { academic: "학술 발표", policy: "정책 발표", empty: "아직 등록된 발표 내역이 없습니다.", event: "행사명", organizer: "주최 기관", date: "날짜", location: "장소", source: "행사 안내", slides: "발표자료" },
    ar: { academic: "العروض الأكاديمية", policy: "عروض بحوث السياسات", empty: "لا توجد عروض مدرجة بعد.", event: "الفعالية", organizer: "الجهة المنظمة", date: "التاريخ", location: "المكان", source: "معلومات الفعالية", slides: "شرائح العرض" },
};

export interface Presentation {
    id: string;
    date: string;
    category: "academic" | "policy";
    // Set true only after verifying the facts and permission to share them.
    approvedForPublication: boolean;
    eventUrl?: string;
    slidesUrl?: string;
    translations: Partial<Record<Locale, {
        title: string;
        language?: Locale;
        dateLanguage?: Locale;
        location: string;
    }>>;
}

const iresKiepDialogue = {
    title: "IRES-KIEP Strategic Dialogue",
    location: "IRES Headquarters, Rabat, Morocco",
    language: "en" as const,
};

const koreaOmanForum = {
    title: "Korea-Oman Economic Cooperation Forum",
    location: "Academy Hall, Royal Academy of Management, Muscat, Oman",
    language: "en" as const,
};

export const PRESENTATIONS: Presentation[] = [{
    id: "joint-fall-conference-kames-2026",
    date: "2026-12-05",
    category: "policy",
    approvedForPublication: true,
    translations: {
        en: {
            title: "2026 KAALL-KAIS-KAMES Joint Fall Conference (KAMES Session)",
            location: "Hankuk University of Foreign Studies, Seoul, Korea",
            language: "en",
        },
        ko: {
            title: "2026년 공동 추계 학술대회 (한국중동학회 세션)",
            location: "한국외국어대학교, 서울, 대한민국",
            language: "ko",
            dateLanguage: "en",
        },
        ar: {
            title: "2026 KAALL-KAIS-KAMES Joint Fall Conference (KAMES Session)",
            location: "Hankuk University of Foreign Studies, Seoul, Korea",
            language: "en",
        },
    },
}, {
    id: "korea-oman-economic-cooperation-forum-2026",
    date: "2026-11-03",
    category: "policy",
    approvedForPublication: true,
    translations: { en: koreaOmanForum, ko: koreaOmanForum, ar: koreaOmanForum },
}, {
    id: "ires-kiep-strategic-dialogue-2026",
    date: "2026-09-15",
    category: "policy",
    approvedForPublication: true,
    translations: { en: iresKiepDialogue, ko: iresKiepDialogue, ar: iresKiepDialogue },
}];
