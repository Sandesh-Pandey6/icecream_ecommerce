import React from "react";

interface IProps {
  className?: string;
  children: React.ReactNode;
}

export default function Container({ className, children }: IProps) {
  return (
    <section
      className={`container mx-auto w-full sm:max-w-180 md:max-w-240 lg:max-w-295 ${className}`}
    >
      {children}
    </section>
  );
}
