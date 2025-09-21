import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Brain, 
  Target, 
  Lightbulb,
  PlayCircle,
  CheckCircle,
  TrendingUp
} from "lucide-react";
import interviewImage from "@/assets/interview-prep.jpg";

const InterviewPrep = () => {
  const interviewFlow = [
    {
      step: 1,
      title: "Upload Resume & Job Description",
      description: "Share your resume and target job posting to get personalized preparation.",
      icon: Target,
      color: "primary"
    },
    {
      step: 2,
      title: "AI Generates Role-Specific Questions",
      description: "Our AI creates tailored interview questions based on your target role.",
      icon: Brain,
      color: "secondary"
    },
    {
      step: 3,
      title: "Practice with Mock Interviews",
      description: "Answer questions and receive real-time feedback on your responses.",
      icon: MessageSquare,
      color: "accent"
    },
    {
      step: 4,
      title: "Get Personalized Improvement Tips",
      description: "Receive actionable feedback to refine your interview skills.",
      icon: Lightbulb,
      color: "success"
    }
  ];

  const features = [
    "Role-specific question generation",
    "Real-time response analysis",
    "Model answer suggestions",
    "Confidence building exercises",
    "Industry-specific scenarios",
    "Progress tracking dashboard"
  ];

  return (
    <section id="interview" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                <Brain className="h-4 w-4 mr-2" />
                AI Interview Trainer
              </Badge>
              
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Master Your{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Interview Skills
                </span>{" "}
                with AI
              </h2>
              
              <p className="text-xl text-muted-foreground">
                Practice with our AI-powered interview simulator that provides personalized questions and real-time feedback to boost your confidence.
              </p>
            </div>

            {/* Interview Flow */}
            <div className="space-y-4">
              {interviewFlow.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index}
                    className="flex gap-4 p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-300 animate-slide-up"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full bg-${item.color}/10 flex items-center justify-center`}>
                        <Icon className={`h-5 w-5 text-${item.color}`} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-primary">Step {item.step}</span>
                      </div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">What You'll Get:</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 animate-slide-up"
                    style={{animationDelay: `${(index + 4) * 0.1}s`}}
                  >
                    <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                <PlayCircle className="h-5 w-5 mr-2" />
                Start Mock Interview
              </Button>
              <Button variant="outline" size="lg">
                View Sample Questions
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative animate-slide-up" style={{animationDelay: '0.3s'}}>
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div className="relative">
                <img
                  src={interviewImage}
                  alt="AI Interview Preparation"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Interview Simulation</h3>
                    <Badge variant="outline" className="text-success border-success">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      95% Success Rate
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Current Question:</p>
                      <p className="text-sm font-medium">"Tell me about a challenging project you worked on..."</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted h-2 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-gradient-to-r from-primary to-accent rounded-full"></div>
                      </div>
                      <span className="text-xs text-muted-foreground">75% Complete</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 p-4 bg-card rounded-xl shadow-lg border border-border/50 animate-float">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 p-4 bg-card rounded-xl shadow-lg border border-border/50 animate-float" style={{animationDelay: '2s'}}>
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">AI Powered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterviewPrep;