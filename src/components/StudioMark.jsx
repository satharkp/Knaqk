import ServiceArt from './ServiceArt';

export default function StudioMark({ service }) {
  return (
    <div className="studio-mark" aria-hidden="true">
      <svg viewBox="0 0 400 340" fill="none">
        <g stroke="currentColor" strokeWidth="1.2" opacity=".58">
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse key={i} cx="200" cy="170" rx="187" ry="80"
              transform={`rotate(${i * 5 - 42} 200 170)`} />
          ))}
        </g>
        <g fill="var(--color-brand-orange)">
          <path d="M68 24Q71 55 100 56Q71 59 68 88Q65 59 36 56Q65 54 68 24Z"/>
          <path d="M337 212Q340 253 378 253Q340 256 337 294Q334 256 296 253Q334 250 337 212Z"/>
          <circle cx="83" cy="259" r="7"/>
          <circle cx="331" cy="62" r="5"/>
        </g>
      </svg>
      {service ? (
        <div className="studio-illustration"><ServiceArt service={service}/></div>
      ) : (
        <div className="studio-stamp">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <ellipse cx="35" cy="33" rx="6" ry="15"/>
            <ellipse cx="65" cy="33" rx="6" ry="15"/>
            <path d="M12 56C23 95 77 95 88 56M6 60L18 52M82 52L94 60"
              fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
          </svg>
        </div>
      )}
    </div>
  );
}
