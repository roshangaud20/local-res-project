import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Check } from 'lucide-react';
import {
  ContactTopic,
  HOURS_SCHEDULE,
  RESTAURANT_INFO,
} from '../data/restaurantData';

interface ContactSectionProps {
  selectedTopic: ContactTopic;
  onTopicChange: (topic: ContactTopic) => void;
  prefilledDishNote: string;
  formRequestKey: number;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  partySize: string;
  seatingTime: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  message?: string;
}

interface SubmittedReceipt {
  referenceId: string;
  topic: ContactTopic;
  name: string;
  email: string;
  date?: string;
  partySize?: string;
  seatingTime?: string;
  message: string;
  submittedAt: string;
}

const TOPICS: ContactTopic[] = [
  'General Inquiry',
  'Table Reservation',
  'Private Dining',
  'Allergies & Menu',
];

const SEATING_TIMES = [
  '5:00 PM',
  '5:45 PM',
  '6:30 PM',
  '7:15 PM',
  '8:00 PM',
  '8:45 PM',
];

const PARTY_SIZES = ['1–2 guests', '3–4 guests', '5–6 guests', '7–10 guests', '11+ guests'];

const STORAGE_KEY = 'alder_salt_last_inquiry';

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactSection({
  selectedTopic,
  onTopicChange,
  prefilledDishNote,
  formRequestKey,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    date: '',
    partySize: '1–2 guests',
    seatingTime: '6:30 PM',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedReceipt) : null;
    } catch {
      return null;
    }
  });
  const [copiedAddress, setCopiedAddress] = useState(false);

  const isBookingTopic =
    selectedTopic === 'Table Reservation' || selectedTopic === 'Private Dining';

  useEffect(() => {
    if (formRequestKey > 0) {
      setReceipt(null);
    }
  }, [formRequestKey]);

  useEffect(() => {
    if (prefilledDishNote) {
      setValues((prev) => ({
        ...prev,
        message: `Hi Alder & Salt team, I have a dietary question about ${prefilledDishNote}: `,
      }));
      setReceipt(null);
    }
  }, [prefilledDishNote]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address so we can reply.';
    }

    if (values.phone.trim()) {
      const digitsOnly = values.phone.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        nextErrors.phone = 'Please enter a complete phone number or leave this blank.';
      }
    }

    if (isBookingTopic && !values.date) {
      nextErrors.date = 'Please choose a preferred date for your table.';
    }

    if (values.message.trim().length < 8) {
      nextErrors.message = 'Please add a short message (at least 8 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const nextReceipt: SubmittedReceipt = {
      referenceId: `AS-${randomCode}`,
      topic: selectedTopic,
      name: values.name.trim(),
      email: values.email.trim(),
      date: isBookingTopic ? values.date : undefined,
      partySize: isBookingTopic ? values.partySize : undefined,
      seatingTime: isBookingTopic ? values.seatingTime : undefined,
      message: values.message.trim(),
      submittedAt: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setErrors({});
    setReceipt(nextReceipt);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReceipt));
    } catch {
      // Ignore storage quota issues in restricted browsing environments.
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      date: '',
      partySize: '3–4 guests',
      seatingTime: '6:30 PM',
      message: '',
    });
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const handleCopyAddress = async () => {
    const fullAddress = `${RESTAURANT_INFO.streetAddress}, ${RESTAURANT_INFO.cityStateZip}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Hours & Location */}
          <div id="hours" className="lg:col-span-5 space-y-10 scroll-mt-24">
            <div>
              <p className="text-sm font-medium text-pine mb-3">
                Visit &amp; Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-4">
                Hours, location &amp; table inquiries
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                Send a note for reservations, private group dinners, or menu
                questions. Our host desk answers every inquiry before afternoon
                service begins.
              </p>
            </div>

            {/* Structured Tabular Hours Table */}
            <div className="pt-6 border-t border-line">
              <h3 className="text-lg font-semibold text-ink mb-4">
                Dining Room Hours
              </h3>
              <dl className="divide-y divide-line text-sm">
                {HOURS_SCHEDULE.map((row) => (
                  <div
                    key={`${row.days}-${row.service}`}
                    className="py-3 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-ink">
                      <span className="font-medium">{row.days}</span>
                      <span className="text-ink-subtle"> · {row.service}</span>
                    </dt>
                    <dd className="text-ink-muted tabular-nums text-right shrink-0">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Address & Direct Contact Info */}
            <div className="pt-6 border-t border-line space-y-5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-ink mb-1">
                    Address
                  </h3>
                  <p className="text-ink-muted">{RESTAURANT_INFO.streetAddress}</p>
                  <p className="text-ink-muted">{RESTAURANT_INFO.cityStateZip}</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-ink bg-surface hover:bg-line/70 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-pine" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-xs text-ink-subtle mb-1">Phone</p>
                  <a
                    href="tel:5035550148"
                    className="font-medium text-ink hover:text-pine tabular-nums underline-offset-4 hover:underline"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle mb-1">Email</p>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="font-medium text-ink hover:text-pine underline-offset-4 hover:underline break-all"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-line space-y-2 text-ink-muted leading-relaxed">
                <p>{RESTAURANT_INFO.seatingNote}</p>
                <p>{RESTAURANT_INFO.parkingNote}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact & Reservation Form */}
          <div className="lg:col-span-7 bg-white border border-line rounded-lg p-6 sm:p-10">
            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6 py-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-pine shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-pine mb-1">
                      Message Received · Ref {receipt.referenceId}
                    </p>
                    <h3 className="text-2xl font-semibold text-ink">
                      Thank you, {receipt.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      We have logged your {receipt.topic.toLowerCase()} and sent a
                      copy to <span className="font-medium text-ink">{receipt.email}</span>.
                      Our host desk replies Tuesday through Sunday before 4:00 PM.
                    </p>
                  </div>
                </div>

                <dl className="border-t border-b border-line divide-y divide-line text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-ink-subtle">Topic</dt>
                    <dd className="font-medium text-ink text-right">{receipt.topic}</dd>
                  </div>
                  {receipt.date && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-ink-subtle">Preferred Seating</dt>
                      <dd className="font-medium text-ink tabular-nums text-right">
                        {receipt.date} · {receipt.seatingTime} · {receipt.partySize}
                      </dd>
                    </div>
                  )}
                  <div className="py-3 flex flex-col gap-1">
                    <dt className="text-ink-subtle">Your Message</dt>
                    <dd className="text-ink leading-relaxed">{receipt.message}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-ink-subtle tabular-nums">
                    Sent at {receipt.submittedAt}
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-pine hover:bg-pine-dark rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-ink">
                    Write to Alder &amp; Salt
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    Choose a topic below so your message reaches the right person.
                  </p>
                </div>

                {/* Inquiry Topic Segmented Selector */}
                <div>
                  <span className="block text-sm font-medium text-ink mb-2">
                    How can we help?
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Inquiry topic"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  >
                    {TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            onTopicChange(topic);
                            if (errors.date) {
                              setErrors((prev) => ({ ...prev, date: undefined }));
                            }
                          }}
                          className={`min-h-[42px] px-3 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                            active
                              ? 'bg-pine text-white border-pine'
                              : 'bg-canvas text-ink-muted border-line hover:text-ink hover:border-ink/30'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Full Name <span className="text-pine">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Hannah Reyes"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-ink bg-canvas rounded-md border transition-colors duration-150 focus:outline-none focus:border-pine focus:bg-white ${
                        errors.name ? 'border-red-600' : 'border-line'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Email Address <span className="text-pine">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-ink bg-canvas rounded-md border transition-colors duration-150 focus:outline-none focus:border-pine focus:bg-white ${
                        errors.email ? 'border-red-600' : 'border-line'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Phone Number{' '}
                    <span className="text-xs font-normal text-ink-subtle">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    placeholder="(503) 555-0192"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-ink bg-canvas rounded-md border transition-colors duration-150 focus:outline-none focus:border-pine focus:bg-white ${
                      errors.phone ? 'border-red-600' : 'border-line'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Conditional Reservation Details */}
                {isBookingTopic && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-line">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-ink mb-1.5"
                      >
                        Preferred Date <span className="text-pine">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={getTodayIso()}
                        value={values.date}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, date: e.target.value }));
                          if (errors.date) {
                            setErrors((prev) => ({ ...prev, date: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        className={`w-full min-h-[44px] px-3 py-2 text-sm text-ink bg-canvas rounded-md border tabular-nums focus:outline-none focus:border-pine focus:bg-white ${
                          errors.date ? 'border-red-600' : 'border-line'
                        }`}
                      />
                      {errors.date && (
                        <p
                          id="booking-date-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-sm font-medium text-ink mb-1.5"
                      >
                        Party Size
                      </label>
                      <select
                        id="booking-guests"
                        value={values.partySize}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, partySize: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3 py-2 text-sm text-ink bg-canvas rounded-md border border-line focus:outline-none focus:border-pine focus:bg-white"
                      >
                        {PARTY_SIZES.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-sm font-medium text-ink mb-1.5"
                      >
                        Seating Time
                      </label>
                      <select
                        id="booking-time"
                        value={values.seatingTime}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, seatingTime: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3 py-2 text-sm text-ink bg-canvas rounded-md border border-line tabular-nums focus:outline-none focus:border-pine focus:bg-white"
                      >
                        {SEATING_TIMES.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-ink"
                    >
                      Message <span className="text-pine">*</span>
                    </label>
                    <span className="text-xs text-ink-subtle tabular-nums">
                      {values.message.length}/600
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={600}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder={
                      isBookingTopic
                        ? 'Share seating preferences (patio or hearth counter), celebrations, or dietary notes.'
                        : 'Ask about seasonal ingredients, gift cards, takeout, or neighborhood events.'
                    }
                    className={`w-full px-3.5 py-2.5 text-sm text-ink bg-canvas rounded-md border leading-relaxed transition-colors duration-150 focus:outline-none focus:border-pine focus:bg-white ${
                      errors.message ? 'border-red-600' : 'border-line'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-ink-subtle">
                    For same-day parties over 6, call us directly at{' '}
                    <span className="tabular-nums font-medium text-ink">
                      {RESTAURANT_INFO.phone}
                    </span>
                    .
                  </p>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 text-sm font-medium text-white bg-pine hover:bg-pine-dark rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                  >
                    {isBookingTopic ? 'Request Table' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
