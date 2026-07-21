"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Project inquiry from ${form.name || "your website"}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:saleemjibril5@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <Reveal className="contact__left">
          <span className="contact__badge">
            <span className="contact__badge-dot" aria-hidden="true" />
            Available
          </span>
          <h2 className="contact__heading">
            Got a project in mind?
            <br />
            Let me bring those ideas to life.
          </h2>
          <p className="contact__sub">If this sounds like you, reach out :)</p>

          <form className="contact__form" onSubmit={handleSubmit}>
            <label className="contact__field">
              <span className="visually-hidden">Name</span>
              <input
                type="text"
                name="name"
                placeholder="Name [or nickname, I don't judge]"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label className="contact__field">
              <span className="visually-hidden">E-mail address</span>
              <input
                type="email"
                name="email"
                placeholder="E-mail address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
            <label className="contact__field">
              <span className="visually-hidden">Message</span>
              <textarea
                name="message"
                placeholder="Message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>
            <button className="contact__send" type="submit">
              Send <span aria-hidden="true">▷</span>
            </button>
          </form>

          <p className="contact__email">
            Prefer plain email?{" "}
            <a href="mailto:saleemjibril5@gmail.com">saleemjibril5@gmail.com</a>
          </p>
        </Reveal>

        <Reveal className="contact__right" delay={120}>
          <div className="contact__card">
            <Image
              src="/assets/profile.jpeg"
              alt="Saleem Jibril"
              width={180}
              height={180}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
