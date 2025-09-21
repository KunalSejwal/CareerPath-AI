import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Zap, 
  CheckCircle,
  ArrowRight 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Interview Trainer",
      description: "Practice with role-specific questions and get real-time feedback on your responses.",
      benefits: ["Personalized questions", "Real-time feedback", "Model answers", "Confidence building"],
      color: "primary"
    },
    {
      icon: Target,
      title: "Career Path Mapping",
      description: "Discover personalized career paths based on your skills, interests, and market trends.",
      benefits: ["Skill assessment", "Career matching", "Industry insights", "Growth planning"],
      color: "secondary"
    },
    {
      icon: TrendingUp,
      title: "Skill Gap Analysis",
      description: "Identify skills gaps and get personalized learning recommendations.",
      benefits: ["Gap identification", "Learning roadmaps", "Progress tracking", "Certification prep"],
      color: "accent"
    },
    {
      icon: BookOpen,
      title: "Learning Roadmaps",
      description: "Get customized learning paths to reach your career goals faster.",
      benefits: ["Personalized curriculum", "Flexible pacing", "Industry alignment", "Practical projects"],
      color: "success"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return {
          iconBg: "bg-primary/10",
          iconColor: "text-primary",
          border: "hover:border-primary/50"
        };
      case "secondary":
        return {
          iconBg: "bg-secondary/10",
          iconColor: "text-secondary",
          border: "hover:border-secondary/50"
        };
      case "accent":
        return {
          iconBg: "bg-accent/10",
          iconColor: "text-accent",
          border: "hover:border-accent/50"
        };
      case "success":
        return {
          iconBg: "bg-success/10",
          iconColor: "text-success",
          border: "hover:border-success/50"
        };
      default:
        return {
          iconBg: "bg-primary/10",
          iconColor: "text-primary",
          border: "hover:border-primary/50"
        };
    }
  };

  return (
    <section id="features" className="py-20 bg-gradient-feature">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <Zap className="h-4 w-4" />
            Core Features
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Career Success
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our AI-powered platform provides comprehensive tools to guide your career journey from exploration to excellence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => {
            const colorClasses = getColorClasses(feature.color);
            const Icon = feature.icon;
            
            return (
              <Card 
                key={index} 
                className={`group border border-border/50 ${colorClasses.border} transition-all duration-300 hover:shadow-xl animate-slide-up`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 ${colorClasses.iconBg} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`h-6 w-6 ${colorClasses.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-3">
                        <CheckCircle className={`h-4 w-4 ${colorClasses.iconColor}`} />
                        <span className="text-sm text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="feature" 
                    className="w-full mt-6 group"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-border/50">
          <div className="text-center animate-slide-up" style={{animationDelay: '0.5s'}}>
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-muted-foreground">Interview Success</div>
          </div>
          <div className="text-center animate-slide-up" style={{animationDelay: '0.6s'}}>
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">10K+</div>
            <div className="text-muted-foreground">Students Helped</div>
          </div>
          <div className="text-center animate-slide-up" style={{animationDelay: '0.7s'}}>
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
            <div className="text-muted-foreground">Career Paths</div>
          </div>
          <div className="text-center animate-slide-up" style={{animationDelay: '0.8s'}}>
            <div className="text-3xl md:text-4xl font-bold text-success mb-2">24/7</div>
            <div className="text-muted-foreground">AI Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;