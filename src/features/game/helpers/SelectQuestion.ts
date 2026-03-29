// Type Question
import type { Gender, IntensityLevel, QuestionType } from './../../../interfaces/types';
// Interface Question
import type { Question } from '../../../interfaces/question.interface';

export const selectQuestion = (
    questions: Question[],
    playerGender: Gender,
    questionType: QuestionType,
    intensityLevel: IntensityLevel
): Question | undefined => {
    const filteredQuestions: Question[] = questions.filter(
        (question) =>
            (question.genderType === playerGender || question.genderType === 'ANY') &&
            question.questionType === questionType &&
            question.intensityLevel === intensityLevel &&
            question.hasSaltedThisSession === false
    );

    const questionRandom = filteredQuestions[Math.floor(Math.random() * filteredQuestions.length)];

    return questionRandom;
};
