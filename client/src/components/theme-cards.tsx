import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import type { CareerTheme } from "@shared/schema";

interface ThemeCardsProps {
  themes: CareerTheme[];
  selectedThemes: string[];
  onThemeSelection: (themeId: string) => void;
}

export function ThemeCards({ themes, selectedThemes, onThemeSelection }: ThemeCardsProps) {
  const getThemeId = (theme: CareerTheme) => theme.name.toLowerCase().replace(/\s+/g, '-');
  
  const getCardClasses = (theme: CareerTheme) => {
    const themeId = getThemeId(theme);
    return selectedThemes.includes(themeId)
      ? "forest-border-400 hover:shadow-md transition-shadow cursor-pointer"
      : "forest-border-200 hover:shadow-md transition-shadow cursor-pointer";
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "conservation":
        return "bg-blue-100 text-blue-700";
      case "energy":
        return "bg-green-100 text-green-700";
      case "construction":
        return "bg-amber-100 text-amber-700";
      case "education":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {themes.map((theme) => {
        const themeId = getThemeId(theme);
        const isSelected = selectedThemes.includes(themeId);
        
        return (
          <Card 
            key={theme.id} 
            className={getCardClasses(theme)}
            onClick={() => onThemeSelection(themeId)}
          >
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <img 
                  src={theme.imageUrl || "https://images.unsplash.com/photo-1581092795442-6d2eac52d528?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80"} 
                  alt={theme.name} 
                  className="w-12 h-12 rounded-lg object-cover mr-4" 
                />
                <div>
                  <h4 className="font-semibold forest-text-700">{theme.name}</h4>
                  <p className="text-sm forest-text-500">{theme.category}</p>
                </div>
              </div>
              
              <p className="text-sm forest-text-600 mb-4">{theme.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-3">
                {theme.tags?.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="secondary" 
                    className={`text-xs ${getCategoryColor(theme.category)}`}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
              
              {isSelected && (
                <div className="flex items-center forest-text-500">
                  <Check className="w-4 h-4 mr-1" />
                  <span className="text-xs font-medium">Selected</span>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
