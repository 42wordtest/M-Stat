const capabilities = [
  [
    'Interfaces',
    'I design mobile and web interfaces around the steps people take, including what happens when something goes wrong.',
  ],
  ['Services', 'I connect REST APIs to databases and model how records move between services.'],
  ['Delivery', 'I automate repeatable tasks and write code that other engineers can maintain.'],
];

export default function Portfolio(): JSX.Element {
  return (
    <section className="work-section section-band" id="work">
      <div className="section-heading">
        <p className="eyebrow">Work</p>
        <h2>Engineering focus</h2>
      </div>
      <p className="project-empty">
        Case studies are not yet published. For current experience, see{' '}
        <a className="underline" href="/cv.pdf">
          my CV
        </a>
        .
      </p>
      <div className="capability-row">
        {capabilities.map(([label, text]) => (
          <article key={label}>
            <h3>{label}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
