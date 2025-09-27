import { Users } from "lucide-react";

interface OccupancyIndicatorProps {
  current: number;
  max: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function OccupancyIndicator({ 
  current, 
  max, 
  size = "md",
  showLabel = true 
}: OccupancyIndicatorProps) {
  const percentage = Math.min((current / max) * 100, 100);
  
  const getColor = () => {
    if (percentage < 60) return "bg-green-500";
    if (percentage < 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getTextColor = () => {
    if (percentage < 60) return "text-green-600";
    if (percentage < 80) return "text-yellow-600";
    return "text-red-600";
  };

  const sizeClasses = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3"
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4", 
    lg: "w-5 h-5"
  };

  return (
    <div className="flex items-center gap-2">
      {showLabel && (
        <div className="flex items-center gap-1">
          <Users className={iconSizes[size]} />
          <span className={`text-xs font-medium ${getTextColor()}`}>
            {current}/{max}
          </span>
        </div>
      )}
      <div className="flex-1 bg-muted rounded-full overflow-hidden min-w-16">
        <div 
          className={`${sizeClasses[size]} ${getColor()} transition-all duration-300 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}