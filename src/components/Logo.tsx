import { Droplet } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ className = "", size = "md" }: LogoProps) => {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 40,
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <Droplet
          size={iconSizes[size]}
          className="text-primary fill-primary"
        />
      </div>
      <span className={`font-bold tracking-tight ${sizeClasses[size]}`}>
        <span className="text-primary">LIFE</span>
        <span className="text-foreground"> DROP</span>
      </span>
    </div>
  );
};

export default Logo;
