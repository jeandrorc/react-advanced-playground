import React, { useState, useCallback, useEffect } from 'react';

interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select';
  placeholder?: string;
  options?: { value: string; label: string }[];
  validation?: ValidationRule;
}

interface FormData {
  [key: string]: any;
}

interface FormErrors {
  [key: string]: string;
}

interface ValidationFormProps {
  fields: FieldConfig[];
  onSubmit: (data: FormData) => void;
  submitText?: string;
  initialData?: FormData;
}

const ValidationForm: React.FC<ValidationFormProps> = ({
  fields,
  onSubmit,
  submitText = 'Enviar',
  initialData = {},
}) => {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Valida um campo específico
  const validateField = useCallback(
    (name: string, value: any): string | null => {
      const field = fields.find(f => f.name === name);
      if (!field?.validation) return null;

      const { validation } = field;

      // Validação required
      if (validation.required && (!value || value.toString().trim() === '')) {
        return `${field.label} é obrigatório`;
      }

      // Validação minLength
      if (
        validation.minLength &&
        value &&
        value.toString().length < validation.minLength
      ) {
        return `${field.label} deve ter pelo menos ${validation.minLength} caracteres`;
      }

      // Validação maxLength
      if (
        validation.maxLength &&
        value &&
        value.toString().length > validation.maxLength
      ) {
        return `${field.label} deve ter no máximo ${validation.maxLength} caracteres`;
      }

      // Validação pattern
      if (
        validation.pattern &&
        value &&
        !validation.pattern.test(value.toString())
      ) {
        return `${field.label} tem formato inválido`;
      }

      // Validação custom
      if (validation.custom) {
        const customError = validation.custom(value);
        if (customError) return customError;
      }

      return null;
    },
    [fields]
  );

  // Valida todos os campos
  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    fields.forEach(field => {
      const error = validateField(field.name, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [fields, formData, validateField]);

  // Atualiza um campo
  const updateField = useCallback(
    (name: string, value: any) => {
      setFormData(prev => ({ ...prev, [name]: value }));

      // Valida o campo se já foi tocado
      if (touched.has(name)) {
        const error = validateField(name, value);
        setErrors(prev => ({
          ...prev,
          [name]: error || '',
        }));
      }
    },
    [touched, validateField]
  );

  // Marca um campo como tocado
  const markFieldTouched = useCallback((name: string) => {
    setTouched(prev => new Set([...prev, name]));
  }, []);

  // Handler de submit
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      // Marca todos os campos como tocados
      const allTouched = new Set(fields.map(f => f.name));
      setTouched(allTouched);

      if (validateForm()) {
        setIsSubmitting(true);
        try {
          await onSubmit(formData);
        } catch (error) {
          console.error('Erro no submit:', error);
        } finally {
          setIsSubmitting(false);
        }
      }
    },
    [formData, validateForm, onSubmit, fields]
  );

  // Validação em tempo real quando o campo perde o foco
  const handleBlur = useCallback(
    (name: string) => {
      markFieldTouched(name);
      const error = validateField(name, formData[name]);
      setErrors(prev => ({
        ...prev,
        [name]: error || '',
      }));
    },
    [markFieldTouched, validateField, formData]
  );

  // Renderiza um campo baseado na configuração
  const renderField = useCallback(
    (field: FieldConfig) => {
      const { name, label, type, placeholder, options, validation } = field;
      const value = formData[name] || '';
      const error = errors[name];
      const isTouched = touched.has(name);
      const showError = isTouched && error;

      const commonProps = {
        id: name,
        name,
        value,
        onChange: (
          e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
          >
        ) => {
          updateField(name, e.target.value);
        },
        onBlur: () => handleBlur(name),
        className: `form-field ${showError ? 'error' : ''}`,
        placeholder: placeholder || label,
      };

      switch (type) {
        case 'textarea':
          return (
            <textarea
              {...commonProps}
              rows={4}
              className={`${commonProps.className} textarea`}
            />
          );

        case 'select':
          return (
            <select
              {...commonProps}
              className={`${commonProps.className} select`}
            >
              <option value="">Selecione...</option>
              {options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          );

        default:
          return (
            <input
              {...commonProps}
              type={type}
              className={`${commonProps.className} input`}
            />
          );
      }
    },
    [formData, errors, touched, updateField, handleBlur]
  );

  return (
    <form onSubmit={handleSubmit} className="validation-form">
      <div className="form-fields">
        {fields.map(field => (
          <div key={field.name} className="field-group">
            <label htmlFor={field.name} className="field-label">
              {field.label}
              {field.validation?.required && (
                <span className="required">*</span>
              )}
            </label>

            {renderField(field)}

            {touched.has(field.name) && errors[field.name] && (
              <div className="field-error">{errors[field.name]}</div>
            )}
          </div>
        ))}
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : submitText}
        </button>
      </div>

      <style jsx>{`
        .validation-form {
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }

        .form-fields {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 30px;
        }

        .field-group {
          display: flex;
          flex-direction: column;
        }

        .field-label {
          margin-bottom: 8px;
          font-weight: 500;
          color: #374151;
          font-size: 14px;
        }

        .required {
          color: #dc2626;
          margin-left: 4px;
        }

        .form-field {
          padding: 12px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 6px;
          font-size: 16px;
          transition: all 0.2s ease;
          background: white;
        }

        .form-field:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .form-field.error {
          border-color: #dc2626;
        }

        .form-field.error:focus {
          border-color: #dc2626;
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .textarea {
          resize: vertical;
          min-height: 100px;
        }

        .select {
          cursor: pointer;
        }

        .field-error {
          margin-top: 6px;
          color: #dc2626;
          font-size: 14px;
          font-weight: 500;
        }

        .form-actions {
          display: flex;
          justify-content: center;
        }

        .submit-button {
          padding: 14px 32px;
          background-color: #3b82f6;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 120px;
        }

        .submit-button:hover:not(:disabled) {
          background-color: #2563eb;
          transform: translateY(-1px);
        }

        .submit-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .submit-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
        }

        @media (max-width: 640px) {
          .validation-form {
            padding: 16px;
          }

          .form-fields {
            gap: 16px;
          }

          .submit-button {
            width: 100%;
          }
        }
      `}</style>
    </form>
  );
};

export default ValidationForm;
