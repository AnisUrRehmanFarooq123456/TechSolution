"use client";

import { useRef, useState } from "react";
import "./css.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
const pages = [
  {
    cards: [
      {
        topic: "CSS Syntax",
        description:
          "CSS rules must follow the correct selector-property-value syntax.",
        issue: "Missing curly braces makes the CSS invalid.",
        solution: "Always wrap properties inside curly braces.",
        wrongCode: `p
color: blue;`,

        correctCode: `p {
  color: blue;
}`,

        output: <p style={{ color: "blue" }}>This text is blue</p>,
      },

      {
        topic: "Missing Semicolon",
        description: "Each CSS property should end with a semicolon.",
        issue: "Missing semicolons can prevent subsequent styles from working.",
        solution: "Terminate every declaration with a semicolon.",
        wrongCode: `p {
  color: red
  font-size: 20px;
}`,

        correctCode: `p {
  color: red;
  font-size: 20px;
}`,

        output: <p style={{ color: "red", fontSize: "20px" }}>Styled Text</p>,
      },

      {
        topic: "Invalid Property Name",
        description: "CSS properties must use valid names.",
        issue: "Using unknown properties has no effect.",
        solution: "Use valid CSS properties.",
        wrongCode: `p {
  colours: blue;
}`,

        correctCode: `p {
  color: blue;
}`,

        output: <p style={{ color: "blue" }}>Blue Text</p>,
      },

      {
        topic: "Missing Units",
        description: "Many CSS properties require units like px, rem, or %.",
        issue: "Values without units may be ignored.",
        solution: "Always specify the required unit.",
        wrongCode: `p {
  font-size: 20;
}`,

        correctCode: `p {
  font-size: 20px;
}`,

        output: <p style={{ fontSize: "20px" }}>Large Text</p>,
      },

      {
        topic: "Text Color",
        description: "The color property changes text color.",
        issue: "Using an invalid color value prevents styling.",
        solution: "Use valid color names, hex, rgb, or hsl values.",
        wrongCode: `p {
  color: bluish;
}`,

        correctCode: `p {
  color: blue;
}`,

        output: <p style={{ color: "blue" }}>Blue Text</p>,
      },
    ],
  },

  {
    pageTitle: "CSS Errors & Solutions",
    cards: [
      {
        topic: "Incorrect Selector",
        description: "Selectors target HTML elements for styling.",
        issue: "Missing the dot when targeting a class selector.",
        solution: "Use a dot (.) before class names.",
        wrongCode: `button {
  background: green;
}`,

        correctCode: `.button {
  background: green;
}`,

        output: (
          <button
            style={{
              background: "green",
              color: "white",
              border: "none",
              padding: "10px 20px",
            }}
          >
            Button
          </button>
        ),
      },

      {
        topic: "Missing Display Flex",
        description: "Flexbox properties only work on flex containers.",
        issue: "justify-content has no effect without display:flex.",
        solution: "Add display:flex first.",
        wrongCode: `.container {
  justify-content: center;
}`,

        correctCode: `.container {
  display: flex;
  justify-content: center;
}`,

        output: (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            Centered Content
          </div>
        ),
      },

      {
        topic: "Invalid Width Value",
        description: "Width values must include valid units.",
        issue: "Width without units is ignored.",
        solution: "Use px, %, rem, etc.",
        wrongCode: `div {
  width: 300;
}`,

        correctCode: `div {
  width: 300px;
}`,

        output: (
          <div
            style={{
              width: "300px",
              background: "#ddd",
              padding: "10px",
            }}
          >
            300px Wide Box
          </div>
        ),
      },

      {
        topic: "Wrong Background Property",
        description: "Background colors should use valid values.",
        issue: "Invalid color names won't render.",
        solution: "Use supported color values.",
        wrongCode: `div {
  background-color: skybluee;
}`,

        correctCode: `div {
  background-color: skyblue;
}`,

        output: (
          <div
            style={{
              backgroundColor: "skyblue",
              padding: "15px",
            }}
          >
            Background Applied
          </div>
        ),
      },

      {
        topic: "Position Without Coordinates",
        description:
          "Positioned elements often require top, left, right, or bottom.",
        issue: "position:absolute alone may not place the element correctly.",
        solution: "Provide coordinates when needed.",
        wrongCode: `.box {
  position: absolute;
}`,

        correctCode: `.box {
  position: absolute;
  top: 20px;
  left: 20px;
}`,

        output: (
          <div
            style={{
              position: "relative",
              height: "80px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "20px",
                left: "20px",
                background: "orange",
                padding: "5px 10px",
              }}
            >
              Positioned Box
            </div>
          </div>
        ),
      },
    ],
  },
];

