import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificateItem } from '../../types/portfolio';
import { assetUrl } from '../../utils/assetUrl';
import { Modal } from './Modal';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  positionLabel?: string;
}

export default function CertificateModal({
  certificate,
  onClose,
  onPrev,
  onNext,
  positionLabel,
}: CertificateModalProps) {
  const [copiedForId, setCopiedForId] = useState<string | null>(null);
  const copiedId = certificate ? copiedForId === certificate.id : false;

  useEffect(() => {
    if (!certificate) return;
    const handleArrows = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [certificate, onPrev, onNext]);

  const handleCopyId = async () => {
    if (!certificate?.credentialId) return;
    const currentId = certificate.id;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopiedForId(currentId);
      window.setTimeout(() => {
        setCopiedForId((prev) => (prev === currentId ? null : prev));
      }, 1800);
    } catch {
      setCopiedForId(null);
    }
  };

  const navControls =
    onPrev && onNext ? (
      <div className="flex items-center gap-1">
        {positionLabel && (
          <span className="mr-1 hidden font-mono text-xs text-text-secondary sm:inline">
            {positionLabel}
          </span>
        )}
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous certificate"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-bg-tertiary text-text-primary transition-colors hover:border-line-strong hover:text-accent"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next certificate"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-bg-tertiary text-text-primary transition-colors hover:border-line-strong hover:text-accent"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    ) : undefined;

  return (
    <Modal
      open={Boolean(certificate)}
      onClose={onClose}
      titleId="certificate-modal-title"
      title={certificate?.title ?? ''}
      subtitle={certificate ? `${certificate.issuer} · ${certificate.issueDate}` : undefined}
      maxWidthClass="max-w-4xl"
      headerActions={navControls}
    >
      {certificate && (
        <div className="space-y-5">
          {/* Reliable cross-device preview image */}
          <div className="overflow-hidden rounded-xl border border-line bg-bg-tertiary">
            <img
              src={assetUrl(certificate.thumbnailPath)}
              alt={`Preview of ${certificate.title} issued by ${certificate.issuer}`}
              className="mx-auto max-h-[58vh] w-full object-contain"
            />
          </div>

          {/* Metadata grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-line bg-bg-primary p-3.5">
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-text-secondary">
                Category
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                {certificate.category}
              </p>
            </div>

            {certificate.programPeriod && (
              <div className="rounded-xl border border-line bg-bg-primary p-3.5">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-text-secondary">
                  Program Details
                </p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  {certificate.programPeriod}
                </p>
              </div>
            )}

            {certificate.scoreOrGrade && (
              <div className="rounded-xl border border-line bg-bg-primary p-3.5">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-text-secondary">
                  Score / Result
                </p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  {certificate.scoreOrGrade}
                  {certificate.credits ? ` · ${certificate.credits}` : ''}
                </p>
              </div>
            )}

            {certificate.credentialId && (
              <div className="rounded-xl border border-line bg-bg-primary p-3.5 sm:col-span-2 lg:col-span-3">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-text-secondary">
                  {certificate.credentialLabel ?? 'Credential ID'}
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <code className="font-mono text-sm font-medium text-text-primary break-all">
                    {certificate.credentialId}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy ID</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-line bg-bg-tertiary px-3 py-1 font-mono text-xs text-text-secondary"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Notes */}
          {(certificate.privacyNote || certificate.verificationNote) && (
            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-bg-tertiary p-3.5 text-xs leading-relaxed text-text-secondary">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-bronze-text"
                aria-hidden="true"
              />
              <div className="space-y-1">
                {certificate.privacyNote && <p>{certificate.privacyNote}</p>}
                {certificate.verificationNote && <p>{certificate.verificationNote}</p>}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
            <a
              href={assetUrl(certificate.pdfPath)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Open Full PDF</span>
            </a>

            <a
              href={assetUrl(certificate.pdfPath)}
              download={certificate.downloadFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg-primary px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-bronze/40 bg-bronze-soft px-4 py-2.5 text-sm font-semibold text-bronze-text transition-colors hover:border-bronze"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Verify Credential</span>
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
