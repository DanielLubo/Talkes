import type { GameAction, GameState } from '../interfaces/gameState.interface';

// Objeto Estado Inicial del Juego
export const initialState: GameState = {
    players: [],
    currentPlayer: undefined,
    questions: [],
    currentQuestion: undefined,
    selectedQuestionType: undefined,
    isGameStarted: false,
};

export const gameReducer = (state: GameState, action: GameAction): GameState => {
    switch (action.type) {
        case 'START_GAME':
            return { ...state, isGameStarted: true };
        case 'REGISTER_PLAYER':
            return { ...state, players: [...state.players, action.payload] };
        case 'SET_CURRENT_PLAYER':
            return { ...state, currentPlayer: action.payload };
        case 'LOAD_QUESTIONS':
            return { ...state, questions: action.payload };
        case 'SELECTED_TYPE_QUESTION':
            return { ...state, selectedQuestionType: action.payload };
        case 'FLAG_USED_QUESTION':
            return {
                // Realizamos una copia del state original
                ...state,
                // Llamamos a la prop del array de las preguntas, el cual va a ser igual a este mismo array pero lo recorremos con .map y retornamos el nuevo array donde el objeto que tenga el id igual al dato o id dado por el payload, lo desestructuramos el objeto y cambiamos su prop a true para marcarlo como que ya ha salido en el juego
                questions: state.questions.map((q) =>
                    q.id === action.payload ? { ...q, hasSaltedThisSession: true } : q
                ),
            };
        case 'REBOOT_GAME':
            return initialState;
        default:
            return state;
    }
};
