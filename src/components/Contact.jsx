import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink =
      `mailto:ramguthula84@gmail.com` +
      `?subject=${encodeURIComponent(formData.subject)}` +
      `&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section">

      <div className="contact-heading">
        <p>LET'S CONNECT</p>
        <h1>GET IN <span>TOUCH</span></h1>
        <h3>Have an idea or opportunity? Let's talk!</h3>
      </div>

      <div className="contact-container">

        <div className="contact-information">

          <h2>CONTACT INFORMATION</h2>

          <div className="contact-info-card">
            <span>EMAIL</span>
            <p>ramguthula84@gmail.com</p>
          </div>

          <div className="contact-info-card">
            <span>LOCATION</span>
            <p>India</p>
          </div>

          <div className="contact-info-card">
            <span>PROFESSION</span>
            <p>CSE Student | Full Stack Developer</p>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/YOUR_GITHUB_USERNAME"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h2>SEND ME A MESSAGE</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            SEND MESSAGE ↗
          </button>

          <p className="form-note">
            Your email application will open with your message prepared.
          </p>

        </form>

      </div>

    </section>
  );
}