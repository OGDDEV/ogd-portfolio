import { Arrow } from './Arrow';

export function Button({ href, children, secondary = false }) {
  return (
    <a className={`button ${secondary ? 'button-secondary' : ''}`} href={href}>
      {children} <Arrow />
    </a>
  );
}
