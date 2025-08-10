interface KZLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function KZLogo({ size = "md", className = "" }: KZLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-32 h-32",
    xl: "w-48 h-48"
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-lg",
    lg: "text-2xl",
    xl: "text-4xl"
  };

  const subTextSizes = {
    sm: "text-[6px]",
    md: "text-xs",
    lg: "text-xs",
    xl: "text-sm"
  };

  return (
    <div className={`${sizeClasses[size]} bg-white rounded-full flex items-center justify-center shadow-2xl ${className}`}>
      <div className="text-center">
        <div className={`text-black font-bold ${textSizes[size]}`}>KZ</div>
        {size !== "sm" && (
          <div className={`text-black font-medium -mt-1 ${subTextSizes[size]}`}>
            LIQUOR IMPORTS
          </div>
        )}
      </div>
    </div>
  );
}
