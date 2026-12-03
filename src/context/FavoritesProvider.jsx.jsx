import { useState } from 'react';
import { FavoritesContext } from './FavoritesContext';
import initialEvents from '../data/events';

function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);

  function toggleFavorite(id) {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id
          ? { ...event, isFavorite: !event.isFavorite }
          : event
      )
    );
  }

  function addEvent(eventData) {
    const newEvent = {
      ...eventData,
      id: Math.max(0, ...events.map((event) => event.id)) + 1,
      isFavorite: false,
    };

    setEvents((prevEvents) => [...prevEvents, newEvent]);
  }

  return (
    <FavoritesContext.Provider
      value={{ events, toggleFavorite, addEvent }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;