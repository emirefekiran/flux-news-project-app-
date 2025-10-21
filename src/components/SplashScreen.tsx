import { useEffect, useState } from "react";
import fluxLogo from "@/assets/flux-logo.png";

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="text-center flex flex-col items-center">
        <img 
          src={fluxLogo} 
          alt="Flux Logo" 
          className="w-32 h-32 mb-6 animate-scale-in drop-shadow-2xl"
        />
        <h1 className="text-6xl font-bold text-white mb-4 animate-scale-in" style={{ animationDelay: "0.2s" }}>
          Flux
        </h1>
        <div className="flex items-center justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-white animate-pulse" style={{ animationDelay: "0ms" }} />
          <div className="h-2 w-2 rounded-full bg-white animate-pulse" style={{ animationDelay: "150ms" }} />
          <div className="h-2 w-2 rounded-full bg-white animate-pulse" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
};
