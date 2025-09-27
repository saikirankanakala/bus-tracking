import { AlertTriangle, Info, X } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface ServiceAlert {
  id: string;
  type: 'warning' | 'info' | 'error';
  title: string;
  message: string;
  routes?: string[];
  timestamp: string;
}

interface ServiceAlertsProps {
  alerts?: ServiceAlert[];
  onDismiss?: (alertId: string) => void;
}

export function ServiceAlerts({ alerts = [], onDismiss }: ServiceAlertsProps) {
  const mockAlerts: ServiceAlert[] = [
    {
      id: '1',
      type: 'warning',
      title: 'Route Delay',
      message: 'Bathinda-Patiala Express experiencing 5-8 minute delays due to road construction near Bibi Wala Bus Stand.',
      routes: ['BT-01'],
      timestamp: '15 min ago'
    },
    {
      id: '2',
      type: 'info',
      title: 'New Service Route',
      message: 'Extended service to Elante Mall from Park Plaza Bus Stop now available on weekends.',
      routes: ['ZR-15'],
      timestamp: '1 hour ago'
    },
    {
      id: '3',
      type: 'warning',
      title: 'Service Disruption',
      message: 'Temporary stop closure at PRTC Workshop due to maintenance. Use nearby Ganpati Tower Bus Stop.',
      routes: ['BT-18'],
      timestamp: '3 hours ago'
    }
  ];

  const displayAlerts = alerts.length > 0 ? alerts : mockAlerts;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
      case 'error':
        return <AlertTriangle className="w-4 h-4" />;
      case 'info':
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getAlertVariant = (type: string) => {
    switch (type) {
      case 'error':
        return 'destructive';
      case 'warning':
        return 'default';
      case 'info':
      default:
        return 'default';
    }
  };

  if (displayAlerts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h2 className="font-medium">Service Alerts</h2>
      {displayAlerts.map((alert) => (
        <Alert key={alert.id} variant={getAlertVariant(alert.type)} className="relative">
          <div className="flex items-start gap-3">
            {getAlertIcon(alert.type)}
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">{alert.title}</h4>
                <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
              </div>
              <AlertDescription className="text-sm">
                {alert.message}
              </AlertDescription>
              {alert.routes && alert.routes.length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-muted-foreground">Affected routes:</span>
                  <div className="flex gap-1">
                    {alert.routes.map((route) => (
                      <span
                        key={route}
                        className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded font-medium"
                      >
                        {route}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          {onDismiss && (
            <button
              onClick={() => onDismiss(alert.id)}
              className="absolute top-2 right-2 p-1 hover:bg-accent rounded-full transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </Alert>
      ))}
    </div>
  );
}