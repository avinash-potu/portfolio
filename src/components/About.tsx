import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Award, Users, Briefcase, Target } from "lucide-react";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.scroll-reveal').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('visible');
              }, index * 100);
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

  const highlights = [
    {
      icon: Award,
      title: "9+ Years",
      description: "Professional Experience"
    },
    {
      icon: Users,
      title: "Team Leadership",
      description: "Managing up to 10 members"
    },
    {
      icon: Briefcase,
      title: "5+ Projects",
      description: "Delivered Successfully"
    },
    {
      icon: Target,
      title: "Quality Focus",
      description: "Bug Detection Expert"
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Passionate about delivering quality software through comprehensive testing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="scroll-reveal">
            <h3 className="text-2xl font-semibold mb-6 text-primary">Career Summary</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Over <strong className="text-foreground">9 years of experience</strong> in Manual Testing, Database Testing, 
                API Testing, Mobile Testing, GraphQL, BFF, and Gherkin feature file writing.
              </p>
              <p>
                Proven ability to <strong className="text-foreground">lead and manage teams</strong> of up to 10 members 
                across multiple projects simultaneously, coordinating testing efforts with Product and Development teams.
              </p>
              <p>
                Proficient in designing, developing, and executing comprehensive test processes, with extensive experience 
                in tools like <strong className="text-foreground">Postman, SoapUI, Jira, Rally, and Azure DevOps</strong>.
              </p>
              <p>
                Well-versed in <strong className="text-foreground">Agile methodologies</strong>, participating in sprint 
                planning, daily standups, and retrospectives. Experienced in leveraging Gen AI tools like Git Copilot for 
                test case generation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 scroll-reveal">
            {highlights.map((item, index) => (
              <Card 
                key={index} 
                className="p-6 gradient-border hover:scale-105 transition-transform duration-300"
              >
                <item.icon className="h-10 w-10 text-primary mb-4" />
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="scroll-reveal">
          <h3 className="text-2xl font-semibold mb-6 text-center text-primary">QA Leadership & Expertise</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 gradient-border">
              <h4 className="text-lg font-semibold mb-4 text-primary">Leadership Activities</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Lead and mentor QA teams of up to 10 members</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Sprint planning, backlog refinement, and retrospectives</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Coordinate testing efforts across Product and Dev teams</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Manage production deployments and release cycles</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Stakeholder communication and status reporting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Test strategy development and execution</span>
                </li>
              </ul>
            </Card>
            
            <Card className="p-6 gradient-border">
              <h4 className="text-lg font-semibold mb-4 text-primary">Technical Expertise</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Gen AI integration for test case generation (Git Copilot)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>GraphQL and BFF (Backend for Frontend) testing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>API automation with Postman, SoapUI, and REST Assured</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Database testing with SQL queries and validation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Mobile testing across iOS and Android platforms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>CI/CD integration with Jenkins and Azure DevOps</span>
                </li>
              </ul>
            </Card>
          </div>

          <h3 className="text-2xl font-semibold mb-6 text-center text-primary">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Manual Testing", "API Testing", "Database Testing", "Mobile Testing",
              "GraphQL Testing", "Gen AI Testing", "BFF Testing", "Agile/Scrum", 
              "Team Leadership", "Test Strategy", "Jira", "Rally", "Azure DevOps", 
              "Postman", "SoapUI", "Jenkins", "Git", "SQL", "Gherkin", 
              "Defect Management", "Sprint Planning", "Regression Testing", 
              "Integration Testing", "Production Deployment"
            ].map((skill, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
