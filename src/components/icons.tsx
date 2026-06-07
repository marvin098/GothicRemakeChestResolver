import type { ReactNode } from 'react'

function Ico({ d, size = 18 }: { d: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {d}
    </svg>
  )
}

export const IcoGear = (
  <Ico
    d={
      <>
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7L5.6 5.6" />
      </>
    }
  />
)

export const IcoLink = (
  <Ico
    d={
      <>
        <path d="M9 12h6" />
        <path d="M8 8.5H6.5a3.5 3.5 0 0 0 0 7H8" />
        <path d="M16 8.5h1.5a3.5 3.5 0 0 1 0 7H16" />
      </>
    }
  />
)

export const IcoLock = (
  <Ico
    d={
      <>
        <rect x="5" y="10.5" width="14" height="9.5" rx="1.5" />
        <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
      </>
    }
  />
)

export const IcoScroll = (
  <Ico
    d={
      <>
        <path d="M7 4h10v13a3 3 0 0 1-3 3H7" />
        <path d="M7 20a3 3 0 0 1-3-3v-1h6v1a3 3 0 0 1-3 3z" />
        <path d="M10 8h4M10 11.5h4" />
      </>
    }
  />
)

export const IcoShare = (
  <Ico
    d={
      <>
        <circle cx="6" cy="12" r="2.4" />
        <circle cx="17.5" cy="6" r="2.4" />
        <circle cx="17.5" cy="18" r="2.4" />
        <path d="M8.1 10.9l7.3-3.8M8.1 13.1l7.3 3.8" />
      </>
    }
  />
)
