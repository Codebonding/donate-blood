import { MapPin, Phone, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BloodGroupBadge from "./BloodGroupBadge";
import { cn } from "@/lib/utils";

interface DonorCardProps {
  name: string;
  bloodGroup: string;
  location: string;
  phone: string;
  lastDonation?: string;
  isAvailable: boolean;
  onContact?: () => void;
  className?: string;
}

const DonorCard = ({
  name,
  bloodGroup,
  location,
  phone,
  lastDonation,
  isAvailable,
  onContact,
  className,
}: DonorCardProps) => {
  return (
    <Card className={cn("border transition-all hover:shadow-md", className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <BloodGroupBadge bloodGroup={bloodGroup} size="sm" />
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full",
                  isAvailable
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>
            <h3 className="font-semibold text-foreground">{name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin size={14} />
              <span className="truncate">{location}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <Phone size={14} />
              <span>{phone}</span>
            </div>
            {lastDonation && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <Calendar size={14} />
                <span>Last donation: {lastDonation}</span>
              </div>
            )}
          </div>
        </div>
        <Button
          size="sm"
          onClick={onContact}
          disabled={!isAvailable}
          className="w-full mt-4"
        >
          Contact Donor
        </Button>
      </CardContent>
    </Card>
  );
};

export default DonorCard;
