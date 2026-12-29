interface PageLoaderProps {
  fullScreen?: boolean;
}

export function PageLoader({ fullScreen = false }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className={fullScreen ? 'min-h-screen' : ''}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        padding: '4rem 1rem',
        color: 'var(--muted-foreground)',
      }}
    >
      <div className="page-spinner" />
      <span>Loading...</span>
    </div>
  );
}
