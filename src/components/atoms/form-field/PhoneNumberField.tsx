// // import React from "react";
// // import PhoneInput from "react-phone-number-input";
// // import "react-phone-number-input/style.css";

// // interface PhoneNumberFieldProps {
// //   value: string;
// //   onChange: (value: string) => void; 
// //     label: string;
// // }

// // export function PhoneNumberField({ value, onChange, label }: PhoneNumberFieldProps) {
// //   return (
// //     <div className="mb-4">
// //       <label className="block font-ubuntu">{label}</label>
// //       <PhoneInput
// //         international
// //         defaultCountry="BJ"
// //         value={value}
// //         onChange={(value) => onChange(value ?? '')}
// //         className="w-full p-2 border rounded"
// //       />
// //     </div>
// //   );
// // }












// import React from "react";
// import PhoneInput from "react-phone-number-input";
// import "react-phone-number-input/style.css";

// interface PhoneNumberFieldProps {
//   value: string;
//   onChange: (value: string) => void; 
//   label: string;
//   error?: string;
// }

// export function PhoneNumberField({ value, onChange, label, error }: PhoneNumberFieldProps) {
//   return (
//     <div className="mb-4">
//       <label className="block text-sm font-medium text-gray-700">{label}</label>
//       <PhoneInput
//         international
//         defaultCountry="BJ"
//         value={value}
//         onChange={(value) => onChange(value ?? '')}
//         className={`w-full p-2 bg-white border focus:ring-0 focus:outline-none focus:border-b-[1px] focus:border-primary${
//           error ? "border-red-500" : "border-gray-300"
//         } rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
//       />
//       {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
//     </div>
//   );
// }





















// import React from "react";
// import PhoneInput from "react-phone-number-input";
// import "react-phone-number-input/style.css";

// interface PhoneNumberFieldProps {
//   value: string;
//   onChange: (value: string) => void;
//   label: string;
//   error?: string;
// }

// export function PhoneNumberField({ value, onChange, label, error }: PhoneNumberFieldProps) {
//   return (
//     <div className="mb-4">
//       <label className="block text-sm font-medium text-gray-700">{label}</label>
//       <PhoneInput
//         international
//         defaultCountry="BJ"
//         value={value}
//         onChange={(value) => onChange(value ?? '')}
//         className={`w-full p-2 bg-white border focus:ring-0 focus:outline-none focus:border-b-[1px] focus:border-primary ${
//           error ? "border-red-500" : "border-gray-300"
//         } rounded-lg shadow-sm`}
//       />
//       {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
//     </div>
//   );
// }




















// import React from "react";
// import PhoneInput from "react-phone-number-input";

// interface PhoneNumberFieldProps {
//   value: string;
//   onChange: (value: string) => void;
//   label: string;
//   error?: string;
// }

// export function PhoneNumberField({ value, onChange, label, error }: PhoneNumberFieldProps) {
//   return (
//     <div className="mb-4">
//       <label className="block text-sm font-medium text-gray-700">{label}</label>
//       <PhoneInput
//         international
//         defaultCountry="BJ"
//         value={value}
//         onChange={(value) => onChange(value ?? '')}
//         // Applique les styles Tailwind ici
//         className={`w-full p-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-primary ${
//           error ? "border-red-500" : "border-gray-300"
//         }`}
//       />
//       {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
//     </div>
//   );
// }













// import React from "react";
// import PhoneInput from "react-phone-number-input";
// // import "./phone-input.css"; // Import du fichier CSS personnalisé
// import "react-phone-number-input/style.css";


// interface PhoneNumberFieldProps {
//   value: string;
//   onChange: (value: string) => void;
//   label: string;
//   error?: string;
// }

// export function PhoneNumberField({ value, onChange, label, error }: PhoneNumberFieldProps) {
//   return (
//     <div className="mb-4">
//       <label className="custom-phone-input-label">{label}</label>
//       <PhoneInput
//         international
//         defaultCountry="BJ"
//         value={value}
//         onChange={(value) => onChange(value ?? '')}
//         className={`custom-phone-input ${error ? "custom-phone-input-error" : ""}`}
//       />
//       {error && <p className="custom-phone-input-error-message">{error}</p>}
//     </div>
//   );
// }




















import React from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css"; // Assurez-vous d'importer les styles par défaut

interface PhoneNumberFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  error?: string;
}

export function PhoneNumberField({ value, onChange, label, error }: PhoneNumberFieldProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <PhoneInput
        international
        defaultCountry="BJ"
        value={value}
        onChange={(value) => onChange(value ?? '')}
        numberInputProps={{
          className: `w-full p-2 bg-white border-b-[0.5px] border-l-[0.5px] border-b-primary-light-accent border-l-primary-light-accent rounded-[8px] focus:rounded-[12px] focus:ring-0 focus:outline-none focus:border-b-[1px] focus:border-primary ${error ? 'border-red-500' : 'border-gray-300'}`,
        }}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
