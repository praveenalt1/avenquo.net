export default function Logo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/images/Logo.svg"
      alt="Avenquo"
      className={`h-9 sm:h-10 w-auto object-contain ${className}`}
    />
  );
}
