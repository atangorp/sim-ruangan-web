'use client'

export default function StatusBadge({ status }: { status: string }) {
  let badgeClass = 'badge badge-pending'
  let label = status

  if (status === 'Approved') {
    badgeClass = 'badge badge-approved'
    label = 'Disetujui'
  } else if (status === 'Rejected') {
    badgeClass = 'badge badge-rejected'
    label = 'Ditolak'
  } else if (status === 'Pending') {
    label = 'Menunggu'
  }

  return (
    <span className={badgeClass}>
      <span className="badge-dot" />
      {label}
    </span>
  )
}
