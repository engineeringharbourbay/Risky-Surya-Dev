interface BrandMarkProps {
  subtitle?: string;
  compact?: boolean;
  onClick?: () => void;
}

export function BrandMark({
  subtitle = 'ENG // DEV',
  compact = false,
  onClick,
}: BrandMarkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-accent rounded-md text-left cursor-pointer shrink-0"
    >
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high border border-cyan-accent/40 shadow-[0_0_16px_rgba(34,211,238,0.2)] group-hover:border-cyan-accent transition-colors duration-200 shrink-0">
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M7 6H18.5C21.8137 6 24.5 8.68629 24.5 12C24.5 14.9504 22.3712 17.4036 19.5664 17.9062L25 26H19.6L14.8 18.4H11.5V26H7V6ZM11.5 10V14.4H18.2C19.5255 14.4 20.6 13.3255 20.6 12C20.6 10.6745 19.5255 10 18.2 10H11.5Z"
            fill="#2563EB"
          />
          <path d="M7 6H15.5L13.5 10H11.5V26H7V6Z" fill="#22D3EE" />
          <path d="M18.5 18.4L25 26H21.2L15.6 18.4H18.5Z" fill="#22D3EE" />
          <rect x="23" y="5" width="3" height="3" rx="0.75" fill="#22D3EE" />
        </svg>
      </span>
      <div className="flex flex-col leading-tight">
        <span className="font-headline text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
          {compact ? 'Risky Surya' : 'Risky Surya Saputra'}
        </span>
        <span
          className={`font-mono text-[11px] sm:text-[12px] whitespace-nowrap ${
            subtitle.includes('ADMIN')
              ? 'text-cyan-accent'
              : 'text-light-secondary dark:text-dark-secondary'
          }`}
        >
          {subtitle}
        </span>
      </div>
    </button>
  );
}
