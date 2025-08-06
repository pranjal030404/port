import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Snake from "../../Assets/Projects/snake.png";
import leetcode from "../../Assets/Projects/leetcd.png";
import RPS from "../../Assets/Projects/rps .png";
import YoutubeClone from "../../Assets/Projects/yt.jpg";
import algo from "../../Assets/Projects/algo.png";
import lms from "../../Assets/Projects/lib.png";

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
              imgPath={YoutubeClone}
              isBlog={false}
              title="Youtube-Clone"
              description="In this project. I have created a responsive and user friendly interface using Tailwind CSS 
 📑Utilized React.js to create a dynamic and interactive video streaming platform
Integrated RapidAPI to fetch and display video data, simulating a real-world YouTube experience 📈
Implemented features such as video playback, search functionality, and user authentication."
              ghLink="https://github.com/pranjal030404/Youtube-Clone-"
              demoLink="https://youtubeclone.versel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={lms}
              isBlog={false}
              title="Library-Management-System"
              description="This project streamlines the process of managing library resources, allowing users to easily add, update, and search for books. 📈The intuitive graphical user interface enhances user experience, making it accessible for both librarians and patrons. Key features include user authentication, book categorization, and a search function, all aimed at improving the efficiency of library operations 📚."
              ghLink="https://github.com/pranjal030404/Library-Management-System"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leetcode}
              isBlog={false}
              title="Leetcode-doocs"
              description="This project contains solutions for problems from LeetCode, Coding Interviews (2nd Edition), Coding Interviews (Special Edition), Cracking the Coding Interview (6th Edition), etc. All solutions are implemented in multiple programming languages, including but not limited to: Java, Python, C++, Go, TypeScript, Rust.."
              ghLink="https://github.com/pranjal030404/leetcode.doocs"
              demoLink="https://leetcode.doocs.org/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={algo}
              isBlog={false}
              title="Algorithm"
              description="Open source resource for learning algorithms and their implementation in any programming language."
              ghLink="https://github.com/pranjal030404/website-algorithms"
              demoLink="https://the-algorithms.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={RPS}
              isBlog={false}
              title="Pock Paper sissor"
              description="a GUI-based Rock-Paper-Scissors game developed using Python and Tkinter! This classic game is a fun way to explore GUI programming, event handling, and logic building in Python. 💡🖥️"
              ghLink="https://github.com/pranjal030404/RPS-game"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Snake}
              isBlog={false}
              title="Same-Game"
              description="Snake Game 🐍: A game which is developed on vintage snake Game theme , A Game in which I have created a Snake which eat randomly generated food and when the snake eat's the food the snake increases his size one 1 pixel and whenever it eat food it increase , so the food appears randomly everytime so the game is always unpredictable and funny to play ▶️ "
              ghLink="https://github.com/pranjal030404/Snake-Game-using-turtle"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
