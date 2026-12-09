import Header from "./Header";
import About from "./About";
import Projects from "./Projects";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <About />
      <Projects />

      <footer className="footer">
        <p>© 2026 Qeisya Nafiza Putri. All rights reserved.</p>
        <p>Made with love ♡</p>
      </footer>
    </>
  );
}

export default App;
