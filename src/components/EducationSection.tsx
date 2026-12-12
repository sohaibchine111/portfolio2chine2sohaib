const education = [
  {
    degree: "M1 E3A · Telecommunications, Networks and Multimedia",
    institution: "Université Paris-Saclay",
    year: "2026",
    current: true,
  },
  {
    degree: "Engineering Degree in Computer Engineering",
    institution: "Algeria",
    year: "2025",
    description: "Specialization in Networks and Artificial Intelligence.",
  },
  {
    degree: "M2 · Telecommunication Systems",
    institution: "Algeria",
    year: "2025",
  },
];

const EducationSection = () => (
  <section id="education" tabIndex={-1} aria-labelledby="education-title" className="section-shell">
    <div className="site-container">
      <h2 id="education-title" className="section-title">Education</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {education.map(({ degree, institution, year, description, current }) => (
          <li key={degree} className="min-w-0">
            <article className={current ? "surface h-full border-t-2 border-t-accent p-5 sm:p-6" : "surface h-full p-5 sm:p-6"}>
              <p className="eyebrow"><time dateTime={year}>{year}</time>{current && " – Present"}</p>
              <p className="mt-4 text-sm font-medium text-accent">{institution}</p>
              <h3 className="mt-2 break-words text-xl leading-snug">{degree}</h3>
              {description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>}
            </article>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default EducationSection;
