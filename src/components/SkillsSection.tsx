import { BrainCircuit, Code2, Database, Headphones, Network, Shield, Terminal } from "lucide-react";

const skills = [
  { title: "Networking & Telecommunications", icon: Network, wide: true, items: ["TCP/IP, UDP, DNS, HTTP and HTTPS", "VLANs and switch configuration", "Wireshark, eNSP and Cisco Packet Tracer"] },
  { title: "Network Security", icon: Shield, items: ["Firewalls"] },
  { title: "AI & Data", icon: BrainCircuit, items: ["Machine learning and deep learning", "TensorFlow and Keras", "NumPy and pandas"] },
  { title: "Programming & Web", icon: Code2, items: ["Python, Java and C", "JavaScript, HTML and CSS"] },
  { title: "Operating Systems & Tools", icon: Terminal, items: ["Linux and Windows", "VMware and VS Code"] },
  { title: "Databases", icon: Database, items: ["SQL", "Oracle database management and optimization"] },
  { title: "IT Support", icon: Headphones, items: ["AnyDesk and Remote Desktop Protocol (RDP)", "Hardware, software and network troubleshooting", "Printer and device setup", "User accounts, password resets and Active Directory basics"] },
];

const SkillsSection = () => (
  <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="section-shell">
    <div className="site-container">
      <h2 id="skills-title" className="section-title">Technical skills</h2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {skills.map(({ title, icon: Icon, items, wide }) => (
          <article key={title} className={wide ? "surface interactive-surface p-5 sm:col-span-2 sm:p-6" : "surface interactive-surface p-5 sm:p-6"}>
            <div className="icon-frame mb-5"><Icon aria-hidden="true" className="h-5 w-5" /></div>
            <h3 className="mb-3 text-lg leading-tight">{title}</h3>
            <ul className="detail-list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
