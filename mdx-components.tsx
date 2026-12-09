import NextImage, { ImageProps } from "next/image";
import * as runtime from "react/jsx-runtime";
import { cache } from "react";

// Custom Image component that handles the fill prop correctly
function Image(props: ImageProps) {
  return <NextImage {...props} />;
}

// Custom img component for standard HTML img tags in MDX
function img(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const { src, alt, ...rest } = props;
  if (!src) return null;
  
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt || ""} className="rounded-lg" {...rest} />
  );
}

const sharedComponents = {
  Image,
  img,
};

// Cache compiled MDX components per code string to avoid re-parsing on every render
const compileMDX = cache((code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
});

interface MdxProps {
  code: string;
}

export function Mdx({ code }: MdxProps) {
  const Component = compileMDX(code);
  return <Component components={sharedComponents} />;
}