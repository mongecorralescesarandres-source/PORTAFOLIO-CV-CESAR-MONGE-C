import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronRight,
  Network,
  ShieldCheck,
  Cable,
  Cloud
} from "lucide-react";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import {
  certifications,
  experience,
  posts,
  projects,
  skillGroups,
  education,
  about,
  allCertificates
} from "@/lib/content";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressCountry: "CR"
  },
  url: site.url,
  email: site.email,
  sameAs: [site.linkedin, site.github],
  knowsAbout: [
    "Network Engineering",
    "Network Security",
    "Cisco",
    "Routing and Switching",
    "MPLS",
    "SD-WAN",
    "Telecommunications",
    "NOC Operations",
    "Cybersecurity",
    "Firepower",
    "Fiber Optics"
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />

      {/* ABOUT */}
      <section id="about" className="section container">
        <SectionHeading
          eyebrow="01 / ABOUT ME"
          title="Infrastructure is more than connectivity."
          description="It is availability, resilience, security and the people who keep services running."
        />
        <div className="about-grid">
          <div className="about-copy">
            <p className="large-copy">{about.intro}</p>
            {about.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <div className="stats-grid">
            {about.stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="02 / EXPERIENCE"
            title="Experience built in real environments."
            description="A career spanning network operations, telecommunications field work, enterprise infrastructure and campus deployments."
          />
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={`${job.company}-${job.period}`}>
                <div className="timeline-period">{job.period}</div>
                <div className="timeline-content">
                  <h3>{job.role}</h3>
                  <div className="timeline-company">
                    {job.company} · {job.location}
                  </div>
                  <p>{job.summary}</p>
                  <ul>
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {job.technologies.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section container">
        <SectionHeading
          eyebrow="03 / CERTIFICATIONS"
          title="Continuous learning. Recognized foundations."
          description="Selected certifications, technical training and safety qualifications. Credential status should be verified before formal publication."
        />
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div className="cert-card" key={cert.name}>
              <BadgeCheck size={19} />
              <div>
                <strong>{cert.name}</strong>
                <span>{cert.detail}</span>
              </div>
              <small>{cert.group}</small>
            </div>
          ))}
        </div>
      </section>
{/* ALL CERTIFICATES */}
      <section id="all-certificates" className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="CERTIFICADOS Y DOCUMENTOS"
            title="Todos los certificados"
            description="Lista completa de títulos, certificaciones y documentos de respaldo."
          />
          <div className="cert-grid" style={{ marginTop: "2rem" }}>
            {allCertificates.map((file) => (
              <a
                key={file}
                href={`/certificates/${encodeURIComponent(file)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-card"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <BadgeCheck size={19} />
                <div>
                  <strong style={{ fontSize: "0.95rem", lineHeight: 1.3 }}>
                    {file.replace(/\.pdf$/i, "").replace(/[-_]/g, " ")}
                  </strong>
                  <span style={{ display: "block", marginTop: "6px", color: "#38bdf8", fontSize: "0.85rem" }}>
                    Ver / Descargar
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      {/* SKILLS */}
      <section id="skills" className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="04 / TECHNICAL SKILLS"
            title="The technologies behind the work."
            description="A broad engineering toolkit across infrastructure, connectivity, security, telecommunications and operations."
          />
          <div className="skills-grid">
            {skillGroups.map((group, i) => {
              const Icon = [Network, ShieldCheck, Cable, Cloud][i] ?? Network;
              return (
                <article className="skill-card" key={group.title}>
                  <Icon size={22} />
                  <h3>{group.title}</h3>
                  <div className="tag-list">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="fine-print">
            Skills represent areas of experience, study or technical interest; depth varies by platform.
            Project-specific experience is described in each case study.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section container">
        <SectionHeading
          eyebrow="05 / SELECTED PROJECTS"
          title="Engineering work, explained with context."
          description="Anonymized case studies focused on scope, technical contribution and operational outcomes. No client-sensitive topology or configuration data is published."
        />
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* LABS */}
      <section id="labs" className="section section-muted">
        <div className="container lab-layout">
          <div>
            <SectionHeading
              eyebrow="06 / NETWORK LABS"
              title="Learn. Build. Validate. Document."
              description="A practical lab space for repeatable experiments, technical notes and learning projects."
            />
            <p className="body-copy">
              The lab section is designed to grow over time with topology diagrams, configuration
              excerpts, validation checklists and lessons learned. Sensitive production configurations
              are never reproduced.
            </p>
            <Link className="text-link" href="/blog">
              Explore technical notes <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="terminal-card">
            <div className="terminal-head">
              <span />
              <span />
              <span />
              <small>network-lab / overview</small>
            </div>
            <div className="terminal-body">
              <p>
                <b>$</b> lab status --summary
              </p>
              <p className="terminal-ok">
                ● ROUTING LAB <span>READY</span>
              </p>
              <p className="terminal-ok">
                ● SWITCHING LAB <span>READY</span>
              </p>
              <p className="terminal-wait">
                ● SECURITY LAB <span>IN PROGRESS</span>
              </p>
              <p className="terminal-muted"># Document every test. Validate every change.</p>
              <p>
                <b>$</b> <i className="cursor" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="section container">
        <div className="blog-heading">
          <SectionHeading
            eyebrow="07 / TECHNICAL BLOG"
            title="Notes from the field."
            description="Practical perspectives on network engineering, operations and infrastructure."
          />
          <Link href="/blog" className="text-link">
            All articles <ArrowRight size={16} />
          </Link>
        </div>
        <div className="blog-grid">
          {posts.slice(0, 3).map((post) => (
            <Link href={`/blog/${post.slug}`} className="blog-card" key={post.slug}>
              <div className="blog-meta">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="read-link">
                Read article <ChevronRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="08 / EDUCATION & TRAINING"
            title="Formal education and continuous learning."
            description="Academic background and selected additional technical training."
          />
          <div className="education-grid">
            {education.map((edu) => (
              <div className="education-card" key={edu.institution}>
                <strong>{edu.degree}</strong>
                <span>{edu.institution}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="section">
        <div className="container testimonial-placeholder">
          <span className="eyebrow">09 / TESTIMONIALS</span>
          <h2>Professional trust is built through collaboration.</h2>
          <p>
            Recommendations from colleagues and project stakeholders will be added here with their
            permission.
          </p>
          <span className="placeholder-label">TESTIMONIALS COMING SOON</span>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section container">
        <div className="contact-panel">
          <div>
            <span className="eyebrow">10 / CONTACT</span>
            <h2>Let&apos;s connect and build what&apos;s next.</h2>
            <p>
              For network engineering, infrastructure, security and technical operations
              opportunities, I&apos;d be glad to connect.
            </p>
            <div style={{ marginTop: "1.2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a href={`tel:${site.phone}`} style={{ color: "#e2e8f0" }}>
                <strong>Teléfono:</strong> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} style={{ color: "#e2e8f0" }}>
                <strong>Email:</strong> {site.email}
              </a>
              <span style={{ color: "#94a3b8" }}>
                <strong>Ubicación:</strong> {site.location}
              </span>
            </div>
          </div>
          <a className="button button-primary" href={`mailto:${site.email}`}>
            Start a conversation <ArrowUpRight size={17} />
          </a>
          <div className="contact-links">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
          <span className="contact-location">{site.locationDetail}</span>
        </div>
      </section>
</>
  );
}
