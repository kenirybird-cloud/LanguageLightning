import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Lock, CheckCircle, Users, GraduationCap, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentSuccess: () => void;
}

export function PaymentModal({ open, onOpenChange, onPaymentSuccess }: PaymentModalProps) {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<"individual" | "educator" | "premium">("individual");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentData, setPaymentData] = useState({
    email: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: ""
  });

  const plans = {
    individual: {
      name: "Individual Explorer",
      price: 9.99,
      description: "Perfect for personal career exploration",
      features: [
        "Complete 7-stage career exploration",
        "PDF export and email sharing",
        "Progress tracking and analytics",
        "Access to all career themes",
        "Milestone badges and achievements"
      ]
    },
    educator: {
      name: "Educator License",
      price: 29.99,
      description: "Designed for teachers and career counselors",
      features: [
        "Everything in Individual Explorer",
        "Classroom management tools",
        "Student progress monitoring",
        "Custom curriculum integration",
        "Bulk student accounts (up to 30)",
        "Educational summit pass included"
      ]
    },
    premium: {
      name: "Organization Premium",
      price: 99.99,
      description: "For schools, nonprofits, and organizations",
      features: [
        "Everything in Educator License",
        "Unlimited student accounts",
        "White-label customization",
        "Discord community integration",
        "Priority support and training",
        "Multiple educator summit passes"
      ]
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store payment info and unlock premium features
      localStorage.setItem('payment-plan', selectedPlan);
      localStorage.setItem('payment-date', new Date().toISOString());
      localStorage.setItem('payment-email', paymentData.email);
      
      toast({
        title: "Payment Successful!",
        description: `Welcome to ${plans[selectedPlan].name}! Your career exploration journey begins now.`
      });
      
      onPaymentSuccess();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Please check your payment information and try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 forest-text-500" />
            Unlock Your Career Exploration Journey
          </DialogTitle>
          <DialogDescription>
            Choose a plan that supports green career education and helps fund educational summits for students and educators.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {Object.entries(plans).map(([key, plan]) => (
            <Card 
              key={key}
              className={`cursor-pointer transition-all ${
                selectedPlan === key 
                  ? 'ring-2 forest-ring-500 forest-border-500' 
                  : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedPlan(key as typeof selectedPlan)}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  {key === 'educator' && (
                    <Badge variant="secondary">
                      <GraduationCap className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                <div className="text-2xl font-bold forest-text-600">
                  ${plan.price}
                  <span className="text-sm font-normal text-gray-500">/lifetime</span>
                </div>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 forest-text-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Secure Payment Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={paymentData.email}
                onChange={(e) => setPaymentData({...paymentData, email: e.target.value})}
                placeholder="your@email.com"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={paymentData.name}
                onChange={(e) => setPaymentData({...paymentData, name: e.target.value})}
                placeholder="John Doe"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                placeholder="1234 5678 9012 3456"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  value={paymentData.expiryDate}
                  onChange={(e) => setPaymentData({...paymentData, expiryDate: e.target.value})}
                  placeholder="MM/YY"
                  required
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  value={paymentData.cvv}
                  onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                  placeholder="123"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{plans[selectedPlan].name}</span>
              <span className="font-bold">${plans[selectedPlan].price}</span>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Your purchase helps fund educational summits and green career resources for students and educators worldwide.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Lock className="w-3 h-3" />
              Secure payment processing • 30-day money-back guarantee
            </div>
          </div>

          <Button 
            onClick={handlePayment}
            disabled={isProcessing || !paymentData.email || !paymentData.name}
            className="w-full forest-bg-500 hover:forest-bg-600 text-white"
            size="lg"
          >
            {isProcessing ? (
              "Processing Payment..."
            ) : (
              <>
                <CreditCard className="w-4 h-4 mr-2" />
                Complete Purchase - ${plans[selectedPlan].price}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}