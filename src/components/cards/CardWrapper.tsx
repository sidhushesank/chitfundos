import type { ReactNode, HTMLAttributes } from "react";

type CardWrapperProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export default function CardWrapper({
  children,
  className = "",
  ...rest
}: CardWrapperProps) {
  return (
    <div
      className={`
        bg-white
        border border-slate-200
        rounded-xl
        shadow-sm
        hover:shadow-md
        transition-shadow duration-200
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
}
