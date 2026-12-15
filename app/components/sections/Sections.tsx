import Navbar from "../navbar/navbar";
import ScrollLine from "../ScrollLine";
import Home from "./Home";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";
import CaseStudy from "./CaseStudy";

const Sections = () => {
    return (
        <>
            <Navbar />
            <div className="relative bg-ciberbackdark">
                <ScrollLine />
                <Home />
                <About />
                <Experience />
                <CaseStudy />
                <Projects />
                <Skills />
                <Contact />
            </div>
        </>
    );
};
export default Sections;
