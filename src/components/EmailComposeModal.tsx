import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, X } from 'lucide-react';
import {
  BRAND_CONFIG,
  DEFAULT_CONSULTATION_MESSAGE,
  DEFAULT_EMAIL_SUBJECT,
  buildEmailMailtoUrl,
  buildGmailComposeUrl,
} from '../config/brand';
import { GmailIcon } from './SocialIcons';

interface EmailComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmailComposeModal({ isOpen, onClose }: EmailComposeModalProps) {
  const [subject, setSubject] = useState(DEFAULT_EMAIL_SUBJECT);
  const [message, setMessage] = useState(DEFAULT_CONSULTATION_MESSAGE);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const gmailUrl = buildGmailComposeUrl(subject, message);
  const mailtoUrl = buildEmailMailtoUrl(subject, message);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white border border-[#E5E5E5] rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-b border-[#E5E5E5]">
          <div className="flex items-center gap-3 min-w-0">
            <GmailIcon className="w-6 h-6" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#525252]">Kirim Pesan Email</p>
              <h3
                id="email-modal-title"
                className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-[#0A0A0A] truncate"
              >
                {BRAND_CONFIG.contact.email}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela kirim email"
            className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-md bg-white text-[#525252] hover:text-white hover:bg-[#0A0A0A] active:text-white active:bg-[#0A0A0A] transition-colors focus-visible:outline-2 focus-visible:outline-[#0A0A0A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Compose Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#F5F5F5] border border-[#E5E5E5] rounded-md">
            <div className="text-xs sm:text-sm text-[#525252] truncate">
              <span className="font-medium text-[#0A0A0A]">Kepada:</span>{' '}
              <span>{BRAND_CONFIG.contact.email}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white active:border-[#0A0A0A] rounded transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tersalin' : 'Salin Email'}</span>
            </button>
          </div>

          <div>
            <label htmlFor="email-subject" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
              Subjek Email
            </label>
            <input
              id="email-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4D4] rounded-md text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
            />
          </div>

          <div>
            <label htmlFor="email-body" className="block text-sm font-medium text-[#0A0A0A] mb-1.5">
              Isi Pesan
            </label>
            <textarea
              id="email-body"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4D4] rounded-md text-[#0A0A0A] leading-relaxed focus:outline-none focus:border-[#0A0A0A] resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white active:border-[#0A0A0A] rounded-md transition-colors whitespace-nowrap"
            >
              <GmailIcon className="w-[18px] h-[18px]" />
              <span>Kirim via Gmail</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white active:border-[#0A0A0A] rounded-md transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>Aplikasi Email Lain</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
