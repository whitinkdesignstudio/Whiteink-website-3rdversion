import { Fragment, type ReactNode } from 'react';
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Thin line art, drawn in code so it weighs nothing. */
const ART: Record<string, () => ReactNode> = {
  pulse: () => (
    <>
      <>
        <path pathLength={1} d="M10 200h90l18-34 22 70 30-150 34 190 24-76h162" />
        <circle pathLength={1} cx={200} cy={200} r={150} />
      </>
      <circle pathLength={1} cx={200} cy={200} r={176} />
    </>
  ),
  drops: () => (
    <>
      {range(5).map((i) => (
        <path
          key={i}
          pathLength={1}
          d={`M${90 + i * 55} ${70 + (i % 2) * 46}c26 40 34 58 34 74a34 34 0 0 1-68 0c0-16 8-34 34-74z`}
        />
      ))}
      <path pathLength={1} d="M60 300c60-26 220-26 280 0M90 330c50-18 170-18 220 0" />
    </>
  ),
  leaf: () => (
    <>
      <path pathLength={1} d="M200 370V90" />
      {range(5).map((i) => (
        <Fragment key={i}>
          <path
            pathLength={1}
            d={`M200 ${330 - i * 52}c50-6 ${90 - i * 8}-40 ${104 - i * 12}-86c-56 0-96 30-104 86z`}
          />
          <path
            pathLength={1}
            d={`M200 ${330 - i * 52}c-50-6 -${90 - i * 8}-40 -${104 - i * 12}-86c56 0 96 30 104 86z`}
          />
        </Fragment>
      ))}
    </>
  ),
  mandala: () => (
    <>
      <>
        <>
          {range(12).map((i) => {
            const a = (i * 360) / 12;
            return (
              <g key={i} transform={`rotate(${a} 200 200)`}>
                <path pathLength={1} d="M200 60c18 26 18 48 0 70c-18-22-18-44 0-70z" />
                <circle pathLength={1} cx={200} cy={40} r={7} />
              </g>
            );
          })}
          <circle pathLength={1} cx={200} cy={200} r={66} />
        </>
        <circle pathLength={1} cx={200} cy={200} r={172} />
      </>
      {range(8).map((i) => {
        const a = (i * 360) / 8;
        return (
          <g key={i} transform={`rotate(${a} 200 200)`}>
            <path pathLength={1} d="M200 140c14 18 14 34 0 52c-14-18-14-34 0-52z" />
          </g>
        );
      })}
    </>
  ),
  joint: () => (
    <>
      <>
        <path
          pathLength={1}
          d="M150 30c-6 70-6 100-30 130c-14 20 0 50 30 46c20-4 34-4 50 0c30 4 44-26 30-46c-24-30-24-60-30-130"
        />
        <path
          pathLength={1}
          d="M124 236c30-12 80-12 112 0c20 8 14 34-4 44c-26 16-26 50-24 96M124 236c-20 8-14 34 4 44c26 16 26 50 24 96"
        />
      </>
      {range(4).map((i) => (
        <path
          pathLength={1}
          key={i}
          d={`M${270 + i * 18} ${150 - i * 6}q${22 + i * 4} 50 0 ${100 + i * 12}`}
          opacity={1 - i * 0.2}
        />
      ))}
    </>
  ),
  puzzle: () => (
    <>
      {[
        [100, 100],
        [206, 100],
        [100, 206],
        [206, 206],
      ].map(([x, y], i) => (
        <path key={i} pathLength={1} d={`M${x} ${y}h34c-10-26 36-26 26 0h34v34c26-10 26 36 0 26v34h-94z`} />
      ))}
    </>
  ),
  bloom: () => (
    <>
      {range(9).map((i) => {
        const a = (i * 360) / 9;
        return (
          <g key={i} transform={`rotate(${a} 200 210)`}>
            <path pathLength={1} d="M200 60c40 50 40 104 0 150c-40-46-40-100 0-150z" />
          </g>
        );
      })}
      <circle pathLength={1} cx={200} cy={210} r={22} />
    </>
  ),
  bridge: () => (
    <>
      <>
        <path
          pathLength={1}
          d="M20 270h360M20 286h360M110 270V90M290 270V90M110 96c50 130 130 130 180 0M20 200c40-10 70-50 90-104M380 200c-40-10-70-50-90-104"
        />
        {range(7).map((i) => (
          <path key={i} pathLength={1} d={`M${133 + i * 22} 270V${[132, 158, 176, 186, 176, 158, 132][i]}`} />
        ))}
      </>
      <path pathLength={1} d="M30 330q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" />
    </>
  ),
  flask: () => (
    <>
      <>
        <>
          <>
            <path
              pathLength={1}
              d="M160 50h80M174 50v90L84 316c-10 22 4 40 26 40h180c22 0 36-18 26-40L226 140V50M120 250c40-20 60 20 90 0s50-14 70 0"
            />
            <circle pathLength={1} cx={170} cy={300} r={12} />
          </>
          <circle pathLength={1} cx={214} cy={286} r={8} />
        </>
        <circle pathLength={1} cx={240} cy={318} r={14} />
      </>
      <circle pathLength={1} cx={200} cy={190} r={6} />
    </>
  ),
  bowl: () => (
    <>
      <path pathLength={1} d="M50 200h300c0 90-60 150-150 150S50 290 50 200zM130 360h140" />
      {range(3).map((i) => (
        <path key={i} pathLength={1} d={`M${140 + i * 60} 170c-22-30 22-44 0-76c-14-22 10-34 0-54`} />
      ))}
    </>
  ),
  flower: () => (
    <>
      <>
        {range(8).map((i) => {
          const a = (i * 360) / 8;
          return (
            <g key={i} transform={`rotate(${a} 200 200)`}>
              <path pathLength={1} d="M200 190c-46-30-46-100 0-142c46 42 46 112 0 142z" />
              <path pathLength={1} d="M200 176c-20-20-20-60 0-86" />
            </g>
          );
        })}
        <circle pathLength={1} cx={200} cy={200} r={18} />
      </>
      <circle pathLength={1} cx={200} cy={200} r={176} />
    </>
  ),
  jewel: () => (
    <>
      <>
        <path
          pathLength={1}
          d="M80 40c0 130 50 190 120 190S320 170 320 40M100 40c0 116 44 170 100 170S300 156 300 40"
        />
        {range(9).map((i) => {
          const t = (i - 4) / 4;
          return <circle key={i} pathLength={1} cx={200 + t * 96} cy={226 - t * t * 74} r={10} />;
        })}
      </>
      <path pathLength={1} d="M200 246l34 40-34 74-34-74zM166 286h68" />
    </>
  ),
  ring: () => (
    <>
      <>
        <>
          <circle pathLength={1} cx={200} cy={250} r={104} />
          <circle pathLength={1} cx={200} cy={250} r={88} />
        </>
        <path pathLength={1} d="M140 96l30-40h60l30 40-60 66zM140 96h120M170 56l30 40 30-40M200 96v66" />
      </>
      {range(6).map((i) => (
        <path
          key={i}
          pathLength={1}
          d={`M${[60, 96, 310, 346, 200, 200][i]} ${[90, 50, 50, 90, 10, 10][i]}v18m-9-9h18`}
        />
      ))}
    </>
  ),
  star: () => (
    <>
      {range(6).map((i) => {
        const a = (i * 360) / 6;
        return (
          <g key={i} transform={`rotate(${a} 200 200)`}>
            <path pathLength={1} d="M180 170L196 40h12L226 150c4 24-30 30-34 8" />
          </g>
        );
      })}
      <circle pathLength={1} cx={200} cy={200} r={184} />
    </>
  ),
  mist: () => (
    <>
      <path
        pathLength={1}
        d="M150 370V230c0-20 20-30 50-30s50 10 50 30v140zM176 200v-30h48v30M168 170h64v-26h-64z"
      />
      {range(6).map((i) => (
        <path
          key={i}
          pathLength={1}
          d={`M${200 + (i - 2.5) * 22} 130c${(i - 2.5) * 30}-30 ${-(i - 2.5) * 20}-60 ${(i - 2.5) * 40}-110`}
        />
      ))}
    </>
  ),
  kite: () => (
    <>
      <path
        pathLength={1}
        d="M200 30l96 110-96 130-96-130zM200 30v240M104 140h192M200 270c30 30-30 50 0 80s-20 30 0 40"
      />
      {range(3).map((i) => (
        <path key={i} pathLength={1} d={`M${186} ${300 + i * 26}l28 12v-20z`} />
      ))}
    </>
  ),
  turban: () => (
    <>
      <path
        pathLength={1}
        d="M80 220c0-90 60-140 124-140s116 50 116 140c-60 26-180 26-240 0zM80 220c60-20 150-60 214-104M90 180c50-10 120-40 170-84M100 236c70 10 150-10 216-50M284 104c20-40 60-50 70-70c10 40-10 80-48 96M306 226c10 50 0 90 24 130"
      />
      <circle pathLength={1} cx={296} cy={120} r={12} />
    </>
  ),
  blocks: () => (
    <path
      pathLength={1}
      d="M60 210l70-36 70 36v80l-70 36-70-36zM60 210l70 36 70-36M130 246v80M200 210l70-36 70 36v80l-70 36-70-36zM200 210l70 36 70-36M270 246v80M130 110l70-36 70 36v80l-70 36-70-36zM130 110l70 36 70-36M200 146v80"
    />
  ),
  thread: () => (
    <>
      <>
        <path pathLength={1} d="M120 60h160M120 340h160M140 60v280M260 60v280" />
        {range(9).map((i) => (
          <path key={i} pathLength={1} d={`M140 ${90 + i * 28}c40 16 80 16 120-8`} />
        ))}
      </>
      <path pathLength={1} d="M260 320c60 10 90-40 60-90s0-110 50-130" />
    </>
  ),
  route: () => (
    <>
      <>
        <>
          <>
            <path d="M40 330c60-140 120 20 170-90s60-150 150-170" strokeDasharray="3 12" />
            <path pathLength={1} d="M338 40l30 24-34 16-6-14zM40 330c-20-26-20-50 0-54s20 28 0 54z" />
          </>
          <circle pathLength={1} cx={40} cy={292} r={6} />
        </>
        <path pathLength={1} d="M80 366h240M120 366l50-70 34 44 30-36 46 62" />
      </>
      <circle pathLength={1} cx={290} cy={250} r={22} />
    </>
  ),
  garba: () => (
    <>
      {[176, 132, 88].map((r, j) => (
        <g
          key={j}
          className="spin [transform-origin:200px_200px]"
          style={{ animationDirection: j % 2 ? 'reverse' : 'normal' }}
        >
          {range(28 - j * 8).map((i) => {
            const a = (i * 360) / (28 - j * 8);
            return (
              <g key={i} transform={`rotate(${a} 200 200)`}>
                <circle pathLength={1} cx={200} cy={200 - r} r={5} />
                <path pathLength={1} d={`M200 ${206 - r}l-9 20h18z`} />
              </g>
            );
          })}
        </g>
      ))}
      <path pathLength={1} d="M200 160c18 24 22 36 0 52c-22-16-18-28 0-52zM170 222h60l-14 26h-32z" />
    </>
  ),
  screen: () => (
    <>
      {[0, 1, 2].map((r, k) => (
        <Fragment key={k}>
          {range(4).map((i) => (
            <rect
              pathLength={1}
              key={i}
              x={20 + i * 94 - (r % 2) * 30}
              y={70 + r * 96}
              width={84}
              height={80}
              rx="8"
            />
          ))}
        </Fragment>
      ))}
      <path pathLength={1} d="M184 180l36 22-36 22z" />
    </>
  ),
  stage: () => (
    <>
      <>
        <>
          <path
            pathLength={1}
            d="M30 330h340M60 330l24-60h232l24 60M70 40l50 230M330 40l-50 230M200 30v240M70 40h260"
          />
          <circle pathLength={1} cx={70} cy={40} r={12} />
        </>
        <circle pathLength={1} cx={200} cy={30} r={12} />
      </>
      <circle pathLength={1} cx={330} cy={40} r={12} />
    </>
  ),
  bounce: () => (
    <>
      <>
        <>
          <>
            <path pathLength={1} d="M40 330c40-20 280-20 320 0M40 330c60 34 260 34 320 0" />
            <path pathLength={1} d="M70 318C90 60 170 60 190 318M190 318c14-160 70-160 86 0" />
          </>
          <circle pathLength={1} cx={130} cy={96} r={26} />
        </>
        <circle pathLength={1} cx={318} cy={230} r={18} />
      </>
      {range(3).map((i) => (
        <path key={i} pathLength={1} d={`M${300 + i * 18} ${190 - i * 8}v-24`} />
      ))}
    </>
  ),
  air: () => (
    <>
      {range(7).map((i) => (
        <path
          key={i}
          pathLength={1}
          d={`M20 ${90 + i * 36}c80-40 130 40 210 0s100-20 ${i % 2 ? 130 : 150}-${10 + i * 3}`}
        />
      ))}
      <path pathLength={1} d="M330 60a26 26 0 1 1 20 44M340 320a22 22 0 1 0 16-38" />
    </>
  ),
  grid: () => (
    <>
      {range(5).map((i) => (
        <g key={i}>
          <path pathLength={1} d={`M40 ${90 + i * 50}h320`} />
          <path
            pathLength={1}
            d={`M${60 + (i % 2) * 70} ${90 + i * 50}v${i < 4 ? 50 : 0}M${200 + (i % 2) * 70} ${90 + i * 50}v${i < 4 ? 50 : 0}`}
          />
        </g>
      ))}
      <path pathLength={1} d="M200 60c30-40 70-40 90-20c-20 34-60 40-90 20zM200 60v30" />
    </>
  ),
  seal: () => (
    <>
      <>
        <>
          <>
            <circle pathLength={1} cx={200} cy={200} r={170} />
            <circle pathLength={1} cx={200} cy={200} r={150} />
          </>
          <circle pathLength={1} cx={200} cy={200} r={92} />
        </>
        {range(48).map((i) => {
          const a = (i * 360) / 48;
          return <path pathLength={1} key={i} d="M200 30v18" transform={`rotate(${a} 200 200)`} />;
        })}
      </>
      <path pathLength={1} d="M150 200l36 36 66-74" />
    </>
  ),
  pipes: () => (
    <>
      {[
        [70, 3],
        [130, 4],
        [190, 5],
        [250, 4],
        [310, 3],
      ].map(([y, n], k) => (
        <Fragment key={k}>
          {range(n).map((i) => (
            <Fragment key={i}>
              <circle pathLength={1} cx={200 + (i - (n - 1) / 2) * 68} cy={y} r={32} />
              <circle pathLength={1} cx={200 + (i - (n - 1) / 2) * 68} cy={y} r={22} />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </>
  ),
  ship: () => (
    <>
      <>
        <path pathLength={1} d="M30 260h340l-40 80H80zM300 260v-90h40v90M306 190h28" />
        {[0, 1, 2].map((r, k) => (
          <Fragment key={k}>
            {range(4 - r).map((i) => (
              <rect
                pathLength={1}
                key={i}
                x={70 + i * 56 + r * 28}
                y={222 - r * 38}
                width={52}
                height={34}
                rx="2"
              />
            ))}
          </Fragment>
        ))}
      </>
      <path pathLength={1} d="M20 366q22-14 44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0" />
    </>
  ),
  eye: () => (
    <>
      <>
        <>
          <>
            <path pathLength={1} d="M30 200c90-120 250-120 340 0c-90 120-250 120-340 0z" />
            <circle pathLength={1} cx={200} cy={200} r={62} />
          </>
          <circle pathLength={1} cx={200} cy={200} r={24} />
        </>
        {range(12).map((i) => {
          const a = (i * 360) / 12;
          return <path pathLength={1} key={i} d="M200 118v-14" transform={`rotate(${a} 200 200)`} />;
        })}
      </>
      <path pathLength={1} d="M290 290l70 70" />
    </>
  ),
  knot: () => (
    <>
      <path
        pathLength={1}
        d="M200 90c-30-60-120-50-120 20s120 90 120 170M200 90c30-60 120-50 120 20s-120 90-120 170"
      />
      <path
        pathLength={1}
        d="M200 280c-90 40-150-20-120-70s110-20 120 70c90 40 150-20 120-70s-110-20-120 70z"
      />
    </>
  ),
};

export function LineArt({ motif, colour }: { motif: string; colour: string }) {
  const draw = ART[motif] ?? ART.bloom;
  return (
    <svg
      className="dw h-29 w-29 max-w-none justify-self-center overflow-visible"
      viewBox="0 0 400 400"
      style={{ color: colour }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {draw()}
      </g>
    </svg>
  );
}
