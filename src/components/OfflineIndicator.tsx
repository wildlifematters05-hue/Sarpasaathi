import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC<{ message: string }> = ({ message }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="bg-[#252C28] text-[#F6F3E9] px-4 py-2 text-xs sm:text-sm flex items-center justify-center gap-2 border-b border-[#B69A55]/30"
    >
      <WifiOff className="h-4 w-4 text-[#B69A55] shrink-0" />
      <span>{message}</span>
    </div>
  );
};
