import { Bell, Search, MessageCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-background border-b border-border sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1704726135027-9c6f034cfa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTc2ODU0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover"
        />
        <h1 className="font-medium">Pulse</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-accent rounded-full transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-accent rounded-full transition-colors">
          <MessageCircle className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-accent rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full border-2 border-background"></div>
        </button>
      </div>
    </header>
  );
}