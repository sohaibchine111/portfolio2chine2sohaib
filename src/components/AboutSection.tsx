import { ArrowUpRight, GraduationCap, Network } from "lucide-react";

const AboutSection = () => (
  <section id="about" tabIndex={-1} aria-labelledby="about-title" className="section-shell bg-muted/40">
    <div className="site-container grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div>
        <h2 id="about-title" className="section-title">About me</h2>
        <p className="section-intro text-foreground">I’m interested in making communication networks more reliable and efficient.</p>
      </div>
      <div className="min-w-0">
        <div className="space-y-4 text-base leading-[1.8] text-muted-foreground sm:text-lg">
          <p>
            I trained in computer engineering, specializing in networks and artificial intelligence, and completed an M2 in Telecommunication Systems in Algeria. I’m currently pursuing an M1 in Telecommunications, Networks and Multimedia at Université Paris-Saclay.
          </p>
          <p>
            At Algérie Télécom, I monitored network equipment and analyzed performance indicators. I’ve also co-authored research on using machine learning to predict demand and improve content caching in vehicular networks.
          </p>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <a href="#education" className="surface interactive-surface group flex min-h-14 items-center gap-3 px-4 py-2 text-sm font-medium">
            <GraduationCap aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
            Academic background
            <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
          </a>
          <a href="#publications" className="surface interactive-surface group flex min-h-14 items-center gap-3 px-4 py-2 text-sm font-medium">
            <Network aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
            Vehicular network research
            <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
