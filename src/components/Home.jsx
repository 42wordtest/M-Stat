import ArticleIcon from '@mui/icons-material/Article';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import Hero3D from './Hero3D';
import TypewriterText from './TypewriterText';

const quickLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/meron-gebrehiwet-314a22194/',
    icon: LinkedInIcon,
  },
  { label: 'GitHub', href: 'https://github.com/42wordtest', icon: GitHubIcon },
  { label: 'CV', href: '/cv.pdf', icon: ArticleIcon },
];

const proofPoints = [
  ['Platform', 'automation-minded engineering'],
  ['Product', 'user journeys with practical polish'],
  ['Systems', 'reliable services and data flows'],
];

export default function Home() {
  return (
    <section className="hero-shell section-band" id="home">
      <div className="hero-copy reveal">
        <p className="eyebrow">Meron Gebrehiwet</p>
        <h1>
          I build useful software with calm systems thinking and a little visual voltage.
        </h1>
        <p className="hero-kicker">
          <TypewriterText
            texts={[
              'Full-stack developer',
              'Platform problem solver',
              'Automation enthusiast',
            ]}
          />
        </p>
        <p className="hero-body">
          Software engineer focused on modernising financial systems, reducing manual work,
          and turning operational friction into tools teams actually want to use.
        </p>

        <div className="hero-actions" aria-label="Primary actions">
          <a className="primary-link" href="#work">
            Explore work <ArrowOutwardIcon fontSize="small" />
          </a>
          <a className="secondary-link" href="mailto:Meron.g@outlook.com">
            Start a conversation
          </a>
        </div>

        <div className="social-row" aria-label="Profile links">
          {quickLinks.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              <Icon fontSize="small" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="hero-stage reveal" aria-label="Interactive 3D systems sculpture">
        <Hero3D />
        <div className="signal-strip" aria-hidden="true">
          {proofPoints.map(([label, text]) => (
            <span key={label}>
              <strong>{label}</strong>
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
