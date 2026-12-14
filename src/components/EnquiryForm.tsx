import { useRef, useState, type FormEvent } from 'react';
import { Icon } from './Icon';
import { formSubmitEndpoint } from '../config';

type FormValues = { name: string; email: string; phone: string; area: string; service: string; message: string };
type Errors = Partial<Record<keyof FormValues, string>>;
type FormStatus = 'idle' | 'loading' | 'success' | 'error';
type FormSubmitResponse = { success?: boolean | string; message?: string } | null;
const initialValues: FormValues = { name: '', email: '', phone: '', area: '', service: '', message: '' };
const genericSubmitError = 'We could not send your enquiry just now. Please try again in a moment.';

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please add your name.';
  if (!values.email.trim()) errors.email = 'Please add your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (values.phone.trim()) {
    const phone = values.phone.trim();
    const digits = phone.replace(/\D/g, '').length;
    if (!/^\+?[\d\s().-]+$/.test(phone) || digits < 7 || digits > 15) {
      errors.phone = 'Please enter a valid phone number, including the country code if needed.';
    }
  }
  if (!values.area) errors.area = 'Please choose an area.';
  if (!values.service) errors.service = 'Please choose a service.';
  return errors;
}

export function EnquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [submitError, setSubmitError] = useState('');
  const [attempted, setAttempted] = useState(false);
  const submittingRef = useRef(false);
  const isSubmitting = status === 'loading';

  function update(field: keyof FormValues, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
    if (status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validate(values);
    setAttempted(true);
    setErrors(nextErrors);
    setSubmitError('');
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    if (!formSubmitEndpoint) {
      setStatus('error');
      setSubmitError('Online enquiries are not configured yet. Please try again later.');
      return;
    }

    submittingRef.current = true;
    setStatus('loading');
    let errorMessage = genericSubmitError;
    try {
      const response = await fetch(formSubmitEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...values,
          _subject: 'New PureSpace Cleaning enquiry',
          _replyto: values.email,
        }),
      });
      const result = await response.json().catch(() => null) as FormSubmitResponse;
      const providerMessage = result?.message ?? '';
      if (/activat/i.test(providerMessage)) {
        errorMessage = 'Check your inbox for FormSubmit’s activation email, confirm the form, then send your enquiry again.';
        throw new Error('FormSubmit activation is pending.');
      }
      if (/check email|email address.*not formatted/i.test(providerMessage)) {
        errorMessage = 'The configured FormSubmit destination was rejected. Check VITE_FORMSUBMIT_EMAIL and try again.';
        throw new Error('FormSubmit destination was rejected.');
      }
      if (!response.ok || !(result?.success === true || String(result?.success).toLowerCase() === 'true')) throw new Error('FormSubmit did not accept the enquiry.');
      setStatus('success');
    } catch {
      setStatus('error');
      setSubmitError(errorMessage);
    } finally {
      submittingRef.current = false;
    }
  }

  if (status === 'success') return (
    <div className="form-success" role="status" aria-live="polite">
      <span className="success-icon"><Icon name="check" size={24} /></span>
      <span className="eyebrow">A note for the next chapter</span>
      <h3>Thank you for reaching out.</h3>
      <p>Your enquiry has been received. We’ll be in touch soon.</p>
      <button className="text-link" type="button" onClick={() => { setValues(initialValues); setErrors({}); setStatus('idle'); setSubmitError(''); setAttempted(false); }}>Send another enquiry <Icon name="arrow" size={16} /></button>
    </div>
  );

  const fieldClass = (name: keyof FormValues) => errors[name] ? 'field has-error' : 'field';

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate aria-busy={isSubmitting}>
      {submitError && <p className="form-feedback form-feedback-error" role="alert">{submitError}</p>}
      <div className="form-grid">
        <label className={fieldClass('name')}>Your name<input name="name" autoComplete="name" value={values.name} onChange={(event) => update('name', event.target.value)} placeholder="Enter your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} disabled={isSubmitting} required />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</label>
        <label className={fieldClass('email')}>Email address<input name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder="Enter your email address" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} disabled={isSubmitting} required />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</label>
        <label className={`${fieldClass('phone')} field-wide`}>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => update('phone', event.target.value)} placeholder="Include a country code if needed" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} disabled={isSubmitting} />{errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}</label>
        <label className={fieldClass('area')}>Your area<select name="area" value={values.area} onChange={(event) => update('area', event.target.value)} aria-invalid={!!errors.area} aria-describedby={errors.area ? 'area-error' : undefined} disabled={isSubmitting} required><option value="">Choose an area</option><option>Dublin City Centre</option><option>North Dublin</option><option>South Dublin</option><option>West Dublin</option><option>Greater Dublin area</option><option>Somewhere else</option></select>{errors.area && <span className="field-error" id="area-error">{errors.area}</span>}</label>
        <label className={fieldClass('service')}>What are you looking for?<select name="service" value={values.service} onChange={(event) => update('service', event.target.value)} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined} disabled={isSubmitting} required><option value="">Choose a service</option><option>Regular home cleaning</option><option>One-off fresh start</option><option>Move-in or move-out</option><option>Not quite sure yet</option></select>{errors.service && <span className="field-error" id="service-error">{errors.service}</span>}</label>
        <label className="field field-wide">Anything else we should know?<textarea name="message" rows={3} value={values.message} onChange={(event) => update('message', event.target.value)} placeholder="A little about your home, or what a good clean looks like to you…" disabled={isSubmitting} /></label>
      </div>
      <div className="form-footer"><p>A simple way to ask a question or request a quote.</p><button className="button button-dark form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send my enquiry'}{isSubmitting ? <span className="form-spinner" aria-hidden="true" /> : <Icon name="arrow" size={17} />}</button></div>
      <p className="form-note">We’ll use your details to respond to your enquiry.</p>
    </form>
  );
}
