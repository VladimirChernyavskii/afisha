
import { useState, useEffect } from 'react';
import './Organizers.css';

function Organizers() {
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function fetchOrganizers() {
  setLoading(true);
  setError(false);

  fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка загрузки организаторов');
      }

      return response.json();
    })
    .then((data) => {
      setOrganizers(data);
    })
    .catch(() => {
      setError(true);
    })
    .finally(() => {
      setLoading(false);
    });
}

useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка загрузки организаторов');
      }

      return response.json();
    })
    .then((data) => {
      setOrganizers(data);
    })
    .catch(() => {
      setError(true);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);

  return (
    <section className="organizers">
      <h2>Организаторы</h2>

      {loading ? (
        <p>Загрузка...</p>
      ) : error ? (
        <div>
          <p>Не удалось загрузить организаторов</p>
          <button onClick={fetchOrganizers}>Повторить</button>
        </div>
      ) : (
        <div className="organizers-list">
          {organizers.map((organizer) => (
            <div className="organizer-card" key={organizer.id}>
              <h3>{organizer.name}</h3>
              <p>{organizer.email}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Organizers;
