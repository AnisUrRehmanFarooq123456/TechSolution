import React from "react";
import "./about.css";

import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="aboutPage">
        <section className="aboutHero">
          <div className="heroOverlay" />

          <div className="heroContent">
            <h1>About Our Platform</h1>
            <p>
              We help developers debug faster, write cleaner code, and build
              modern UI components with ease.
            </p>

            <Link href={"/contact"}>
              <button className="heroBtn">Get Started</button>
            </Link>
          </div>
        </section>

        <section className="featuresSection">
          <h2>What We Do</h2>

          <div className="featureGrid">
            <div className="featureCard">
              <h3>🐞 Debugging Support</h3>
              <p>
                We identify and fix errors in your code quickly so you can stay
                productive.
              </p>
            </div>

            <div className="featureCard">
              <h3>💻 Code Writing</h3>
              <p>
                Clean, optimized and scalable code tailored to your project
                needs.
              </p>
            </div>

            <div className="featureCard">
              <h3>🧩 UI Components</h3>
              <p>
                Ready-to-use modern components to speed up frontend development.
              </p>
            </div>
          </div>
        </section>

        <section className="missionSection">
          <div className="missionBox">
            <h2>Our Mission</h2>
            <p>
              Our mission is to remove technical barriers and empower developers
              to build high-quality software faster and smarter.
            </p>
          </div>
        </section>

        <section className="ctaSection">
          <h2>Let’s Build Something Great Together</h2>
          <p>Start solving your development challenges today.</p>

          <Link href={"/contact"}>
            <button className="ctaBtn">Contact Us</button>
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
