import Link from "next/link";

// The 404 body, shared by global-not-found.tsx and the per-layout not-found pages.
export default function NotFoundContent() {
  return (
    <main className="nf-page">
      <div className="nf-window">
        <div className="nf-bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="nf-body">
          <p className="nf-line">
            <span className="nf-prompt">user@machine:~$</span> cd ./this-page
          </p>
          <p className="nf-line nf-muted">bash: cd: ./this-page: No such file or directory</p>
          <h1 className="nf-code">404</h1>
        </div>
      </div>

      <div className="nf-copy">
        <p>This page doesn&apos;t exist, or it moved.</p>
        <p lang="ar" dir="rtl">
          هذه الصفحة غير موجودة، أو تم نقلها.
        </p>
      </div>

      <div className="nf-actions">
        <Link href="/" className="nf-home">
          Back home
        </Link>
        <Link href="/ar" className="nf-alt" lang="ar">
          الرئيسية
        </Link>
      </div>
    </main>
  );
}
