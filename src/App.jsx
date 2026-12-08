
import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Programs from "./sections/Programs";
import Trainers from "./sections/Trainers";

import Membership from "./components/Membership";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./sections/Gallery";
import Location from "./components/Location";
import BMICalculator from "./components/BMICalculator";

function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <About />
      <Programs />
      <Trainers />
      <Membership />
      <Gallery />
      <BMICalculator />
      <Location />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
