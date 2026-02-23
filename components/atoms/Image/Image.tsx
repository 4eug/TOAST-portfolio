import NextImage from "next/image";
import type { ComponentProps } from "react";

export type ImageRounded = "none" | "lg" | "xl" | "2xl";

export interface ImageProps extends Omit<ComponentProps<typeof NextImage>, "alt"> {
  alt: string;
  rounded?: ImageRounded;
}

const roundedClasses: Record<ImageRounded, string> = {
  none: "",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
};

export function Image({
  className = "",
  rounded = "xl",
  ...props
}: ImageProps) {
  return (
    <NextImage
      className={`${roundedClasses[rounded]} ${className}`.trim()}
      {...props}
    />
  );
}
