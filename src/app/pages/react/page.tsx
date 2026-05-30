"use client";

import { useRef, useState } from "react";
import "./react.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
const pages = [
  {
    cards: [
      {
        topic: "Using Class Instead of className",
        description:
          "In JSX, HTML attributes follow camelCase naming conventions.",
        issue: "Using 'class' instead of 'className' causes errors in React.",
        solution: "Always use className in JSX.",
        wrongCode: `<div class="box">Hello</div>`,

        correctCode: `<div className="box">Hello</div>`,

        output: <div className="box">Hello</div>,
      },

      {
        topic: "Missing Key in List Rendering",
        description: "Keys help React identify list items efficiently.",
        issue: "Missing key prop can cause rendering issues.",
        solution: "Always add a unique key when mapping lists.",
        wrongCode: `items.map(item => <li>{item}</li>)`,

        correctCode: `items.map(item => <li key={item.id}>{item}</li>)`,

        output: (
          <ul>
            <li key="1">Item 1</li>
          </ul>
        ),
      },

      {
        topic: "Using useState Incorrectly",
        description: "State must be updated using the setter function.",
        issue: "Direct state mutation does not trigger re-render.",
        solution: "Use setState function returned by useState.",
        wrongCode: `count = count + 1;`,

        correctCode: `setCount(count + 1);`,

        output: <p>Updated Count</p>,
      },

      {
        topic: "Missing useEffect Dependency",
        description: "useEffect dependencies control when it runs.",
        issue: "Missing dependency array can cause infinite loops.",
        solution: "Always specify dependency array correctly.",
        wrongCode: `useEffect(() => {
  console.log("Run");
});`,

        correctCode: `useEffect(() => {
  console.log("Run");
}, []);`,

        output: <p>Effect Runs Once</p>,
      },

      {
        topic: "Invalid JSX Return",
        description: "React components must return a single parent element.",
        issue: "Multiple sibling elements without a wrapper cause errors.",
        solution: "Wrap elements in a div or React Fragment.",
        wrongCode: `return (
  <h1>Hello</h1>
  <p>World</p>
);`,

        correctCode: `return (
  <>
    <h1>Hello</h1>
    <p>World</p>
  </>
);`,

        output: (
          <>
            <h1>Hello</h1>
            <p>World</p>
          </>
        ),
      },
    ],
  },

  {
    pageTitle: "React Errors & Solutions",
    cards: [
      {
        topic: "Props Not Passed Correctly",
        description: "Props are used to pass data between components.",
        issue: "Missing props leads to undefined values.",
        solution: "Ensure props are passed correctly.",
        wrongCode: `<Child />`,

        correctCode: `<Child name="Ali" />`,

        output: <p>Ali</p>,
      },

      {
        topic: "Wrong Event Handler Syntax",
        description: "React uses camelCase for events.",
        issue: "onClick must be a function reference.",
        solution: "Use correct event handler syntax.",
        wrongCode: `<button onclick="handleClick()">Click</button>`,

        correctCode: `<button onClick={handleClick}>Click</button>`,

        output: <button onClick={() => alert("Clicked")}>Click</button>,
      },

      {
        topic: "State Not Updating Immediately",
        description: "State updates in React are asynchronous.",
        issue: "Logging state right after setState shows old value.",
        solution: "Use useEffect to track updates.",
        wrongCode: `setCount(count + 1);
console.log(count);`,

        correctCode: `setCount(prev => prev + 1);`,

        output: <p>Updated safely</p>,
      },

      {
        topic: "Missing Import in Component",
        description: "React components and hooks must be imported.",
        issue: "Using hooks without import causes errors.",
        solution: "Always import required hooks.",
        wrongCode: `useState(0);`,

        correctCode: `import { useState } from "react";
const [count, setCount] = useState(0);`,

        output: <p>Hook Initialized</p>,
      },

      {
        topic: "Incorrect Component Naming",
        description: "React components must start with a capital letter.",
        issue: "Lowercase names are treated as HTML tags.",
        solution: "Use PascalCase for components.",
        wrongCode: `function header() {
  return <h1>Hello</h1>;
}`,

        correctCode: `function Header() {
  return <h1>Hello</h1>;
}`,

        output: <h1>Hello</h1>,
      },
    ],
  },
];
const ReactPage = () => {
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
      <Navbar/>
      <div className="heroHtml">
        <div className="heroHtml-content">
          <div className="heroHtml-text">
            <span className="heroHtml-badge">React Problem Solver</span>

            <h1>
              Fix Common <span>React</span> Errors
            </h1>

            <p>
              Explore real-world React scenarios where styling issues occur due
              to incorrect state handling, improper props, or dynamic class
              management. Understand why styles may not render as expected
              during re-renders, and learn the correct ways to fix them. Each
              example includes the problematic JSX code, the corrected version,
              and the expected output to help you debug styling issues
              efficiently and improve your ability to combine React with CSS in
              real projects.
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
                <span>React Problems</span>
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
              src="https://cdn-icons-png.flaticon.com/512/1126/1126012.png"
              alt="React Learning"
            />
          </div>
        </div>
      </div>
      <div className="page-info" ref={moveRef}>
        <h1 className="main">React Fundamentals</h1>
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
      <Footer/>
    </div>
  );
};
export default ReactPage;
