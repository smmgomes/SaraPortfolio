import { useState } from "react";
import { Entry } from "./components/Entry";
import { MemeModal } from "./components/MemeModal";
import { Hero } from "./components/Hero";
import { ToolStrip } from "./components/ToolStrip";
import { DotNav } from "./components/DotNav";
import type { NavSection } from "./components/DotNav";
import { experiences, activities, projects } from "./data/portfolioData";
import type { CardItem } from "./data/portfolioData";
import meme1 from "./assets/memes/17960f47f2fdb59d37f880535469d80f.jpg";
import meme2 from "./assets/memes/29a76f5005bb4449cf8960705adc4d78.jpg";
import meme3 from "./assets/memes/90cf8b3d5bf68fbce2e9156f0fd1046b.jpg";
import meme4 from "./assets/memes/d0a46938c1721f54e3b236a1b61dfd54.jpg";
import meme5 from "./assets/memes/0c7453b8b3f4e8854ff822b1e226bedb.jpg";
import meme6 from "./assets/memes/1ea3b3f1b3b41fcc8d8493f14df65cf8.jpg";
import meme7 from "./assets/memes/51ab0656e42a4224e6f0713e4207ca4d.jpg";
import meme8 from "./assets/memes/c200f325d3c3712d319d341667ccae1e.jpg";
import meme9 from "./assets/memes/cdb4819deb819b6fa866b6ba6cf99d7b.jpg";
import meme10 from "./assets/memes/454cb2d5fa6049eddac143a8defb8c39.jpg";
import meme11 from "./assets/memes/52e79e58427e1c0cdddc452b615bdeb7.jpg";
import meme12 from "./assets/memes/821cf61716fddb2e7b52a58727a775ff.jpg";
import meme13 from "./assets/memes/d1425b35d9226d66e591770116e586c0.jpg";
import folderSvg from "./assets/folder-icon.svg";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const myEmail = "s1gomes@torontomu.ca";

const sections: NavSection[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Work Experience" },
  { id: "leadership", label: "Leadership & Involvement" },
  { id: "contact", label: "Contact" },
];

const memes = [
  meme4,
  meme1,
  meme2,
  meme3,
  meme5,
  meme6,
  meme7,
  meme8,
  meme9,
  meme10,
  meme11,
  meme12,
  meme13,
];

function EntrySection(props: { id: string; title: string; items: CardItem[] }) {
  const entries = [];
  for (const item of props.items) {
    entries.push(<Entry key={item.id} {...item} />);
  }

  return (
    <section id={props.id} className="content-section">
      <h2 className="section-title">{props.title}</h2>
      <div className="entry-list">{entries}</div>
    </section>
  );
}

function App() {
  const [showCopyPopup, setShowCopyPopup] = useState(false);
  const [isMemeModalOpen, setIsMemeModalOpen] = useState(false);

  function copyEmail(event: React.MouseEvent) {
    event.preventDefault();
    navigator.clipboard.writeText(myEmail);
    setShowCopyPopup(true);
    setTimeout(() => {
      setShowCopyPopup(false);
    }, 2000);
  }

  function openMemes() {
    setIsMemeModalOpen(true);
  }

  function closeMemes() {
    setIsMemeModalOpen(false);
  }

  return (
    <>
      <DotNav sections={sections} />
      <Hero />
      <ToolStrip />
      <p className="intro">
        CS student at{" "}
        <a href="https://www.torontomu.ca/" target="_blank" rel="noopener noreferrer" className="intro-link">
          TMU
        </a>
        , currently exploring automation, data engineering, analytics, and ML
        <span className="intro-small">, and whatever else catches my curiosity.</span>
      </p>

      <main>
        <EntrySection id="projects" title="Projects" items={projects} />
        <hr className="divider" />
        <EntrySection id="experience" title="Work Experience" items={experiences} />
        <hr className="divider" />
        <EntrySection id="leadership" title="Leadership & Involvement" items={activities} />
        <hr className="divider" />

        <section id="contact" className="content-section contact">
          <h2 className="section-title">Contact</h2>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/s1gomes/" target="_blank" rel="noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href={`mailto:${myEmail}`} onClick={copyEmail} className="copy-email">
              <FaEnvelope aria-hidden="true" /> Email
              {showCopyPopup && (
                <span className="copy-popup" role="status">
                  Copied!
                </span>
              )}
            </a>
            <a href="https://github.com/smmgomes" target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <button type="button" className="easter-egg" onClick={openMemes} aria-label="Open a secret folder">
          <img src={folderSvg} alt="" />
        </button>
      </footer>

      <MemeModal isOpen={isMemeModalOpen} onClose={closeMemes} memes={memes} />
    </>
  );
}

export default App;
