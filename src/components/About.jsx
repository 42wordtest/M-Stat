import { useState } from 'react';
import EmailIcon from '@mui/icons-material/Email';
import NorthEastIcon from '@mui/icons-material/NorthEast';

const skills = {
  Languages: ['Go', 'Java', 'TypeScript', 'JavaScript', 'Python', 'SQL'],
  Frontend: ['React', 'React Native', 'Expo', 'Accessible UI', 'Responsive systems'],
  Platform: ['Docker', 'Kubernetes', 'GitHub', 'PostgreSQL', 'MongoDB', 'Automation'],
};

const timeline = [
  ['Modernise', 'I look for manual steps in financial workflows that software can take over.'],
  ['Build', 'I develop the interface and the service together so I can test the whole journey.'],
  [
    'Refine',
    'I use the same approach on developer tools, automating the steps that slow down delivery.',
  ],
];

export default function About() {
  const [activeSkill, setActiveSkill] = useState('Languages');

  return (
    <>
      <section className="story-section section-band" id="story">
        <div className="story-grid">
          <div className="section-heading">
            <p className="eyebrow">Story</p>
            <h2>How I work</h2>
          </div>
          <p>
            My work on financial platforms spans backend services and the screens people use every
            day. I start by tracing a task through both.
          </p>
        </div>
        <ol className="timeline">
          {timeline.map(([title, text], index) => (
            <li className="timeline-item" key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="skills-section section-band" id="skills">
        <div className="section-heading">
          <h2>Technical skills</h2>
        </div>
        <div className="skill-board">
          <div className="skill-tabs" role="group" aria-label="Skill categories">
            {Object.keys(skills).map((group) => (
              <button
                key={group}
                type="button"
                aria-pressed={activeSkill === group}
                aria-controls="skill-list"
                className={activeSkill === group ? 'active' : ''}
                onClick={() => setActiveSkill(group)}
              >
                {group}
              </button>
            ))}
          </div>
          <ul id="skill-list" className="skill-orbit" aria-live="polite">
            {skills[activeSkill].map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="contact-section section-band" id="contact">
        <div className="contact-panel">
          <h2>Contact Meron</h2>
          <p>
            Working on a financial platform or a workflow that needs automating? Tell me about it.
          </p>
          <div className="contact-actions">
            <a className="primary-link" href="mailto:Meron.g@outlook.com">
              <EmailIcon fontSize="small" />
              Meron.g@outlook.com
            </a>
            <a
              className="secondary-link"
              href="https://www.linkedin.com/in/meron-gebrehiwet-314a22194/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <NorthEastIcon fontSize="small" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
