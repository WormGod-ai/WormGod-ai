import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  label: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, i) => {
        const completed = i < currentStep;
        const active = i === currentStep;
        const isLast = i === steps.length - 1;

        return (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center">
              <button
                onClick={() => onStepClick?.(i)}
                disabled={!onStepClick}
                className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold
                  transition-all duration-200
                  ${completed ? 'bg-violet-600 text-white' : ''}
                  ${active ? 'bg-violet-600 text-white ring-2 ring-violet-600/30' : ''}
                  ${!completed && !active ? 'bg-slate-700 text-slate-400' : ''}
                  ${onStepClick ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}
                `}
              >
                {completed ? <Check className="h-4 w-4" /> : i + 1}
              </button>
              <span
                className={`
                  mt-1.5 text-[11px] font-medium whitespace-nowrap
                  ${active ? 'text-violet-400' : completed ? 'text-slate-300' : 'text-slate-500'}
                `}
              >
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div
                className={`
                  flex-1 h-0.5 mx-2 mt-[-1.25rem]
                  ${i < currentStep ? 'bg-violet-600' : 'bg-slate-700'}
                `}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
