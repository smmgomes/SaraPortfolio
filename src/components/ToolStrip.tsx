import type { IconType } from "react-icons";
import { TbDatabase, TbApi, TbMovie } from "react-icons/tb";
import pythonLogo from "../assets/logos/python.svg";
import javascriptLogo from "../assets/logos/javascript.svg";
import typescriptLogo from "../assets/logos/typescript.svg";
import htmlLogo from "../assets/logos/html.svg";
import cssLogo from "../assets/logos/css.svg";
import reactLogo from "../assets/logos/react.svg";
import flaskLogo from "../assets/logos/flask.svg";
import postgresqlLogo from "../assets/logos/postgresql.svg";
import supabaseLogo from "../assets/logos/supabase.svg";
import appsScriptLogo from "../assets/logos/google-apps-script.svg";
import googleLogo from "../assets/logos/google.svg";
import canvaLogo from "../assets/logos/canva.svg";

const tools: { name: string; logo?: string; icon?: IconType }[] = [
  { name: "Python", logo: pythonLogo },
  { name: "JavaScript", logo: javascriptLogo },
  { name: "TypeScript", logo: typescriptLogo },
  { name: "HTML", logo: htmlLogo },
  { name: "CSS", logo: cssLogo },
  { name: "SQL", icon: TbDatabase },
  { name: "React", logo: reactLogo },
  { name: "Flask", logo: flaskLogo },
  { name: "PostgreSQL", logo: postgresqlLogo },
  { name: "Supabase", logo: supabaseLogo },
  { name: "REST APIs", icon: TbApi },
  { name: "Google Apps Script", logo: appsScriptLogo },
  { name: "Google Workspace", logo: googleLogo },
  { name: "Canva", logo: canvaLogo },
  { name: "CapCut", icon: TbMovie },
];

export function ToolStrip() {
  const toolItems = [];
  for (let round = 0; round < 2; round++) {
    for (const tool of tools) {
      let toolLogo = <img src={tool.logo} alt="" className="tool-icon" />;
      if (tool.icon) {
        const ToolIcon = tool.icon;
        toolLogo = <ToolIcon className="tool-icon" />;
      }

      toolItems.push(
        <li key={`${round}-${tool.name}`} className="tool" aria-hidden={round === 1}>
          {toolLogo}
          <span className="tool-name">{tool.name}</span>
        </li>
      );
    }
  }

  return (
    <section className="tool-strip" aria-label="Tools I use">
      <div className="tool-window">
        <ul className="tool-track">{toolItems}</ul>
      </div>
    </section>
  );
}
