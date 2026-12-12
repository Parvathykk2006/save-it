import { APP_NAME } from '../config.js';

export default function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill={light ? '#5fd48a' : '#1f9d55'} />
        <path d="M20 34l9 9 16-20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{APP_NAME}</span>
    </div>
  );
}
