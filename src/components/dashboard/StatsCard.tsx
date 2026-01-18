import { Card, CardContent } from "@/components/ui/Card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  description: string;
}

export function StatsCard({ title, value, icon: Icon, description }: StatsCardProps) {
  return (
    <Card className="shadow-none border bg-card/50">
      <CardContent className="p-4 flex flex-row items-center justify-between space-y-0">
        <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {title}
            </p>
            <div className="text-2xl font-bold text-foreground">{value}</div>
        </div>
        <div className="h-8 w-8 rounded-full bg-secondary/50 flex items-center justify-center">
             <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardContent>
    </Card>
  );
}