const CssPage = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const moveRef = useRef<HTMLDivElement>(null);
  const currentPage = pages[pageIndex];
  const currentCard = currentPage.cards[cardIndex];
  const router = useRouter();
  const nextCard = () => {
    if (cardIndex < currentPage.cards.length - 1) {
      setCardIndex(cardIndex + 1);
    }
  };

  const prevCard = () => {
    if (cardIndex > 0) {
      setCardIndex(cardIndex - 1);
    }
  };

  return (
    <div className="html-page">
      <Navbar />
      <div className="heroHtml">
        <div className="heroHtml-content">
          <div className="heroHtml-text">
            <span className="heroHtml-badge">CSS Problem Solver</span>

            <h1>
              Fix Common <span>CSS</span> Errors
            </h1>

            <p>
              Facing CSS issues? Explore real-world CSS problems, understand why
              styles may not work as expected, and learn the correct solutions.
              Each example includes the incorrect code, the fixed version, and
              the expected output to help you troubleshoot styling errors faster
              and strengthen your CSS skills with practical examples.
            </p>

            <div className="heroHtml-buttons">
              <button
                className="primary-btn"
                onClick={() =>
                  moveRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
              >
                Show Examples
              </button>

              <button
                className="secondary-btn"
                onClick={() => router.push("/")}
              >
                ← Back
              </button>
            </div>

            <div className="heroHtml-stats">
              <div>
                <h3>5+</h3>
                <span>CSS Problems</span>
              </div>

              <div>
                <h3>5+</h3>
                <span>Solutions</span>
              </div>

              <div>
                <h3>100%</h3>
                <span>Working Examples</span>
              </div>
            </div>
          </div>

          <div className="heroHtml-image">
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732190.png"
              alt="CSS Learning"
            />
          </div>
        </div>
      </div>
      <div className="page-info" ref={moveRef}>
        <h1 className="main">CSS Fundamentals</h1>
        <h2>{currentPage.pageTitle}</h2>

        <span>
          Page {pageIndex + 1} / {pages.length}
        </span>
      </div>{" "}
      <div className="topic-card">
        <div className="left-side">
          <h3>{currentCard.topic}</h3>

          <div className="info-box">
            <h4>About</h4>
            <p>{currentCard.description}</p>
          </div>

          <div className="info-box error">
            <h4>Issue</h4>
            <p>{currentCard.issue}</p>
          </div>

          <div className="info-box solution">
            <h4>Solution</h4>
            <p>{currentCard.solution}</p>
          </div>
        </div>

        <div className="right-side">
          <div className="code-section">
            <h4>❌ Wrong Code</h4>

            <pre>
              <code>{currentCard.wrongCode}</code>
            </pre>
          </div>

          <div className="code-section">
            <h4>✅ Correct Code</h4>

            <pre>
              <code>{currentCard.correctCode}</code>
            </pre>
          </div>

          <div className="output-box">
            <h4>Output</h4>

            <div className="preview">{currentCard.output}</div>
          </div>
        </div>
      </div>
      <div className="card-nav">
        <button onClick={prevCard} disabled={cardIndex === 0}>
          Previous Card
        </button>

        <span>
          Card {cardIndex + 1} / {currentPage.cards.length}
        </span>

        <button
          onClick={nextCard}
          disabled={cardIndex === currentPage.cards.length - 1}
        >
          Next Card
        </button>
      </div>
      <div className="end-btn">
        <Link href={"/contact"}>
          <button className="contact-btn">Contact</button>
        </Link>
        <button className="back-btn" onClick={() => router.push("/")}>
          ← Back
        </button>
      </div>
      <Footer />
    </div>
  );
};
export default CssPage;
