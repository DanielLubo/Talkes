// Player Interface
import type { QuestionType, GenderType, IntensityLevel } from './types';

export interface Question {
    id: string;
    description: string;
    questionType: QuestionType;
    genderType: GenderType;
    intensityLevel: IntensityLevel;
    hasSaltedThisSession: boolean;
}
