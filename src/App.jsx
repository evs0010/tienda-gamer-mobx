import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Games from './pages/Games';
import './App.css';
import GameDetails from './pages/GameDetails';
import Login from './pages/Login';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/home" element={<Home />} />
      <Route path="/games" element={<Games />} />
      <Route path="/game/:id" element={<GameDetails />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;