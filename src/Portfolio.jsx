import React, { useState } from "react";
import "./Portfolio.css";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import image from "./image.jpg";

const Portfolio = () => {
  const [showSocial, setShowSocial] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const projects = [
    { name: "AI Recipe Generator", link: "https://myrecipeproject.com", pending: true },
    { name: "Fruit Catcher Game", link: "https://fruit-catcher-akshad.netlify.app/", pending: false },
    { name: "Food Website API", link: "https://foodapi.com", pending: true }
  ];

  return (
    <div className="portfolio">
      {/* Profile Section */}
      <div className="profile-section">
        <div
          className="profile-pic-container"
          onClick={() => setShowAbout(true)}
        >
          <img src={image} alt="Profile" className="profile-pic" />
          <div className="hover-info">
            <h2>Akshad B</h2>
            <p>Web Developer & Aspiring Filmmaker</p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <button className="neon-btn" onClick={() => setShowSocial(true)}>
        Get to Me
      </button>
      <br />
      <button
        className="neon-btn"
        onClick={() => window.open("https://myresume.com", "_blank")}
      >
        View Resume
      </button>
      <br />
      <button className="neon-btn" onClick={() => setShowProjects(true)}>
        View Projects
      </button>

      {/* Social Links Modal */}
      {showSocial && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Connect with Me</h2>
            <div className="social-links">
              <a href="mailto:akshadb27.com" target="_blank" rel="noreferrer">
                <FaEnvelope size={28} />
              </a>
              <a href="https://www.linkedin.com/in/akshad-b-99a683325/" target="_blank" rel="noreferrer">
                <FaLinkedin size={28} />
              </a>
              <a href="https://x.com/akshad_b8655" target="_blank" rel="noreferrer">
                <FaXTwitter size={28} />
              </a>
              <a href="https://github.com/akshad2007" target="_blank" rel="noreferrer">
                <FaGithub size={28} />
              </a>
              <a href="https://leetcode.com/u/akshad204/" target="_blank" rel="noreferrer">
                <SiLeetcode size={28} />
              </a>
              <a href="https://instagram.com/_akshad_24_" target="_blank" rel="noreferrer">
                <FaInstagram size={28} />
              </a>
            </div>
            <button className="close-btn" onClick={() => setShowSocial(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Projects Modal */}
      {showProjects && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>My Projects</h2>
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.name}
                </a>
                {project.pending && <span className="pending-tag">Yet to be completed</span>}
              </div>
            ))}
            <button className="close-btn" onClick={() => setShowProjects(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* About Me Modal */}
      {showAbout && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>About Me</h2>
            <p>
              I am Akshad B, a passionate Web Developer and Aspiring Filmmaker, Script writer and a Cinephile.
              I love creating interactive websites and working on creative projects.
              My skills include HTML, CSS, JavaScript, React, and more.
            </p>
            <button className="close-btn" onClick={() => setShowAbout(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
