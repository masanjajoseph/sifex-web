import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
  href?: string;
  width?: number;
  height?: number;
  onClick?: () => void;
}

export function Logo({ className, href = "/", width = 140, height = 57, onClick }: LogoProps) {
  const img = (
    <Image
      src="/logo.png"
      alt="SIFEX"
      width={width}
      height={height}
      className={cn("h-auto w-auto object-contain", className)}
      priority
    />
  );

  if (href) {
    return <Link href={href} onClick={onClick}>{img}</Link>;
  }

  return <span onClick={onClick} className="cursor-pointer inline-block">{img}</span>;
}
