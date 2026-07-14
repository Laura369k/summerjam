// Persistent reminder that the app is guidance only. Shown in the app shell and
// re-used inline on health-sensitive screens (weight, food, assistant).
export function DisclaimerBar() {
  return (
    <div className="disclaimer" role="note">
      <span aria-hidden>⚕️</span>
      <p>
        PawPlan offers general guidance and does <strong>not replace professional veterinary care</strong>.
        For weight, medical, or special-diet decisions, always consult your veterinarian.
      </p>
    </div>
  )
}

export function DisclaimerInline({ topic }: { topic?: string }) {
  return (
    <p className="disclaimer-inline">
      This {topic ?? 'information'} is general guidance, not a diagnosis. Confirm{' '}
      {topic ? 'any changes' : 'decisions'} with your veterinarian.
    </p>
  )
}
