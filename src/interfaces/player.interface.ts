// Player Interface
import type { Gender } from './types';

export interface Player {
    id: string;
    name: string;
    gender: Gender;
    isMainPlayer: boolean;
}
