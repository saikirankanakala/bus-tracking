export function OccupancyLegend() {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-medium mb-3">Seat Availability Guide</h3>
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-4 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm text-muted-foreground">Comfortable (60%+ seats available)</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-2 bg-yellow-500 rounded-full"></div>
          <span className="text-sm text-muted-foreground">Moderate (40-60% seats available)</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-2 bg-red-500 rounded-full"></div>
          <span className="text-sm text-muted-foreground">Crowded (&lt;40% seats available)</span>
        </div>
      </div>
      <div className="mt-3 text-xs text-muted-foreground">
        Numbers show passengers getting off at each stop, helping you find the best boarding time.
      </div>
    </div>
  );
}