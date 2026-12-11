import { useRef, useState } from 'react';
import { submitRsvp, isSupabaseConfigured } from '../supabase.js';
import { RSVP_MAX_GUESTS } from '../config.js';
import { Reveal } from './Sections.jsx';
import { Divider } from './Botanical.jsx';

const initial = { name: '', attending: null, guests: 1, phone: '', message: '', website: '' };

function validate(f) {
  const e = {};
  const name = f.name.trim();
  if (name.length < 2) e.name = 'Please enter your full name.';
  else if (name.length > 120) e.name = 'Name is too long.';
  if (f.attending === null) e.attending = 'Please let us know if you can join us.';
  if (f.attending && !(Number.isInteger(f.guests) && f.guests >= 1 && f.guests <= RSVP_MAX_GUESTS)) e.guests = `Choose between 1 and ${RSVP_MAX_GUESTS} guests.`;
  const phone = f.phone.trim();
  if (phone && !(/^[+\d][\d\s\-()]*$/.test(phone) && phone.replace(/\D/g, '').length >= 7 && phone.replace(/\D/g, '').length <= 15)) e.phone = 'Enter a valid phone number, or leave it blank.';
  if (f.message.length > 500) e.message = 'Please keep your message under 500 characters.';
  return e;
}

export default function Rsvp() {
  const [f, setF] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const busy = useRef(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (busy.current) return; // blocks accidental double submits
    if (f.website) { setStatus('success'); return; } // honeypot: bots only
    const errs = validate(f);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`rsvp-${first}`)?.focus(); return; }
    busy.current = true;
    setStatus('submitting');
    setServerError('');
    try {
      await submitRsvp({ guestName: f.name, attending: f.attending === 'yes', guestCount: f.guests, phone: f.phone, message: f.message });
      setStatus('success');
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    } finally {
      busy.current = false;
    }
  };

  const err = (k) => errors[k] && <p className="field__error" id={`rsvp-${k}-err`} role="alert">{errors[k]}</p>;
  const aria = (k) => ({ id: `rsvp-${k}`, 'aria-invalid': Boolean(errors[k]), 'aria-describedby': errors[k] ? `rsvp-${k}-err` : undefined });

  return (
    <section className="section" id="rsvp">
      <Reveal className="container rsvp">
        <h2 className="title center">Kindly Reply</h2>
        <Divider />
        <p className="rsvp__intro center">We would be honoured to have you with us. Kindly let us know if you can attend.</p>
        {status === 'success' ? (
          <div className="rsvp__done center" role="status">
            <p className="rsvp__thanks">Thank you, {f.name.trim().split(' ')[0] || 'dear guest'}.</p>
            <p>{f.attending === 'no' ? 'We will miss you, and are grateful you let us know.' : 'Your reply has reached us. We cannot wait to celebrate with you.'}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="rsvp-name">Guest name</label>
              <input {...aria('name')} type="text" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} maxLength={120} />
              {err('name')}
            </div>

            <fieldset className="field" id="rsvp-attending" tabIndex={-1}>
              <legend>Will you attend?</legend>
              <div className="choices">
                {[['yes', 'Joyfully accepts'], ['no', 'Regretfully declines']].map(([v, label]) => (
                  <label className="choice" key={v}>
                    <input type="radio" name="attending" value={v} checked={f.attending === v} onChange={() => set('attending', v)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              {err('attending')}
            </fieldset>

            {f.attending === 'yes' && (
              <div className="field" id="rsvp-guests" tabIndex={-1}>
                <label id="guests-label">Number of guests (including you)</label>
                <div className="stepper" role="group" aria-labelledby="guests-label">
                  <button type="button" aria-label="Fewer guests" disabled={f.guests <= 1} onClick={() => set('guests', f.guests - 1)}>−</button>
                  <output aria-live="polite">{f.guests}</output>
                  <button type="button" aria-label="More guests" disabled={f.guests >= RSVP_MAX_GUESTS} onClick={() => set('guests', f.guests + 1)}>+</button>
                </div>
                {err('guests')}
              </div>
            )}

            <div className="field">
              <label htmlFor="rsvp-phone">Contact number (optional)</label>
              <input {...aria('phone')} type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} maxLength={30} />
              {err('phone')}
            </div>

            <div className="field">
              <label htmlFor="rsvp-message">Special message (optional)</label>
              <textarea {...aria('message')} rows={3} value={f.message} onChange={(e) => set('message', e.target.value)} maxLength={500} />
              {err('message')}
            </div>

            <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={(e) => set('website', e.target.value)} />

            {status === 'error' && <p className="form-error" role="alert">{serverError}</p>}
            {/* {import.meta.env.DEV && !isSupabaseConfigured && <p className="dev-note">Dev note: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local.</p>} */}

            <div className="center">
              <button className="btn" type="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : 'Send RSVP'}
              </button>
            </div>
          </form>
        )}
      </Reveal>
    </section>
  );
}
