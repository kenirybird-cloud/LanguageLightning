import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, ChevronLeft, Play, Target, BookOpen, Users, FileText, CheckCircle } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: () => void;
}

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  content: React.ReactNode;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps: OnboardingStep[] = [
    {
      id: "welcome",
      title: "Welcome to EcoCareer Explorer",
      description: "Your journey to a sustainable career starts here",
      icon: Target,
      content: (
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto forest-bg-100 rounded-full flex items-center justify-center">
            <Target className="w-8 h-8 forest-text-600" />
          </div>
          <h3 className="text-xl font-semibold forest-text-700">Discover Your Green Career Path</h3>
          <p className="forest-text-600 max-w-md mx-auto">
            This guided exploration will help you identify environmental career opportunities that align with your values, skills, and interests through 7 structured stages.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="w-8 h-8 mx-auto forest-bg-200 rounded-full flex items-center justify-center mb-2">
                <span className="text-sm font-medium forest-text-700">7</span>
              </div>
              <p className="text-xs forest-text-600">Exploration Stages</p>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 mx-auto forest-bg-200 rounded-full flex items-center justify-center mb-2">
                <CheckCircle className="w-4 h-4 forest-text-700" />
              </div>
              <p className="text-xs forest-text-600">Progress Tracking</p>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 mx-auto forest-bg-200 rounded-full flex items-center justify-center mb-2">
                <FileText className="w-4 h-4 forest-text-700" />
              </div>
              <p className="text-xs forest-text-600">Export Results</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "stages",
      title: "The 7-Stage Journey",
      description: "Each stage builds on the previous to create your complete career picture",
      icon: BookOpen,
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold forest-text-700 text-center mb-6">Your Exploration Path</h3>
          <div className="space-y-3">
            {[
              { stage: 1, name: "Values & Interests", desc: "Identify what motivates you" },
              { stage: 2, name: "Skills Assessment", desc: "Evaluate your current abilities" },
              { stage: 3, name: "Career Themes", desc: "Explore environmental sectors" },
              { stage: 4, name: "Education Paths", desc: "Find learning opportunities" },
              { stage: 5, name: "Industry Sectors", desc: "Research market trends" },
              { stage: 6, name: "Experience Planning", desc: "Plan hands-on learning" },
              { stage: 7, name: "Action Plan", desc: "Create your roadmap" }
            ].map((item) => (
              <div key={item.stage} className="flex items-center p-3 border forest-border-200 rounded-lg">
                <div className="w-8 h-8 forest-bg-500 text-white rounded-full flex items-center justify-center mr-3 text-sm font-medium">
                  {item.stage}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium forest-text-700">{item.name}</h4>
                  <p className="text-sm forest-text-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "features",
      title: "Key Features",
      description: "Tools designed to support your exploration",
      icon: Users,
      content: (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold forest-text-700 text-center">What You'll Use</h3>
          
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-start p-4 border forest-border-200 rounded-lg">
              <div className="w-10 h-10 forest-bg-100 rounded-lg flex items-center justify-center mr-3">
                <Target className="w-5 h-5 forest-text-600" />
              </div>
              <div>
                <h4 className="font-medium forest-text-700">Anchor Questions</h4>
                <p className="text-sm forest-text-600 mt-1">Guided prompts to help you reflect and discover insights at each stage</p>
              </div>
            </div>

            <div className="flex items-start p-4 border forest-border-200 rounded-lg">
              <div className="w-10 h-10 forest-bg-100 rounded-lg flex items-center justify-center mr-3">
                <FileText className="w-5 h-5 forest-text-600" />
              </div>
              <div>
                <h4 className="font-medium forest-text-700">Response Tracking</h4>
                <p className="text-sm forest-text-600 mt-1">Save your thoughts, insights, and action items as you explore</p>
              </div>
            </div>

            <div className="flex items-start p-4 border forest-border-200 rounded-lg">
              <div className="w-10 h-10 forest-bg-100 rounded-lg flex items-center justify-center mr-3">
                <BookOpen className="w-5 h-5 forest-text-600" />
              </div>
              <div>
                <h4 className="font-medium forest-text-700">Stage Resources</h4>
                <p className="text-sm forest-text-600 mt-1">Curated tools and links specific to each exploration stage</p>
              </div>
            </div>

            <div className="flex items-start p-4 border forest-border-200 rounded-lg">
              <div className="w-10 h-10 forest-bg-100 rounded-lg flex items-center justify-center mr-3">
                <CheckCircle className="w-5 h-5 forest-text-600" />
              </div>
              <div>
                <h4 className="font-medium forest-text-700">Progress Dashboard</h4>
                <p className="text-sm forest-text-600 mt-1">Track completion and review all your responses in one place</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "tips",
      title: "Tips for Success",
      description: "Get the most out of your career exploration",
      icon: Play,
      content: (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold forest-text-700 text-center">Making the Most of Your Journey</h3>
          
          <div className="space-y-4">
            <div className="p-4 forest-bg-50 rounded-lg border-l-4 forest-border-500">
              <h4 className="font-medium forest-text-700 mb-2">Take Your Time</h4>
              <p className="text-sm forest-text-600">There's no rush. Each stage builds on the previous, so give yourself time to reflect thoughtfully.</p>
            </div>

            <div className="p-4 forest-bg-50 rounded-lg border-l-4 forest-border-500">
              <h4 className="font-medium forest-text-700 mb-2">Be Honest</h4>
              <p className="text-sm forest-text-600">The more authentic your responses, the more valuable your final career insights will be.</p>
            </div>

            <div className="p-4 forest-bg-50 rounded-lg border-l-4 forest-border-500">
              <h4 className="font-medium forest-text-700 mb-2">Use the Resources</h4>
              <p className="text-sm forest-text-600">Each stage includes helpful tools and links. These are carefully chosen to support your exploration.</p>
            </div>

            <div className="p-4 forest-bg-50 rounded-lg border-l-4 forest-border-500">
              <h4 className="font-medium forest-text-700 mb-2">Save Everything</h4>
              <p className="text-sm forest-text-600">Your responses are automatically saved, and you can export everything as a PDF when complete.</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen forest-bg-25 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl forest-border-200">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <currentStepData.icon className="w-8 h-8 forest-text-600 mr-3" />
            <Badge variant="outline" className="forest-text-600">
              Step {currentStep + 1} of {steps.length}
            </Badge>
          </div>
          <CardTitle className="text-2xl forest-text-700">{currentStepData.title}</CardTitle>
          <p className="forest-text-600 mt-2">{currentStepData.description}</p>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="min-h-[400px]">
            {currentStepData.content}
          </div>

          <div className="flex justify-between items-center mt-8 pt-6 border-t forest-border-200">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="forest-border-300 forest-text-600"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <div className="flex gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index <= currentStep ? 'forest-bg-500' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={nextStep}
              className="forest-bg-500 hover:forest-bg-600 text-white"
            >
              {currentStep === steps.length - 1 ? 'Start Exploring' : 'Next'}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}