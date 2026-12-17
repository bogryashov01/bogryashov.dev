import styles from './Rule.module.scss';

type Props = {
  className?: string;
};

export default function Rule({ className = '' }: Props) {
  return <hr className={`${styles.rule} ${className}`.trim()} />;
}
