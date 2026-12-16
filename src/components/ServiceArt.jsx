// Illustrations for the four service pages.
const cream = '#fff1dc';
const ink = '#232323';
const orange = 'var(--color-brand-orange)';

function Web() {
  return (
    <>
      <g transform="rotate(-17 70 72)">
        <circle cx="70" cy="72" r="55" fill={cream} stroke={cream} strokeWidth="16"/>
        <circle cx="70" cy="72" r="55" fill={orange}/>
        <ellipse cx="70" cy="72" rx="26" ry="55"/>
        <path d="M15 72H125M70 17V127M25 41Q68 60 115 41M25 103Q68 84 115 103"/>
      </g>
      <g className="art-detail">
        <path d="M86 75L145 101L119 108L133 133L118 141L104 115L87 135Z" stroke={cream} strokeWidth="14"/>
        <path d="M86 75L145 101L119 108L133 133L118 141L104 115L87 135Z" fill={ink}/>
        <path d="M94 88L113 96" stroke={cream} strokeWidth="3"/>
      </g>
    </>
  );
}

function Branding() {
  return (
    <>
      <g transform="rotate(22 80 80)">
        <path d="M80 15L124 74L105 108V134H55V108L36 74Z" fill={cream} stroke={cream} strokeWidth="17"/>
        <path d="M80 15L124 74L105 108H55L36 74Z" fill={orange}/>
        <path d="M80 17V65M65 98L50 73L63 53" />
        <circle cx="80" cy="73" r="9" fill={cream}/>
        <path d="M55 106H105V134H55Z" fill={ink}/>
        <path d="M64 116H95" stroke={cream}/>
      </g>
      <g className="art-detail" fill={orange}>
        <path d="M35 13Q35 36 13 37Q35 38 35 60Q37 38 59 37Q37 35 35 13Z" stroke={cream} strokeWidth="12"/>
        <path d="M35 13Q35 36 13 37Q35 38 35 60Q37 38 59 37Q37 35 35 13Z"/>
      </g>
    </>
  );
}

function Marketing() {
  const petals = 'M80 11Q95 11 99 32Q117 18 128 32Q139 45 125 60Q149 62 149 80Q149 97 127 100Q140 118 127 129Q114 141 99 127Q95 149 80 149Q64 149 60 127Q44 140 31 128Q19 116 33 100Q11 97 11 80Q11 64 33 60Q20 42 33 31Q45 20 60 33Q65 11 80 11Z';
  return (
    <>
      <path d={petals} stroke={cream} strokeWidth="15" fill={cream}/>
      <path d={petals} fill={orange}/>
      <circle cx="80" cy="80" r="43" fill={cream}/>
      <g className="art-detail" fill={ink} stroke="none">
        <ellipse cx="69" cy="70" rx="5" ry="11"/>
        <ellipse cx="91" cy="70" rx="5" ry="11"/>
      </g>
      <path d="M55 86C63 112 97 112 105 86M51 89L59 83M101 83L109 89"/>
    </>
  );
}

function Advertising() {
  return (
    <>
      <g transform="rotate(-17 78 80)">
        <path d="M19 53H56L110 25L119 117L62 97L67 133H45L37 98H19Z" fill={cream} stroke={cream} strokeWidth="16"/>
        <path d="M37 93H59L67 133H45Z" fill={ink}/>
        <path d="M18 53H56L111 25V118L56 97H18Q6 74 18 53Z" fill={orange}/>
        <path d="M56 53V97M23 67H40M23 81H40"/>
        <ellipse cx="111" cy="71" rx="15" ry="47" fill={cream} stroke={cream} strokeWidth="16"/>
        <ellipse cx="111" cy="71" rx="15" ry="47" fill={orange}/>
        <ellipse cx="112" cy="71" rx="5" ry="29" fill={ink}/>
        <path d="M67 60L87 49" stroke={cream}/>
      </g>
      <g className="art-detail" stroke={orange} strokeWidth="7">
        <path d="M130 39L138 24M139 57L152 53M140 75L151 82"/>
      </g>
    </>
  );
}

const drawings = {
  'Web Development': Web,
  Branding,
  Marketing,
  Advertising,
};

export default function ServiceArt({ service }) {
  const Drawing = drawings[service];
  return (
    <svg aria-hidden="true" className="service-art" viewBox="0 0 160 160" fill="none"
      stroke={ink} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <Drawing />
    </svg>
  );
}
