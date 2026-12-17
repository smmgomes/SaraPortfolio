import { useEffect, useState } from "react";

export type NavSection = { id: string; label: string };

export function DotNav(props: { sections: NavSection[] }) {
  const sections = props.sections;
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    for (const section of sections) {
      const sectionElement = document.getElementById(section.id);
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [sections]);

  let navClass = "dot-nav";
  if (activeSection === sections[0].id) {
    navClass += " on-dark";
  }

  const dots = [];
  for (const section of sections) {
    let dotClass = "dot";
    let isCurrent = undefined;
    if (activeSection === section.id) {
      dotClass += " active";
      isCurrent = "true" as const;
    }

    dots.push(
      <a
        key={section.id}
        href={`#${section.id}`}
        className={dotClass}
        aria-label={section.label}
        aria-current={isCurrent}
      >
        <span className="dot-label">{section.label}</span>
      </a>
    );
  }

  return (
    <nav className={navClass} aria-label="Sections">
      {dots}
    </nav>
  );
}
