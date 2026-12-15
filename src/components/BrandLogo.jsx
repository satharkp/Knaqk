import { useId } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/knaqk.png';

// Frame the artwork inside the original PNG's white margins. The orange
// wordmark and black caption have separate masks so either theme can use it.
export default function BrandLogo({ caption = false, onClick }) {
  const id = useId();
  return (
    <Link className="brand-logo" to="/#home" aria-label="KNAQK home" onClick={onClick}>
      <svg viewBox="752 1510 2617 893" aria-hidden="true" focusable="false">
        <defs>
          <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" result="orangeMask" values="
              0 0 0 0 0
              0 0 0 0 0
              0 0 0 0 0
              1.55 0 -1.55 0 0" />
            <feFlood floodColor="var(--color-brand-orange)" />
            <feComposite in2="orangeMask" operator="in" result="letters" />
            {caption && (
              <>
                <feColorMatrix in="SourceGraphic" result="caption" values="
                  0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  -1 0 0 0 1" />
                <feFlood floodColor="var(--color-text-primary)" />
                <feComposite in2="caption" operator="in" />
                <feComposite in2="letters" operator="over" />
              </>
            )}
          </filter>
        </defs>
        <image width="4192" height="4090" href={logo} filter={`url(#${id})`} />
      </svg>
    </Link>
  );
}
