import { createContext, type Dispatch } from 'react';

import { initialState } from './game.store';
import type { GameState, GameAction } from '../interfaces/gameState.interface';

interface GameContextType {
    state: GameState;
    dispatch: Dispatch<GameAction>;
}

export const GameContext = createContext<GameContextType>({
    state: initialState,
    dispatch: () => {},
});
