import { Header } from './Header/Header';
import { Hero } from './Hero/Hero';
import { About } from './About/About';
import { Skills } from './Skills/Skills';
import { Projects } from './Projects/Projects';
import { Services } from './Services/Services';
import { Journey } from './Journey/Journey';
import { Contact } from './Contact/Contact';
import { Footer } from './Footer/Footer';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
