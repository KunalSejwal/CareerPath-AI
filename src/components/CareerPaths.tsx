import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Palette, 
  BarChart, 
  Shield, 
  Stethoscope, 
  Building,
  ArrowRight,
  TrendingUp,
  Users,
  DollarSign
} from "lucide-react";
import careerImage from "@/assets/career-path.jpg";

const CareerPaths = () => {
  const careerCategories = [
    {
      icon: Code,
      title: "Technology",
      description: "Software development, AI, cybersecurity, and more",
      roles: ["Software Engineer", "Data Scientist", "AI Specialist", "DevOps Engineer"],
      growth: "+22%",
      salary: "$95K+",
      color: "primary"
    },
    {
      icon: Palette,
      title: "Design & Creative",
      description: "UI/UX design, digital marketing, content creation",
      roles: ["UX Designer", "Digital Marketer", "Content Creator", "Brand Manager"],
      growth: "+13%",
      salary: "$65K+",
      color: "secondary"
    },
    {
      icon: BarChart,
      title: "Business & Finance",
      description: "Management, consulting, finance, and analytics",
      roles: ["Business Analyst", "Consultant", "Financial Advisor", "Product Manager"],
      growth: "+8%",
      salary: "$75K+",
      color: "accent"
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      description: "Medical, nursing, healthcare technology",
      roles: ["Healthcare IT", "Medical Assistant", "Health Analyst", "Telemedicine"],
      growth: "+16%",
      salary: "$70K+",
      color: "success"
    }
  ];

  const pathwaySteps = [
    {
      step: 1,
      title: "Skill Assessment",
      description: "Analyze your current skills and interests"
    },
    {
      step: 2,
      title: "Career Matching",
      description: "AI matches you with suitable career paths"
    },
    {
      step: 3,
      title: "Learning Plan",
      description: "Get personalized roadmap to reach your goals"
    },
    {
      step: 4,
      title: "Success Tracking",
      description: "Monitor progress and adjust your path"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return {
          iconBg: "bg-primary/10",
          iconColor: "text-primary",
          border: "hover:border-primary/50",
          badge: "bg-primary/10 text-primary"
        };
      case "secondary":
        return {
          iconBg: "bg-secondary/10",
          iconColor: "text-secondary",
          border: "hover:border-secondary/50",
          badge: "bg-secondary/10 text-secondary"
        };
      case "accent":
        return {
          iconBg: "bg-accent/10",
          iconColor: "text-accent",
          border: "hover:border-accent/50",
          badge: "bg-accent/10 text-accent"
        };
      case "success":
        return {
          iconBg: "bg-success/10",
          iconColor: "text-success",
          border: "hover:border-success/50",
          badge: "bg-success/10 text-success"
        };
      default:
        return {
          iconBg: "bg-primary/10",
          iconColor: "text-primary",
          border: "hover:border-primary/50",
          badge: "bg-primary/10 text-primary"
        };
    }
  };

  return (
    <section id="careers" className="py-20 bg-gradient-feature">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <Badge variant="outline" className="mb-4">
            <Building className="h-4 w-4 mr-2" />
            Career Exploration
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Explore{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Career Opportunities
            </span>{" "}
            Tailored for You
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Discover career paths that align with your skills, interests, and market demand. Our AI analyzes thousands of career options to find your perfect match.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Career Categories */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">Popular Career Categories</h3>
            <div className="grid gap-4">
              {careerCategories.map((category, index) => {
                const colorClasses = getColorClasses(category.color);
                const Icon = category.icon;
                
                return (
                  <Card 
                    key={index}
                    className={`group border border-border/50 ${colorClasses.border} transition-all duration-300 hover:shadow-lg animate-slide-up`}
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 ${colorClasses.iconBg} rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className={`h-5 w-5 ${colorClasses.iconColor}`} />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{category.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{category.description}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge className={colorClasses.badge}>
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {category.growth}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Avg. Salary:</span>
                          <span className="font-semibold text-foreground">{category.salary}</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {category.roles.slice(0, 3).map((role, roleIndex) => (
                            <Badge key={roleIndex} variant="secondary" className="text-xs">
                              {role}
                            </Badge>
                          ))}
                          {category.roles.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{category.roles.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Career Discovery Process */}
          <div className="space-y-8">
            <div className="relative">
              <img
                src={careerImage}
                alt="Career Path Visualization"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent rounded-2xl"></div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Your Career Discovery Journey</h3>
              
              <div className="space-y-4">
                {pathwaySteps.map((step, index) => (
                  <div 
                    key={index}
                    className="flex gap-4 p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-300 animate-slide-up"
                    style={{animationDelay: `${(index + 4) * 0.1}s`}}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">{step.step}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="lg" className="w-full group">
                Discover Your Career Path
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border/50">
          <div className="text-center animate-slide-up" style={{animationDelay: '0.9s'}}>
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground text-sm">Career Paths</div>
          </div>
          <div className="text-center animate-slide-up" style={{animationDelay: '1s'}}>
            <div className="text-3xl font-bold text-secondary mb-2">15K+</div>
            <div className="text-muted-foreground text-sm">Job Matches</div>
          </div>
          <div className="text-center animate-slide-up" style={{animationDelay: '1.1s'}}>
            <div className="text-3xl font-bold text-accent mb-2">92%</div>
            <div className="text-muted-foreground text-sm">Match Accuracy</div>
          </div>
          <div className="text-center animate-slide-up" style={{animationDelay: '1.2s'}}>
            <div className="text-3xl font-bold text-success mb-2">85%</div>
            <div className="text-muted-foreground text-sm">Career Switch Success</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerPaths;