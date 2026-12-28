import ArticleIcon from '@mui/icons-material/Article';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Hero3D from './Hero3D';

const quickLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/meron-gebrehiwet-314a22194/',
    icon: LinkedInIcon,
  },
  { label: 'GitHub', href: 'https://github.com/42wordtest', icon: GitHubIcon },
];

export default function Home() {
  return (
    <section className="hero-shell section-band" id="home">
      <div className="hero-copy reveal">
        <p className="eyebrow">Full-stack software engineer</p>
        <h1>Meron Gebrehiwet</h1>
        <p className="hero-body">
          I modernise financial systems and automate repetitive work. I build the interfaces, APIs
          and data pipelines behind internal tools.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href="/cv.pdf" target="_blank" rel="noopener noreferrer">
            <ArticleIcon />
            View CV
          </a>
          <a className="secondary-link" href="#work">
            Explore work <ArrowDownwardIcon fontSize="small" />
          </a>
        </div>

        <div className="social-row" aria-label="Profile links">
          <a href="mailto:Meron.g@outlook.com">Email</a>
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
      </div>
    </section>
  );
}
