"use client";

import { useRef, useState } from "react";
import "./html.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar/Navbar";
import Footer from "@/src/components/Footer/Footer";
const pages = [
  {
    cards: [
      {
        topic: "HTML Document Structure",
        description:
          "Every webpage should begin with a proper HTML document structure.",
        issue:
          "Missing DOCTYPE can cause browsers to render pages incorrectly.",
        solution: "Always start your document with <!DOCTYPE html>.",
        wrongCode: `<html>
<head>
<title>My Page</title>
</head>`,

        correctCode: `<!DOCTYPE html>
<html>
<head>
<title>My Page</title>
</head>
<body>
Content
</body>
</html>`,

        output: (
          <div>
            <strong>Basic HTML Structure</strong>
          </div>
        ),
      },

      {
        topic: "HTML Headings",
        description: "Headings define the hierarchy of your content.",
        issue: "Using h7 is invalid because HTML supports only h1 to h6.",
        solution: "Use h1-h6 tags according to importance.",
        wrongCode: `<h7>Main Title</h7>`,

        correctCode: `<h1>Main Title</h1>`,

        output: <h1>Main Title</h1>,
      },

      {
        topic: "HTML Paragraph",
        description: "Paragraph tags are used to display text content.",
        issue: "Writing plain text without paragraph tags reduces semantics.",
        solution: "Wrap content inside p tags.",
        wrongCode: `This is a paragraph`,

        correctCode: `<p>This is a paragraph</p>`,

        output: <p>This is a paragraph</p>,
      },

      {
        topic: "HTML Links",
        description: "Links connect users to other pages and resources.",
        issue: "Missing href attribute makes links unusable.",
        solution: "Always provide an href value.",
        wrongCode: `<a>Visit Site</a>`,

        correctCode: `<a href="#">Visit Site</a>`,

        output: <a href="#">Visit Site</a>,
      },

      {
        topic: "HTML Images",
        description: "Images add visual content to webpages.",
        issue: "Missing alt attribute affects accessibility.",
        solution: "Always provide meaningful alt text.",
        wrongCode: `<img src="photo.jpg">`,

        correctCode: `<img src="photo.jpg" alt="Photo">`,

        output: <img src="https://via.placeholder.com/250x120" alt="Example" />,
      },
    ],
  },

  {
    pageTitle: "HTML Errors & Solutions",
    cards: [
      {
        topic: "Unclosed Paragraph",
        description: "Paragraphs should always be properly closed.",
        issue: "Unclosed tags can break page layout.",
        solution: "Always use closing tags.",
        wrongCode: `<p>Hello World`,

        correctCode: `<p>Hello World</p>`,

        output: <p>Hello World</p>,
      },

      {
        topic: "Broken Image Path",
        description: "Image paths must point to existing files.",
        issue: "Incorrect paths cause broken images.",
        solution: "Verify file location and spelling.",
        wrongCode: `<img src="wrong.jpg">`,

        correctCode: `<img src="/images/photo.jpg">`,

        output: <img src="https://via.placeholder.com/220x100" alt="Working" />,
      },
      {
        topic: "Incorrect Nesting",
        description: "HTML elements must be nested correctly.",
        issue: "Incorrect nesting creates invalid markup.",
        solution: "Close inner elements before outer elements.",
        wrongCode: `<p><div>Hello</p></div>`,

        correctCode: `<div><p>Hello</p></div>`,

        output: (
          <div>
            <p>Hello</p>
          </div>
        ),
      },

      {
        topic: "Missing Quotes",
        description: "Attributes should always use quotation marks.",
        issue: "Missing quotes may cause parsing issues.",
        solution: "Wrap attribute values in quotes.",
        wrongCode: `<a href=#>`,

        correctCode: `<a href="#">Link</a>`,

        output: <a href="#">Link</a>,
      },

      {
        topic: "Missing Viewport",
        description: "Responsive websites need a viewport meta tag.",
        issue: "Mobile layouts may appear zoomed out.",
        solution: "Add the viewport meta tag.",
        wrongCode: `<head></head>`,

        correctCode: `<meta name="viewport"
content="width=device-width, initial-scale=1.0">`,

        output: <div>Responsive Website Ready</div>,
      },
    ],
  },
];

const HtmlPage = () => {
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
            <span className="heroHtml-badge">HTML Problem Solver</span>

            <h1>
              Fix Common <span>HTML</span> Errors
            </h1>

            <p>
              Facing HTML issues? Explore real-world HTML problems, understand
              why they happen, and discover the correct solutions. Each example
              includes the incorrect code, the fixed version, and the expected
              output to help you solve problems quickly and improve your HTML
              skills.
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
                <span>HTML Problems</span>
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
              src="https://cdn-icons-png.flaticon.com/512/732/732212.png"
              alt="HTML Learning"
            />
          </div>
        </div>
      </div>
      <div className="page-info" ref={moveRef}>
        <h1 className="main">HTML Fundamentals</h1>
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
export default HtmlPage;
