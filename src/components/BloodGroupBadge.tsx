import { cn } from "@/lib/utils";

interface BloodGroupBadgeProps {
  bloodGroup: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
  className?: string;
}

const BloodGroupBadge = ({
  bloodGroup,
  size = "md",
  variant = "default",
  className,
}: BloodGroupBadgeProps) => {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  const variantClasses = {
    default: "bg-primary text-primary-foreground",
    outline: "border-2 border-primary text-primary bg-background",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-bold rounded-full",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {bloodGroup}
    </span>
  );
};

export default BloodGroupBadge;
