"use client";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[var(--report-dark)] text-[var(--report-paper)] border-t border-[var(--report-paper)]/10">
      <div className="max-w-[1000px] mx-auto px-6 py-8 flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <div className="flex items-center gap-6 text-sm text-[var(--report-paper)]/60">
          <a
            href="https://github.com/jonathanli1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--report-paper)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jonathanli1/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--report-paper)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:johnnylii@berkeley.edu"
            className="hover:text-[var(--report-paper)] transition-colors"
          >
            Email
          </a>
        </div>
        <p className="text-sm text-[var(--report-paper)]/60">
          &copy; {new Date().getFullYear()} Jonathan Li
        </p>
      </div>
    </footer>
  );
}
