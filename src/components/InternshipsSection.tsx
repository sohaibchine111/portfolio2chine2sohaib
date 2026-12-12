import { Headphones, Network } from "lucide-react";

const InternshipsSection = () => (
  <section id="internships" tabIndex={-1} aria-labelledby="experience-title" className="section-shell bg-muted/40">
    <div className="site-container grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
      <h2 id="experience-title" className="section-title">Professional experience</h2>
      <ol className="relative min-w-0 space-y-4 before:absolute before:bottom-4 before:left-[.31rem] before:top-4 before:w-px before:bg-border">
        <li className="relative pl-7 before:absolute before:left-0 before:top-7 before:h-3 before:w-3 before:rounded-full before:border-2 before:border-accent before:bg-background sm:pl-9">
          <article className="surface p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Algérie Télécom</p>
                <h3 className="mt-2 text-2xl">Network Infrastructure Intern</h3>
              </div>
              <span className="icon-frame"><Network aria-hidden="true" className="h-5 w-5" /></span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground"><time dateTime="2024-02">February 2024</time> · Algiers, Algeria</p>
            <ul className="detail-list mt-5 border-t border-border pt-5">
              <li>Monitored network infrastructure, including routers, switches, and fiber-optic equipment.</li>
              <li>Analyzed latency, bandwidth utilization, and packet loss.</li>
            </ul>
          </article>
        </li>
        <li className="relative pl-7 before:absolute before:left-0 before:top-7 before:h-3 before:w-3 before:rounded-full before:border-2 before:border-primary before:bg-background sm:pl-9">
          <article className="surface p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Volunteering</p>
                <h3 className="mt-2 text-2xl">Volunteer IT Support</h3>
              </div>
              <span className="icon-frame"><Headphones aria-hidden="true" className="h-5 w-5" /></span>
            </div>
            <ul className="detail-list mt-5 border-t border-border pt-5">
              <li>Provided informal technical support to peers and university staff.</li>
              <li>Helped troubleshoot devices, set up printers, and configure network connections. Gained practical experience with remote assistance tools.</li>
            </ul>
          </article>
        </li>
      </ol>
    </div>
  </section>
);

export default InternshipsSection;
