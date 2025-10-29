import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Database, Code, TestTube, Workflow, Cloud, Cpu } from "lucide-react";

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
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
  }, [isVisible]);

  const skillCategories = [
    {
      icon: TestTube,
      title: "Testing Types",
      skills: [
        { name: "Manual Testing", level: 95 },
        { name: "API Testing", level: 90 },
        { name: "Database Testing", level: 88 },
        { name: "Mobile Testing", level: 85 },
        { name: "GraphQL Testing", level: 82 }
      ]
    },
    {
      icon: Code,
      title: "Tools & Technologies",
      skills: [
        { name: "Postman", level: 92 },
        { name: "SoapUI", level: 85 },
        { name: "SQL Developer", level: 88 },
        { name: "Git", level: 87 },
        { name: "Jenkins", level: 80 }
      ]
    },
    {
      icon: Workflow,
      title: "Project Management",
      skills: [
        { name: "Jira", level: 93 },
        { name: "Rally", level: 88 },
        { name: "Azure DevOps", level: 90 },
        { name: "Agile/Scrum", level: 94 },
        { name: "Test Strategy", level: 91 }
      ]
    },
    {
      icon: Database,
      title: "Databases",
      skills: [
        { name: "Oracle SQL", level: 87 },
        { name: "AWS DynamoDB", level: 82 },
        { name: "PostgreSQL", level: 85 },
        { name: "PG Admin", level: 83 }
      ]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: [
        { name: "Microsoft Azure", level: 80 },
        { name: "Grafana", level: 78 },
        { name: "OpenSearch", level: 75 },
        { name: "CI/CD", level: 82 }
      ]
    },
    {
      icon: Cpu,
      title: "Automation & AI",
      skills: [
        { name: "Gherkin", level: 90 },
        { name: "Test Automation", level: 85 },
        { name: "Git Copilot", level: 83 },
        { name: "Gen AI", level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-6 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Expertise across various testing domains and technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <Card 
              key={catIndex} 
              className="p-6 gradient-border hover:glow-effect transition-all duration-300 scroll-reveal"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] rounded-full transition-all duration-1000 ease-out ${
                          isVisible ? 'animate-skill-bar' : 'w-0'
                        }`}
                        style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
