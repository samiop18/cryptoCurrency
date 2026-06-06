import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { AuthCard } from './AuthCard';

export const TwoFactorVerify = () => {
  const [code, setCode] = useState(new Array(6).fill(''));
  const [status, setStatus] = useState('idle'); // 'idle', 'error', 'success'
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const { verify2FA } = useAuth();

  useEffect(() => {
    // Focus the first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;

    const newCode = [...code];
    newCode[index] = element.value;
    setCode(newCode);

    // Focus next input
    if (element.value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }

    // Trigger verification if all filled
    if (newCode.every((digit) => digit !== '') && element.value !== '') {
      verifyCode(newCode.join(''));
    }
  };

  const handleKeyDown = (e, index) => {
    // Handle backspace
    if (e.key === 'Backspace') {
      if (code[index] === '' && index > 0) {
        inputRefs.current[index - 1].focus();
      } else {
        const newCode = [...code];
        newCode[index] = '';
        setCode(newCode);
      }
    }
  };

  const verifyCode = async (fullCode) => {
    setStatus('idle');
    const isSuccess = await verify2FA(fullCode);
    
    if (isSuccess) {
      setStatus('success');
      setTimeout(() => {
        navigate('/');
      }, 1000);
    } else {
      setStatus('error');
      // Reset inputs after a short delay for the shake animation to play
      setTimeout(() => {
        setCode(new Array(6).fill(''));
        inputRefs.current[0].focus();
        setStatus('idle');
      }, 600);
    }
  };

  const shakeAnimation = {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  };

  return (
    <AuthCard title="2FA Verification" subtitle="Enter the 6-digit code from your Authenticator app.">
      
      {/* QR Code Placeholder */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-32 h-32 bg-white/5 border border-white/20 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-md mb-3">
          <span className="text-xs text-gray-500 font-mono text-center px-4">QR CODE<br/>PLACEHOLDER</span>
        </div>
        <p className="text-xs text-gray-400">Scan to set up, or enter code to verify.</p>
      </div>

      <motion.div animate={status === 'error' ? shakeAnimation : {}}>
        <div className="flex justify-between gap-2 mb-6">
          {code.map((data, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength="1"
              ref={(el) => (inputRefs.current[index] = el)}
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`w-12 h-14 text-center text-xl font-bold rounded-xl bg-white/5 border focus:outline-none transition-all shadow-inner ${
                status === 'error' 
                  ? 'border-red-500/50 text-red-400 focus:ring-red-500/50' 
                  : status === 'success'
                  ? 'border-green-500/50 text-green-400'
                  : 'border-white/10 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Status Indicator */}
      <div className="h-8 flex items-center justify-center">
        {status === 'error' && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center text-red-400 text-sm font-medium drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
          >
            <ShieldAlert size={16} className="mr-2" />
            Incorrect code. Try again.
          </motion.div>
        )}
        {status === 'success' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="flex items-center text-green-400 text-sm font-medium drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
          >
            <CheckCircle2 size={16} className="mr-2" />
            Verification successful!
          </motion.div>
        )}
        {status === 'idle' && (
          <div className="flex items-center text-indigo-300/70 text-sm font-medium">
            <Shield size={16} className="mr-2" />
            Protected by 2FA
          </div>
        )}
      </div>

    </AuthCard>
  );
};
