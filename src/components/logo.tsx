import Image from "next/image";

export function Logo({
  tone = "color",
  width = 210,
  priority = false,
  className,
}: {
  tone?: "color" | "white";
  width?: number;
  priority?: boolean;
  className?: string;
}) {
  const height = Math.round((width * 587) / 1880);
  return (
    <Image
      src={tone === "white" ? "/brand/logo-white.png" : "/brand/logo-color.png"}
      alt="مركز توازنات للشراكات الجيوستراتيجية"
      width={width}
      height={height}
      priority={priority}
      className={className}
      style={{ width, height: "auto", aspectRatio: "1880 / 587" }}
    />
  );
}
