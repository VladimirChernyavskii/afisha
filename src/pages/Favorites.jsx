import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import EventList from '../components/EventList';

function Favorites() {
  const { events } = useContext(FavoritesContext);

  const favoriteEvents = events.filter((event) => event.isFavorite);

  return (
    <div className="app">
      <h1>Избранное</h1>

      {favoriteEvents.length === 0 ? (
        <p className="empty-message">Избранных пока нет</p>
      ) : (
        <EventList events={favoriteEvents} />
      )}
    </div>
  );
}

export default Favorites;