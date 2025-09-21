import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  Target, 
  TrendingUp, 
  BookOpen,
  Award,
  CheckCircle,
  AlertCircle,
  Plus
} from "lucide-react";
import skillImage from "@/assets/skill-analysis.jpg";

const SkillAnalysis = () => {
  const skillCategories = [
    {
      name: "Technical Skills",
      progress: 75,
      skills: [
        { name: "JavaScript", level: 85, status: "strong" },
        { name: "React", level: 78, status: "strong" },
        { name: "Python", level: 45, status: "gap" },
        { name: "Machine Learning", level: 25, status: "gap" }
      ],
      color: "primary"
    },
    {
      name: "Soft Skills",
      progress: 88,
      skills: [
        { name: "Communication", level: 92, status: "strong" },
        { name: "Leadership", level: 85, status: "strong" },
        { name: "Problem Solving", level: 89, status: "strong" },
        { name: "Time Management", level: 75, status: "developing" }
      ],
      color: "secondary"
    },
    {
      name: "Industry Knowledge",
      progress: 62,
      skills: [
        { name: "Agile/Scrum", level: 70, status: "developing" },
        { name: "Cloud Computing", level: 55, status: "gap" },
        { name: "Data Analytics", level: 40, status: "gap" },
        { name: "DevOps", level: 35, status: "gap" }
      ],
      color: "accent"
    }
  ];

  const recommendations = [
    {
      title: "JavaScript Advanced Concepts",
      provider: "TechLearn Pro",
      duration: "6 weeks",
      type: "Course",
      priority: "high",
      icon: BookOpen
    },
    {
      title: "Python for Data Science",
      provider: "DataCamp",
      duration: "8 weeks",
      type: "Certification",
      priority: "high",
      icon: Award
    },
    {
      title: "AWS Cloud Practitioner",
      provider: "Amazon Web Services",
      duration: "4 weeks",
      type: "Certification",
      priority: "medium",
      icon: Award
    },
    {
      title: "Machine Learning Fundamentals",
      provider: "Coursera",
      duration: "10 weeks",
      type: "Course",
      priority: "medium",
      icon: BookOpen
    }
  ];

  const getSkillStatusIcon = (status: string) => {
    switch (status) {
      case "strong":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "developing":
        return <TrendingUp className="h-4 w-4 text-secondary" />;
      case "gap":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Target className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "medium":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "low":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <Badge variant="outline" className="mb-4">
            <BarChart3 className="h-4 w-4 mr-2" />
            Skill Analysis
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Bridge Your{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Skill Gaps
            </span>{" "}
            with AI Insights
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get comprehensive skill assessments and personalized learning recommendations to accelerate your career growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Skill Analysis Dashboard */}
          <div className="space-y-8">
            <div className="relative">
              <img
                src={skillImage}
                alt="Skill Analysis Dashboard"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent rounded-2xl"></div>
              
              {/* Floating Skill Card */}
              <div className="absolute -bottom-4 -right-4 p-4 bg-card rounded-xl shadow-lg border border-border/50 animate-float">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Skill Match: 85%</span>
                </div>
              </div>
            </div>

            {/* Skill Overview */}
            <Card className="animate-slide-up" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Your Skill Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {skillCategories.map((category, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-foreground">{category.name}</h4>
                      <span className="text-sm text-muted-foreground">{category.progress}%</span>
                    </div>
                    <Progress value={category.progress} className="h-2" />
                    <div className="grid grid-cols-2 gap-2">
                      {category.skills.slice(0, 4).map((skill, skillIndex) => (
                        <div key={skillIndex} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            {getSkillStatusIcon(skill.status)}
                            <span className="text-foreground">{skill.name}</span>
                          </div>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Learning Recommendations */}
          <div className="space-y-8">
            <div className="animate-slide-up" style={{animationDelay: '0.3s'}}>
              <h3 className="text-2xl font-bold text-foreground mb-2">Personalized Learning Path</h3>
              <p className="text-muted-foreground mb-6">
                Based on your skill analysis and career goals, here are our AI-powered recommendations to accelerate your growth.
              </p>
            </div>

            <div className="space-y-4">
              {recommendations.map((rec, index) => {
                const Icon = rec.icon;
                return (
                  <Card 
                    key={index}
                    className="group hover:shadow-lg transition-all duration-300 border border-border/50 hover:border-primary/50 animate-slide-up"
                    style={{animationDelay: `${(index + 4) * 0.1}s`}}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground">{rec.title}</h4>
                              <p className="text-sm text-muted-foreground">{rec.provider}</p>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={getPriorityColor(rec.priority)}
                            >
                              {rec.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>📚 {rec.type}</span>
                            <span>⏱️ {rec.duration}</span>
                          </div>
                          <Button variant="outline" size="sm" className="w-full group">
                            <Plus className="h-4 w-4 mr-2" />
                            Add to Learning Path
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Analysis Features */}
            <Card className="animate-slide-up" style={{animationDelay: '0.8s'}}>
              <CardHeader>
                <CardTitle>Analysis Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Real-time skill tracking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Industry benchmarking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Gap identification</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Learning recommendations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Progress monitoring</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm">Certification tracking</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{animationDelay: '0.9s'}}>
              <Button variant="hero" size="lg" className="flex-1 group">
                Start Skill Assessment
                <TrendingUp className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Sample Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillAnalysis;