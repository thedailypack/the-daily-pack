import Image from "next/image";

type Props = {
  /** Alt-tekst in de gekozen taal */
  alt: string;
  /** Tailwind-klassen; zet hier de hoogte (bijvoorbeeld h-[72px]), de breedte volgt vanzelf */
  className?: string;
  priority?: boolean;
};

/** Het volledige logo: de hond met het woordmerk "THE DAILY PACK" eronder (logo-kop.png, 840 x 535). */
export function Logo({ alt, className = "", priority = false }: Props) {
  return (
    <Image
      src="/logo-kop.png"
      alt={alt}
      width={840}
      height={535}
      className={`w-auto ${className}`}
      priority={priority}
    />
  );
}
