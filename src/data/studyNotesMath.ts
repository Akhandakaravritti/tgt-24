import { MATH_MODULES_PART1 } from './studyNotesMathPart1';
import { MATH_MODULES_PART2 } from './studyNotesMathPart2';
import { StudyModule } from './types';

export const MATH_STUDY_MODULES: StudyModule[] = [
  ...MATH_MODULES_PART1,
  ...MATH_MODULES_PART2
];
