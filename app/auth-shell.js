'use client';
import Link from 'next/link';

export default function AuthShell({ title, sub, children, footer }) {
  return (
    <main className="auth-page">
      <div className="blob blob-a" /><div className="blob blob-b" /><div className="grid-bg" />
      <div className="auth-card">
        <Link className="logo auth-logo" href="/">
          <span className="logo-mark">S</span>
          <span>Shop<em>Nest</em><small>DEALS</small></span>
        </Link>
        <h1>{title}</h1>
        <p className="auth-sub">{sub}</p>
        {children}
        <div className="auth-footer">{footer}</div>
        <Link className="auth-back" href="/">← Back to deals</Link>
      </div>
    </main>
  );
}

export function Field({ label, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
    </label>
  );
}

export function Notice({ type, children }) {
  if (!children) return null;
  return <div className={`notice ${type}`}>{children}</div>;
}
