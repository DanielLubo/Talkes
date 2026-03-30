import { useEffect, useReducer } from 'react';
import type { ReactNode } from 'react';

import { initialState, gameReducer } from './game.store';
import { QuestionList } from '../data/questions.mock';
import { GameContext } from './gameContext';

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(gameReducer, initialState);

    useEffect(() => {
        dispatch({ type: 'LOAD_QUESTIONS', payload: QuestionList });
    }, []);

    return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>;
};
