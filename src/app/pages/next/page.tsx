"use client";

import { useRef, useState } from "react";
import "./next.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
type Card = {
  topic: string;
  description: string;
  issue: string;
  solution: string;
  wrongCode: string;
  correctCode: string;
  output: ReactNode;
};

type Page = {
  pageTitle?: string;
  cards: Card[];
};

const pages: Page[] = [
  {
    cards: [
      {
        topic: "Missing Type for State",
        description: "useState should have a defined type in TypeScript.",
        issue: "State is implicitly typed as 'any'.",
        solution: "Always define a type for state.",
        wrongCode: `const [count, setCount] = useState();`,
        correctCode: `const [count, setCount] = useState<number>(0);`,
        output: <p>0</p>,
      },
      {
        topic: "Props Without Interface",
        description: "Props should be strongly typed using interfaces.",
        issue: "Missing prop types leads to unsafe code.",
        solution: "Define an interface for props.",
        wrongCode: `function Child(props) {
  return <p>{props.name}</p>;
}`,
        correctCode: `interface Props {
  name: string;
}

function Child({ name }: Props) {
  return <p>{name}</p>;
}`,
        output: <p>Ali</p>,
      },
      {
        topic: "Incorrect Event Type",
        description: "Events in TypeScript need proper typing.",
        issue: "Event parameter is implicitly 'any'.",
        solution: "Use React event types.",
        wrongCode: `function handleClick(e) {
  console.log(e.target);
}`,
        correctCode: `function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
  console.log(e.target);
}`,
        output: <button>Click</button>,
      },
      {
        topic: "Missing Return Type",
        description: "Functions should define return types in TS.",
        issue: "Return type is inferred and may cause issues.",
        solution: "Explicitly define return type.",
        wrongCode: `function add(a, b) {
  return a + b;
}`,
        correctCode: `function add(a: number, b: number): number {
  return a + b;
}`,
        output: <p>5</p>,
      },
      {
        topic: "Incorrect useState Type with Objects",
        description: "Objects in state need proper typing.",
        issue: "State object has implicit 'any' type.",
        solution: "Define interface for object state.",
        wrongCode: `const [user, setUser] = useState({});`,
        correctCode: `interface User {
  name: string;
  age: number;
}

const [user, setUser] = useState<User>({
  name: "",
  age: 0,
});`,
        output: <p>User Defined</p>,
      },
    ],
  },

  {
    pageTitle: "TypeScript Errors & Solutions in React",
    cards: [
      {
        topic: "Missing Type for useRef",
        description: "useRef requires a type for DOM elements.",
        issue: "Ref is implicitly 'any'.",
        solution: "Specify HTML element type.",
        wrongCode: `const inputRef = useRef();`,
        correctCode: `const inputRef = useRef<HTMLInputElement>(null);`,
        output: <input placeholder="Typed Ref" />,
      },
      {
        topic: "Incorrect Props Destructuring Type",
        description: "Props must be typed before destructuring.",
        issue: "Destructured props lose type safety.",
        solution: "Type props explicitly.",
        wrongCode: `function Card({ title }) {
  return <h1>{title}</h1>;
}`,
        correctCode: `interface Props {
  title: string;
}

function Card({ title }: Props) {
  return <h1>{title}</h1>;
}`,
        output: <h1>Title</h1>,
      },
      {
        topic: "Missing Type in useEffect Dependency",
        description: "TypeScript ensures dependency correctness.",
        issue: "Dependency values are not typed safely.",
        solution: "Ensure proper typing for dependencies.",
        wrongCode: `useEffect(() => {
  console.log(count);
}, [count]);`,
        correctCode: `const [count, setCount] = useState<number>(0);

useEffect(() => {
  console.log(count);
}, [count]);`,
        output: <p>Effect with Typed State</p>,
      },
      {
        topic: "Incorrect Array Type",
        description: "Arrays must have explicit type definitions.",
        issue: "Array becomes 'any[]' implicitly.",
        solution: "Define array type.",
        wrongCode: `const items = [];`,
        correctCode: `const items: string[] = ["React", "TS"];`,
        output: <p>React, TS</p>,
      },
      {
        topic: "Missing Generic in fetch Response",
        description: "API responses should be typed.",
        issue: "Response data is unsafe.",
        solution: "Use generics for fetch results.",
        wrongCode: `fetch("/api").then(res => res.json());`,
        correctCode: `interface Data {
  name: string;
}

fetch("/api")
  .then((res: Response) => res.json() as Promise<Data>)
  .then((data) => console.log(data.name));`,
        output: <p>Typed API Data</p>,
      },
    ],
  },
];
const NextPage = () => {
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
            <span className="heroHtml-badge">Next Problem Solver</span>

            <h1>
              Fix Common <span>Next</span> Errors
            </h1>

            <p>
              Explore real-world **Next.js + TypeScript** scenarios where issues
              occur due to incorrect types, missing interfaces, or unsafe
              handling of props, state, and data fetching in applications using
              the App Router or Pages Router. Understand why type errors happen
              during development or build time when types are not properly
              defined, especially across server and client components. Learn how
              to fix them using strong TypeScript practices. Each example
              includes problematic code, the corrected version, and the expected
              output to help you debug efficiently and build reliable Next.js
              applications.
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
                <span>Next Problems</span>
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
              src="https://unpkg.com/simple-icons@16.21.0/icons/nextdotjs.svg"
              alt="Next Learning"
            />
          </div>
        </div>
      </div>
      <div className="page-info" ref={moveRef}>
        <h1 className="main">Next Fundamentals</h1>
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
export default NextPage;
