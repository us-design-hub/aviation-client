import { TriangleAlert } from 'lucide-react';

export function HostingNotice() {
  return (
    <aside aria-label="Hosting notice" className="shrink-0 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100 sm:px-6">
      <div className="flex items-start gap-2">
        <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <p>
          <strong>Hosting expired on <time dateTime="2026-12-11">December 11, 2026</time>.</strong>{' '}
          The last day of service is <time dateTime="2026-12-20">December 20, 2026</time>. The server will be switched off after that date. Please contact your service provider.
        </p>
      </div>
    </aside>
  );
}
