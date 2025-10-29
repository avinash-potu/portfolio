import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Briefcase } from "lucide-react";

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.scroll-reveal').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('visible');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Bluebeam Org Admin Portal",
      client: "Bluebeam - US",
      period: "Jun 2025 - Present",
      description: "Cloud-based subscription and user management platform for AEC firms. Streamlines license provisioning, bulk migrations, and SSO integration with Azure AD and Okta.",
      testingApproach: ["Functional Testing", "Mobile Testing", "API Testing", "DB Testing", "GraphQL", "BFF"],
      technologies: ["Java", "React", "XML", "GraphQL", "Azure"],
      achievements: [
        "Implemented Gen AI for test case generation",
        "Managed production deployments",
        "Led QA team across multiple sprints"
      ],
      link: "https://app.bluebeam.com/org-admin"
    },
    {
      title: "MyQuest & Quest Direct",
      client: "Quest Diagnostics - US",
      period: "Dec 2019 - Jun 2025",
      description: "Customer interface module for lab testing and appointment scheduling. Enables patients to manage healthcare, schedule appointments, and access lab results.",
      testingApproach: ["Functional Testing", "Mobile Testing", "API Testing", "DB Testing", "Automation"],
      technologies: ["Java", "Angular", "XML", "Gherkin"],
      achievements: [
        "Led team of 10 QA members",
        "Implemented automated testing framework",
        "Reduced defect rate by comprehensive testing"
      ],
      link: "https://myquest.questdiagnostics.com"
    },
    {
      title: "Quanum Plus",
      client: "Scipher - USA",
      period: "Feb 2019 - Dec 2019",
      description: "Pilot project enabling Scipher to offer Prism R/A test using Quest Diagnostics network. Integration of multiple healthcare systems for seamless patient experience.",
      testingApproach: ["API Testing", "End to End Testing", "Integration Testing"],
      technologies: ["MuleSoft", "Postman", "PowerShell"],
      achievements: [
        "Tested Experience, Process, and System APIs",
        "Established E2E testing framework",
        "Coordinated multi-team integration"
      ],
      link: null
    },
    {
      title: "Health Management System",
      client: "UK Healthcare Provider",
      period: "May 2017 - Jan 2019",
      description: "Private healthcare system maintaining drugs, patients, nurses, and doctors information. Reduced manual record-keeping and enabled remote data access.",
      testingApproach: ["Manual Testing", "Test Automation"],
      technologies: ["Java", "HTML", "XML", "Selenium", "TestNG"],
      achievements: [
        "Developed automated test scripts",
        "Improved data management efficiency",
        "Reduced manual testing time"
      ],
      link: null
    },
    {
      title: "Saddidly Digital Wallet",
      client: "Dialuz - Saudi Arabia",
      period: "Nov 2015 - May 2017",
      description: "First-of-its-kind digital wallet in Saudi Arabia. Provides financial services, mobile recharges, gift cards, and peer-to-peer value transfer.",
      testingApproach: ["Manual Testing", "Mobile Testing"],
      technologies: ["Java", "HTML", "SeeTest"],
      achievements: [
        "Tested across multiple telecom operators",
        "Ensured secure payment processing",
        "Validated mobile app functionality"
      ],
      link: null
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-6 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Diverse portfolio of successful QA implementations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
              <Card
                key={index}
                className={`p-6 gradient-border hover:scale-105 hover:glow-effect transition-all duration-300 scroll-reveal flex flex-col ${project.link ? "cursor-pointer" : ""}`}
                onClick={() => {
                  if (project.link) window.open(project.link, "_blank", "noopener,noreferrer");
                }}
                role={project.link ? "link" : undefined}
                tabIndex={project.link ? 0 : undefined}
                onKeyDown={(e) => {
                  if (project.link && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    window.open(project.link, "_blank", "noopener,noreferrer");
                  }
                }}
              >
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold mb-1 gradient-text">
                      {project.title}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 transition-colors"
                        aria-label={`Visit ${project.title}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{project.client}</p>
                  <p className="text-xs text-muted-foreground mt-1">{project.period}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Testing Approach:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.testingApproach.map((approach, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {approach}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <h4 className="text-sm font-semibold mb-2">Key Achievements:</h4>
                <ul className="space-y-1">
                  {project.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start">
                      <span className="text-primary mr-2 mt-0.5">✓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
