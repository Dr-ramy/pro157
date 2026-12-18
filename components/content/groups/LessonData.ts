// LessonData.ts
import type { ButtonItem } from "@/components/content/mainitems/types";

import { lessonOne } from "./lessonOne";
import { lessonTwo } from "./lessonTwo";
import { lessonThree } from "./lessonThree";
import { lessonFour } from "./lessonFour";
import { lessonFive } from "./lessonFive";
import { lessonSix } from "./lessonSix";
import { lessonSeven } from "./lessonSeven";
import { lessonEight } from "./lessonEight";
import { lessonNine } from "./lessonNine";
import { lessonTen } from "./lessonTen";
import { lessonEleven } from "./lessonEleven";
import { lessonTwelve } from "./lessonTwelve";

import {
  getCurriculumMeta,
  type SidebarExtraItem,
  type SidebarExtraAction,
  type CurriculumMeta,
} from "./PrePost";

import type { ModalSpec } from "./PrePost";

export type VideoMap = Record<string, string>;
export type FormLinksMap = Record<string, string>;

// =========================
// الشكل النهائي الذي سيستهلكه UI
// =========================

export type SidebarContent = {
  units: Array<{
    id: string;
    title: string;
    lessons: Array<{
      id: string;
      title: string;
      items: ButtonItem[];
    }>;
  }>;

  beforeLearningItems: SidebarExtraItem[];
  afterLearningItems: SidebarExtraItem[];
  modals: ModalSpec[];

  videoMap: VideoMap;
  formLinks: FormLinksMap;
};

// إعادة تصدير الأنواع لاستخدامها في ملفات أخرى
export type { SidebarExtraItem, SidebarExtraAction };

// =========================
// ربط lesson keys بالـ modules
// =========================

type LessonModule = {
  items: ButtonItem[];
  videoMap: VideoMap;
  formLinks: FormLinksMap;
};

const LESSONS_REGISTRY: Record<string, LessonModule> = {
  lesson_one: {
    items: lessonOne.items,
    videoMap: lessonOne.videoMap,
    formLinks: lessonOne.formLinks,
  },

  lesson_two: {
    items: lessonTwo.items,
    videoMap: lessonTwo.videoMap,
    formLinks: lessonTwo.formLinks,
  },

  lesson_three: {
    items: lessonThree.items,
    videoMap: lessonThree.videoMap,
    formLinks: lessonThree.formLinks,
  },

  lesson_four: {
    items: lessonFour.items,
    videoMap: lessonFour.videoMap,
    formLinks: lessonFour.formLinks,
  },

  lesson_five: {
    items: lessonFive.items,
    videoMap: lessonFive.videoMap,
    formLinks: lessonFive.formLinks,
  },

  lesson_six: {
    items: lessonSix.items,
    videoMap: lessonSix.videoMap,
    formLinks: lessonSix.formLinks,
  },

  lesson_seven: {
    items: lessonSeven.items,
    videoMap: lessonSeven.videoMap,
    formLinks: lessonSeven.formLinks,
  },

  lesson_eight: {
    items: lessonEight.items,
    videoMap: lessonEight.videoMap,
    formLinks: lessonEight.formLinks,
  },

  lesson_nine: {
    items: lessonNine.items,
    videoMap: lessonNine.videoMap,
    formLinks: lessonNine.formLinks,
  },

  lesson_ten: {
    items: lessonTen.items,
    videoMap: lessonTen.videoMap,
    formLinks: lessonTen.formLinks,
  },

  lesson_eleven: {
    items: lessonEleven.items,
    videoMap: lessonEleven.videoMap,
    formLinks: lessonEleven.formLinks,
  },

  lesson_twelve: {
    items: lessonTwelve.items,
    videoMap: lessonTwelve.videoMap,
    formLinks: lessonTwelve.formLinks,
  },
};

// =========================
// تجميع الـ maps حسب المنهج المختار
// =========================

function mergeMaps(lessonIds: string[]) {
  const videoMap: VideoMap = {};
  const formLinks: FormLinksMap = {};

  for (const id of lessonIds) {
    const lesson = LESSONS_REGISTRY[id];

    if (!lesson) continue;

    Object.assign(videoMap, lesson.videoMap);
    Object.assign(formLinks, lesson.formLinks);
  }

  return {
    videoMap,
    formLinks,
  };
}

// =========================
// الدالة الرئيسية لاختيار محتوى المجموعة
// =========================

export function getLessonBundle(
  groupId: string | number | undefined
): SidebarContent {
  const meta: CurriculumMeta = getCurriculumMeta(groupId);

  // استخراج جميع الدروس الموجودة في المجموعة
  const lessonIds = meta.units.flatMap((unit) =>
    unit.lessons.map((lesson) => lesson.id)
  );

  // تجميع روابط الفيديو والنماذج للدروس المختارة فقط
  const { videoMap, formLinks } = mergeMaps(lessonIds);

  return {
    units: meta.units.map((unit) => ({
      id: unit.id,
      title: unit.title,

      lessons: unit.lessons.map((lesson) => {
        const mod = LESSONS_REGISTRY[lesson.id];

        return {
          id: lesson.id,
          title: lesson.title,
          items: mod?.items ?? [],
        };
      }),
    })),

    beforeLearningItems: meta.beforeLearningItems,
    afterLearningItems: meta.afterLearningItems,

    videoMap,
    formLinks,

    modals: meta.modals,
  };
}
