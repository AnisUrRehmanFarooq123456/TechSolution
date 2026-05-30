"use client";

import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
import "./services.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaptopCode,
  FaRocket,
  FaBullhorn,
  FaSearch,
  FaBug,
  FaChartLine,
} from "react-icons/fa";

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const techServices: ServiceItem[] = [
  {
    icon: <FaHtml5 />,
    title: "HTML",
    desc: "Fixing tags, structure and attribute issues for clean markup.",
  },
  {
    icon: <FaCss3Alt />,
    title: "CSS / Bootstrap",
    desc: "Solving styling, layout and responsive design issues.",
  },
  {
    icon: <FaJs />,
    title: "JavaScript",
    desc: "Debugging logic, DOM and API integration problems.",
  },
  {
    icon: <FaReact />,
    title: "React",
    desc: "Fixing components, hooks, state and performance issues.",
  },
  {
    icon: <FaLaptopCode />,
    title: "TypeScript",
    desc: "Handling type errors and improving code safety.",
  },
  {
    icon: <FaRocket />,
    title: "Next.js",
    desc: "Optimizing routing, SSR and app performance issues.",
  },
];

const workServices: ServiceItem[] = [
  {
    icon: <FaBullhorn />,
    title: "Digital Marketing",
    desc: "Helping brands grow with modern online strategies.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    desc: "Improving rankings and search visibility.",
  },
  {
    icon: <FaBug />,
    title: "SQA Testing",
    desc: "Manual & automation testing for bug-free systems.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Growth",
    desc: "Scalable solutions for long-term business success.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Web Development",
    desc: "Building fast, responsive and scalable websites.",
  },
  {
    icon: <FaRocket />,
    title: "Performance Optimization",
    desc: "Speed improvements and Core Web Vitals tuning.",
  },
];

export default function Services() {
  return (
    <>
      <Navbar />

      <section className="services-hero">
        <p className="small">OUR SERVICES</p>

        <h1>Modern IT & Web Solutions</h1>

        <p className="desc">
          We build scalable digital solutions using HTML, CSS/Bootstrap,
          JavaScript, TypeScript, React, and Next.js for modern businesses.
        </p>

        <button className="cta-btn" onClick={() => window.scrollTo({ top: 500, behavior: "smooth" })}>View Details</button>
      </section>

      <section className="services-section">
        <h2>Technologies We Work With</h2>

        <div className="services-grid">
          {techServices.map((item, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button>View Details</button>
            </div>
          ))}
        </div>
      </section>

      <section className="services-section alt">
        <h2>Services We Are Working For</h2>

        <div className="services-grid">
          {workServices.map((item, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
