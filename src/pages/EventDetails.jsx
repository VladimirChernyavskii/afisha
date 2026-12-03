
import { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import './EventDetails.css';

function EventDetails() {
  const { events } = useContext(FavoritesContext);
  const { id } = useParams();

  const event = events.find((event) => event.id === Number(id));

  if (!event) {
    return (
      <div className="app event-details-page">
        <Link to="/" className="back-link">
          ← Все мероприятия
        </Link>
        <div className="event-not-found">
          <h1>Мероприятие не найдено</h1>
          <p>Возможно, оно было удалено или ссылка неверна.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app event-details-page">
      <Link to="/" className="back-link">
        ← Все мероприятия
      </Link>

      <article className="event-details-card">
        <span className="event-details-category">
          {event.category}
        </span>

        <h1>{event.title}</h1>

        <div className="event-details-info">
          <div className="event-info-item">
            <span>Дата</span>
            <strong>{event.date}</strong>
          </div>

          <div className="event-info-item">
            <span>Место проведения</span>
            <strong>{event.location}</strong>
          </div>
        </div>

        <div className="event-details-description">
          <h2>О мероприятии</h2>
          <p>{event.description}</p>
        </div>
      </article>
    </div>
  );
}

export default EventDetails;
