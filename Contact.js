import { useState } from "react";
import "./Portfolio.css";

function Contact() {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Thank you for contacting me!");
  };

  return (
    <section className="section">
      <h2>Contact</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required></textarea>
        <button type="submit">Send</button>
      </form>

      {msg && <p>{msg}</p>}
    </section>
  );
}

export default Contact;
