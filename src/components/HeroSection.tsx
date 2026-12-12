import { ArrowDownRight, ArrowUpRight, Download, Github, GraduationCap, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile.jpg";
import profileWebp from "@/assets/profile.webp";
import profileMobile from "@/assets/profile-mobile.webp";

const cvPath = `${import.meta.env.BASE_URL}cv.pdf`;
const cvDownloadApproved = false;

const HeroSection = () => (
  <section id="top" tabIndex={-1} aria-labelledby="hero-title" className="hero-shell">
    <div className="site-container grid items-center gap-8 pb-12 pt-16 sm:gap-10 sm:pb-16 sm:pt-20 md:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-[5.5rem] lg:pt-[5.5rem]">
      <div className="min-w-0">
        <p className="eyebrow mb-5 flex items-center gap-3 sm:mb-7">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          Network Engineer
        </p>
        <h1 id="hero-title" className="text-[clamp(3rem,8vw,7.6rem)] font-bold leading-[.94] tracking-[-0.085em]">
          Sohaib <span className="text-primary">Chine</span>
        </h1>
        <p className="mt-6 max-w-prose text-[1.05rem] leading-relaxed text-muted-foreground sm:mt-7 sm:text-xl">
          I work across network engineering, telecommunications, and applied AI. I co-author research on content prediction and caching in vehicular networks.
        </p>
        <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
          <Button asChild className="portfolio-action">
            <a href="#projects">View Projects <ArrowDownRight aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="outline" className="portfolio-action portfolio-action-outline">
            <a href="#contact">Contact Me <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          {cvDownloadApproved && (
            <Button asChild variant="outline" className="portfolio-action portfolio-action-outline">
              <a href={cvPath} download>Download CV <Download aria-hidden="true" /></a>
            </Button>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
          <a href="https://github.com/sohaibchine111" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-muted-foreground hover:text-primary">
            <Github aria-hidden="true" className="h-4 w-4" /> GitHub
          </a>
          <a href="mailto:sohaib.chine111@gmail.com" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-muted-foreground hover:text-primary">
            <Mail aria-hidden="true" className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
      <figure className="relative isolate mx-auto w-full min-w-0 max-w-[34rem] py-5 pl-5 pr-5 sm:p-8 lg:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-5 inset-y-0 -z-10">
          <div className="topology-grid absolute inset-0" />
          <div className="topology-wire bottom-[21%] left-[5%] right-[22%] top-[10%] border-l border-t" />
          <div className="topology-wire bottom-[11%] left-[19%] right-[4%] top-[27%] border-b border-r" />
          <div className="topology-wire left-[2%] right-[1%] top-[53%] border-t" />
          <span className="topology-node left-[5%] top-[10%]" />
          <span className="topology-node top-[10%] left-[78%]" />
          <span className="topology-node topology-node-accent left-[5%] top-[79%]" />
          <span className="topology-node left-[19%] top-[89%]" />
          <span className="topology-node topology-node-accent left-[96%] top-[89%]" />
          <span className="topology-node left-[96%] top-[27%]" />
          <span className="topology-node left-[2%] top-[53%]" />
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
          <picture className="block">
            <source type="image/webp" media="(max-width: 440px) and (max-resolution: 2dppx)" srcSet={profileMobile} />
            <source type="image/webp" srcSet={profileWebp} />
            <img
              src={profileImage}
              width="1280"
              height="853"
              alt="Sohaib Chine presenting in front of a whiteboard"
              className="aspect-[4/3] w-full object-cover object-[57%_38%] lg:aspect-[1.14]"
            />
          </picture>
          <figcaption className="flex items-center gap-3 border-t border-primary/25 px-4 py-4 sm:px-5">
            <GraduationCap aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
            <span className="text-sm font-medium">Université Paris-Saclay <span className="font-normal text-muted-foreground">· M1 E3A</span></span>
          </figcaption>
        </div>
      </figure>
    </div>
  </section>
);

export default HeroSection;
