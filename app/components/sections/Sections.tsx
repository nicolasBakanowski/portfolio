import Navbar from "../navbar/navbar";
import Home from "./Home";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";

const Sections = () => {
    return (
        <>
            <Navbar />
            <Home />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
        </>
    );
};
export default Sections;
