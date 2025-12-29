import { MapPin, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BloodGroupBadge from "./BloodGroupBadge";
import { cn } from "@/lib/utils";

interface BloodRequestCardProps {
  hospitalName: string;
  bloodGroup: string;
  location: string;
  urgency: "normal" | "urgent" | "emergency";
  postedTime: string;
  unitsNeeded: number;
  onAccept?: () => void;
  onReject?: () => void;
  showActions?: boolean;
  className?: string;
}

const BloodRequestCard = ({
  hospitalName,
  bloodGroup,
  location,
  urgency,
  postedTime,
  unitsNeeded,
  onAccept,
  onReject,
  showActions = true,
  className,
}: BloodRequestCardProps) => {
  const urgencyStyles = {
    normal: "border-border",
    urgent: "border-warning",
    emergency: "border-destructive bg-destructive/5",
  };

  const urgencyLabels = {
    normal: null,
    urgent: (
      <span className="text-xs font-medium text-warning flex items-center gap-1">
        <Clock size={12} /> Urgent
      </span>
    ),
    emergency: (
      <span className="text-xs font-medium text-destructive flex items-center gap-1">
        <AlertTriangle size={12} /> Emergency
      </span>
    ),
  };

  return (
    <Card className={cn("border-2 transition-all hover:shadow-md", urgencyStyles[urgency], className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <BloodGroupBadge bloodGroup={bloodGroup} size="sm" />
              {urgencyLabels[urgency]}
            </div>
            <h3 className="font-semibold text-foreground truncate">{hospitalName}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin size={14} />
              <span className="truncate">{location}</span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span>{unitsNeeded} unit(s) needed</span>
              <span>•</span>
              <span>{postedTime}</span>
            </div>
          </div>
        </div>
        {showActions && (
          <div className="flex gap-2 mt-4">
            <Button size="sm" onClick={onAccept} className="flex-1">
              Accept
            </Button>
            <Button size="sm" variant="outline" onClick={onReject} className="flex-1">
              Decline
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BloodRequestCard;
