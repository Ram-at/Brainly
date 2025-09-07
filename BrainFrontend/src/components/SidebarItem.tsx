
import React from 'react'



export const SidebarItem = ({ text, startIcon }: { text: string; startIcon: React.ReactNode }) => {
  return (
    <div className="flex items-center gap-x-2">
      <span className="w-5 h-5">{startIcon}</span>
      <span>{text}</span>
    </div>
  );
};

