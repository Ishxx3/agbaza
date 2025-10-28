import React from "react";

interface FileFormFieldProps {
  onChange: (file: File | File[]) => void;
  label: string;
  multiple?: boolean;
}

export default function FileFormField({ onChange, label, multiple = false }: FileFormFieldProps) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700">{label}</label>
      <input
        type="file"
        className="w-full p-2 border rounded"
        multiple={multiple}
        onChange={(e) => {
          if (e.target.files) {
            onChange(multiple ? Array.from(e.target.files) : e.target.files[0]);
          }
        }}
      />
    </div>
  );
}
