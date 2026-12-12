import { ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border">
    <div className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5">
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Sohaib Chine</p>
      <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-muted-foreground hover:text-primary">
        Back to top <ArrowUp aria-hidden="true" className="h-4 w-4" />
      </a>
    </div>
  </footer>
);

export default Footer;
