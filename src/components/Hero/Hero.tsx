"use client";

import Link from "next/link";
import "./Hero.css";
import {
  FaBriefcase,
  FaUsers,
  FaHeadset,
  FaThumbsUp,
  FaCheckCircle,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaptopCode,
  FaRocket,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const services = [
  {
    icon: <FaHtml5 />,
    title: "HTML",
    route: "pages/html",
    desc: "Fixing tags, structure and attribute issues for clean markup.",
  },
  {
    icon: <FaCss3Alt />,
    title: "CSS / Bootstrap",
    route: "pages/css",
    desc: "Solving styling, layout and responsive design issues.",
  },
  {
    icon: <FaJs />,
    title: "JavaScript",
    route: "pages/javascript",
    desc: "Debugging logic, DOM and API integration problems.",
  },
  {
    icon: <FaLaptopCode />,
    title: "TypeScript",
    route: "pages/typescript",
    desc: "Handling type errors and improving code safety.",
  },
  {
    icon: <FaReact />,
    title: "React",
    route: "pages/react",
    desc: "Fixing components, hooks, state and performance issues.",
  },
  {
    icon: <FaRocket />,
    title: "Next.js",
    route: "pages/next",
    desc: "Optimizing routing, SSR and app performance issues.",
  },
];

const team = [
  "/images/teammember1.jpeg",
  "/images/teammember2.jpeg",
  "/images/teammember3.jpeg",
  "/images/teammember4.jpeg",
];

const Hero = () => {
  
  const router = useRouter();
  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <div className="hero-left">
            <div className="hero-top">
              <div className="box-wrapper">
                <div className="green-box"></div>
                <div className="white-box"></div>
              </div>

              <span>IT SOLUTION AGENCY IN PAKISTAN</span>
            </div>

            <h1>
              BUSINESS <br />
              <span>INNOVATION</span> <br />
              WITH IT EXPERT
            </h1>

            <p>
              Professional IT services and modern business solutions for
              startups and companies worldwide.
            </p>

            <div className="hero-buttons">
              <Link href={"/contact"}>
                <button className="primary-btn">Let's Talk</button>
              </Link>
              <Link href={"/pages"}>
                <button className="secondary-btn">Read More</button>
              </Link>
            </div>
          </div>

          <div className="hero-right">
            <div className="image-container">
              <div className="floating-square top-square"></div>

              <img src="/images/hero-image.png" alt="Business Expert" />

              <div className="floating-square bottom-square"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <FaBriefcase />
          <h3>4+ Year Experience</h3>
          <p>Trusted technology solutions helping businesses grow faster.</p>
        </div>

        <div className="feature-card">
          <FaUsers />
          <h3>Dedicated Members</h3>
          <p>Skilled professionals delivering high-quality services.</p>
        </div>

        <div className="feature-card">
          <FaHeadset />
          <h3>24/7 Support</h3>
          <p>Round-the-clock technical support and customer assistance.</p>
        </div>
      </section>

      <section className="about">
        <div className="about-images">
          <div className="experience-box">
            <h2>18+</h2>
            <p>Years Of Experience</p>
          </div>

          <img
            className="img-top"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt=""
          />

          <img
            className="img-bottom"
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
            alt=""
          />

          <div className="dot-pattern"></div>
        </div>

        <div className="about-content">
          <span className="about-subtitle">IT Support For Business</span>

          <h2>Ensuring Your Success Trusted IT Services Source</h2>

          <p>
            We provide innovative technology solutions and modern business
            services to help companies grow faster and smarter.
          </p>

          <div className="about-grid">
            <div className="feature-item">
              <FaCheckCircle />
              <span>100% Money Back Guarantee</span>
            </div>

            <div className="feature-item">
              <FaUsers />
              <span>Expert & Dedicated Team Members</span>
            </div>

            <div className="feature-item">
              <FaHeadset />
              <span>24/7 Free Technical Supports</span>
            </div>

            <div className="feature-item">
              <FaThumbsUp />
              <span>100% Customers Satisfaction</span>
            </div>
          </div>

          <Link href={"/about"}>
            <button className="about-btn">About More</button>
          </Link>
        </div>
      </section>

      <section className="services">
        <div className="heading">
          <span>OUR SERVICES</span>
          <h2>Trusted IT Solutions</h2>
        </div>

        <div className="service-grid">
          {services.map((item, index) => (
            <div
              className="service-card"
              key={index}
              onClick={() => router.push(item.route)}
            >
              <div className="service-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(item.route);
                }}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="team">
        <div className="heading">
          <span>OUR TEAM</span>
          <h2>Meet Our Experts</h2>
        </div>

        <div className="team-grid">
          {team.map((img, index) => (
            <div className="team-card" key={index}>
              <img src={img} alt="Image" />

              <div className="team-content">
                <h3>Team Member</h3>
                <p>Senior Developer</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
export default Hero;
