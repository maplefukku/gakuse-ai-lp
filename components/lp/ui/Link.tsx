'use client';

import React from 'react';

interface LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
  ariaLabel?: string;
  title?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

const Link: React.FC<LinkProps> = ({
  href,
  children,
  className = '',
  target,
  rel,
  ariaLabel,
  title,
  onClick,
}) => {
  return (
    <a
      href={href}
      className={className}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      {children}
    </a>
  );
};

export default Link;