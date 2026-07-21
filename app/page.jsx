import Nav from "./components/nav";
import Monitor from "./components/monitor";
import Projects from "./components/projects";
import Articles from "./components/articles";
import Contact from "./components/contact";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main>
      <section className="landing" id="about">
        <Nav />
        <Monitor />
      </section>
      <Projects />
      {/* <Articles /> */}
      <Contact />
      <Footer />
    </main>
  );
}
