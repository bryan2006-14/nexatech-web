import Link from "next/link";
import { MessageCircle } from "lucide-react";

type WhatsAppButtonProps = {
  message: string;
  label: string;
  variant?: "primary" | "outline" | "floating";
  className?: string;
};

const WHATSAPP_NUMBER = "929920851";

export function WhatsAppButton({
  message,
  label,
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

  const styles = {
    primary:
      "bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-500/20",
    outline:
      "border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20",
    floating:
      "fixed bottom-6 right-6 z-50 size-14 animate-[whatsappPulse_2.5s_ease-in-out_infinite] rounded-full bg-emerald-500 p-0 text-white shadow-2xl shadow-emerald-500/40 hover:scale-110 hover:bg-emerald-400",
  };

  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-300 ${styles[variant]} ${className}`}
    >
      <MessageCircle size={25} />
      {variant !== "floating" && label}
    </Link>
  );
}