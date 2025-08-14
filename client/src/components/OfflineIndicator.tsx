import { useState, useEffect } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { setupOfflineDetection } from "@/lib/pwa";

export default function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const cleanup = setupOfflineDetection(setIsOnline);
    return cleanup;
  }, []);

  if (isOnline) {
    return null; // Don't show anything when online
  }

  return (
    <div className="fixed top-0 left-0 right-0 bg-amber-500 text-black px-4 py-2 text-center text-sm font-medium z-50 flex items-center justify-center gap-2">
      <WifiOff size={16} />
      <span>You're offline - showing cached menu</span>
      <Wifi size={16} className="opacity-50" />
    </div>
  );
}