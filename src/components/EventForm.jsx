
import { useState } from 'react';
import './EventForm.css';

function EventForm({ onAddEvent }) {
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    category: '',
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: '',
    }));
  }

   function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (formData.title.trim().length <= 3) {
      newErrors.title = 'Название должно содержать больше 3 символов';
    }

    if (!formData.date) {
      newErrors.date = 'Укажите дату мероприятия';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Укажите место проведения';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onAddEvent(formData);

    setFormData({
      title: '',
      date: '',
      location: '',
      category: '',
    });

    setErrors({});
  }
  return (
    <>
    <h2 className="event-form-title">Добавить мероприятие</h2>
    <form className="event-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Название мероприятия</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <p className="form-error">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="date">Дата проведения</label>
        <input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <p className="form-error">{errors.date}</p>}
      </div>

      <div>
        <label htmlFor="location">Место проведения</label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
        />
        {errors.location && <p className="form-error">{errors.location}</p>}
      </div>

      <div>
        <label htmlFor="category">Категория</label>
        <input
          id="category"
          name="category"
          type="text"
          value={formData.category}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Отправить</button>
    </form>
    </>
  );
}

export default EventForm;
