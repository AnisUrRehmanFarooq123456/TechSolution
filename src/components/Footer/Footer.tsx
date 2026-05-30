import Link from "next/link";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <h2>Tech<span>Solution</span></h2>
          <p>
            We provide modern IT solutions including web development,
            cloud services, and digital growth strategies.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <Link href={"#"}>Home</Link>
          <Link href={"/about"}>About</Link>
          <Link href={"/pages"}>Pages</Link>
          <Link href={"/services"}>Services</Link>
          <Link href={"/contact"}>Contact</Link>
        </div>

        <div className="footer-box">
          <h3>Services</h3>
          <Link href={"/pages/html"}>HTML</Link>
          <Link href={"/pages/css"}>CSS</Link>
          <Link href={"/pages/javascript"}>JavaScript</Link>
          <Link href={"/pages/typescript"}>TypeScript</Link>
          <Link href={"/pages/react"}>React</Link>
          <Link href={"/pages/next"}>Next</Link>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} TechSolution. All rights reserved.
      </div>
    </footer>
  );
}
export default Footer