import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Front-End Developer who loves turning creative ideas into fast,
              responsive, and user-friendly web experiences. I focus on writing clean code
              and crafting beautiful interfaces that feel smooth and intuitive.
              <br />
              <br />
              I’m skilled in
              <i>
                <b className="purple">
                  {" "}
                  JavaScript, TypeScript, React.js, Next.js, and Tailwind CSS{" "}
                </b>
              </i>
              and I enjoy working closely with APIs and modern front-end tools.
              <br />
              <br />
              I also have a solid understanding of backend development, especially with
              <i>
                <b className="purple">
                  {" "}
                  C# and SQL Server{" "}
                </b>
              </i>
              which helps me build more integrated and scalable web features.
              <br />
              <br />
              My main interests include building
              <i>
                <b className="purple">
                  {" "}
                  Web Applications and UI/UX-focused products{" "}
                </b>
              </i>
              that improve performance, accessibility, and user engagement.
              <br />
              <br />
              Whenever possible, I create projects that showcase animation,
              interactive design, and best practices to deliver an engaging user experience.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
