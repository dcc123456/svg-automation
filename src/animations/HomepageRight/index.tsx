import { useId, type ReactNode } from 'react';

import { cn } from '@site/src/utils/twUtils';
import useReducedMotion from '@site/src/utils/useReducedMotion';

type FlowPoint = {
  y: number;
  label: string;
  icon: 'document' | 'data' | 'conversation';
};

const SOURCES: FlowPoint[] = [
  { y: 110, label: 'Documents', icon: 'document' },
  { y: 166, label: 'Business data', icon: 'data' },
  { y: 222, label: 'Conversations', icon: 'conversation' },
];

const EASE_OUT = '0.2 0.8 0.2 1';

function SourceIcon({ type }: { type: FlowPoint['icon'] }) {
  if (type === 'document') {
    return (
      <>
        <rect x="8" y="6" width="20" height="24" rx="4" />
        <path d="M13 13h10M13 18h10M13 23h6" />
      </>
    );
  }

  if (type === 'data') {
    return (
      <>
        <rect x="6" y="8" width="24" height="20" rx="4" />
        <path d="M6 15h24M13 15v13M18 11.5h6" />
      </>
    );
  }

  return (
    <>
      <path d="M7 10a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H17l-7 5v-5h-3a4 4 0 0 1-4-4V10Z" />
      <path d="M12 14h12M12 19h7" />
    </>
  );
}

function FlowLabel({
  x,
  y,
  children,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="#71817c"
      fontSize="9"
      fontWeight="500"
      letterSpacing="1.4"
    >
      {children}
    </text>
  );
}

export interface HomepageRightAnimationProps extends React.HTMLAttributes<HTMLDivElement> {}

