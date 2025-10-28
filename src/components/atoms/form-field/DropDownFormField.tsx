import React from "react";

interface DropDownFormFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  options: { value: string; label: string }[];
}

export default function DropDownFormField({ value, onChange, label, options }: DropDownFormFieldProps) {
  return (
    <div className="mb-4">
      <label className="block font-ubuntu font-bold text-secondary">{label}</label>
      <select
        className="w-full p-2 border rounded"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option className="font-ubuntu text-secondary text-base font-light" value="">choisir</option>
        {options.map((option) => (
          <option className="font-ubuntu text-secondary text-base font-bold"  key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
