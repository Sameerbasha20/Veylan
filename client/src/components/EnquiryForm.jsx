import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { company, enquiryOptions } from '../content/site.js';
import Icon from './Icon.jsx';
import { trackEvent } from '../lib/pageEvents.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,20}$/;

const empty = { name: '', email: '', phone: '', company: '', teamSize: '', interests: [], message: '', consent: false, website: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = "That doesn't look like a valid phone number.";
  if (!v.company.trim()) e.company = 'Please add your company name.';
  if (!v.teamSize) e.teamSize = 'Please choose a team size.';
  if (!v.consent) e.consent = 'Please tick the box so we can reply.';
  return e;
}

export default function EnquiryForm({ initialMessage = '' }) {
  const [values, setValues] = useState({ ...empty, message: initialMessage });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const toggleInterest = (i) =>
    setValues((v) => ({ ...v, interests: v.interests.includes(i) ? v.interests.filter((x) => x !== i) : [...v.interests, i] }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = document.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, source: location.pathname }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || 'Request failed');
      }
      trackEvent('generate_lead', { form: 'enquiry', source: location.pathname, interests: values.interests.join(', ') });
      navigate('/thank-you', { state: { firstName: values.name.trim().split(/\s+/)[0] } });
    } catch (err) {
      setStatus('error');
      setServerError(err.message && err.message !== 'Failed to fetch' && err.message !== 'Request failed'
        ? err.message
        : `Something went wrong on our side. Please try again, or email us at ${company.email}.`);
    }
  };

  const field = (name, label, props = {}) => (
    <label className={`field ${errors[name] ? 'has-error' : ''}`}>
      <span className="field-label">{label}</span>
      <input name={name} value={values[name]} onChange={set(name)} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} {...props} />
      <FieldError name={name} error={errors[name]} />
    </label>
  );

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate>
      <div className="row2">
        {field('name', 'Your name', { autoComplete: 'name' })}
        {field('email', 'Work email', { type: 'email', autoComplete: 'email', placeholder: 'name@company.com' })}
      </div>
      <div className="row2">
        {field('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel', placeholder: "If you'd prefer a call" })}
        {field('company', 'Company', { autoComplete: 'organization' })}
      </div>
      <label className={`field ${errors.teamSize ? 'has-error' : ''}`}>
        <span className="field-label">Team size</span>
        <select name="teamSize" value={values.teamSize} onChange={set('teamSize')} aria-invalid={!!errors.teamSize}>
          <option value="" disabled>Choose one</option>
          {enquiryOptions.teamSizes.map((s) => <option key={s} value={s}>{s} people</option>)}
        </select>
        <FieldError name="teamSize" error={errors.teamSize} />
      </label>
      <fieldset className="field">
        <legend className="field-label">What do you need help with?</legend>
        <div className="chips">
          {enquiryOptions.interests.map((i) => (
            <button
              type="button"
              key={i}
              className={`chip ${values.interests.includes(i) ? 'on' : ''}`}
              aria-pressed={values.interests.includes(i)}
              onClick={() => toggleInterest(i)}
            >
              {values.interests.includes(i) && <Icon name="check" size={14} stroke={2.4} />}
              {i}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span className="field-label">Anything else we should know?</span>
        <textarea name="message" rows={4} value={values.message} onChange={set('message')} placeholder="For example: our Wi-Fi drops every afternoon and we have no backups." />
      </label>
      {/* Honeypot for bots. Hidden from people and screen readers. */}
      <input className="hp" tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={set('website')} aria-hidden="true" />
      <label className={`consent ${errors.consent ? 'has-error' : ''}`}>
        <input type="checkbox" name="consent" checked={values.consent} onChange={set('consent')} />
        <span>I agree to Veylan Systems contacting me about this request.</span>
      </label>
      <FieldError name="consent" error={errors.consent} />

      <AnimatePresence>
        {status === 'error' && (
          <motion.p className="form-alert" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Icon name="alert" size={18} /> {serverError}
          </motion.p>
        )}
      </AnimatePresence>

      <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? <><span className="spinner" aria-hidden="true" /> Sending...</> : <>Send my request <Icon name="arrow" size={18} /></>}
      </button>
      <p className="form-note">We only use your details to reply to your request. See our <a href="/privacy">Privacy policy</a>.</p>
    </form>
  );
}

function FieldError({ name, error }) {
  return (
    <AnimatePresence>
      {error && (
        <motion.span id={`${name}-err`} className="field-error" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
          {error}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
