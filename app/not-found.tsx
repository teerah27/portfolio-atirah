import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page page-center">
      <div className="bsod">
        <p className="bsod-face">:(</p>
        <h1>404 — this window doesn&apos;t exist.</h1>
        <p className="muted">The page you&apos;re looking for was moved, deleted, or never shipped.</p>
        <Link className="btn btn-primary" href="/">
          Restart to desktop
        </Link>
      </div>
    </div>
  );
}
