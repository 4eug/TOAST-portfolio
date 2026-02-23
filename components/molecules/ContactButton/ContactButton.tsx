export function ContactButton() {
  return (
    <a
      href="/#contact"
      className="inline-flex items-center justify-center gap-1 rounded-full bg-bg-brand px-4 py-3.5 text-sm font-medium text-text-alt transition-opacity hover:opacity-90 lg:px-6 lg:py-4 lg:text-base"
    >
      <img
        src="/icons/message-square.svg"
        alt=""
        width={20}
        height={20}
        className="shrink-0"
        aria-hidden="true"
      />
      <span className="px-1">Contact Me</span>
    </a>
  );
}
