import { ShieldCheck } from 'lucide-react'

export function EscrowNote() {
  return (
    <p className="escrow-note">
      <ShieldCheck size={14} aria-hidden="true" />
      <span>Secure domain transfer available via Escrow.com (buyer protection &amp; safe handover).</span>
    </p>
  )
}
