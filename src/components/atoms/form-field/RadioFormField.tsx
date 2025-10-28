// import React from "react";

// interface RadioFormFieldProps {
//   value: string;
//   onChange: (value: string) => void;
//   label: string;
//   options: { value: string; label: string }[];
// }

// export default function RadioFormField({ value, onChange, label, options }: RadioFormFieldProps) {
//   return (
//     <div className="mb-4 flex flex-col items-start justify-center">
//       <label className="block text-gray-700">{label}</label>
//       <div className="flex gap-4">
//         {options.map((option) => (
//           <label key={option.value} className="flex items-center">
//             <input
//               type="radio"
//               name={label}
//               value={option.value}
//               checked={value === option.value}
//               onChange={() => onChange(option.value)}
//               className="mr-2"
//             />
//             {option.label}
//           </label>
//         ))}
//       </div>
//     </div>
//   );
// }



import React from "react";

interface RadioFormFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  options: { value: string; label: string }[];
}

export default function RadioFormField({ value, onChange, label, options }: RadioFormFieldProps) {
  return (
    <div className="mb-6 flex flex-col items-start justify-center">
      {/* Label */}
      <label className="block text-lg font-medium text-gray-700 mb-3">{label}</label>

      {/* Options */}
      <div className="flex flex-col gap-6">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center space-x-2 p-3 rounded-lg transition-all duration-200 cursor-pointer 
                        ${value === option.value
                ? "bg-light-accent border-2 border-primary-dark shadow-md"
                : "bg-white border-2 border-gray-200 hover:border-primary-dark hover:shadow-sm"
              }`}
          >
            <input
              type="radio"
              name={label}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="form-radio h-5 w-5 text-primary-dark focus:ring-2 focus:ring-primary-dark"
            />
            <span className="text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}