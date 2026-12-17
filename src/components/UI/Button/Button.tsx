import Link from 'next/link';
import type { Route } from 'next';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import Magnetic from '@/components/UI/Magnetic/Magnetic';
import styles from './Button.module.scss';

type CommonProps = {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  magnetic?: boolean;
  className?: string;
};

type AnchorProps = CommonProps & {
  href: Route | string;
  download?: boolean;
  external?: boolean;
};

type NativeProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined };

type Props = AnchorProps | NativeProps;

export default function Button(props: Props) {
  const { children, variant = 'primary', magnetic = false, className = '' } = props;
  const classes = `${styles.button} ${styles[`button--${variant}`]} ${className}`.trim();

  let element: ReactNode;

  if ('href' in props && props.href !== undefined) {
    const { href, download, external } = props;
    const isExternal = external || href.startsWith('http') || href.startsWith('mailto:');
    element =
      isExternal || download ? (
        <a
          href={href}
          className={classes}
          download={download ? true : undefined}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}>
          {children}
        </a>
      ) : (
        <Link href={href as Route} className={classes}>
          {children}
        </Link>
      );
  } else {
    const { children: _c, variant: _v, magnetic: _m, className: _cn, ...rest } = props as NativeProps;
    void _c;
    void _v;
    void _m;
    void _cn;
    element = (
      <button className={classes} {...rest}>
        {children}
      </button>
    );
  }

  return magnetic ? <Magnetic>{element}</Magnetic> : <>{element}</>;
}
