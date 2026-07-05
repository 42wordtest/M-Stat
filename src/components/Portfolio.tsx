import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';

const projects: never[] = [];

const capabilities = [
  {
    icon: PhoneIphoneIcon,
    label: 'Product surfaces',
    text: 'Mobile-first flows, interaction states, and polished user journeys.',
  },
  {
    icon: StorageIcon,
    label: 'Service design',
    text: 'REST APIs, data modelling, persistence, and integration thinking.',
  },
  {
    icon: CodeIcon,
    label: 'Delivery habits',
    text: 'Readable code, automation instincts, and maintainable systems.',
  },
];

export default function Portfolio(): JSX.Element {
  return (
    <section className="work-section section-band" id="work">
      <div className="section-heading reveal">
        <p className="eyebrow">Selected Work</p>
        <h2>Projects that behave like product stories, not thumbnails.</h2>
      </div>

      <div className="project-grid">
        {projects.length === 0 && (
          <div className="project-empty reveal">
            <span>Projects coming soon</span>
            <p>
              This space is intentionally clear for now. New builds and case studies will
              land here when they are ready to show properly.
            </p>
          </div>
        )}
      </div>

      <div className="capability-row reveal">
        {capabilities.map(({ icon: Icon, label, text }) => (
          <article key={label}>
            <Icon fontSize="small" />
            <h3>{label}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
