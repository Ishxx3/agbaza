
import React from "react";
import { PhoneNumberField } from "./PhoneNumberField"; // Import du composant personnalisé
import { ValidationType } from "../../../models/FormStructure";

interface TextFormFieldProps {
  value?: string;
  onChange: (value: string) => void;
  label: string;
  validationType?: ValidationType;
}

export default function TextFormField({
  value = "",
  onChange,
  label,
  validationType,
}: TextFormFieldProps) {
  if (validationType === "phone_number") {
    return <PhoneNumberField value={value} onChange={onChange} label={label} />;
  }

  return (
    <div className="mb-4">
      <label className="block font-ubuntu">{label}</label>

      {validationType === "textarea" ? (
        <textarea
          key="textarea"
          className="w-1/2 p-2 border rounded focus:ring-0 focus:outline-none"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          key="input"
          type={validationType === "email" ? "email" : validationType === "number" ? "number" : "text"}
          className="w-full p-2 border-b-[0.75px] border-l-[0.75px] border-b-slate-300 border-l-slate-300 rounded-[12px] focus:rounded-[12px] focus:ring-0 focus:outline-none focus:border-b-[2px] focus:border-primary"
          value={value}
          onChange={(e) => {
            if (validationType === "number") {
              const newValue = e.target.value.replace(/\D/g, ""); // Supprime tout sauf les chiffres
              onChange(newValue);
            } else {
              onChange(e.target.value);
            }
          }}
        />
      )}
    </div>
  );
}
