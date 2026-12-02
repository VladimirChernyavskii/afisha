
import './EventCard.css';

function EventCard({ title, date, location, category, description }) {
  return (
    <div className="event-card">
      <span className="event-category">{category}</span>
      <h2>{title}</h2>
      <p><strong>Дата:</strong> {date}</p>
      <p><strong>Место:</strong> {location}</p>
      <p className="event-description">{description}</p>
    </div>
  );
}

export default EventCard;
