"use client";

import { useRef, useState } from "react";
import "./javascript.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
const pages = [
  {
    cards: [
      {
        topic: "Missing Variable Declaration",
        description: "Variables should be declared using let, const, or var.",
        issue: "Using undeclared variables can cause errors in strict mode.",
        solution: "Always declare variables before using them.",
        wrongCode: `name = "John";
console.log(name);`,

        correctCode: `let name = "John";
console.log(name);`,

        output: <p>John</p>,
      },

      {
        topic: "Using == Instead of ===",
        description:
          "The strict equality operator compares both value and type.",
        issue: "== may produce unexpected results due to type coercion.",
        solution: "Use === whenever possible.",
        wrongCode: `console.log(5 == "5");`,

        correctCode: `console.log(5 === "5");`,

        output: <p>false</p>,
      },

      {
        topic: "Missing Parentheses",
        description: "Functions must be called with parentheses.",
        issue: "Referencing a function without () does not execute it.",
        solution: "Add parentheses when calling functions.",
        wrongCode: `function greet() {
  return "Hello";
}

greet;`,

        correctCode: `function greet() {
  return "Hello";
}

greet();`,

        output: <p>Hello</p>,
      },

      {
        topic: "Undefined Variable",
        description: "Variables must be defined before use.",
        issue: "Accessing undefined variables throws an error.",
        solution: "Declare the variable first.",
        wrongCode: `console.log(age);`,

        correctCode: `let age = 20;
console.log(age);`,

        output: <p>20</p>,
      },

      {
        topic: "Missing Return Statement",
        description: "Functions should return values when needed.",
        issue: "Without return, functions return undefined.",
        solution: "Use the return keyword.",
        wrongCode: `function add(a, b) {
  a + b;
}`,

        correctCode: `function add(a, b) {
  return a + b;
}`,

        output: <p>5</p>,
      },
    ],
  },

  {
    pageTitle: "JavaScript Errors & Solutions",
    cards: [
      {
        topic: "Assignment Instead of Comparison",
        description: "Use comparison operators inside conditions.",
        issue: "Using = assigns a value instead of comparing it.",
        solution: "Use === or == for comparison.",
        wrongCode: `if (x = 5) {
  console.log("True");
}`,

        correctCode: `if (x === 5) {
  console.log("True");
}`,

        output: <p>True</p>,
      },

      {
        topic: "Incorrect Array Access",
        description: "Arrays use zero-based indexing.",
        issue: "Using an invalid index returns undefined.",
        solution: "Access valid array indexes.",
        wrongCode: `const colors = ["red", "blue"];
console.log(colors[2]);`,

        correctCode: `const colors = ["red", "blue"];
console.log(colors[1]);`,

        output: <p>blue</p>,
      },

      {
        topic: "Missing JSON Parsing",
        description: "JSON strings must be parsed before accessing properties.",
        issue: "Direct property access on JSON strings doesn't work.",
        solution: "Use JSON.parse().",
        wrongCode: `const data = '{"name":"Ali"}';
console.log(data.name);`,

        correctCode: `const data = '{"name":"Ali"}';
const obj = JSON.parse(data);
console.log(obj.name);`,

        output: <p>Ali</p>,
      },

      {
        topic: "Wrong Method Name",
        description: "JavaScript methods are case-sensitive.",
        issue: "Incorrect capitalization causes errors.",
        solution: "Use the correct method name.",
        wrongCode: `const text = "hello";
text.touppercase();`,

        correctCode: `const text = "hello";
text.toUpperCase();`,

        output: <p>HELLO</p>,
      },

      {
        topic: "Missing Await",
        description: "Async functions should await promises when needed.",
        issue: "Without await, a Promise object is returned.",
        solution: "Use await inside async functions.",
        wrongCode: `async function getData() {
  const result = fetch("/api");
  console.log(result);
}`,

        correctCode: `async function getData() {
  const result = await fetch("/api");
  console.log(result);
}`,

        output: <p>Fetched Data</p>,
      },
    ],
  },
];
const JavaScriptPage = () => {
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
            <span className="heroHtml-badge">JavaScript Problem Solver</span>

            <h1>
              Fix Common <span>JavaScript</span> Errors
            </h1>

            <p>
              Explore real-world JavaScript scenarios where styling issues occur
              due to incorrect logic, DOM manipulation, or dynamic class
              handling. Understand why styles may not apply as expected when
              controlling elements with JavaScript, and learn how to fix them
              properly. Each example includes problematic code, corrected
              version, and expected output to help you debug styling issues
              efficiently and improve your ability to combine JavaScript with
              CSS in real projects.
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
                <span>JavaScript Problems</span>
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
              src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
              alt="JavaScript Learning"
            />
          </div>
        </div>
      </div>
      <div className="page-info" ref={moveRef}>
        <h1 className="main">JavaScript Fundamentals</h1>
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
export default JavaScriptPage;
