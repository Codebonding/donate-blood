import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | ReactNode;
  icon: ReactNode;
  variant?: "default" | "primary" | "success" | "warning";
  className?: string;
}

const StatCard = ({
  title,
  value,
  icon,
  variant = "default",
  className,
}: StatCardProps) => {
  const variantClasses = {
    default: "bg-card",
    primary: "bg-accent",
    success: "bg-success/10",
    warning: "bg-warning/10",
  };

  const iconVariantClasses = {
    default: "text-muted-foreground",
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
  };

  return (
    <Card className={cn("border shadow-sm", variantClasses[variant], className)}>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <div className="text-2xl font-bold mt-1">{value}</div>
          </div>
          <div className={cn("p-3 rounded-full bg-background", iconVariantClasses[variant])}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
