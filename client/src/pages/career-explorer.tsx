import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StageNavigation } from "@/components/stage-navigation";
import { ThemeCards } from "@/components/theme-cards";
import { AnchorQuestions } from "@/components/anchor-questions";
import { ResponseForm } from "@/components/response-form";
import { ProgressSidebar } from "@/components/progress-sidebar";
import { useCareerData } from "@/hooks/use-career-data";
import { generatePDF } from "@/lib/pdf-export";
import { sendEmail } from "@/lib/email-service";
import { useToast } from "@/hooks/use-toast";
import { Menu, Save, HelpCircle } from "lucide-react";

export default function CareerExplorer() {
  const params = useParams();
  const currentStage = parseInt(params.stageId || "3") || 3;
  const [sessionId] = useState(() => crypto.randomUUID());
  const { toast } = useToast();
  
  const {
    session,
    themes,
    questions,
    responses,
    stageResources,
    updateSession,
    createResponse,
    isLoading
  } = useCareerData(sessionId, currentStage);

  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<number[]>([]);

  useEffect(() => {
    if (session) {
      setSelectedThemes(session.selectedThemes || []);
    }
  }, [session]);

  const stageNames = [
    "Values & Interests",
    "Skills Assessment", 
    "Career Themes",
    "Education Paths",
    "Industry Sectors",
    "Experience Planning",
    "Action Plan"
  ];

  const stageDescriptions = [
    "Identify your core environmental values and what motivates you to pursue sustainable career paths.",
    "Assess your current skills and identify areas for development in environmental and technical competencies.",
    "Explore different environmental career themes and discover which sectors align with your interests.",
    "Research education pathways, degree programs, and certifications needed for your chosen career direction.",
    "Dive deep into specific industry sectors and understand market trends and opportunities.",
    "Plan hands-on experiences through internships, projects, and volunteer opportunities.",
    "Create a concrete action plan with goals, timelines, and next steps for your green career journey."
  ];

  const completedStages = session?.completedStages || [];
  const progressPercentage = (completedStages.length / 7) * 100;

  const handleThemeSelection = async (themeId: string) => {
    const newSelectedThemes = selectedThemes.includes(themeId)
      ? selectedThemes.filter(id => id !== themeId)
      : [...selectedThemes, themeId];
    
    setSelectedThemes(newSelectedThemes);
    
    if (session) {
      await updateSession.mutateAsync({
        selectedThemes: newSelectedThemes,
        stageData: {
          ...session.stageData,
          [currentStage]: {
            ...((session.stageData as any)?.[currentStage] || {}),
            selectedThemes: newSelectedThemes
          }
        }
      });
    }
  };

  const handleQuestionSelection = async (questionId: number) => {
    const newSelectedQuestions = selectedQuestions.includes(questionId)
      ? selectedQuestions.filter(id => id !== questionId)
      : [...selectedQuestions, questionId];
    
    setSelectedQuestions(newSelectedQuestions);
  };

  const handleSaveResponse = async (questionId: number, response: string, notes: string[]) => {
    try {
      await createResponse.mutateAsync({
        sessionId,
        stage: currentStage,
        questionId,
        response,
        responseData: { notes, timestamp: new Date().toISOString() }
      });
      
      toast({
        title: "Response Saved",
        description: "Your exploration response has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "There was an error saving your response. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSaveProgress = async () => {
    try {
      if (session) {
        await updateSession.mutateAsync({
          currentStage,
          completedStages: completedStages.includes(currentStage) 
            ? completedStages 
            : [...completedStages, currentStage]
        });
      }
      toast({
        title: "Progress Saved",
        description: "Your career exploration progress has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "There was an error saving your progress. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExportPDF = async () => {
    try {
      if (!session) return;
      
      const exportData = {
        session,
        responses: responses || [],
        themes: themes?.filter(theme => 
          selectedThemes.includes(theme.name.toLowerCase().replace(/\s+/g, '-'))
        ) || [],
        exportedAt: new Date().toISOString(),
      };
      
      await generatePDF(exportData);
      
      toast({
        title: "PDF Generated",
        description: "Your career exploration report has been downloaded.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleEmailShare = async () => {
    try {
      const recipient = prompt("Enter email address to share with:");
      if (!recipient) return;

      await sendEmail({
        to: recipient,
        subject: "EcoCareer Explorer - Career Path Report",
        message: `I wanted to share my sustainable career exploration progress with you. I'm currently exploring ${selectedThemes.join(", ")} career themes and have completed ${completedStages.length} out of 7 stages.`,
        sessionData: session
      });

      toast({
        title: "Email Sent",
        description: `Career exploration progress shared with ${recipient}`,
      });
    } catch (error) {
      toast({
        title: "Share Failed",
        description: "There was an error sending the email. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-forest-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-forest-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="forest-text-600">Loading your career exploration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-forest-50 font-sans antialiased">
      {/* Header */}
      <header className="bg-white shadow-sm border-b forest-border-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 forest-bg-500 rounded-lg flex items-center justify-center">
                  <Menu className="w-5 h-5 text-white" />
                </div>
                <h1 className="ml-3 text-xl font-semibold forest-text-700">EcoCareer Explorer</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="forest-text-600 hover:forest-text-700">
                <HelpCircle className="w-4 h-4 mr-2" />
                Help
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => window.location.href = '/admin'}
                className="forest-text-600 hover:forest-text-700 border-forest-300"
              >
                Admin Panel
              </Button>
              <Button 
                onClick={handleSaveProgress}
                className="forest-bg-500 hover:forest-bg-600 text-white"
                size="sm"
                disabled={updateSession.isPending}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Progress
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold forest-text-700 mb-2">
                Discover Your Sustainable Career Path
              </h2>
              <p className="forest-text-600">
                Complete 7 stages to explore environmental career opportunities that match your interests and values.
              </p>
            </div>
            <div className="mt-4 lg:mt-0 lg:ml-8">
              <Card className="forest-border-200">
                <CardContent className="p-4">
                  <div className="text-sm forest-text-600 mb-1">Overall Progress</div>
                  <div className="flex items-center">
                    <Progress value={progressPercentage} className="flex-1 mr-3" />
                    <span className="text-sm font-medium forest-text-700">
                      {completedStages.length} of 7
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Stage Navigation */}
          <StageNavigation 
            currentStage={currentStage}
            completedStages={completedStages}
            stageNames={stageNames}
          />
        </div>

        {/* Stage Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Stage Title */}
            <Card className="forest-border-200 mb-6">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold forest-text-700 mb-2">
                      Stage {currentStage}: {stageNames[currentStage - 1]}
                    </h3>
                    <p className="forest-text-600">
                      {stageDescriptions[currentStage - 1]}
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1581092795442-6d2eac52d528?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                      alt="Sustainable career professionals" 
                      className="rounded-lg shadow-sm w-24 h-18 object-cover" 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Theme Selection */}
            <ThemeCards 
              themes={themes || []}
              selectedThemes={selectedThemes}
              onThemeSelection={handleThemeSelection}
            />

            {/* Anchor Questions */}
            <AnchorQuestions 
              questions={questions || []}
              selectedQuestions={selectedQuestions}
              onQuestionSelection={handleQuestionSelection}
            />

            {/* Response Form */}
            <ResponseForm
              questions={questions || []}
              selectedQuestions={selectedQuestions}
              responses={responses || []}
              onSaveResponse={handleSaveResponse}
              currentStage={currentStage}
            />
          </div>

          {/* Sidebar */}
          <ProgressSidebar
            session={session}
            completedStages={completedStages}
            currentStage={currentStage}
            stageNames={stageNames}
            stageResources={stageResources || []}
            responses={responses || []}
            questions={questions || []}
            onExportPDF={handleExportPDF}
            onEmailShare={handleEmailShare}
            isExporting={false}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t forest-border-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h5 className="font-semibold forest-text-700 mb-4">About EcoCareer</h5>
              <p className="text-sm forest-text-600">
                Helping you discover meaningful careers that contribute to environmental sustainability and positive impact.
              </p>
            </div>
            <div>
              <h5 className="font-semibold forest-text-700 mb-4">Resources</h5>
              <ul className="space-y-2 text-sm forest-text-600">
                <li><a href="#" className="hover:forest-text-700 transition-colors">Career Database</a></li>
                <li><a href="#" className="hover:forest-text-700 transition-colors">Education Guide</a></li>
                <li><a href="#" className="hover:forest-text-700 transition-colors">Industry Reports</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold forest-text-700 mb-4">Support</h5>
              <ul className="space-y-2 text-sm forest-text-600">
                <li><a href="#" className="hover:forest-text-700 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:forest-text-700 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:forest-text-700 transition-colors">Feedback</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold forest-text-700 mb-4">Accessibility</h5>
              <ul className="space-y-2 text-sm forest-text-600">
                <li><a href="#" className="hover:forest-text-700 transition-colors">High Contrast Mode</a></li>
                <li><a href="#" className="hover:forest-text-700 transition-colors">Screen Reader Support</a></li>
                <li><a href="#" className="hover:forest-text-700 transition-colors">Keyboard Navigation</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t forest-border-200 text-center">
            <p className="text-sm forest-text-500">
              &copy; 2024 EcoCareer Explorer. Designed with accessibility and sustainability in mind.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
