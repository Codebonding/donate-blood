import { Droplet } from "lucide-react";

interface LovableLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const LovableLogo = ({ className = "", size = "sm" }: LovableLogoProps) => {
  const iconSizes = {
    sm: 14,
    md: 16,
    lg: 18,
  };

  return (
    <div className={`flex items-center ${className}`}>
      <Droplet
        size={iconSizes[size]}
        className="text-red-500 fill-red-500"
      />
    </div>
  );
};

export default LovableLogo;
