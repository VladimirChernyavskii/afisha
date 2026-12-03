import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import './EventCard.css';

function EventCard({ id, title, date, location, category, description }) {
  const { events, toggleFavorite } = useContext(FavoritesContext);
  const navigate = useNavigate();

  const event = events.find((event) => event.id === id);
  const isFavorite = event?.isFavorite ?? false;

  return (
  <div
    className="event-card"
    onClick={() => navigate(`/events/${id}`)}
    role="link"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter') {
        navigate(`/events/${id}`);
      }
    }}
  >
    <span className="event-category">{category}</span>

    <h2>
      {title}
      {isFavorite && <span className="favorite-mark"> ★</span>}
    </h2>

    <p>{date}</p>
    <p>{location}</p>
    <p className="event-description">{description}</p>

    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(id);
      }}
    >
      {isFavorite ? 'Убрать из избранного' : 'В избранное'}
    </button>
  </div>
);
}

export default EventCard;