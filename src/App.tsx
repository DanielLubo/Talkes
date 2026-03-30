import { GameProvider } from './store/gameProvider';
import { AppRouter } from './router/AppRouter';

const App = () => {
    return (
        <GameProvider>
            <AppRouter />
        </GameProvider>
    );
};

export default App;
