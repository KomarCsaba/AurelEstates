import Image from "next/image";
export default function Photo({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 700px) 100vw, 55vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      style={{ objectFit: "cover" }}
    />
  );
}
