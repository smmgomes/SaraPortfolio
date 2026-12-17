import { useId, useState } from "react";
import type { CardItem } from "../data/portfolioData";

export function Entry(props: CardItem) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  function toggleEntry() {
    setIsOpen(!isOpen);
  }

  let companyName = <>{props.company}</>;
  if (props.companyLink) {
    companyName = (
      <a href={props.companyLink} target="_blank" rel="noopener noreferrer" className="company-link">
        {props.company}
      </a>
    );
  }

  let entryClass = "entry";
  if (isOpen) {
    entryClass += " open";
  }

  return (
    <article className={entryClass}>
      <div className="entry-head">
        <button
          type="button"
          className="entry-toggle"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={toggleEntry}
        >
          <h3>{props.title}</h3>
          <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {props.link && (
          <a
            href={props.link}
            target="_blank"
            rel="noopener noreferrer"
            className="entry-link"
            aria-label={`${props.title} on GitHub`}
            title="View project"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}
      </div>
      {props.company && <p className="entry-company">{companyName}</p>}
      {props.skills && <p className="entry-skills">{props.skills}</p>}
      {props.shortDesc && !isOpen && <p className="entry-short">{props.shortDesc}</p>}

      <div id={panelId} className="entry-body" hidden={!isOpen}>
        {props.fullDesc}
      </div>
    </article>
  );
}
