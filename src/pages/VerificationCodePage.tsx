import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VerificationCodePage: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const codeInputRefs = Array(6).fill(null).map(() => React.useRef<HTMLInputElement>(null));

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      codeInputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      codeInputRefs[index - 1].current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const codeString = code.join('');
    if (codeString === '123456') {
      navigate('/dashboard');
    } else {
      alert('Code incorrect');
    }
  };

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-light p-4 rounded-full w-16 h-16 flex items-center justify-center">
              <span className="text-primary text-3xl font-bold">+</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-bold text-secondary mb-4 text-center">Vérification</h2>
            <p className="text-center text-gray-600 mb-6">
              Un code à 6 chiffres a été envoyé à votre email
            </p>
            
            <div className="flex justify-center gap-2 mb-6">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={codeInputRefs[index]}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
            >
              Vérifier
            </button>
            
            <div className="text-center mt-4">
              <p className="text-sm text-gray-600">Vous n'avez pas reçu le code ?</p>
              <a href="#" className="text-primary hover:text-opacity-80 text-sm">
                Renvoyer le code
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerificationCodePage;

