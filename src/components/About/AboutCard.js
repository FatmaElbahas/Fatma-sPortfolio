import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Fatma Elbahas</span> from
            <span className="purple"> Cairo, Egypt</span>.
            <br />
            I’m a <span className="purple">Frontend React Developer</span> passionate about crafting
            interactive, fast, and visually appealing web experiences.
            <br />
            I build modern UI solutions using
            <span className="purple"> React.js, JavaScript, Tailwind CSS, Bootstrap, and REST APIs</span>.
            <br />
            I also have knowledge in back-end technologies like
            <span className="purple"> .NET, C#, SQL Server, and MVC </span>
            which helps me understand the full development lifecycle.
            <br />
            <br />
            Outside of coding, I love staying curious and inspired through:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Exploring new technologies and UI trends 💡
            </li>
            <li className="about-activity">
              <ImPointRight /> Learning and improving every single day 🚀
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and discovering new ideas ✨
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Great design meets great code."
          </p>
          <footer className="blockquote-footer">Fatma</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
