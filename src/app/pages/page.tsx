"use client";

import "./pages.css";
import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
import { useRouter } from "next/navigation";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
} from "react-icons/fa";

import { SiTypescript, SiNextdotjs } from "react-icons/si";

export default function Pages() {
  const router = useRouter();

  const services = [
    {
      icon: <FaHtml5 />,
      title: "HTML",
      route: "/pages/html",
      desc: "Structure of modern web pages.",
    },
    {
      icon: <FaCss3Alt />,
      title: "CSS",
      route: "/pages/css",
      desc: "Design and responsive layouts.",
    },
    {
      icon: <FaJs />,
      title: "JavaScript",
      route: "/pages/javascript",
      desc: "Dynamic web functionality.",
    },
    {
      icon: <FaReact />,
      title: "React",
      route: "/pages/react",
      desc: "Component-based UI development.",
    },
    {
      icon: <SiTypescript />,
      title: "TypeScript",
      route: "/pages/typescript",
      desc: "Strongly typed JavaScript.",
    },
    {
      icon: <SiNextdotjs />,
      title: "Next.js",
      route: "/pages/next",
      desc: "Full-stack React framework.",
    },
  ];

  return (
    <>
      <Navbar />
      <section className="services">
        {services.map((item, index) => (
          <div
            key={index}
            className="service-row"
            onClick={() => router.push(item.route)}
          >
            <div className="icon">{item.icon}</div>

            <div className="content">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                router.push(item.route);
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
}