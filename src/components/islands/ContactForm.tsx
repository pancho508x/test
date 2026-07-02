import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { trackEvent } from '@/lib/analytics';

const contactSchema = z.object({
  name: z.string().min(2, 'Ingresa tu nombre.'),
  email: z.string().email('Ingresa un correo valido.'),
  company: z.string().optional(),
  material: z.string().min(2, 'Indica un material o familia de interes.'),
  project: z.string().min(2, 'Indica ciudad o tipo de proyecto.'),
  message: z.string().min(12, 'Agrega un poco mas de contexto para ayudarte mejor.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

type ContactFormProps = {
  accessKey?: string;
};

type SubmitState = 'idle' | 'success' | 'error';

export default function ContactForm({ accessKey }: ContactFormProps) {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      material: '',
      project: '',
      message: '',
    },
  });

  const isConfigured = Boolean(accessKey);

  async function onSubmit(values: ContactFormValues) {
    if (!accessKey) {
      setSubmitState('error');
      setSubmitMessage('El formulario aun no esta configurado. Usa WhatsApp mientras terminamos esta conexion.');
      trackEvent('form_submit', { form: 'contact', status: 'missing_config' });
      return;
    }

    setSubmitState('idle');
    setSubmitMessage('');

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: 'Nuevo contacto desde Natural Stone',
        from_name: values.name,
        name: values.name,
        email: values.email,
        company: values.company,
        material: values.material,
        project: values.project,
        message: values.message,
      }),
    });

    const payload = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !payload.success) {
      setSubmitState('error');
      setSubmitMessage(payload.message ?? 'No fue posible enviar la solicitud. Intenta de nuevo o usa WhatsApp.');
      trackEvent('form_submit', { form: 'contact', status: 'error' });
      return;
    }

    setSubmitState('success');
    setSubmitMessage('Solicitud enviada. El equipo te respondera por el canal indicado.');
    reset();
    trackEvent('form_submit', { form: 'contact', status: 'success' });
  }

  function fieldClass(hasError: boolean) {
    return `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[color:var(--color-charcoal)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)] ${
      hasError ? 'border-red-500' : 'border-[var(--color-line)]'
    }`;
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      {!isConfigured ? (
        <p className="rounded-2xl border border-[var(--color-line)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-stone)]">
          El envio por formulario requiere configurar `PUBLIC_WEB3FORMS_ACCESS_KEY`. Mientras tanto, usa el boton de WhatsApp de esta pagina.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]" htmlFor="contact-name">
            Nombre
          </label>
          <p id="contact-name-hint" className="sr-only">Ingresa tu nombre completo.</p>
          <input id="contact-name" type="text" aria-describedby="contact-name-hint" className={fieldClass(Boolean(errors.name))} {...register('name')} />
          {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name.message}</p> : null}
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]" htmlFor="contact-email">
            Correo
          </label>
          <p id="contact-email-hint" className="sr-only">Usaremos este correo para responderte.</p>
          <input id="contact-email" type="email" aria-describedby="contact-email-hint" className={fieldClass(Boolean(errors.email))} {...register('email')} />
          {errors.email ? <p className="mt-2 text-sm text-red-600">{errors.email.message}</p> : null}
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]" htmlFor="contact-company">
            Empresa o despacho
          </label>
          <p id="contact-company-hint" className="sr-only">Opcional. Útil si representas una empresa o despacho.</p>
          <input id="contact-company" type="text" aria-describedby="contact-company-hint" className={fieldClass(Boolean(errors.company))} {...register('company')} />
          {errors.company ? <p className="mt-2 text-sm text-red-600">{errors.company.message}</p> : null}
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]" htmlFor="contact-material">
            Material o familia
          </label>
          <p id="contact-material-hint" className="sr-only">Puedes escribir una familia general o el nombre exacto del material.</p>
          <input id="contact-material" type="text" aria-describedby="contact-material-hint" className={fieldClass(Boolean(errors.material))} {...register('material')} />
          {errors.material ? <p className="mt-2 text-sm text-red-600">{errors.material.message}</p> : null}
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]" htmlFor="contact-project">
          Ciudad o proyecto
        </label>
        <p id="contact-project-hint" className="sr-only">Danos contexto sobre ciudad, tipo de obra o etapa del proyecto.</p>
        <input id="contact-project" type="text" aria-describedby="contact-project-hint" className={fieldClass(Boolean(errors.project))} {...register('project')} />
        {errors.project ? <p className="mt-2 text-sm text-red-600">{errors.project.message}</p> : null}
      </div>

      <div>
        <label className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]" htmlFor="contact-message">
          Contexto
        </label>
        <p id="contact-message-hint" className="sr-only">Cuéntanos medidas, acabados o cualquier detalle que ayude a orientar la respuesta.</p>
        <textarea id="contact-message" rows={5} aria-describedby="contact-message-hint" className={fieldClass(Boolean(errors.message))} {...register('message')} />
        {errors.message ? <p className="mt-2 text-sm text-red-600">{errors.message.message}</p> : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting || !isConfigured}
          className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-whatsapp)] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]"
        >
          {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
        </button>
        {submitMessage ? (
          <p className={`text-sm ${submitState === 'success' ? 'text-green-700' : 'text-[color:var(--color-stone)]'}`}>
            {submitMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}