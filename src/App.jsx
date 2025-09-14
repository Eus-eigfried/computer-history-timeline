import { useRef, useState, useEffect } from "react";
import MILESTONES from "./milestones.js";
import MEMBERS from "./members.js";
import Milestone from "./Milestone.jsx";
import Member from "./Member.jsx";

function App() {
  const backToTopRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    // Back to top button
    const backToTop = backToTopRef.current;
    const handleScroll = () => {
      if (backToTop) {
        backToTop.style.display = window.scrollY > 300 ? "block" : "none";
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index); // only one open
  };

  return (
    <>
      <header>
        <div className="header-content">
          <h1>Interactive Timeline in Computer History</h1>
          <div className="logo-container">
            <img
              src="/images/logo.jpg"
              alt="Computer History Logo"
              className="logo"
            />
          </div>
        </div>
      </header>

      <main>
        <button
          ref={backToTopRef}
          className="backToTop"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          ↑
        </button>

        <div className="timeline">
          {MILESTONES.map((milestone, index) => (
            <Milestone
              key={index}
              milestone={milestone}
              index={index}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>

        <section className="members">
          {MEMBERS.map((member, index) => (
            <Member key={index} member={member} />
          ))}
        </section>
      </main>

      <footer>
        CPE413 - Computer Architecture and Organization <br />
        Engr. Mario Jr Brucal
      </footer>
    </>
  );
}

export default App;