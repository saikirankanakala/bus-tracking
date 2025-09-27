import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { IndianRupee, Clock, MapPin, Users, Star } from "lucide-react";

interface PricingCardProps {
  title: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  validRoutes?: string[];
  savings?: string;
  onSelect?: () => void;
}

export function PricingCard({
  title,
  price,
  period,
  description,
  features,
  isPopular = false,
  validRoutes = [],
  savings,
  onSelect
}: PricingCardProps) {
  return (
    <Card className={`relative ${isPopular ? 'border-primary shadow-lg' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground">
            <Star className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center">
        <CardTitle className="flex flex-col items-center gap-2">
          <span>{title}</span>
          <div className="flex items-center gap-1">
            <IndianRupee className="w-5 h-5" />
            <span className="text-2xl">{price}</span>
            <span className="text-sm text-muted-foreground">/{period}</span>
          </div>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
        {savings && (
          <Badge variant="secondary" className="w-fit mx-auto">
            Save {savings}
          </Badge>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-2 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
        
        {validRoutes.length > 0 && (
          <div className="pt-3 border-t">
            <div className="text-sm font-medium mb-2">Valid on routes:</div>
            <div className="flex flex-wrap gap-1">
              {validRoutes.map((route) => (
                <Badge key={route} variant="outline" className="text-xs">
                  {route}
                </Badge>
              ))}
            </div>
          </div>
        )}
        
        <Button 
          className={`w-full ${isPopular ? 'bg-primary text-primary-foreground' : ''}`}
          variant={isPopular ? 'default' : 'outline'}
          onClick={onSelect}
        >
          Choose Plan
        </Button>
      </CardContent>
    </Card>
  );
}