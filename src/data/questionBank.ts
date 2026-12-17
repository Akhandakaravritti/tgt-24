import { GS_QUESTIONS } from './questionsGS';
import { MATH_MASTER_PART1 } from './questionsMathMaster1';
import { MATH_MASTER_PART2 } from './questionsMathMaster2';
import { MATH_PYQ_QUESTIONS } from './questionsMathPYQ';
import { QuestionItem } from './types';

export const ALL_QUESTIONS: QuestionItem[] = [
  ...GS_QUESTIONS,
  ...MATH_MASTER_PART1,
  ...MATH_MASTER_PART2,
  ...MATH_PYQ_QUESTIONS
].sort((a, b) => a.id - b.id);

export const MASTER_PROBABLE_PAPER: QuestionItem[] = ALL_QUESTIONS.filter(
  (q) => q.setType === 'probable_master'
);

export const PYQ_ARCHIVE: QuestionItem[] = ALL_QUESTIONS.filter(
  (q) => q.setType === 'pyq_archive'
);
