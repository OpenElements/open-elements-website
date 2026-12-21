'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import {
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import type {} from 'altcha/types/react';
import type { AltchaWidgetElement } from 'altcha/types/generic';

/**
 * Base URL of the Support & Care check server.
 * API docs: https://s-c-check.playground.open-elements.cloud/swagger-ui/index.html
 */
export const CRA_CHECK_API_URL = (
  process.env.NEXT_PUBLIC_CRA_CHECK_API_URL ??
  'https://s-c-check.playground.open-elements.cloud'
).replace(/\/+$/, '');

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const PRIVACY_POLICY_URL = 'https://www.iubenda.com/privacy-policy/63821551';
const ROLE_KEYS = ['development', 'security', 'management', 'other'] as const;

type ErrorKey =
  | 'noFile'
  | 'notSbom'
  | 'fileTooLarge'
  | 'invalidEmail'
  | 'unsupportedFormat'
  | 'invalidSbom'
  | 'noComponents'
  | 'rateLimit'
  | 'mailFailed'
  | 'invalidInput'
  | 'captcha'
  | 'requestFailed'
  | 'unreachable';

// Stable `code` values of the check server's error JSON, mapped to our translations.
const SERVER_ERRORS: Record<string, ErrorKey> = {
  'missing-file': 'noFile',
  'missing-field': 'invalidInput',
  'invalid-email': 'invalidEmail',
  'invalid-company': 'invalidInput',
  'invalid-role': 'invalidInput',
  'invalid-source': 'invalidInput',
  'file-too-large': 'fileTooLarge',
  'unsupported-format': 'unsupportedFormat',
  'unknown-format': 'unsupportedFormat',
  'invalid-sbom': 'invalidSbom',
  'no-components': 'noComponents',
  'rate-limit': 'rateLimit',
  'mail-failed': 'mailFailed',
};

type Status = { text: string; error: boolean } | null;

type ErrorBody = { code?: string; message?: string; type?: string };

/** Detects the SBOM format and counts the components, locally in the browser. */
function detectSbom(json: unknown): { format: string; count: number } | null {
  if (!json || typeof json !== 'object') return null;
  const sbom = json as Record<string, unknown>;
  const list = (value: unknown) => (Array.isArray(value) ? value : []);

  if (sbom.bomFormat === 'CycloneDX') {
    const version =
      typeof sbom.specVersion === 'string' ? sbom.specVersion : '';
    return {
      format: `CycloneDX ${version}`.trim(),
      count: list(sbom.components).length,
    };
  }
  if (typeof sbom.spdxVersion === 'string') {
    return {
      format: sbom.spdxVersion.replace('-', ' '),
      count: list(sbom.packages).length,
    };
  }
  if (Array.isArray(sbom['@graph'])) {
    const count = sbom['@graph'].filter(element => {
      const entry = (element ?? {}) as Record<string, unknown>;
      const type = String(entry.type ?? entry['@type'] ?? '');
      return /Package$/.test(type);
    }).length;
    return { format: 'SPDX 3', count };
  }
  return null;
}

const inputClass =
  'block w-full h-12 rounded-lg border border-[#b0aea5] bg-white px-3 text-base text-[#111] focus:outline-[3px] focus:outline-sky focus:outline-offset-1';
const labelClass = 'block mt-4 mb-1 text-sm font-bold text-blue';
const linkClass = 'text-blue underline hover:text-[#3E9279]';

