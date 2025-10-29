import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Download } from "lucide-react";

const Contact = () => {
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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "avinashreddy.potu@gmail.com",
      link: "mailto:avinashreddy.potu@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8074621383",
      link: "tel:+918074621383"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/avinash-reddy-171284248"
    }
  ];

  const resumeUrl = "https://docs.google.com/document/d/19cV9QDkOqqWg7pUbs6SDMp1G3hSRzaRK/edit?usp=sharing&ouid=101043131605677574524&rtpof=true&sd=true";

  return (
    <section id="contact" ref={sectionRef} className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's discuss how I can contribute to your team's success
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <div className="space-y-6 scroll-reveal">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="p-4 gradient-border hover:glow-effect transition-all duration-300"
              >
                {info.link ? (
                  <a
                    href={info.link}
                    className="flex items-center gap-4 group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium">{info.value}</p>
                    </div>
                  </div>
                )}
              </Card>
            ))}

            <div className="pt-4">
              <h4 className="text-sm font-semibold mb-4">Connect with me:</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-lg bg-primary/20 border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 group glow-effect"
                    aria-label={social.label}
                  >
                    <social.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Info & CTA */}
          <div className="scroll-reveal space-y-6">
            <Card className="p-6 gradient-border">
              <h3 className="text-xl font-semibold mb-4">Why Work With Me?</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>9+ years of proven QA expertise</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Strong team leadership and management skills</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Extensive experience with Agile methodologies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Proficient in modern testing tools and frameworks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2 mt-1">✓</span>
                  <span>Gen AI integration for test automation</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 gradient-border bg-gradient-to-br from-primary/5 to-accent/5">
              <h3 className="text-xl font-semibold mb-4">Ready to Connect?</h3>
              <p className="text-muted-foreground mb-6">
                I'm currently open to new opportunities and would love to discuss how I can contribute to your team's success.
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:avinashreddy.potu@gmail.com"
                  aria-label="Send email to Avinash Reddy"
                  className={`${buttonVariants({ size: "lg" })} w-full bg-primary hover:bg-primary/90 glow-effect`}
                  target="_blank"
                  rel="noopener"
                >
                  <Mail className="mr-2 h-5 w-5 inline" />
                  <span>Send me an email</span>
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonVariants({ variant: "outline", size: "lg" })} w-full border-primary/30 hover:bg-primary/10`}
                >
                  <Download className="mr-2 h-5 w-5 inline" />
                  <span>Download Resume</span>
                </a>
              </div>
            </Card>
          </div>
        </div>

        {/* Education */}
        <Card className="p-6 gradient-border scroll-reveal">
          <h3 className="text-xl font-semibold mb-4">Education</h3>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <span className="text-2xl">🎓</span>
            </div>
            <div>
              <h4 className="font-semibold text-lg">Bachelor of Technology</h4>
              <p className="text-muted-foreground">Avanthi College of Engineering, JNTUH</p>
              <p className="text-sm text-muted-foreground mt-1">Graduated 2015 • 74.29%</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
