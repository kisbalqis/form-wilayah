import React from "react";

interface SelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  disabled?: boolean;
  icon?: React.ReactNode;
}

const Select: React.FC<SelectProps> = ({
  label,
  value,
  options,
  onChange,
  disabled = false,
  icon,
}) => {
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-gray-500 tracking-wide">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            {icon}
          </div>
        )}

        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`w-full border border-gray-300 rounded-2xl py-2.5 pr-3 
            ${icon ? "pl-10" : "pl-3"}
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
            outline-none transition`}
        >
          <option value="">Pilih {label}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Select;