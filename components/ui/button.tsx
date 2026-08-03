import Link from "next/link";

type CTAButtonProps = {
  href: string;
  label: string;
  variant?: "dark" | "light";
};

export default function CTAButton({
  href,
  label,
  variant = "dark",
}: CTAButtonProps) {
  const baseStyles = "px-8 py-4 border transition duration-300 inline-block";

  const variants = {
    dark: "border-black text-black hover:bg-black hover:text-white",
    light: "border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <div className="mt-16 flex justify-center">
      <Link href={href} className={`${baseStyles} ${variants[variant]}`}>
        {label}
      </Link>
    </div>
  );
}
