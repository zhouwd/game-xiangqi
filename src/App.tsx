import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Lobby } from './Lobby';
import { Game } from './Game';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Lobby />} />
        <Route path="/game/:tableId" element={<Game />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
