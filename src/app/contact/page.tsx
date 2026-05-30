"use client";

import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
import "./contact.css";
import Link from "next/link";
import { useState, useEffect } from "react";

import {
  FaEnvelope,
  FaWhatsapp,
  FaPaperPlane,
  FaArrowLeft,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const validate = () => {
    const newErrors = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    let valid = true;

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      newErrors.email = "Invalid email";
      valid = false;
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Subject is required";
      valid = false;
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    alert("Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {" "}
      <Navbar />
      ```
      <section className="contact-wrapper">
        <Link href="/" className="back-home">
          <FaArrowLeft />
          Back To Home
        </Link>

        <div className="contact-container">
          <div className="contact-left">
            <span className="badge">CONTACT US</span>

            <h1>Let's Build Something Great Together</h1>

            <p>
              Need a website, web application, redesign or digital solution?
              We'd love to hear about your project.
            </p>

            <div className="contact-cards">
              <a href="mailto:anees2217117@gmail.com" className="contact-card">
                <FaEnvelope />

                <div>
                  <h3>Email</h3>
                  <span>anees2217117@gmail.com</span>
                </div>
              </a>

              <a
                href="https://wa.me/923022217117"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <FaWhatsapp />

                <div>
                  <h3>WhatsApp</h3>
                  <span>+92 302 2217117</span>
                </div>
              </a>
            </div>
          </div>

          <div className="contact-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send Message</h2>

              <input
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />
              {errors.name && <small>{errors.name}</small>}

              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />
              {errors.email && <small>{errors.email}</small>}

              <input
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={(e) =>
                  setForm({
                    ...form,
                    subject: e.target.value,
                  })
                }
              />
              {errors.subject && <small>{errors.subject}</small>}

              <textarea
                placeholder="Write your message..."
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
              />

              {errors.message && <small>{errors.message}</small>}

              <button type="submit" className="submit-btn">
                <FaPaperPlane />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};
export default Contact;
