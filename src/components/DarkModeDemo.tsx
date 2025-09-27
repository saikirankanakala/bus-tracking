import { useTheme } from './ThemeProvider';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function DarkModeDemo() {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Dark Mode Preview</h2>
        <p className="text-muted-foreground">
          Currently viewing in <Badge variant="outline">{theme}</Badge> mode. 
          Use the theme toggle in the header to switch between light and dark themes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card Examples */}
        <Card className="p-4 space-y-3">
          <h3 className="font-medium">Sample Transit Card</h3>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-sm text-muted-foreground">Active Route</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Next Bus</span>
              <span className="font-medium">5 min</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Occupancy</span>
              <Badge variant="secondary">Medium</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-4 space-y-3">
          <h3 className="font-medium">Color System Test</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary rounded" />
              <span className="text-sm">Primary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-secondary rounded" />
              <span className="text-sm">Secondary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-accent rounded" />
              <span className="text-sm">Accent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-muted rounded" />
              <span className="text-sm">Muted</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 space-y-3">
          <h3 className="font-medium">Interactive Elements</h3>
          <div className="space-y-2">
            <Button size="sm" className="w-full">Primary Button</Button>
            <Button variant="secondary" size="sm" className="w-full">Secondary Button</Button>
            <Button variant="outline" size="sm" className="w-full">Outline Button</Button>
          </div>
        </Card>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-medium mb-4">Theme Implementation Notes</h3>
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Light Mode Colors</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Background: White (#ffffff)</li>
                <li>• Foreground: Dark Gray (oklch)</li>
                <li>• Primary: Dark Blue (#030213)</li>
                <li>• Cards: White with subtle borders</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Dark Mode Colors</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Background: Dark Gray (oklch)</li>
                <li>• Foreground: Light Gray (oklch)</li>
                <li>• Primary: Light colors for contrast</li>
                <li>• Cards: Dark with muted borders</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-muted rounded border-l-4 border-primary">
            <p className="text-sm">
              <strong>Implementation:</strong> The theme system uses CSS custom properties with Tailwind v4.0, 
              automatically switching color variables when the 'dark' class is applied to the document root. 
              User preferences are saved to localStorage and respect system preferences by default.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}