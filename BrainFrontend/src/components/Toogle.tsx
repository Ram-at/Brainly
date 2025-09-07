import { useState } from "react";


export const ToggleExample = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(e.target.checked);
  };

  return (
    <div className="flex items-center gap-2">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleToggle}
          className="w-4 h-4"
        />
        Enable Sharing
      </label>

      <p className="text-sm text-gray-500">
        Status: {isChecked ? "✅ True (enabled)" : "❌ False (disabled)"}
      </p>
    </div>
  );
};