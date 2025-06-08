import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { ResultsDashboard } from "@/components/results-dashboard";
import { useCareerData } from "@/hooks/use-career-data";
import { useQuery } from "@tanstack/react-query";
import { generatePDF } from "@/lib/pdf-export";
import { sendEmail } from "@/lib/email-service";
import { useToast } from "@/hooks/use-toast";
import type { CareerTheme } from "@shared/schema";

export default function Dashboard() {
  const [sessionId] = useState(() => {
    const stored = sessionStorage.getItem('careerSessionId');
    return stored || crypto.randomUUID();
  });

  const { toast } = useToast();
  
  const {
    session,
    responses,
    isLoading: sessionLoading
  } = useCareerData(sessionId, 1);

  const { data: themes } = useQuery<CareerTheme[]>({
    queryKey: ['/api/themes'],
    enabled: !!session
  });

  const completedStages = session?.completedStages || [];

  const handleExportPDF = async () => {
    if (!session || !responses || !themes) return;

    try {
      await generatePDF({
        session,
        responses,
        themes,
        exportedAt: new Date().toISOString()
      });
      
      toast({
        title: "PDF Exported",
        description: "Your career exploration summary has been downloaded.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error generating your PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleEmailShare = async () => {
    if (!session) return;

    try {
      await sendEmail({
        to: "user@example.com",
        subject: "My EcoCareer Explorer Results",
        message: "Here are my career exploration results from EcoCareer Explorer.",
        sessionData: session
      });
      
      toast({
        title: "Email Sent",
        description: "Your career exploration results have been emailed.",
      });
    } catch (error) {
      toast({
        title: "Email Failed",
        description: "There was an error sending your results. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (sessionLoading || !session) {
    return (
      <div className="min-h-screen forest-bg-25 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 forest-border-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="forest-text-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!responses || responses.length === 0) {
    return (
      <div className="min-h-screen forest-bg-25 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold forest-text-700 mb-4">No Data Yet</h1>
          <p className="forest-text-600 mb-6">
            Start your career exploration journey to see your progress and insights here.
          </p>
          <Link to="/">
            <Button className="forest-bg-500 hover:forest-bg-600 text-white">
              Begin Exploration
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen forest-bg-25">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <Button variant="outline" className="forest-border-300 forest-text-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Exploration
            </Button>
          </Link>
        </div>

        {/* Dashboard Content */}
        <ResultsDashboard
          session={session}
          responses={responses}
          themes={themes || []}
          completedStages={completedStages}
          onExportPDF={handleExportPDF}
          onEmailShare={handleEmailShare}
        />
      </div>
    </div>
  );
}