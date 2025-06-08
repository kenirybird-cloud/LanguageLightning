import jsPDF from 'jspdf';
import type { CareerSession, StageResponse, CareerTheme } from '@shared/schema';

interface ExportData {
  session: CareerSession;
  responses: StageResponse[];
  themes: CareerTheme[];
  exportedAt: string;
}

export async function generatePDF(data: ExportData): Promise<void> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;
  
  // Helper function to add text with wrapping
  const addText = (text: string, fontSize: number = 12, isBold: boolean = false) => {
    doc.setFontSize(fontSize);
    if (isBold) {
      doc.setFont("helvetica", "bold");
    } else {
      doc.setFont("helvetica", "normal");
    }
    
    const lines = doc.splitTextToSize(text, pageWidth - 40);
    doc.text(lines, 20, yPosition);
    yPosition += lines.length * (fontSize * 0.4) + 5;
    
    // Add new page if needed
    if (yPosition > pageHeight - 20) {
      doc.addPage();
      yPosition = 20;
    }
  };

  // Header
  addText("EcoCareer Explorer - Career Path Report", 18, true);
  addText(`Generated on: ${new Date(data.exportedAt).toLocaleDateString()}`, 10);
  yPosition += 10;

  // Session Summary
  addText("Career Exploration Summary", 16, true);
  addText(`Current Stage: ${data.session.currentStage} of 7`);
  addText(`Completed Stages: ${data.session.completedStages?.length || 0}`);
  addText(`Selected Themes: ${data.session.selectedThemes?.join(", ") || "None"}`);
  yPosition += 10;

  // Selected Themes Details
  if (data.themes.length > 0) {
    addText("Selected Career Themes", 16, true);
    
    data.themes.forEach((theme) => {
      addText(`${theme.name}`, 14, true);
      addText(`Category: ${theme.category}`);
      addText(`Description: ${theme.description}`);
      if (theme.tags && theme.tags.length > 0) {
        addText(`Tags: ${theme.tags.join(", ")}`);
      }
      yPosition += 5;
    });
  }

  // Responses Summary
  if (data.responses.length > 0) {
    addText("Exploration Responses", 16, true);
    
    const responsesByStage = data.responses.reduce((acc, response) => {
      if (!acc[response.stage]) {
        acc[response.stage] = [];
      }
      acc[response.stage].push(response);
      return acc;
    }, {} as Record<number, StageResponse[]>);

    Object.entries(responsesByStage).forEach(([stage, responses]) => {
      addText(`Stage ${stage}`, 14, true);
      responses.forEach((response, index) => {
        addText(`Response ${index + 1}: ${response.response || "Selected"}`);
      });
      yPosition += 5;
    });
  }

  // Footer
  yPosition += 20;
  addText("Next Steps", 16, true);
  addText("1. Continue exploring career themes that interest you");
  addText("2. Research education and certification requirements");
  addText("3. Connect with professionals in your chosen fields");
  addText("4. Consider internships or volunteer opportunities");
  addText("5. Develop relevant skills through courses or projects");

  yPosition += 20;
  addText("Resources", 16, true);
  addText("• Clean Energy Job Database: Browse current opportunities");
  addText("• Education Pathways Guide: Find degree programs");
  addText("• Industry Reports: Stay updated on trends");
  addText("• Professional Networks: Connect with experts");

  // Save the PDF
  doc.save(`ecocareer-explorer-report-${new Date().toISOString().split('T')[0]}.pdf`);
}
