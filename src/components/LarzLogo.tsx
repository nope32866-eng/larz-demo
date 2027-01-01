import Link from "next/link";

interface LarzLogoProps {
  size?: "header" | "footer";
}

export function LarzLogo({ size = "header" }: LarzLogoProps) {
  const isHeader = size === "header";
  return (
    <Link
      href="/"
      aria-label="LARZ Fashion World Home"
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_4px_22px_rgba(184,134,47,0.38)] ring-2 ring-[#C99838] transition-transform duration-300 hover:scale-[1.03] ${
        isHeader
          ? "h-[82px] w-[82px] md:h-[138px] md:w-[138px] lg:h-[145px] lg:w-[145px]"
          : "h-20 w-20"
      }`}
    >
      <img
        src="/images/logo.webp"
        alt="LARZ Fashion World Logo"
        className="h-full w-full rounded-full object-cover scale-[1.04]"
      />
    </Link>
  );
}
