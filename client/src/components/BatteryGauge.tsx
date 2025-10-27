interface BatteryGaugeProps {
  percentage: number;
  range: number;
}

export default function BatteryGauge({ percentage, range }: BatteryGaugeProps) {
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const getColor = () => {
    if (percentage >= 60) return "hsl(var(--chart-2))";
    if (percentage >= 30) return "hsl(var(--chart-4))";
    return "hsl(var(--destructive))";
  };

  return (
    <div className="flex flex-col items-center justify-center" data-testid="battery-gauge">
      <div className="relative w-40 h-40">
        <svg className="transform -rotate-90 w-40 h-40">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="hsl(var(--muted))"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke={getColor()}
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold font-mono" data-testid="text-battery-percentage">
            {percentage}%
          </span>
        </div>
      </div>
      <div className="mt-4 text-center">
        <div className="text-xl font-bold font-mono" data-testid="text-range">
          {range} km
        </div>
        <div className="text-sm text-muted-foreground">Estimated Range</div>
      </div>
    </div>
  );
}
