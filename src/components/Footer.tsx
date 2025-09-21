import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  GraduationCap, 
  Mail, 
  MapPin, 
  Phone,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowUp
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Interview Prep", href: "#interview" },
      { name: "Career Paths", href: "#careers" },
      { name: "Skill Analysis", href: "#skills" },
      { name: "Pricing", href: "#pricing" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Blog", href: "#blog" },
      { name: "Press", href: "#press" },
      { name: "Contact", href: "#contact" },
    ],
    resources: [
      { name: "Help Center", href: "#help" },
      { name: "Documentation", href: "#docs" },
      { name: "API Reference", href: "#api" },
      { name: "Community", href: "#community" },
      { name: "Status", href: "#status" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "GDPR", href: "#gdpr" },
      { name: "Accessibility", href: "#accessibility" },
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: "#facebook", name: "Facebook" },
    { icon: Twitter, href: "#twitter", name: "Twitter" },
    { icon: Linkedin, href: "#linkedin", name: "LinkedIn" },
    { icon: Instagram, href: "#instagram", name: "Instagram" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-primary to-accent rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">CareerCraft AI</h3>
                <p className="text-sm text-muted-foreground">Powered by Google Gen AI</p>
              </div>
            </div>
            
            <p className="text-muted-foreground max-w-md">
              Empowering students and professionals to discover their perfect career paths through AI-driven insights, personalized guidance, and comprehensive skill development.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">careercraftai.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">+91 85120100XX</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">New Delhi, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                    asChild
                  >
                    <a href={social.href} aria-label={social.name}>
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:col-span-3">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

      {/* Bottom Section */}
<div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
  <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground justify-center">
    <span>© 2025 CareerCraft AI. All rights reserved.</span>
    <div className="flex gap-4 justify-center">
      {footerLinks.legal.slice(0, 3).map((link, index) => (
        <a 
          key={index}
          href={link.href}
          className="hover:text-primary transition-colors"
        >
          {link.name}
        </a>
      ))}
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={scrollToTop}
            className="group"
          >
            Back to Top
            <ArrowUp className="h-4 w-4 ml-2 group-hover:translate-y-[-2px] transition-transform" />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;