import { useLanguage } from '../state/useLanguage'

interface ConfirmFinishDialogProps {
  unanswered: number
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmFinishDialog({ unanswered, onCancel, onConfirm }: ConfirmFinishDialogProps) {
  const { t } = useLanguage()

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4" role="presentation">
      <section className="surface w-full max-w-md rounded-2xl p-5 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="finish-title">
        <h2 id="finish-title" className="text-xl font-semibold">{t.confirmFinish.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{t.confirmFinish.unansweredPrefix} {unanswered}</p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button className="min-h-11 rounded-xl border border-[var(--line)] px-4 text-sm font-semibold" type="button" onClick={onCancel}>{t.confirmFinish.continueBtn}</button>
          <button className="min-h-11 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400" type="button" onClick={onConfirm}>{t.confirmFinish.confirmBtn}</button>
        </div>
      </section>
    </div>
  )
}