export default function CraCheckForm() {
  const t = useTranslations('craCheck.form');
  const locale = useLocale();

  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const widgetRef = useRef<AltchaWidgetElement>(null);
  const payloadRef = useRef('');

  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const showError = (key: ErrorKey) =>
    setStatus({ text: t(`errors.${key}`), error: true });

  // Load the ALTCHA web component on the client only, then track its payload.
  useEffect(() => {
    let cancelled = false;
    const onStateChange = (event: Event) => {
      const { state, payload } = (event as CustomEvent).detail ?? {};
      payloadRef.current = state === 'verified' && payload ? payload : '';
    };

    (async () => {
      await import('altcha');
      if (locale === 'de') await import('altcha/i18n/de');
      if (cancelled) return;
      widgetRef.current?.addEventListener('statechange', onStateChange);
    })();

    const widget = widgetRef.current;
    return () => {
      cancelled = true;
      widget?.removeEventListener('statechange', onStateChange);
    };
  }, [locale]);

  /** Returns the solved ALTCHA payload, solving the challenge first if needed. */
  const getAltchaPayload = async (): Promise<string> => {
    const widget = widgetRef.current;
    if (payloadRef.current || !widget?.verify) return payloadRef.current;

    if (widget.getState() === 'verifying') {
      // Verification already running (started on focus): wait for its result.
      return new Promise(resolve => {
        const listener = (event: Event) => {
          const { state, payload } = (event as CustomEvent).detail ?? {};
          if (state === 'verifying') return;
          widget.removeEventListener('statechange', listener);
          resolve(state === 'verified' && payload ? payload : '');
        };
        widget.addEventListener('statechange', listener);
      });
    }

    const result = await widget.verify();
    return result?.payload ?? '';
  };

  const resetAltcha = () => {
    payloadRef.current = '';
    widgetRef.current?.reset?.();
  };

  const inspect = (candidate: File) => {
    setFile(null);
    if (candidate.size > MAX_FILE_SIZE) {
      showError('fileTooLarge');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      let detected: ReturnType<typeof detectSbom> = null;
      try {
        detected = detectSbom(JSON.parse(String(reader.result)));
      } catch {
        detected = null;
      }
      if (!detected) {
        showError('notSbom');
        return;
      }
      setFile(candidate);
      setStatus({ text: t('detected', detected), error: false });
    };
    reader.onerror = () => showError('notSbom');
    reader.readAsText(candidate);
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const onDropKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFilePicker();
    }
  };

  const onDrag = (event: DragEvent<HTMLDivElement>, over: boolean) => {
    event.preventDefault();
    setDragOver(over);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    onDrag(event, false);
    const dropped = event.dataTransfer.files[0];
    if (dropped) inspect(dropped);
  };

  const errorFromResponse = async (response: Response): Promise<string> => {
    const body: ErrorBody = await response.json().catch(() => ({}));
    if (body.type && /altcha-[a-z]+$/.test(body.type))
      return t('errors.captcha');

    const key =
      (body.code && SERVER_ERRORS[body.code]) ||
      (response.status === 413 ? 'fileTooLarge' : undefined) ||
      (response.status === 429 ? 'rateLimit' : undefined);
    if (key) return t(`errors.${key}`);

    // The server's messages are German; only show them on the German page.
    if (locale === 'de' && body.message) return body.message;
    return t('errors.requestFailed');
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    if (!file) {
      showError('noFile');
      return;
    }

    const emailInput = emailRef.current;
    const email = emailInput?.value.trim() ?? '';
    if (emailInput && (!email || !emailInput.checkValidity())) {
      emailInput.focus();
      emailInput.setCustomValidity(t('errors.invalidEmail'));
      emailInput.reportValidity();
      emailInput.setCustomValidity('');
      return;
    }

    const form = event.currentTarget;
    const field = (name: string) =>
      form.elements.namedItem(name) as HTMLInputElement | null;

    setSubmitting(true);
    try {
      const altcha = await getAltchaPayload();
      if (!altcha) {
        showError('captcha');
        return;
      }

      const data = new FormData();
      data.append('file', file, file.name);
      data.append('email', email);
      data.append('company', field('company')?.value.trim() ?? '');
      data.append('role', field('role')?.value ?? '');
      data.append('newsletter', String(field('newsletter')?.checked ?? false));
      data.append('contact', String(field('contact')?.checked ?? false));
      data.append(
        'source',
        (window.location.pathname + window.location.search).slice(0, 200),
      );
      data.append('altcha', altcha);

      let response: Response;
      try {
        response = await fetch(`${CRA_CHECK_API_URL}/api/check`, {
          method: 'POST',
          body: data,
        });
      } catch {
        setStatus({ text: t('errors.unreachable'), error: true });
        resetAltcha();
        return;
      }

      if (!response.ok) {
        setStatus({ text: await errorFromResponse(response), error: true });
        resetAltcha();
        return;
      }

      setSubmittedEmail(email);
    } finally {
      setSubmitting(false);
    }
  };

  const optional = (
    <span className="font-normal text-[#55544f]">{t('optional')}</span>
  );

  return (
    <div
      id="check"
      className="scroll-mt-24 rounded-xl border border-[#e8e6dc] bg-white p-6 shadow-[0_8px_30px_rgba(2,1,68,0.07)]">
      <div className="mb-[18px] flex items-center justify-between gap-3 border-b border-[#e8e6dc] pb-4">
        <Image
          src="/support-care/support-and-care-logo.svg"
          alt={t('logoAlt')}
          width={174}
          height={38}
          className="block h-[38px] w-auto"
        />
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3E9279]">
          {t('cardLabel')}
        </span>
      </div>

      {submittedEmail ? (
        <div className="py-3 text-center" aria-live="polite">
          <div
            className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-green-100"
            aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              stroke="#3E9279"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round">
              <polyline points="5 12.5 10 17 19 7.5" />
            </svg>
          </div>
          <h3 className="mb-2 text-[19px] font-bold leading-tight text-blue">
            {t('successTitle')}
          </h3>
          <p className="m-0">
            {t.rich('successText', {
              email: submittedEmail,
              b: (chunks: ReactNode) => <b>{chunks}</b>,
            })}
          </p>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate>
          <div
            role="button"
            tabIndex={0}
            aria-describedby="cra-drop-hint"
            onClick={openFilePicker}
            onKeyDown={onDropKeyDown}
            onDragEnter={event => onDrag(event, true)}
            onDragOver={event => onDrag(event, true)}
            onDragLeave={event => onDrag(event, false)}
            onDrop={onDrop}
            className={`cursor-pointer rounded-[10px] border-2 border-dashed px-4 py-[22px] text-center transition-colors hover:border-green hover:bg-green-100 focus:outline-[3px] focus:outline-sky focus:outline-offset-1 ${
              dragOver ? 'border-green bg-green-100' : 'border-[#b0aea5]'
            }`}>
            <strong className="text-blue">{t('dropTitle')}</strong>
            <p
              id="cra-drop-hint"
              className="mt-1.5 mb-0 text-sm text-[#55544f]">
              {t('dropHint')}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.jsonld,application/json,application/ld+json"
              hidden
              onChange={event => {
                const chosen = event.target.files?.[0];
                if (chosen) inspect(chosen);
                event.target.value = '';
              }}
            />
          </div>
          <div aria-live="polite">
            {status && (
              <p
                className={`mt-3 mb-0 rounded-lg px-3 py-2.5 text-[15px] font-bold ${
                  status.error
                    ? 'bg-[#fbe4ec] text-[#BB1756]'
                    : 'bg-green-100 text-[#3E9279]'
                }`}>
                {status.text}
              </p>
            )}
          </div>

          <label className={labelClass} htmlFor="cra-email">
            {t('emailLabel')}
          </label>
          <input
            ref={emailRef}
            id="cra-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            className={inputClass}
          />

          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label
                className={`${labelClass} md:whitespace-nowrap`}
                htmlFor="cra-company">
                {t('companyLabel')} {optional}
              </label>
              <input
                id="cra-company"
                name="company"
                type="text"
                maxLength={200}
                autoComplete="organization"
                aria-describedby="cra-company-hint"
                className={inputClass}
              />
              <p
                id="cra-company-hint"
                className="mt-1 mb-0 text-[13px] text-[#55544f]">
                {t('companyHint')}
              </p>
            </div>
            <div>
              <label
                className={`${labelClass} md:whitespace-nowrap`}
                htmlFor="cra-role">
                {t('roleLabel')} {optional}
              </label>
              <div className="relative">
                <select
                  id="cra-role"
                  name="role"
                  defaultValue=""
                  className={`${inputClass} cursor-pointer appearance-none pr-9`}>
                  <option value=""></option>
                  {ROLE_KEYS.map(key => (
                    <option key={key} value={t(`roles.${key}`)}>
                      {t(`roles.${key}`)}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
                  fill="none"
                  stroke="#020144"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>

          <label className="mt-3 flex items-start gap-2.5 text-sm text-[#333]">
            <input
              type="checkbox"
              name="newsletter"
              className="mt-[3px] size-[18px] shrink-0"
            />
            <span>{t('newsletterConsent')}</span>
          </label>
          <label className="mt-3 flex items-start gap-2.5 text-sm text-[#333]">
            <input
              type="checkbox"
              name="contact"
              className="mt-[3px] size-[18px] shrink-0"
            />
            <span>{t('contactConsent')}</span>
          </label>

          {/* Bot protection: ALTCHA proof of work, challenge and verification by the check server */}
          <altcha-widget
            ref={widgetRef}
            className="mt-4 block"
            challenge={`${CRA_CHECK_API_URL}/api/check/challenge`}
            name="altcha"
            auto="onfocus"
            language={locale}
            style={{
              '--altcha-max-width': '100%',
              '--altcha-border-radius': '8px',
              '--altcha-color-primary': '#020144',
            }}
            suppressHydrationWarning
          />

          <button
            type="submit"
            disabled={submitting}
            className="mt-[18px] block w-full cursor-pointer rounded-full border-0 bg-sky px-6 py-3.5 text-lg font-bold leading-7 text-white transition-colors hover:bg-[#2496EF] disabled:cursor-wait disabled:opacity-70">
            {submitting ? t('submitting') : t('submit')}
          </button>
          <p className="mt-3 mb-0 text-[13px] text-[#55544f]">
            {t.rich('fine', {
              details: (chunks: ReactNode) => (
                <a href="#privacy" className={linkClass}>
                  {chunks}
                </a>
              ),
              privacy: (chunks: ReactNode) => (
                <a
                  href={PRIVACY_POLICY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}>
                  {chunks}
                </a>
              ),
            })}
          </p>
        </form>
      )}
    </div>
  );
}
