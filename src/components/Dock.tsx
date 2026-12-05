import { PROJECTS, PROFILE } from "../data";

const links = [
  { href: "#top", label: "Home", index: "00" },
  { href: "#work", label: "Work", index: "01" },
  ...PROJECTS.map((project, index) => ({
    href: `#${project.id}`,
    label: project.title,
    index: `P0${index + 1}`,
  })),
  { href: "#about", label: "About", index: "02" },
  { href: "#contact", label: "Contact", index: "↗" },
];

export function Dock() {
  return (
    <nav className="portfolio-dock" aria-label="Quick navigation">
      <div className="dock-links">
        {links.map((link) => (
          <a className="dock-link" href={link.href} key={`${link.href}-${link.label}`} title={link.label}>
            <span className="dock-link-index">{link.index}</span>
            <span className="dock-link-label">{link.label}</span>
          </a>
        ))}
      </div>
      <div className="dock-location">
        <span className="dock-location-dot" />
        <span>{PROFILE.timezone}</span>
      </div>
    </nav>
  );
}
