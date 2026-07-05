import { useState } from 'react';
import EmailIcon from '@mui/icons-material/Email';
import NorthEastIcon from '@mui/icons-material/NorthEast';

const skills = {
  Languages: ['Go', 'Java', 'TypeScript', 'JavaScript', 'Python', 'SQL'],
  Frontend: ['React', 'React Native', 'Expo', 'Accessible UI', 'Responsive systems'],
  Platform: ['Docker', 'Kubernetes', 'GitHub', 'PostgreSQL', 'MongoDB', 'Automation'],
};

const timeline = [
  {
    label: 'Modernise',
    title: 'Financial systems with fewer manual paths',
    text: 'Working across large-scale internal systems, finding the repetitive work and replacing it with clearer platforms.',
  },
  {
    label: 'Ship',
    title: 'Full-stack product slices',
    text: 'Designing and building interfaces, APIs, and data layers that can be tested as complete user journeys.',
  },
  {
    label: 'Refine',
    title: 'Engineering productivity as a product',
    text: 'Treating developer experience, automation, and operational clarity as first-class outcomes.',
  },
];

export default function About() {
  const [activeSkill, setActiveSkill] = useState('Languages');

  return (
    <>
      <section className="story-section section-band" id="story">
        <div className="story-grid">
          <div className="section-heading reveal">
            <p className="eyebrow">Story</p>
            <h2>Practical builder, curious systems thinker, allergic to needless friction.</h2>
          </div>

          <div className="story-copy reveal">
            <p>
              I am a software engineer who likes the point where sturdy backend systems,
              thoughtful interfaces, and operational improvement meet. My work is grounded
              in modernising financial platforms, improving engineering productivity, and
              building tools that remove drag from real teams.
            </p>
            <p>
              The through-line is simple: make the useful thing clearer, faster, and easier
              to trust.
            </p>
          </div>
        </div>

        <div className="timeline">
          {timeline.map((item, index) => (
            <article className="timeline-item reveal" key={item.label}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <small>{item.label}</small>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-section section-band" id="skills">
        <div className="section-heading reveal">
          <p className="eyebrow">Expertise</p>
          <h2>A connected toolset for building, operating, and improving software.</h2>
        </div>

        <div className="skill-board reveal">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {Object.keys(skills).map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={activeSkill === group}
                className={activeSkill === group ? 'active' : ''}
                onClick={() => setActiveSkill(group)}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="skill-orbit">
            {skills[activeSkill].map((skill, index) => (
              <span key={skill} style={{ '--i': index }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-band" id="contact">
        <div className="contact-panel reveal">
          <p className="eyebrow">Contact</p>
          <h2>Have a useful problem, awkward workflow, or product idea?</h2>
          <p>
            I am always interested in teams, tools, and systems where careful engineering
            can make daily work feel lighter.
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
