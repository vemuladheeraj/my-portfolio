import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-3 text-sm text-text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>{PROFILE.role} · {PROFILE.location}</p>
      </div>
    </footer>
  );
}
