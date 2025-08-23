import React, { useState, useCallback, useMemo } from 'react';

interface WizardStep {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType<WizardStepProps>;
  validation?: (data: any) => boolean | string;
}

interface WizardStepProps {
  data: any;
  updateData: (updates: any) => void;
  errors: Record<string, string>;
  setErrors: (errors: Record<string, string>) => void;
}

interface WizardFormProps {
  steps: WizardStep[];
  initialData?: any;
  onComplete?: (data: any) => void;
}

const WizardForm: React.FC<WizardFormProps> = ({
  steps,
  initialData = {},
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const currentStepData = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  // Atualiza dados do formulário
  const updateData = useCallback((updates: any) => {
    setFormData(prev => ({ ...prev, ...updates }));
  }, []);

  // Valida o passo atual
  const validateCurrentStep = useCallback((): boolean => {
    if (!currentStepData.validation) return true;

    const validationResult = currentStepData.validation(formData);

    if (typeof validationResult === 'string') {
      setErrors({ [currentStep]: validationResult });
      return false;
    }

    if (validationResult === false) {
      setErrors({ [currentStep]: 'Validação falhou para este passo' });
      return false;
    }

    setErrors({});
    return true;
  }, [currentStepData, formData]);

  // Avança para o próximo passo
  const nextStep = useCallback(() => {
    if (validateCurrentStep()) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));

      if (isLastStep) {
        onComplete?.(formData);
      } else {
        setCurrentStep(prev => prev + 1);
      }
    }
  }, [validateCurrentStep, currentStep, isLastStep, formData, onComplete]);

  // Volta para o passo anterior
  const prevStep = useCallback(() => {
    if (!isFirstStep) {
      setCurrentStep(prev => prev - 1);
    }
  }, [isFirstStep]);

  // Vai para um passo específico
  const goToStep = useCallback(
    (stepIndex: number) => {
      if (stepIndex >= 0 && stepIndex < steps.length) {
        setCurrentStep(stepIndex);
      }
    },
    [steps.length]
  );

  // Calcula o progresso
  const progress = useMemo(() => {
    return ((currentStep + 1) / steps.length) * 100;
  }, [currentStep, steps.length]);

  // Renderiza o componente do passo atual
  const CurrentStepComponent = currentStepData.component;

  return (
    <div className="wizard-form">
      {/* Header com progresso */}
      <div className="wizard-header">
        <h2>Formulário Wizard</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="progress-text">
          Passo {currentStep + 1} de {steps.length}
        </p>
      </div>

      {/* Navegação por passos */}
      <div className="steps-navigation">
        {steps.map((step, index) => (
          <button
            key={step.id}
            type="button"
            className={`step-button ${index === currentStep ? 'active' : ''} ${
              completedSteps.has(index) ? 'completed' : ''
            }`}
            onClick={() => goToStep(index)}
            disabled={index > currentStep && !completedSteps.has(index)}
          >
            <span className="step-number">{index + 1}</span>
            <span className="step-title">{step.title}</span>
            {completedSteps.has(index) && <span className="step-check">✓</span>}
          </button>
        ))}
      </div>

      {/* Conteúdo do passo atual */}
      <div className="step-content">
        <div className="step-header">
          <h3>{currentStepData.title}</h3>
          <p>{currentStepData.description}</p>
        </div>

        <div className="step-body">
          <CurrentStepComponent
            data={formData}
            updateData={updateData}
            errors={errors}
            setErrors={setErrors}
          />
        </div>

        {/* Mensagens de erro */}
        {errors[currentStep] && (
          <div className="error-message">{errors[currentStep]}</div>
        )}
      </div>

      {/* Navegação */}
      <div className="wizard-navigation">
        <button
          type="button"
          className="nav-button prev"
          onClick={prevStep}
          disabled={isFirstStep}
        >
          ← Anterior
        </button>

        <div className="step-indicators">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`step-indicator ${index === currentStep ? 'current' : ''} ${
                completedSteps.has(index) ? 'completed' : ''
              }`}
            />
          ))}
        </div>

        <button type="button" className="nav-button next" onClick={nextStep}>
          {isLastStep ? 'Finalizar' : 'Próximo →'}
        </button>
      </div>

      <style jsx>{`
        .wizard-form {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .wizard-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .wizard-header h2 {
          margin: 0 0 20px 0;
          color: #333;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background-color: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 10px;
        }

        .progress-fill {
          height: 100%;
          background-color: #3b82f6;
          transition: width 0.3s ease;
        }

        .progress-text {
          margin: 0;
          color: #6b7280;
          font-size: 14px;
        }

        .steps-navigation {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
          gap: 10px;
        }

        .step-button {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px 12px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .step-button:hover:not(:disabled) {
          border-color: #3b82f6;
        }

        .step-button.active {
          border-color: #3b82f6;
          background-color: #eff6ff;
        }

        .step-button.completed {
          border-color: #10b981;
          background-color: #f0fdf4;
        }

        .step-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .step-number {
          font-size: 18px;
          font-weight: 600;
          color: #6b7280;
          margin-bottom: 4px;
        }

        .step-title {
          font-size: 12px;
          color: #6b7280;
          text-align: center;
          line-height: 1.2;
        }

        .step-check {
          position: absolute;
          top: 8px;
          right: 8px;
          color: #10b981;
          font-weight: bold;
        }

        .step-content {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 24px;
          margin-bottom: 30px;
        }

        .step-header {
          margin-bottom: 24px;
          text-align: center;
        }

        .step-header h3 {
          margin: 0 0 8px 0;
          color: #333;
        }

        .step-header p {
          margin: 0;
          color: #6b7280;
        }

        .error-message {
          margin-top: 16px;
          padding: 12px;
          background-color: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 6px;
          color: #dc2626;
          text-align: center;
        }

        .wizard-navigation {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-button {
          padding: 12px 24px;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-button.prev {
          background-color: #6b7280;
          color: white;
        }

        .nav-button.prev:hover:not(:disabled) {
          background-color: #4b5563;
        }

        .nav-button.next {
          background-color: #3b82f6;
          color: white;
        }

        .nav-button.next:hover {
          background-color: #2563eb;
        }

        .nav-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .step-indicators {
          display: flex;
          gap: 8px;
        }

        .step-indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: #e5e7eb;
          transition: background-color 0.2s ease;
        }

        .step-indicator.current {
          background-color: #3b82f6;
        }

        .step-indicator.completed {
          background-color: #10b981;
        }

        @media (max-width: 640px) {
          .steps-navigation {
            flex-direction: column;
          }

          .wizard-navigation {
            flex-direction: column;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default WizardForm;
