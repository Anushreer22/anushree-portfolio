import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { sendContactMessage } from '../services/api';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  function validateClientSide() {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 2) {
      errors.subject = 'Subject must be at least 2 characters';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }
    return errors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError(null);

    const errors = validateClientSide();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setStatus('submitting');

    try {
      await sendContactMessage(formData);
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        _gotcha: '',
      });
      setFieldErrors({});
    } catch (err) {
      setStatus('error');
      if (err.details && err.details.length > 0) {
        const mappedErrors = {};
        err.details.forEach((item) => {
          mappedErrors[item.field] = item.message;
        });
        setFieldErrors(mappedErrors);
      }
      setServerError(err.message || 'Failed to deliver message. Please try again or email directly.');
    }
  }

  function handleReset() {
    setStatus('idle');
    setServerError(null);
    setFieldErrors({});
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-xl border border-[#16A078]/40 bg-[#111923] p-6 sm:p-8 text-center space-y-4"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center justify-between text-xs font-mono text-[#A6B6B0]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#5CE0AD]" />
            TRANSMISSION DELIVERED
          </span>
          <CheckCircle2 size={16} className="text-[#5CE0AD]" />
        </div>
        <div className="mx-auto h-14 w-14 rounded-full bg-[#16A078]/15 border border-[#16A078]/40 flex items-center justify-center text-[#5CE0AD]">
          <Sparkles size={24} />
        </div>
        <h3 className="font-heading text-xl font-semibold text-[#F2F5F4]">Message Received</h3>
        <p className="text-sm text-[#A6B6B0] max-w-sm mx-auto">
          Thank you for reaching out. I review incoming messages personally and will respond shortly.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-[#26332F] hover:border-[#16A078] text-xs font-mono text-[#F2F5F4] transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#26332F] bg-[#111923]/90 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#A6B6B0] tracking-wider">
          <span className="h-2 w-2 rounded-full bg-[#5CE0AD]" />
          DIRECT DISPATCH
        </span>
        <Send size={15} className="text-[#5CE0AD]" />
      </div>

      <h3 className="font-heading text-lg font-semibold text-[#F2F5F4] mb-1">Send a message</h3>
      <p className="text-xs text-[#A6B6B0] mb-5">
        Have an internship opportunity, engineering question, or collaboration in mind?
      </p>

      {serverError && (
        <div
          className="flex items-center gap-2.5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs mb-4"
          role="alert"
        >
          <AlertCircle size={15} className="shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        {/* Honeypot field */}
        <input
          type="text"
          name="_gotcha"
          value={formData._gotcha}
          onChange={handleChange}
          tabIndex="-1"
          autoComplete="off"
          style={{ display: 'none', position: 'absolute', opacity: 0, pointerEvents: 'none' }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-name" className="block font-mono text-[11px] text-[#A6B6B0] mb-1.5">
              NAME <span className="text-[#5CE0AD]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              disabled={status === 'submitting'}
              className={`w-full rounded-lg bg-[#090D12] border px-3.5 py-2.5 text-sm text-[#F2F5F4] placeholder-[#6E7E78] outline-none transition-colors ${
                fieldErrors.name
                  ? 'border-rose-400'
                  : 'border-[#26332F] focus:border-[#16A078]'
              }`}
              required
            />
            {fieldErrors.name && (
              <p className="mt-1 font-mono text-[11px] text-rose-400">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block font-mono text-[11px] text-[#A6B6B0] mb-1.5">
              EMAIL <span className="text-[#5CE0AD]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              disabled={status === 'submitting'}
              className={`w-full rounded-lg bg-[#090D12] border px-3.5 py-2.5 text-sm text-[#F2F5F4] placeholder-[#6E7E78] outline-none transition-colors ${
                fieldErrors.email
                  ? 'border-rose-400'
                  : 'border-[#26332F] focus:border-[#16A078]'
              }`}
              required
            />
            {fieldErrors.email && (
              <p className="mt-1 font-mono text-[11px] text-rose-400">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block font-mono text-[11px] text-[#A6B6B0] mb-1.5">
            SUBJECT <span className="text-[#5CE0AD]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g. AI/ML or SDE Internship Opportunity"
            disabled={status === 'submitting'}
            className={`w-full rounded-lg bg-[#090D12] border px-3.5 py-2.5 text-sm text-[#F2F5F4] placeholder-[#6E7E78] outline-none transition-colors ${
              fieldErrors.subject
                ? 'border-rose-400'
                : 'border-[#26332F] focus:border-[#16A078]'
            }`}
            required
          />
          {fieldErrors.subject && (
            <p className="mt-1 font-mono text-[11px] text-rose-400">{fieldErrors.subject}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="block font-mono text-[11px] text-[#A6B6B0] mb-1.5">
            MESSAGE <span className="text-[#5CE0AD]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about the role, project, or problem..."
            disabled={status === 'submitting'}
            className={`w-full rounded-lg bg-[#090D12] border px-3.5 py-2.5 text-sm text-[#F2F5F4] placeholder-[#6E7E78] outline-none transition-colors resize-y ${
              fieldErrors.message
                ? 'border-rose-400'
                : 'border-[#26332F] focus:border-[#16A078]'
            }`}
            required
          />
          {fieldErrors.message && (
            <p className="mt-1 font-mono text-[11px] text-rose-400">{fieldErrors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#16A078] hover:bg-[#1bb589] disabled:opacity-60 px-4 py-2.5 font-mono text-xs sm:text-sm font-semibold text-[#090D12] transition-colors"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              <span>Sending message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={14} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
