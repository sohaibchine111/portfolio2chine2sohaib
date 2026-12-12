import { type FormEvent, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const emailAddress = "sohaib.chine111@gmail.com";
const profiles = [
  { label: "GitHub", url: "https://github.com/sohaibchine111", icon: Github },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/sohaib-chine", icon: Linkedin },
];

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = "Portfolio Contact Form";
    const body = `Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\n\n${fields.get("message")}`;
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="section-shell bg-muted/40">
      <div className="site-container grid gap-8 md:grid-cols-2 lg:gap-20">
        <div className="min-w-0">
          <h2 id="contact-title" className="section-title">Get in touch</h2>
          <p className="section-intro">I welcome conversations about network engineering, telecommunications, and research opportunities.</p>
          <address className="mt-7 flex flex-wrap gap-3 not-italic">
            <a href={`mailto:${emailAddress}`} className="surface interactive-surface flex min-h-14 w-full min-w-0 items-center gap-3 px-4 py-2 font-medium">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{emailAddress}</span>
              <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
            </a>
            {profiles.map(({ label, url, icon: Icon }) => (
              <a key={label} href={url} className="surface interactive-surface flex min-h-12 items-center gap-2 px-4 text-sm">
                <Icon aria-hidden="true" className="h-4 w-4 text-primary" /> {label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
              </a>
            ))}
          </address>
        </div>

        <form className="surface space-y-4 p-5 sm:p-7" aria-labelledby="message-title" onSubmit={handleSubmit}>
          <div className="flex items-center gap-3">
            <span className="icon-frame"><Mail aria-hidden="true" className="h-5 w-5" /></span>
            <h3 id="message-title" className="text-xl">Send a message</h3>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <label className="min-w-0 text-sm font-medium">
              Name
              <input className="field" name="name" autoComplete="name" required />
            </label>
            <label className="min-w-0 text-sm font-medium">
              Email
              <input className="field" name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Message
            <textarea className="field block resize-y" name="message" rows={4} required />
          </label>
          <Button type="submit" className="portfolio-action">
            Open email draft <ArrowUpRight aria-hidden="true" />
          </Button>
          <p role="status" className="text-sm text-muted-foreground">
            {submitted ? "Continue in your email app to send your message." : "This opens a draft in your email app."}
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
