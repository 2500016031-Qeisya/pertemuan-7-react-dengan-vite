function Header() {
  const nama = "Qeisya Nafiza Putri";
  const tagline = "Information Systems Student | Web Development Enthusiast";

  return (
    <header className="header" id="home">
      <nav className="navbar">
        <a href="#home" className="logo">
          Qeisya
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
        </div>
      </nav>

      <div className="hero">
        <div className="profile-image">
          <span>{nama.charAt(0)}</span>
        </div>

        <p className="greeting">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>{nama}</span>
        </h1>

        <p className="tagline">{tagline}</p>

        <a href="#projects" className="hero-button">
          Explore My Work
        </a>
      </div>
    </header>
  );
}

export default Header;
