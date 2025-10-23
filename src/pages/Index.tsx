import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Startups from "@/components/Startups";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen font-['Inter']">
      <Navigation />
      <Hero />
      <Experience />
      <Certificates />
      <Research />
      <Projects />
      <Startups />
      <Blog />
      <Footer />
    </div>
  );
};

export default Index;
