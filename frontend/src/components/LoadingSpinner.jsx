/**
 * LoadingSpinner — military-themed animated spinner
 */
export default function LoadingSpinner({ size = 'md', text = '' }) {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-10 h-10 border-2',
    lg: 'w-16 h-16 border-3',
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizes[size]} border-mil-border border-t-mil-green rounded-full animate-spin`} />
      {text && (
        <p className="text-mil-muted font-mono text-xs uppercase tracking-widest animate-pulse">
          {text}
        </p>
      )}
    </div>
  )
}
