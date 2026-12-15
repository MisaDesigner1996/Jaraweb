import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import type { ModalKind, SiteContent } from '../data/jaraContent';

interface ActionModalsProps {
  content: SiteContent;
  modal: ModalKind;
  onClose: () => void;
  onSwitchModal: (modal: ModalKind) => void;
}

export function ActionModals({
  content,
  modal,
  onClose,
  onSwitchModal,
}: ActionModalsProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  if (!modal || modal.type === 'signup' || modal.type === 'login') return null;

  const resetAndClose = () => {
    setFormError('');
    setSubmittedNotice('');
    onClose();
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(content.modals.contactErrEmail);
      return;
    }
    if (!message.trim()) {
      setFormError(content.modals.contactErrMessage);
      return;
    }
    setFormError('');
    setSubmittedNotice(content.modals.contactSuccess(email.trim()));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1E1B4B]/50 backdrop-blur-xs overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        className={`relative w-full bg-[#FFFFFF] border border-[#1E1B4B]/12 rounded-2xl shadow-xl overflow-y-auto max-h-[90dvh] ${
          modal.type === 'compare' ? 'max-w-4xl' : 'max-w-lg'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label={content.modals.closeLabel}
          onClick={resetAndClose}
          className="absolute top-3.5 end-3.5 w-10 h-10 rounded-lg border border-[#1E1B4B]/15 text-[#1E1B4B]/60 hover:text-[#1E1B4B] hover:bg-[#F8FAFC] flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {modal.type === 'contact' && (
          <div className="p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6366F1] mb-2">
              {content.modals.contactEyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B4B] mb-1.5 pe-10">
              {modal.subject || content.modals.contactDefaultTitle}
            </h2>
            <p className="text-sm text-[#1E1B4B]/70 mb-6">{content.modals.contactSubtitle}</p>

            {submittedNotice ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/25 text-sm text-[#1E1B4B] flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                  <span>{submittedNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-3 text-sm font-semibold text-[#FFFFFF] bg-[#3B82F6] rounded-md cursor-pointer"
                >
                  {content.modals.doneBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">
                    {content.modals.workEmailLabel}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={content.modals.workEmailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#1E1B4B]/20 rounded-md focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">
                    {content.modals.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={content.modals.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#1E1B4B]/20 rounded-md focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                {formError && (
                  <p className="text-xs text-red-600" role="alert">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[44px] py-3 text-sm font-semibold text-[#FFFFFF] bg-[#3B82F6] hover:bg-[#6366F1] rounded-md transition-colors cursor-pointer"
                >
                  {content.modals.sendMessageBtn}
                </button>
              </form>
            )}
          </div>
        )}

        {modal.type === 'compare' && (
          <div className="p-5 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B4B] mb-1.5 pe-10">
              {content.modals.compareTitle}
            </h2>
            <p className="text-sm text-[#1E1B4B]/70 mb-6">{content.modals.compareSubtitle}</p>

            <div className="overflow-x-auto border border-[#1E1B4B]/12 rounded-xl">
              <table className="w-full text-start text-sm">
                <thead className="bg-[#F8FAFC] border-b border-[#1E1B4B]/12">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-[#1E1B4B]">
                      {content.modals.capabilityHeader}
                    </th>
                    {content.pricing.plans.map((plan) => (
                      <th key={plan.id} className="px-4 py-3 font-semibold text-[#1E1B4B]">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E1B4B]/10">
                  {content.modals.compareRows.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-4 py-3 font-medium text-[#1E1B4B]">{row.feature}</td>
                      {row.values.map((val, i) => (
                        <td key={i} className="px-4 py-3 text-[#1E1B4B]/70">
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  onSwitchModal({
                    type: 'contact',
                    subject: content.modals.askTeamBtn,
                  })
                }
                className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#1E1B4B] border border-[#1E1B4B]/15 rounded-md hover:bg-[#F8FAFC] cursor-pointer"
              >
                {content.modals.askTeamBtn}
              </button>
              <button
                type="button"
                onClick={() =>
                  onSwitchModal({
                    type: 'signup',
                    plan: content.pricing.plans[0].name,
                    source: content.modals.compareTitle,
                  })
                }
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#3B82F6] hover:bg-[#6366F1] rounded-md cursor-pointer"
              >
                {content.modals.startFreeBtn}
              </button>
            </div>
          </div>
        )}

        {modal.type === 'info' && (
          <div className="p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6366F1] mb-2">
              {modal.category}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B4B] mb-4 pe-10">
              {modal.title}
            </h2>
            <div className="space-y-3 text-sm text-[#1E1B4B]/75 leading-relaxed mb-6">
              {modal.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onSwitchModal({ type: 'contact', subject: modal.title })}
                className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#1E1B4B] border border-[#1E1B4B]/15 rounded-md hover:bg-[#F8FAFC] cursor-pointer"
              >
                {content.modals.contactSupportBtn}
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#3B82F6] hover:bg-[#6366F1] rounded-md cursor-pointer"
              >
                {content.modals.closeBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
