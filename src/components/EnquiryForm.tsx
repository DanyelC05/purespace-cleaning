import { useState, type FormEvent } from 'react';
import { Icon } from './Icon';

type FormValues = { name: string; email: string; area: string; service: string; message: string };
type Errors = Partial<Record<keyof FormValues, string>>;
const initialValues: FormValues = { name: '', email: '', area: '', service: '', message: '' };

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please add your name.';
  if (!values.email.trim()) errors.email = 'Please add your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.area) errors.area = 'Please choose an area.';
  if (!values.service) errors.service = 'Please choose a service.';
  return errors;
}

export function EnquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);

  function update(field: keyof FormValues, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setAttempted(true);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  if (submitted) return (
    <div className="form-success" role="status" aria-live="polite">
      <span className="success-icon"><Icon name="check" size={24} /></span>
      <span className="eyebrow">A note for the next chapter</span>
      <h3>Everything looks good.</h3>
      <p>Your enquiry has been checked. Online delivery will be connected in a future update, so nothing has been sent yet.</p>
      <button className="text-link" type="button" onClick={() => { setValues(initialValues); setErrors({}); setSubmitted(false); setAttempted(false); }}>Edit your details <Icon name="arrow" size={16} /></button>
    </div>
  );

  const fieldClass = (name: keyof FormValues) => errors[name] ? 'field has-error' : 'field';

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label className={fieldClass('name')}>Your name<input name="name" autoComplete="name" value={values.name} onChange={(event) => update('name', event.target.value)} placeholder="e.g. Alex Murphy" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</label>
        <label className={fieldClass('email')}>Email address<input name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</label>
        <label className={fieldClass('area')}>Your area<select name="area" value={values.area} onChange={(event) => update('area', event.target.value)} aria-invalid={!!errors.area} aria-describedby={errors.area ? 'area-error' : undefined}><option value="">Choose an area</option><option>Dublin City Centre</option><option>North Dublin</option><option>South Dublin</option><option>West Dublin</option><option>Greater Dublin area</option><option>Somewhere else</option></select>{errors.area && <span className="field-error" id="area-error">{errors.area}</span>}</label>
        <label className={fieldClass('service')}>What are you looking for?<select name="service" value={values.service} onChange={(event) => update('service', event.target.value)} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined}><option value="">Choose a service</option><option>Regular home cleaning</option><option>One-off fresh start</option><option>Move-in or move-out</option><option>Not quite sure yet</option></select>{errors.service && <span className="field-error" id="service-error">{errors.service}</span>}</label>
        <label className="field field-wide">Anything else we should know?<textarea name="message" rows={3} value={values.message} onChange={(event) => update('message', event.target.value)} placeholder="A little about your home, or what a good clean looks like to you…" /></label>
      </div>
      <div className="form-footer"><p>Just an enquiry for now. Your details stay in your browser.</p><button className="button button-dark" type="submit">Check my enquiry <Icon name="arrow" size={17} /></button></div>
      <p className="form-note">This is a demo form. Details are not stored or sent.</p>
    </form>
  );
}
