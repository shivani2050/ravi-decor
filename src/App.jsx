import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects/>
        <Gallery />
         <WhyChooseUs />
<Testimonials />
<FAQ />
<Contact />
<Footer />

        <section id="projects" />
        <section id="gallery" />
        <section id="contact" />
      </main>
    </>
  );
}

export default App;