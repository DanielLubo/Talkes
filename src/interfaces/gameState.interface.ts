import type { Player } from './player.interface';
import type { QuestionType } from './types';
import type { Question } from './question.interface';

export type GameAction =
    | { type: 'START_GAME' }
    | { type: 'REGISTER_PLAYER'; payload: Player}
    | { type: 'SET_CURRENT_PLAYER'; payload: Player }
    | { type: 'LOAD_QUESTIONS'; payload: Question[]}
    | { type: 'SELECTED_TYPE_QUESTION'; payload: QuestionType }
    | { type: 'FLAG_USED_QUESTION'; payload: string }
    | { type: 'REBOOT_GAME' };

// Interface Estado del Juego
export interface GameState {
    players: Player[];
    currentPlayer: Player | undefined;
    questions: Question[];
    currentQuestion: Question | undefined;
    selectedQuestionType: QuestionType | undefined;
    isGameStarted: boolean;
}
