
import React, { useEffect, useState, useRef } from 'react';
import { DemoStep } from '../types';
import { INVESTOR_DEMO_SCRIPT } from '../constants';

interface InvestorModeProps {
  isActive: boolean;
  onClose: () => void;
}

export const InvestorMode: React.FC<InvestorModeProps> = ({ isActive, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const timeoutRef = useRef<number | null>(null);

  const currentStep = INVESTOR_DEMO_SCRIPT[stepIndex];

  useEffect(() => {
    if (isActive && currentStep) {
      const targetElement = document.querySelector(currentStep.target);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const rect = targetElement.getBoundingClientRect();
        setPosition({
          top: rect.top + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
          height: rect.height,
        });

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
          if (stepIndex < INVESTOR_DEMO_SCRIPT.length - 1) {
            setStepIndex(stepIndex + 1);
          } else {
            onClose();
          }
        }, 7000);
      }
    }
    
    return () => {
        if(timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    }
  }, [isActive, stepIndex, currentStep, onClose]);

  useEffect(() => {
      if(!isActive) {
          setStepIndex(0);
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
      }
  }, [isActive])

  if (!isActive || !currentStep) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm" onClick={onClose}></div>
      <div
        className="fixed z-50 border-2 border-brand-accent border-dashed rounded-lg transition-all duration-500 pointer-events-none"
        style={{ top: position.top - 8, left: position.left - 8, width: position.width + 16, height: position.height + 16 }}
      ></div>
      <div className="fixed bottom-10 left-10 right-10 bg-brand-surface p-6 rounded-lg shadow-2xl z-50 border border-brand-border max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-brand-accent mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>{currentStep.title}</h3>
        <p className="text-brand-text">{currentStep.caption}</p>
        <div className="w-full bg-brand-border rounded-full h-1 mt-4">
            <div className="bg-brand-accent h-1 rounded-full animate-pulse" style={{width: `${(stepIndex+1)*100/INVESTOR_DEMO_SCRIPT.length}%`}}></div>
        </div>
        <button onClick={onClose} className="absolute top-2 right-2 text-brand-text-dim hover:text-brand-text">&times;</button>
      </div>
    </>
  );
};
