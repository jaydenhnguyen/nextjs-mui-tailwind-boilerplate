type Props = {
  text: string;
  className?: string;
};

// Copy marks highlights with **double asterisks**; everything else is plain text, so no HTML is ever injected.
export function RichText({ text, className }: Props) {
  const parts = text.split(/\*\*(.+?)\*\*/g);

  return (
    <span className={className}>
      {parts.map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part))}
    </span>
  );
}
