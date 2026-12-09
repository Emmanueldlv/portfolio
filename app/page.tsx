import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Content from "./components/Content";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import InteractiveBackground from "./components/InteractiveBackground";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface overflow-x-clip">
      <InteractiveBackground />
      <Header />
      <div className="relative z-10 flex flex-col flex-grow">
        <main className="flex-grow pt-20">
          <Hero />
          <About />
          <Projects />
          <Content />
          <Contact />
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </div>
  );
}