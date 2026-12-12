import { Bell, FileText, ListFilter, Usb, Activity } from "lucide-react";

const projects = [
  {
    title: "USB Activity Monitoring & Alerting System",
    domain: "Device security",
    description: "Monitors USB device activity in real time and generates alerts when it detects unauthorized connections. Records USB events for later review.",
    tech: ["Python", "System APIs", "Event Detection", "Logging"],
    flow: [
      { label: "USB events", icon: Usb },
      { label: "Activity monitor", icon: Activity },
      { label: "Logs and alerts", icon: Bell },
    ],
  },
  {
    title: "Log-Based Alerting & Monitoring Platform",
    domain: "Security monitoring",
    description: "Analyzes system and application logs for errors, anomalies, and suspicious activity. Uses predefined rules to trigger alerts.",
    tech: ["Python", "Linux", "Log Parsing", "Automation"],
    flow: [
      { label: "Log sources", icon: FileText },
      { label: "Rule checks", icon: ListFilter },
      { label: "Alerts", icon: Bell },
    ],
  },
];

const ProjectsSection = () => (
  <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="section-shell bg-muted/40">
    <div className="site-container">
      <h2 id="projects-title" className="section-title">Technical projects</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
        {projects.map(({ title, domain, description, flow, tech }) => (
          <article key={title} className="surface interactive-surface overflow-hidden">
            <div className="relative isolate border-b border-border bg-background/70 px-4 py-8 sm:px-7 sm:py-10">
              <div aria-hidden="true" className="topology-grid pointer-events-none absolute inset-0 -z-10" />
              <ol aria-label="Project workflow" className="relative grid grid-cols-3 gap-1">
                <li aria-hidden="true" className="pointer-events-none absolute left-[16%] right-[16%] top-[1.375rem] -z-10 border-t border-dashed border-primary/55" />
                {flow.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex min-w-0 flex-col items-center gap-3 text-center">
                    <span className="icon-frame bg-card"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="font-mono text-[.69rem] leading-snug text-muted-foreground sm:text-xs">{label}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="p-5 sm:p-7">
              <p className="eyebrow">{domain}</p>
              <h3 className="mt-2 text-[1.55rem] leading-tight sm:text-2xl">{title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
              <ul aria-label="Technologies and methods" className="mt-6 flex flex-wrap gap-2">
                {tech.map((item) => <li key={item} className="tech-tag">{item}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
