
import './EventCard.css';

function EventCard({ title, date, location, category, description, isFavorite, onToggleFavorite }) {
  return (
    <div className="event-card">
      <span className="event-category">{category}</span>
      <h2>
        {title}
        {isFavorite && <span className="favorite-mark"> ★</span>}
    </h2>
      <p><strong>Дата:</strong> {date}</p>
      <p><strong>Место:</strong> {location}</p>
      <p className="event-description">{description}</p>
      <button onClick={onToggleFavorite}>
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </div>
  );
}

export default EventCard;
