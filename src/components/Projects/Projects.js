import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";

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
          <Col md={8} style={{ textAlign: "center", color: "white" }}>
            <h2 style={{ fontSize: "2em", marginTop: "50px" }}>
              🚧 Coming Soon 🚧
            </h2>
            <p style={{ marginTop: "20px", fontSize: "1.2em" }}>
              I’m currently working on some exciting projects. Stay tuned!
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
