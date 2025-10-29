import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar } from "lucide-react";

const Experience = () => {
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

  const experiences = [
    {
      title: "Senior QA Analyst",
      company: "Nemetschek India Pvt Ltd",
      period: "Jun 2025 - Present",
      location: "India",
      description: "Leading QA efforts for Bluebeam, focusing on cloud-based subscription and user management platform for AEC firms.",
      highlights: [
        "Managing QA team and sprint planning",
        "Writing test cases using Gen AI - Git Copilot",
        "GraphQL and BFF testing",
        "Production planning and deployment tracking",
        "Identifying logs in Grafana"
      ],
      technologies: ["Java", "React", "GraphQL", "Grafana", "Azure"]
    },
    {
      title: "Test Lead",
      company: "HCL Technologies",
      period: "Oct 2022 - Jun 2025",
      location: "Hyderabad",
      description: "Led testing initiatives for Quest Diagnostics MyQuest platform, managing team and coordinating with offshore teams.",
      highlights: [
        "Team management and task assignment",
        "API and Mobile testing",
        "Gherkin feature file writing",
        "Sprint deployment tracking",
        "DMM coordination with Tech Leads"
      ],
      technologies: ["Java", "Angular", "Postman", "Jira", "Jenkins"]
    },
    {
      title: "Senior Software Test Engineer",
      company: "Quest Diagnostics HTAS India",
      period: "Feb 2019 - Oct 2022",
      location: "Hyderabad",
      description: "Executed comprehensive testing for healthcare applications including end-to-end and integration testing.",
      highlights: [
        "End-to-End testing",
        "MuleSoft API testing",
        "Database testing",
        "Automation framework setup",
        "Defect tracking and resolution"
      ],
      technologies: ["MuleSoft", "Postman", "SQL", "Rally", "PowerShell"]
    },
    {
      title: "Software Test Engineer",
      company: "Forte Tech Solutions",
      period: "Oct 2015 - Feb 2019",
      location: "Hyderabad",
      description: "Performed manual and automated testing for healthcare and fintech applications.",
      highlights: [
        "Test case development",
        "Manual and automated testing",
        "Mobile application testing",
        "Sprint participation",
        "Regression testing"
      ],
      technologies: ["Selenium", "TestNG", "Java", "SeeTest", "Git"]
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            9+ years of professional journey in quality assurance
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`scroll-reveal relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? "" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-effect z-10" />

                {/* Content Card */}
                <Card
                  className={`p-6 gradient-border hover:scale-105 transition-transform duration-300 ${
                    index % 2 === 0 ? "md:text-right" : "md:col-start-2"
                  }`}
                >
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold mb-2 gradient-text">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2 justify-start md:justify-start">
                      <Building2 className="h-4 w-4" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start md:justify-start">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 text-left">
                    {exp.description}
                  </p>

                  <div className="mb-4 text-left">
                    <h4 className="font-semibold mb-2 text-sm">Key Highlights:</h4>
                    <ul className="space-y-1">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-start">
                    {exp.technologies.map((tech, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>

                {/* Empty space for alternating layout */}
                {index % 2 === 0 && <div className="hidden md:block" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
