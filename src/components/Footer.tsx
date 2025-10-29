import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-border/50 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Avinash Reddy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
