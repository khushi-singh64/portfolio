import "./App.css";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Hobby from "./components/Hobby";
import Contact from "./components/Contact";
import khushiImg from "./assets/khushi.jpg";

function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          
          <li><a href="#projects">Projects</a></li>
          <li><a href="#hobby">Hobby</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <p className="hello">Hello,</p>
          <h1>
            I’m <span>Khushi Vijay Singh</span>
            <br />
            B.Tech Student
          </h1>
          <p className="desc">
            I am a B.Tech student with a passion for learning web development,
            programming, and building creative projects.
          </p>
          <button className="hire-btn">Hire Me</button>
        </div>

        <div className="hero-image">
          <img
            src={khushiImg}
            alt="profile"
          />
        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Hobby />
       <Contact />
    </div>
  );
}

export default App;