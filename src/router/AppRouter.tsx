import { BrowserRouter, Routes, Route } from 'react-router-dom';

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<div>HomePage</div>} />
                <Route path="/register" element={<div>Register</div>} />
                <Route path="/game" element={<div>Game</div>} />
            </Routes>
        </BrowserRouter>
    );
};
