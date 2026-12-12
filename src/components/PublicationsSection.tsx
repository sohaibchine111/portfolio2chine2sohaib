import { ArrowUpRight, BookOpen } from "lucide-react";
import { Fragment } from "react";

const publications = [
  {
    title: "A Transformer-Assisted Cooperative Caching Framework with Q-Learning Optimization for Internet of Vehicles",
    authors: ["Abdelkrim Lamraoui", "Lyamine Guezouli", "Kamel Barka", "Mohamed Zohir Mabane", "Sohaib Chine"],
    journal: "Sakarya University Journal of Computer and Information Sciences",
    issue: "9(3), 846–867",
    date: "2026-06-30",
    displayDate: "30 June 2026",
    doi: "10.35377/saucis...1778576",
    url: "https://dergipark.org.tr/en/pub/saucis/article/1778576",
    summary: "Combines Transformer-based content demand forecasting with Q-learning to coordinate cache placement across vehicles and roadside units.",
  },
  {
    title: "A Hybrid Deep Learning Architecture for Content Request Prediction in the Internet of Vehicles",
    authors: ["Assem Rezki", "Lyamine Guezouli", "Abderrezak Benyahia", "Djallel Eddine Boubiche", "Mohamed Zohir Mabane", "Sohaib Chine", "Homero Toral-Cruz", "Rafael Martínez-Peláez", "Julio Cesar Ramirez-Pacheco"],
    journal: "Sensors",
    issue: "26(10), 3252",
    date: "2026-05-20",
    displayDate: "20 May 2026",
    doi: "10.3390/s26103252",
    url: "https://www.mdpi.com/1424-8220/26/10/3252",
    summary: "Combines LSTM and Transformer models to predict content requests and uses these predictions to guide caching at roadside units.",
  },
];

const PublicationsSection = () => (
  <section id="publications" tabIndex={-1} aria-labelledby="research-title" className="section-shell">
    <div className="site-container">
      <h2 id="research-title" className="section-title">Scientific publications</h2>
      <p className="section-intro">Co-authored research on content prediction and cooperative caching in the Internet of Vehicles.</p>
      <div className="mt-8 grid gap-4">
        {publications.map((publication) => (
          <article key={publication.doi} className="surface interactive-surface overflow-hidden md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <div className="border-b border-border bg-background/45 p-5 sm:p-7 md:border-b-0 md:border-r">
              <span className="icon-frame mb-4"><BookOpen className="h-5 w-5" aria-hidden="true" /></span>
              <p className="eyebrow"><time dateTime={publication.date}>{publication.displayDate}</time></p>
              <p className="mt-2 text-sm font-medium leading-relaxed"><cite className="not-italic">{publication.journal}</cite></p>
              <p className="mt-1 text-sm text-muted-foreground">{publication.issue}</p>
            </div>
            <div className="min-w-0 p-5 sm:p-7 lg:px-9">
              <h3 className="text-xl leading-snug sm:text-[1.65rem]">{publication.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {publication.authors.map((author, index) => (
                  <Fragment key={author}>
                    {index > 0 && ", "}{author === "Sohaib Chine" ? <strong className="font-semibold text-foreground">{author}</strong> : author}
                  </Fragment>
                ))}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{publication.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 text-sm">
                <a href={publication.url} className="inline-flex min-h-11 items-center gap-1.5 rounded font-medium text-primary hover:underline underline-offset-4">
                  View article <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span className="sr-only"> in {publication.journal}</span>
                </a>
                <a href={`https://doi.org/${publication.doi}`} className="inline-flex min-h-11 min-w-0 items-center rounded font-mono text-xs text-muted-foreground underline decoration-input underline-offset-4 [overflow-wrap:anywhere] hover:text-primary">
                  <span>DOI {publication.doi}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default PublicationsSection;
