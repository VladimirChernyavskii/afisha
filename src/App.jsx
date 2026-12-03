import { Routes, Route, NavLink } from 'react-router-dom';


import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Favorites from './pages/Favorites';
import FavoritesProvider from './context/FavoritesProvider.jsx';

import './App.css';

function App() {
  return (
    <FavoritesProvider>
      <nav className="main-nav">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/favorites">Избранное</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </FavoritesProvider>
  );
}

export default App;
