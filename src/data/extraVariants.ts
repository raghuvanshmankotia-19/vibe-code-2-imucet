import type { SyllabusQuestion } from '../types/syllabus';
import { EXTRA_APTITUDE_VARIANTS } from './extraVariantsAptitude';
import { EXTRA_CHEMISTRY_VARIANTS } from './extraVariantsChemistry';
import { EXTRA_ENGLISH_VARIANTS } from './extraVariantsEnglish';
import { EXTRA_MATHS_VARIANTS } from './extraVariantsMaths';
import { EXTRA_PHYSICS_VARIANTS } from './extraVariantsPhysics';

export const EXTRA_TOPIC_VARIANTS: Record<string, SyllabusQuestion[][]> = {
  ...EXTRA_PHYSICS_VARIANTS,
  ...EXTRA_MATHS_VARIANTS,
  ...EXTRA_CHEMISTRY_VARIANTS,
  ...EXTRA_ENGLISH_VARIANTS,
  ...EXTRA_APTITUDE_VARIANTS,
};
