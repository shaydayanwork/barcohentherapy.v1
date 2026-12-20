import { useState, type FormEvent } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_RAW,
  WHATSAPP_BASE_URL,
} from '../data/assets';
import type { LocaleBundle } from '../types';

interface ContactSectionProps {
  t: LocaleBundle;
}

export function ContactSection({ t }: ContactSectionProps) {
  const c = t.contact;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [waHref, setWaHref] = useState('');

  const buildDrafts = () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setStatus('error');
      setWaHref('');
      return null;
    }

    const subject = encodeURIComponent(`${c.emailSubjectPrefix} ${trimmedName}`);
    const body = encodeURIComponent(
      `${c.nameLabel}: ${trimmedName}\n${c.phoneLabel}: ${trimmedPhone}\n${c.emailLabel}: ${trimmedEmail || '-'}\n\n${c.msgLabel}:\n${trimmedMessage}`
    );
    const mailHref = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    const waText = encodeURIComponent(
      `${c.waGreeting} ${trimmedName} (${trimmedPhone}).\n${trimmedMessage}`
    );
    const nextWa = `${WHATSAPP_BASE_URL}?text=${waText}`;

    setWaHref(nextWa);
    setStatus('success');
    return { mailHref, nextWa };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const drafts = buildDrafts();
    if (!drafts) return;
    window.location.href = drafts.mailHref;
  };

  return (
    <div className="split">
      <div>
        <h2>{c.detailsH2}</h2>
        <ul className="contact-list">
          <li>
            <span>&#9742;</span>{' '}
            <a href={`tel:${CONTACT_PHONE_RAW}`} dir="ltr">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <span>&#9993;</span>{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">
              {CONTACT_EMAIL}
            </a>
          </li>
          <li>
            <span>&#128205;</span> {c.city}
          </li>
        </ul>
        <p style={{ color: '#625d51' }}>{c.freeNote}</p>
        <p className="actions">
          <a className="btn" href={`tel:${CONTACT_PHONE_RAW}`}>
            {c.callBtn}
          </a>
          <a
            className="btn secondary"
            href={`${WHATSAPP_BASE_URL}${t.waQuery}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            {c.waBtn}
          </a>
        </p>
      </div>

      <div className="contact">
        <form onSubmit={handleSubmit} noValidate>
          <h2>{c.formH2}</h2>
          <label htmlFor="name">{c.nameLabel} *</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            aria-required="true"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
          />

          <label htmlFor="phone">{c.phoneLabel} *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            aria-required="true"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
          />

          <label htmlFor="email">{c.emailLabel}</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="message">{c.msgLabel} *</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder={c.msgPlaceholder}
            required
            aria-required="true"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
          />

          <div className="actions" style={{ marginBottom: '8px' }}>
            <button type="submit" className="btn">
              {c.submitBtn}
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => buildDrafts()}
            >
              {c.submitWaBtn}
            </button>
          </div>

          <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: 0 }}>
            {c.privacyNote}
          </p>

          {status === 'error' && (
            <div role="status" className="form-message error">
              {c.errMsg}
            </div>
          )}

          {status === 'success' && (
            <div role="status" className="form-message success">
              <p style={{ marginBottom: waHref ? '8px' : 0 }}>{c.okMsg}</p>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600, color: 'var(--green)', textDecoration: 'underline' }}
                >
                  {c.submitWaBtn} ↗
                </a>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
