/** Abstract diagrams, never client projects. SVG coordinates are local art direction;
 * all ink, surfaces and motion come from the shared Mineral tokens. Server rendered. */
export default function ServiceIllustration({serviceId}:{serviceId:string}) {
  const web=serviceId==="institutional-sites" || serviceId==="landing-pages";
  return <div className={`services-art services-art--${serviceId}`} aria-hidden="true">
    <svg viewBox="0 0 480 260" fill="none" focusable="false">
      <path className="services-art__grid" d="M0 65H480M0 130H480M0 195H480M80 0V260M160 0V260M240 0V260M320 0V260M400 0V260" />
      {web ? <>
        <rect className="services-art__pane" x="62" y="32" width="356" height="196" rx="12" />
        <path className="services-art__line" d="M62 61H418M82 47H86M96 47H100M110 47H114" />
        {serviceId==="institutional-sites" ? <>
          <rect className="services-art__fill" x="86" y="84" width="124" height="8" rx="4" />
          <rect className="services-art__accent" x="86" y="106" width="160" height="14" rx="4" />
          <path className="services-art__line" d="M86 140H220M86 153H196M86 166H207" />
          <rect className="services-art__accent" x="86" y="184" width="62" height="20" rx="6" />
          <path className="services-art__plane" d="M278 92L352 78L380 166L306 180Z" />
          <path className="services-art__plane" d="M262 110L336 96L364 184L290 198Z" />
        </> : <>
          <rect className="services-art__fill" x="178" y="80" width="124" height="7" rx="4" />
          <rect className="services-art__accent" x="135" y="101" width="210" height="14" rx="4" />
          <path className="services-art__line" d="M150 132H330M178 145H302" />
          <rect className="services-art__accent" x="194" y="162" width="92" height="24" rx="6" />
          <path className="services-art__line" d="M104 209H169M207 209H272M310 209H375" />
        </>}
      </> : serviceId==="integration-automation" ? <>
        <path className="services-art__connector" d="M122 70H198Q216 70 216 100V130M122 190H198Q216 190 216 160V130M264 130H328Q352 130 352 100V70M264 130H328Q352 130 352 160V190" />
        {[ [62,44],[62,164],[328,44],[328,164] ].map(([x,y])=><rect key={`${x}-${y}`} className="services-art__pane" x={x} y={y} width="88" height="52" rx="12" />)}
        <circle className="services-art__plane" cx="240" cy="130" r="38" />
        <path className="services-art__accent-line" d="M220 130H260M240 110V150M88 70H124M88 190H124M350 70H394M350 190H394" />
      </> : serviceId==="digital-products" ? <>
        <rect className="services-art__pane" x="78" y="52" width="266" height="166" rx="12" />
        <path className="services-art__line" d="M78 80H344M100 66H122M106 104V194M132 111H248M132 130H210" />
        <rect className="services-art__plane" x="132" y="152" width="82" height="42" rx="6" />
        <rect className="services-art__fill" x="228" y="152" width="82" height="42" rx="6" />
        <rect className="services-art__pane" x="302" y="24" width="94" height="180" rx="18" />
        <path className="services-art__line" d="M330 39H368M320 122H378M320 136H364M320 150H370" />
        <rect className="services-art__plane" x="320" y="60" width="58" height="44" rx="8" />
        <rect className="services-art__accent" x="320" y="166" width="58" height="18" rx="5" />
      </> : serviceId==="systems-modernization" ? <>
        <path className="services-art__connector" d="M76 182H150L208 130H278L340 68H410" />
        {[ [74,146],[202,94],[334,32] ].map(([x,y])=><g key={x}><rect className="services-art__pane" x={x} y={y} width="72" height="64" rx="12" /><path className="services-art__accent-line" d={`M${x+20} ${y+32}H${x+52}M${x+36} ${y+16}V${y+48}`} /></g>)}
        <path className="services-art__line" d="M86 230H398M110 226V234M238 226V234M370 226V234" />
      </> : <>
        <rect className="services-art__pane" x="64" y="40" width="352" height="180" rx="12" />
        <path className="services-art__line" d="M64 70H416M132 70V220M84 55H112M84 96H112M84 118H112M84 140H104" />
        <rect className="services-art__plane" x="152" y="90" width="106" height="46" rx="8" />
        <rect className="services-art__fill" x="272" y="90" width="124" height="46" rx="8" />
        <path className="services-art__connector" d="M160 194L198 174L232 184L278 158L314 169L382 147" />
        <path className="services-art__line" d="M152 202H396" />
      </>}
    </svg>
  </div>;
}