export default function HomepageRightAnimation({
  className,
  ...restProps
}: HomepageRightAnimationProps) {
  const uid = useId().replace(/[:]/g, '');
  const reducedMotion = useReducedMotion();

  const glowId = `${uid}-glow`;
  const strongGlowId = `${uid}-strong-glow`;
  const cubeTopId = `${uid}-cube-top`;
  const cubeLeftId = `${uid}-cube-left`;
  const cubeRightId = `${uid}-cube-right`;
  const beamId = `${uid}-beam`;
  const coreGlowId = `${uid}-core-glow`;
  const floorGlowId = `${uid}-floor-glow`;

  return (
    <div
      className={cn('ragflow-animation-root relative w-full aspect-[720/330]', className)}
      role="img"
      aria-label="Documents, business data and conversations are compiled into an agent native database, then retrieved by an AI agent."
      {...restProps}
    >
      <svg
        className="block size-full overflow-visible"
        viewBox="0 0 720 330"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <defs>
          <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id={strongGlowId} x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <linearGradient id={cubeTopId} x1="350" y1="112" x2="452" y2="166" gradientUnits="userSpaceOnUse">
            <stop stopColor="#183D35" />
            <stop offset="0.55" stopColor="#102923" />
            <stop offset="1" stopColor="#0A1715" />
          </linearGradient>
          <linearGradient id={cubeLeftId} x1="330" y1="145" x2="402" y2="238" gradientUnits="userSpaceOnUse">
            <stop stopColor="#102A24" />
            <stop offset="1" stopColor="#07110F" />
          </linearGradient>
          <linearGradient id={cubeRightId} x1="400" y1="174" x2="474" y2="230" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0D211D" />
            <stop offset="1" stopColor="#050C0B" />
          </linearGradient>
          <linearGradient id={beamId} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#2BF795" stopOpacity="0" />
            <stop offset="0.5" stopColor="#42FFA4" stopOpacity="0.75" />
            <stop offset="1" stopColor="#00BEB4" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id={coreGlowId}>
            <stop stopColor="#B9FFE2" stopOpacity="0.95" />
            <stop offset="0.22" stopColor="#42FFA4" stopOpacity="0.65" />
            <stop offset="1" stopColor="#00BEB4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={floorGlowId}>
            <stop stopColor="#00BEB4" stopOpacity="0.2" />
            <stop offset="1" stopColor="#00BEB4" stopOpacity="0" />
          </radialGradient>

          {SOURCES.map((source, index) => {
            const endY = 166;
            const d =
              index === 1
                ? `M160 ${source.y} H226`
                : `M160 ${source.y} C194 ${source.y} 194 ${endY} 226 ${endY}`;
            return <path id={`${uid}-source-path-${index}`} key={source.icon} d={d} />;
          })}
          <path id={`${uid}-beam-path-1`} d="M286 163H330" />
          <path id={`${uid}-beam-path-2`} d="M470 163H506" />
        </defs>

        {/* Section eyebrow */}
        <g opacity={reducedMotion ? 1 : 0}>
          <path d="M272 43H323" stroke="#173A32" strokeWidth="0.7" />
          <path d="M477 43H528" stroke="#173A32" strokeWidth="0.7" />
          <text
            x="400"
            y="47"
            textAnchor="middle"
            fill="#8A9B95"
            fontSize="9"
            fontWeight="500"
            letterSpacing="1.8"
          >
            AGENT NATIVE DATABASE
          </text>
          {!reducedMotion && (
            <animate attributeName="opacity" values="0;1" dur="0.8s" begin="0.2s" fill="freeze" />
          )}
        </g>

        {/* Source nodes */}
        {SOURCES.map((source, index) => {
          const begin = 0.35 + index * 0.16;
          return (
            <g
              key={source.icon}
              transform={`translate(20 ${source.y - 18})`}
              opacity={reducedMotion ? 1 : 0}
            >
              <rect
                width="36"
                height="36"
                rx="8"
                fill="#0D1715"
                stroke="#20352F"
                strokeWidth="0.8"
              />
              <g
                transform="translate(2 2)"
                stroke="#60776F"
                strokeWidth="1.25"
                strokeLinecap="round"
              >
                <SourceIcon type={source.icon} />
              </g>
              <text x="50" y="23" fill="#8B9994" fontSize="11.5" fontWeight="400">
                {source.label}
              </text>
              {!reducedMotion && (
                <>
                  <animate attributeName="opacity" values="0;1" dur="0.5s" begin={`${begin}s`} fill="freeze" />
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`10 ${source.y - 18};20 ${source.y - 18}`}
                    dur="0.55s"
                    begin={`${begin}s`}
                    fill="freeze"
                    calcMode="spline"
                    keyTimes="0;1"
                    keySplines={EASE_OUT}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Dotted source connectors */}
        {SOURCES.map((source, index) => (
          <g key={`connector-${source.icon}`}>
            <use
              href={`#${uid}-source-path-${index}`}
              stroke="#1D5145"
              strokeWidth="0.8"
              strokeDasharray="2 5"
              opacity={reducedMotion ? 0.8 : 1}
            >
              {!reducedMotion && (
                <animate
                  attributeName="stroke-dashoffset"
                  values="0;-28"
                  dur="2.8s"
                  begin={`${index * -0.7}s`}
                  repeatCount="indefinite"
                />
              )}
            </use>
            {!reducedMotion && (
              <circle r="2.1" fill="#53F5C4" filter={`url(#${glowId})`}>
                <animateMotion
                  dur="3.2s"
                  begin={`${index * -1.05}s`}
                  repeatCount="indefinite"
                  rotate="auto"
                >
                  <mpath href={`#${uid}-source-path-${index}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        ))}

        {/* Compile node */}
        <g opacity={reducedMotion ? 1 : 0}>
          <ellipse cx="256" cy="184" rx="40" ry="12" fill={`url(#${floorGlowId})`} />
          <g>
            <path
              d="M232 151l24-12 24 12-24 12-24-12Z"
              fill="#12352D"
              stroke="#2B8B73"
              strokeWidth="0.9"
            />
            <path d="M232 151v13l24 12 24-12v-13" fill="#0B211B" stroke="#226452" strokeWidth="0.8" />
            <path d="M232 164l24 12 24-12" stroke="#2B8B73" strokeWidth="0.8" />
            <path
              d="M232 164l24-12 24 12-24 12-24-12Z"
              fill="#0F2A23"
              stroke="#2B8B73"
              strokeWidth="0.8"
            />
            <path d="M239 146l17-8 17 8M246 151l10-5 10 5" stroke="#63F4C7" strokeWidth="1" />
            <circle cx="256" cy="158" r="2.4" fill="#42FFA4" filter={`url(#${glowId})`}>
              {!reducedMotion && (
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
              )}
            </circle>
          </g>
          <FlowLabel x={256} y={218}>COMPILE</FlowLabel>
          {!reducedMotion && (
            <animate attributeName="opacity" values="0;1" dur="0.6s" begin="0.75s" fill="freeze" />
          )}
        </g>

        {/* Compile -> database beam */}
        <path d="M286 157L330 148V174L286 169Z" fill={`url(#${beamId})`} opacity="0.55">
          {!reducedMotion && (
            <animate attributeName="opacity" values="0.25;0.75;0.25" dur="2.8s" repeatCount="indefinite" />
          )}
        </path>
        <path d="M288 162H328" stroke="#63F4C7" strokeWidth="1.2" strokeDasharray="7 15">
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" values="0;-44" dur="1.4s" repeatCount="indefinite" />
          )}
        </path>

        {/* Central isometric database */}
        <g opacity={reducedMotion ? 1 : 0}>
          <ellipse cx="400" cy="246" rx="94" ry="24" fill={`url(#${floorGlowId})`} />
          <ellipse
            cx="400"
            cy="142"
            rx="55"
            ry="28"
            fill="#00D7A5"
            opacity="0.12"
            filter={`url(#${strongGlowId})`}
          >
            {!reducedMotion && (
              <animate attributeName="opacity" values="0.08;0.2;0.08" dur="4s" repeatCount="indefinite" />
            )}
          </ellipse>
          <g>
            {!reducedMotion && (
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;0 -6;0 0"
                dur="6s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.4 0 0.6 1;0.4 0 0.6 1"
              />
            )}

            <path
              d="M330 139L400 174V244L330 209V139Z"
              fill={`url(#${cubeLeftId})`}
              stroke="#245B4B"
              strokeWidth="0.9"
            />
            <path
              d="M400 174L470 139V209L400 244V174Z"
              fill={`url(#${cubeRightId})`}
              stroke="#1D493E"
              strokeWidth="0.9"
            />
            <path
              d="M330 139L400 104L470 139L400 174L330 139Z"
              fill={`url(#${cubeTopId})`}
              stroke="#3B8F73"
              strokeWidth="1"
            />

            <path d="M365 121.5L435 156.5M435 121.5L365 156.5" stroke="#2A6655" strokeWidth="0.65" opacity="0.55" />
            <path d="M330 174L400 209L470 174M330 194L400 229L470 194" stroke="#1B4036" strokeWidth="0.65" opacity="0.7" />
            <path d="M400 174V244" stroke="#397C64" strokeWidth="0.8" opacity="0.75" />

            <ellipse cx="400" cy="139" rx="27" ry="13" fill={`url(#${coreGlowId})`}>
              {!reducedMotion && (
                <animate attributeName="opacity" values="0.55;1;0.55" dur="3.2s" repeatCount="indefinite" />
              )}
            </ellipse>
            <circle cx="400" cy="137" r="3.2" fill="#D8FFF1" filter={`url(#${glowId})`} />
            <circle cx="400" cy="137" r="8" stroke="#63F4C7" strokeWidth="0.7" opacity="0.5" />
          </g>
          {!reducedMotion && (
            <animate attributeName="opacity" values="0;1" dur="0.9s" begin="0.55s" fill="freeze" />
          )}
        </g>

        {/* Database -> retrieval beam */}
        <path d="M470 148L508 157V169L470 174V148Z" fill={`url(#${beamId})`} opacity="0.55">
          {!reducedMotion && (
            <animate attributeName="opacity" values="0.25;0.75;0.25" dur="2.8s" begin="0.7s" repeatCount="indefinite" />
          )}
        </path>
        <path d="M472 162H506" stroke="#63F4C7" strokeWidth="1.2" strokeDasharray="7 15">
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" values="0;-44" dur="1.4s" begin="-0.7s" repeatCount="indefinite" />
          )}
        </path>

        {/* Retrieval node */}
        <g opacity={reducedMotion ? 1 : 0}>
          <ellipse cx="536" cy="199" rx="35" ry="10" fill={`url(#${floorGlowId})`} />
          <path
            d="M536 132L564 148V180L536 196L508 180V148L536 132Z"
            fill="#0D211B"
            stroke="#2B765F"
            strokeWidth="0.9"
          />
          <circle cx="532" cy="158" r="11" stroke="#54E8BD" strokeWidth="2" />
          <path d="M540 166L550 176" stroke="#54E8BD" strokeWidth="2.4" />
          <path d="M519 181L536 190L553 181" stroke="#2E8C70" strokeWidth="0.8" />
          <FlowLabel x={536} y={218}>RETRIEVAL</FlowLabel>
          {!reducedMotion && (
            <>
              <animate attributeName="opacity" values="0;1" dur="0.6s" begin="1s" fill="freeze" />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 5;0 0"
                dur="0.6s"
                begin="1s"
                fill="freeze"
                calcMode="spline"
                keyTimes="0;1"
                keySplines={EASE_OUT}
              />
            </>
          )}
        </g>

        {/* Retrieval -> agent dotted connector */}
        <path d="M568 164H606" stroke="#286653" strokeWidth="0.8" strokeDasharray="2 5">
          {!reducedMotion && (
            <animate attributeName="stroke-dashoffset" values="0;-14" dur="2s" repeatCount="indefinite" />
          )}
        </path>
        <circle cx="588" cy="164" r="2" fill="#53F5C4" filter={`url(#${glowId})`}>
          {!reducedMotion && (
            <animate attributeName="cx" values="570;604" dur="1.8s" repeatCount="indefinite" />
          )}
        </circle>

        {/* Agent node */}
        <g opacity={reducedMotion ? 1 : 0}>
          <circle cx="650" cy="164" r="49" stroke="#1A4B3E" strokeWidth="0.7" strokeDasharray="2 7">
            {!reducedMotion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 650 164"
                to="360 650 164"
                dur="28s"
                repeatCount="indefinite"
              />
            )}
          </circle>
          <rect
            x="612"
            y="126"
            width="76"
            height="76"
            rx="23"
            fill="#0B1B17"
            stroke="#286954"
            strokeWidth="1"
          />
          <rect x="620" y="134" width="60" height="60" rx="18" stroke="#173D32" strokeWidth="0.7" />
          <path d="M650 145V137" stroke="#42FFA4" strokeWidth="1.4" />
          <circle cx="650" cy="135" r="2.5" fill="#42FFA4" filter={`url(#${glowId})`}>
            {!reducedMotion && (
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" repeatCount="indefinite" />
            )}
          </circle>
          <rect x="630" y="148" width="40" height="31" rx="10" stroke="#54E8BD" strokeWidth="1.5" />
          <circle cx="641" cy="162" r="2.7" fill="#8EFFD5" />
          <circle cx="659" cy="162" r="2.7" fill="#8EFFD5" />
          <path d="M643 171H657" stroke="#2C9C7D" strokeWidth="1.2" />
          <path d="M625 160H620M680 160H675" stroke="#3BAA88" strokeWidth="1.4" />
          <circle cx="686" cy="164" r="3" fill="#42FFA4" filter={`url(#${glowId})`} />
          <FlowLabel x={650} y={224}>AGENT</FlowLabel>
          {!reducedMotion && (
            <>
              <animate attributeName="opacity" values="0;1" dur="0.6s" begin="1.15s" fill="freeze" />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 6;0 0"
                dur="0.65s"
                begin="1.15s"
                fill="freeze"
                calcMode="spline"
                keyTimes="0;1"
                keySplines={EASE_OUT}
              />
            </>
          )}
        </g>

        {/* Small design accent */}
        <path d="M590 82V126" stroke="#173A32" strokeWidth="0.7" />
        <path d="M590 72l2.5 7.5L600 82l-7.5 2.5L590 92l-2.5-7.5L580 82l7.5-2.5L590 72Z" fill="#4DDFBB" opacity="0.65">
          {!reducedMotion && (
            <animate attributeName="opacity" values="0.25;0.8;0.25" dur="3.6s" repeatCount="indefinite" />
          )}
        </path>
      </svg>
    </div>
  );
}
