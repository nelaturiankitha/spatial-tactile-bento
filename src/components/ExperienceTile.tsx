import { CERTIFICATIONS, EDUCATION, EXPERIENCE, SKILLS } from "../data";

export function ExperienceTile() {
  return (
    <div className="experience-panel">
      <div className="timeline-list">
        {EXPERIENCE.map((role, index) => (
          <details className="timeline-entry" key={role.company} open={index === 0}>
            <summary>
              <span className="timeline-index">0{index + 1}</span>
              <span className="timeline-role">
                <strong>{role.title}</strong>
                <span>{role.company}</span>
              </span>
              <time>{role.period}</time>
              <span className="timeline-toggle" aria-hidden="true" />
            </summary>
            <ul>
              {role.list.map((item) => <li key={item.slice(0, 40)}>{item}</li>)}
            </ul>
          </details>
        ))}
      </div>

      <div className="experience-supporting">
        <div className="experience-support-block">
          <p className="eyebrow">Core toolkit</p>
          <div className="skill-cloud">
            {[...SKILLS.languages, ...SKILLS.frameworks].map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </div>
        <div className="experience-support-block">
          <p className="eyebrow">Cloud &amp; practice</p>
          <div className="skill-cloud">
            {[...SKILLS.cloudDevops, ...SKILLS.databases].map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </div>
        <div className="experience-support-block">
          <p className="eyebrow">Education</p>
          {EDUCATION.map((item) => (
            <div className="education-item" key={item.school}>
              <strong>{item.degree}</strong>
              <span>{item.school} <i>·</i> {item.period}</span>
            </div>
          ))}
        </div>
        <div className="experience-support-block">
          <p className="eyebrow">Certification</p>
          {CERTIFICATIONS.map((item) => <p className="certification-item" key={item}>{item}</p>)}
        </div>
      </div>
    </div>
  );
}
