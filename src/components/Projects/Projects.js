import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/Screenshot (21).png";
import emotion from "../../Assets/Projects/Screenshot (24).png";
import editor from "../../Assets/Projects/Screenshot (22).png";
import chatify from "../../Assets/Projects/Screenshot (23).png";
import bitsOfCode from "../../Assets/Projects/Screenshot (19).png";
import resturant from "../../Assets/Projects/Screenshot (19).png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="E-commerce-xbeat"
              description="Built a responsive e-commerce website for mobile accessories using React. Showcased products like headphones, chargers, and cases with dynamic layouts and smooth navigation using Swiper.js. Focused on performance, responsiveness, and ease of use."
              ghLink="https://github.com/FatmaElbahas/xbeats"
              demoLink="https://xbeats-alpha.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Restaurant-Yummy"
              description="Developed a modern and responsive website for a restaurant using React. Showcases menu items with appealing visuals and smooth navigation. Designed to enhance user experience and make online browsing and ordering simple and intuitive."
              ghLink="https://github.com/FatmaElbahas/Yummy-React"
              demoLink="https://fatmaelbahas.github.io/YUMMY1/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Medical Center Website"
              description="Designed and developed a responsive medical center website from Figma UI designs, showcasing doctors, services, and medical equipment while optimizing performance and usability. Utilized React for development, applied responsive design techniques, implemented state management, and integrated external APIs for enhanced functionality"
              // ghLink="https://github.com/soumyajit4419/Editor.io"
              demoLink="https://ghym-medical.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="E-commerce-Frech Cart"
              description="Developed a responsive e-commerce website for clothing using React. Integrated Swiper.js for smooth and interactive product carousels. Focused on creating a user-friendly shopping experience with clean UI. Ensured performance and scalability across devices."
              ghLink="https://github.com/FatmaElbahas/E-commerse"
              demoLink="https://e-commerse-virid.vercel.app/"
            />
          </Col>

          
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Property landing page"
              description="This property landing page — handcrafted with HTML, CSS, and JavaScript — presents real estate listings in a clean, responsive layout. It features an eye-catching hero, image gallery, property cards, quick search and filter, and an easy contact/lead form to drive enquiries and bookings."
              ghLink="https://fatmaelbahas.github.io/Property-Land-Page/"
              demoLink="https://fatmaelbahas.github.io/-land-page/"    
            />
          </Col>

          {/* <Col md={4} className="project-card">
            <ProjectCard
              imgPath={resturant}
              isBlog={false}
              title="Property landing page"
              description="This restaurant landing page — developed using clean HTML, CSS, and JavaScript — highlights the brand identity, menu items, chef specials, and dining experience with a modern responsive layout. It includes hero banners, food galleries, customer reviews, and clear CTAs for table reservations or online orders."
              ghLink="https://github.com/FatmaElbahas/Resturant-"
              demoLink=""
            />
          </Col> */}

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
