import { ReactNode } from 'react';
import styles from './Container.module.scss';

type Props = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section';
};

export default function Container({ children, className = '', as: Tag = 'div' }: Props) {
  return <Tag className={`${styles.container} ${className}`.trim()}>{children}</Tag>;
}
