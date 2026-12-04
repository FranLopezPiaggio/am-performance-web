'use client';

import React, { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { z } from 'zod';
import { projectFormSchema, ProjectFormValues } from '@/lib/validations/projects';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import SuccessModal from '@/components/SuccessModal';

type ProjectFormState = Omit<ProjectFormValues, 'city' | 'budget'>;

const INITIAL_FORM: ProjectFormState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  squareMeters: '',
  gymStyle: '',
  requirements: '',
};

export default function ProjectForm() {
  const [formData, setFormData] = useState<ProjectFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [projectSuccessData, setProjectSuccessData] = useState<{
    name: string;
    whatsappUrl: string;
  } | null>(null);
  const websiteRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ProjectFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    try {
      projectFormSchema.parse(formData);
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof ProjectFormState, string>> = {};
        error.issues.forEach((err: z.ZodIssue) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof ProjectFormState] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerInfo: formData,
          website: websiteRef.current?.value || '',
        }),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem(
          'projectSubmission',
          JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            submittedAt: new Date().toISOString(),
          }),
        );

        const whatsappUrl = getWhatsAppUrl('projects', {
          name: formData.name,
          recordId: result.recordId,
        });
        setProjectSuccessData({ name: formData.name, whatsappUrl });
        setIsSubmitting(false);
        return;
      }
      throw new Error(result.error || 'No se pudo enviar la consulta. Intentá de nuevo.');
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'No se pudo enviar la consulta. Intentá de nuevo.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setProjectSuccessData(null);
    window.location.href = '/';
  };

  const fieldClass = (hasError: boolean) =>
    `w-full bg-white/5 border ${hasError ? 'border-red-500' : 'border-white/10'} px-4 py-3 text-white focus:border-neon-green focus:outline-none transition-colors`;

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          ref={websiteRef}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          style={{ display: 'none' }}
          aria-hidden="true"
        />
        <h3 className="text-xl font-display uppercase tracking-widest mb-6">
          Solicitar Cotización
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Nombre
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={fieldClass(Boolean(errors.name))}
              placeholder="Tu nombre"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={fieldClass(Boolean(errors.phone))}
              placeholder="Teléfono"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={fieldClass(Boolean(errors.email))}
            placeholder="tu@email.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
            Dirección
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className={fieldClass(Boolean(errors.address))}
            placeholder="Calle, número, ciudad, provincia"
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Metros Cuadrados
            </label>
            <input
              type="text"
              name="squareMeters"
              value={formData.squareMeters || ''}
              onChange={handleChange}
              className={fieldClass(Boolean(errors.squareMeters))}
              placeholder="ej. 100"
            />
            {errors.squareMeters && (
              <p className="text-red-500 text-xs mt-1">{errors.squareMeters}</p>
            )}
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Estilo de Gimnasio
            </label>
            <select
              name="gymStyle"
              value={formData.gymStyle}
              onChange={handleChange}
              className={fieldClass(Boolean(errors.gymStyle))}
            >
              <option value="">Seleccionar…</option>
              <option value="commercial">Gimnasio Comercial</option>
              <option value="crossfit">Box Cross/Hyrox</option>
              <option value="home">Home Gym</option>
              <option value="institution">Institución/Club</option>
            </select>
            {errors.gymStyle && <p className="text-red-500 text-xs mt-1">{errors.gymStyle}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
            Requisitos Especiales
          </label>
          <textarea
            name="requirements"
            value={formData.requirements || ''}
            onChange={handleChange}
            rows={3}
            className={`${fieldClass(Boolean(errors.requirements))} resize-none`}
            placeholder="Contanos sobre tu proyecto…"
          />
          {errors.requirements && (
            <p className="text-red-500 text-xs mt-1">{errors.requirements}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full brutal-btn flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Enviando…</span>
          ) : (
            <>
              <Send size={18} />
              <span>Enviar Consulta</span>
            </>
          )}
        </button>
        {submitError && (
          <p role="alert" className="text-red-400 text-xs uppercase tracking-widest text-center">
            {submitError}
          </p>
        )}
      </form>

      {projectSuccessData && (
        <SuccessModal
          isOpen={!!projectSuccessData}
          title="¡Consulta Enviada!"
          message={`Gracias por tu consulta, ${projectSuccessData.name}. Nuestro equipo se contactará con vos en breve.`}
          whatsappUrl={projectSuccessData.whatsappUrl}
          secondaryLabel="Volver al Inicio"
          secondaryHref="/"
          onClose={handleModalClose}
        />
      )}
    </>
  );
}
