import React from "react";

// interface BoolFormFieldProps {
//   value: boolean;
//   onChange: (value: boolean) => void;
//   label: string;
// }

// export default function BoolFormField({ value, onChange, label }: BoolFormFieldProps) {
//   return (
//     <div className="mb-4">
//       <label className="block text-gray-700">{label}</label>
//       <select
//         className="w-full p-2 border rounded"
//         value={value.toString()}
//         onChange={(e) => onChange(e.target.value === "true")}
//       >
//         <option value="">Sélectionner</option>
//         <option value="true">Oui</option>
//         <option value="false">Non</option>
//       </select>
//     </div>
//   );
// }


interface BoolFormFieldProps {
  value: boolean | null;
  onChange: (value: boolean | null) => void;
  label: string;
}

export default function BoolFormField({ value, onChange, label }: BoolFormFieldProps) {
  return (
    <div className="mb-4">
      <label className="block font-ubuntu font-bold text-secondary">{label}</label>
      <select
        className="w-full p-2 border rounded"
        value={value === null ? "" : value.toString()}
        onChange={(e) => {
          if (e.target.value === "") {
            onChange(null);
          } else {
            onChange(e.target.value === "true");
          }
        }}
      >
        <option className="font-ubuntu text-secondary text-base font-light" value="">Sélectionner</option>
        <option className="font-ubuntu text-secondary text-base font-bold" value="true">Oui</option>
        <option className="font-ubuntu text-secondary text-base font-bold" value="false">Non</option>
      </select>
    </div>
  );
}

