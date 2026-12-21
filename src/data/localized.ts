import { useLanguage } from '../context/LanguageContext';
import {
  COMMITTEE_HYPOTHESES,
  COMMITTEE_PROFILE,
  EXAM_METADATA,
  WEIGHTAGE_MATRIX
} from './examIntelligence';
import {
  COMMITTEE_HYPOTHESES_EN,
  COMMITTEE_PROFILE_EN,
  EXAM_METADATA_EN,
  WEIGHTAGE_MATRIX_EN
} from './en/examIntelligence.en';
import { FLASHCARDS } from './flashcards';
import { FLASHCARDS_EN } from './en/flashcards.en';
import { SEVEN_DAY_PLAN } from './revisionPlan';
import { SEVEN_DAY_PLAN_EN } from './en/revisionPlan.en';
import { GS_STUDY_MODULES } from './studyNotesGS';
import { GS_STUDY_MODULES_EN } from './en/studyNotesGS.en';
import { MATH_STUDY_MODULES } from './studyNotesMath';
import { MATH_STUDY_MODULES_PART1_EN } from './en/studyNotesMathPart1.en';
import { MATH_STUDY_MODULES_PART2_EN } from './en/studyNotesMathPart2.en';
import { GS_QUESTIONS } from './questionsGS';
import { GS_QUESTIONS_EN } from './en/questionsGS.en';
import { MATH_MASTER_PART1 } from './questionsMathMaster1';
import { MATH_MASTER_QUESTIONS_1_EN } from './en/questionsMathMaster1.en';
import { MATH_MASTER_PART2 } from './questionsMathMaster2';
import { MATH_MASTER_QUESTIONS_2_EN } from './en/questionsMathMaster2.en';
import { MATH_PYQ_QUESTIONS } from './questionsMathPYQ';
import { MATH_PYQ_QUESTIONS_EN } from './en/questionsMathPYQ.en';

export function useLocalizedIntel() {
  const { lang } = useLanguage();
  return lang === 'en'
    ? {
        EXAM_METADATA: EXAM_METADATA_EN,
        COMMITTEE_PROFILE: COMMITTEE_PROFILE_EN,
        COMMITTEE_HYPOTHESES: COMMITTEE_HYPOTHESES_EN,
        WEIGHTAGE_MATRIX: WEIGHTAGE_MATRIX_EN
      }
    : {
        EXAM_METADATA,
        COMMITTEE_PROFILE,
        COMMITTEE_HYPOTHESES,
        WEIGHTAGE_MATRIX
      };
}

export function useLocalizedPlan() {
  const { lang } = useLanguage();
  return lang === 'en' ? SEVEN_DAY_PLAN_EN : SEVEN_DAY_PLAN;
}

export function useLocalizedNotes() {
  const { lang } = useLanguage();
  if (lang === 'en') {
    return [...GS_STUDY_MODULES_EN, ...MATH_STUDY_MODULES_PART1_EN, ...MATH_STUDY_MODULES_PART2_EN];
  }
  return [...GS_STUDY_MODULES, ...MATH_STUDY_MODULES];
}

export function useLocalizedQuestions() {
  const { lang } = useLanguage();
  const master =
    lang === 'en'
      ? [...GS_QUESTIONS_EN, ...MATH_MASTER_QUESTIONS_1_EN, ...MATH_MASTER_QUESTIONS_2_EN]
      : [...GS_QUESTIONS, ...MATH_MASTER_PART1, ...MATH_MASTER_PART2];
  const pyq = lang === 'en' ? MATH_PYQ_QUESTIONS_EN : MATH_PYQ_QUESTIONS;
  return {
    MASTER_PROBABLE_PAPER: master,
    PYQ_ARCHIVE: pyq,
    ALL_QUESTIONS: [...master, ...pyq]
  };
}

export function useLocalizedFlashcards() {
  const { lang } = useLanguage();
  return lang === 'en' ? FLASHCARDS_EN : FLASHCARDS;
}
