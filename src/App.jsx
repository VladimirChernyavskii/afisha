import { useState } from 'react';
import initialEvents from './data/events';
import EventList from './components/EventList';
import EventForm from './components/EventForm';
import Organizers from './components/Organizers';
import './App.css';

function App() {
  const [events, setEvents] = useState(initialEvents);
  const [activeFilter, setActiveFilter] = useState('Все');

  function toggleFavorite(id) {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id
          ? { ...event, isFavorite: !event.isFavorite }
          : event
      )
    );
  }

  const categories = [...new Set(events.map((event) => event.category))];

  const filteredEvents = events.filter((event) => {
    if (activeFilter === 'Все') {
      return true;
    }

    if (activeFilter === 'Избранное') {
      return event.isFavorite;
    }

    return event.category === activeFilter;
  });

  function addEvent(eventData) {
  const newEvent = {
    ...eventData,
    id: Math.max(...events.map(event => event.id)) + 1,
    isFavorite: false,
  };

  setEvents((prevEvents) => [...prevEvents, newEvent]);
}

  return (
    <div className="app">
      <h1>Afisha — ближайшие мероприятия</h1>
      <p className="events-count">
        Всего мероприятий: {events.length}
      </p>
      
      <EventForm onAddEvent={addEvent} />

      <div className="filters">
        <button
          className={activeFilter === 'Все' ? 'active' : ''}
          onClick={() => setActiveFilter('Все')}
        >
          Все
        </button>

        <button
          className={activeFilter === 'Избранное' ? 'active' : ''}
          onClick={() => setActiveFilter('Избранное')}
        >
          Избранное
        </button>

        {categories.map((category) => (
          <button
            key={category}
            className={activeFilter === category ? 'active' : ''}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="events-count">
        Показано: {filteredEvents.length} из {events.length}
      </p>
      {filteredEvents.length === 0 && events.length > 0 ? (
        <p className="empty-message">Нет мероприятий по этому фильтру</p>
      ) : (
        <EventList
          events={filteredEvents}
          onToggleFavorite={toggleFavorite}
        />
      )}

      <Organizers />
    </div>
  );
}

export default App;
