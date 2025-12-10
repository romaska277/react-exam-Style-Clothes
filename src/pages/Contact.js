import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Спасибо! Мы получили ваше сообщение.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact">
      <h2>Свяжитесь с нами:</h2>

      <p className="contact-subtitle">
        Если у вас есть вопросы или претензии,<br />
        напишите своё мнение ниже
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input 
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Имя"
          required/>

        <input 
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required />

        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Сообщение"
          required>
        </textarea>

        <button type="submit">Отправить</button>
      </form>

      <div className="contact-info">
        <p><strong>Адрес:</strong> str. Ștefan cel Mare, Chișinău</p>
        <p><strong>Телефон:</strong> +373 57 387 786</p>
        <p><strong>Email:</strong> Style&Clothes@gmail.com</p>
      </div>

    </section>
  );
}

export default Contact;