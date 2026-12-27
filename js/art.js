/* Original hand-built SVG cat illustrations. */
(function () {
  const INK = "#493B3B";
  const PINK = "#F6BFD0";
  const ORANGE = "#FFC99A";
  const CREAM = "#FFEBCB";
  const LAV = "#DCCCF5";
  const BLUE = "#CDE7F5";

  const heart = (x, y, s, fill = "#F28FAD", cls = "") =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0 6C-14-4-10-18 0-10 10-18 14-4 0 6Z" fill="${fill}" stroke="${INK}" stroke-width="${1.6 / s}" stroke-linejoin="round"/></g>`;

  // A sitting cat in a 200x200 box.
  function cat({ fur = ORANGE, extra = "", paw = false, face = "open", tail = true } = {}) {
    const line = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
    const eyes = face === "happy"
      ? `<path d="M70 86q8-10 16 0M114 86q8-10 16 0" fill="none" ${line}/>`
      : `<g class="eyes"><ellipse cx="78" cy="85" rx="6" ry="8" fill="${INK}"/><ellipse cx="122" cy="85" rx="6" ry="8" fill="${INK}"/><circle cx="80" cy="82" r="2.4" fill="#fff"/><circle cx="124" cy="82" r="2.4" fill="#fff"/></g>`;
    return `
      ${tail ? `<path class="tail" d="M140 172c40 4 46-32 30-46" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path class="tail" d="M140 172c40 4 46-32 30-46" fill="none" stroke="${fur}" stroke-width="12" stroke-linecap="round"/>` : ""}
      <g class="breathe">
        <path d="M62 120c-18 22-22 68 4 68h68c26 0 22-46 4-68Z" fill="${fur}" ${line}/>
        <ellipse cx="100" cy="158" rx="24" ry="28" fill="#FFF8F0"/>
        <path d="M48 66 44 20q22 6 36 22M152 66l4-46q-22 6-36 22" fill="${fur}" ${line}/>
        <path d="M52 48l-1-17 15 11M148 48l1-17-15 11" fill="${PINK}"/>
        <ellipse cx="100" cy="86" rx="60" ry="50" fill="${fur}" ${line}/>
        <path d="M92 38v12M100 36v16M108 38v12" stroke="#E9A46D" stroke-width="4" stroke-linecap="round"/>
        ${eyes}
        <ellipse cx="62" cy="102" rx="10" ry="6" fill="#F59CB5" opacity=".65"/>
        <ellipse cx="138" cy="102" rx="10" ry="6" fill="#F59CB5" opacity=".65"/>
        <path d="M96 97h8l-4 4Z" fill="${INK}" ${line}/>
        <path d="M100 101q-2 9-10 6M100 101q2 9 10 6" fill="none" ${line}/>
        <path d="M44 92 24 88M45 102l-19 5M156 92l20-4M155 102l19 5" ${line} stroke-width="2"/>
        <ellipse cx="80" cy="186" rx="14" ry="9" fill="${fur}" ${line}/>
        <ellipse cx="120" cy="186" rx="14" ry="9" fill="${fur}" ${line}/>
        ${paw ? `<g class="wave"><ellipse cx="156" cy="124" rx="13" ry="18" transform="rotate(30 156 124)" fill="${fur}" ${line}/><circle cx="160" cy="117" r="4" fill="${PINK}"/></g>` : ""}
        ${extra}
      </g>`;
  }

  const svg = (viewBox, label, body) =>
    `<svg viewBox="${viewBox}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;

  const envelope = `<g transform="translate(100 146)"><rect x="-30" y="-20" width="60" height="40" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-30-17 0 4l30-21" fill="none" stroke="${INK}" stroke-width="3"/>${heart(0, 8, 0.8)}<ellipse cx="-30" cy="4" rx="10" ry="8" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/><ellipse cx="30" cy="4" rx="10" ry="8" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/></g>`;

  const bow = `<g transform="translate(138 42) rotate(20)" fill="#F28FAD" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M0 0-24-14v28ZM0 0l24-14v28Z"/><circle r="7"/></g>`;

  window.art = {
    heart,
    hero: () => svg("0 0 200 200", "A kitten waving and holding a little envelope", cat({ paw: true, extra: envelope })),

    lookingBack: () => svg("0 0 240 150", "Two little cats walking along a path, one turning to look back",
      `<path d="M0 138q60-14 120-4t120-6" fill="none" stroke="#E8CDB8" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 18"/>
       <g transform="translate(4 30) scale(.55)">${cat({ fur: LAV, paw: true })}</g>
       <g class="turner"><g transform="translate(128 30) scale(.55)">${cat({ fur: ORANGE })}</g></g>
       ${heart(122, 34, 0.9, "#F28FAD", "pop")}`),

    photo: () => svg("0 0 240 150", "A kitten wearing a bow and posing for a photo",
      `<g class="frame"><rect x="58" y="4" width="124" height="142" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="66" y="12" width="108" height="108" rx="4" fill="${BLUE}"/></g>
       <g transform="translate(64 8) scale(.56)">${cat({ fur: CREAM, face: "happy", tail: false, extra: bow })}</g>
       <g transform="translate(198 106)"><rect x="-22" y="-13" width="44" height="30" rx="7" fill="${LAV}" stroke="${INK}" stroke-width="3"/><rect x="-9" y="-20" width="18" height="8" rx="2" fill="${LAV}" stroke="${INK}" stroke-width="3"/><circle cy="2" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/></g>
       <circle class="flash" cx="198" cy="100" r="30" fill="#FFF3B0" opacity="0"/>`),

    phone: () => svg("0 0 240 150", "A kitten searching for a restaurant on a phone map",
      `<g transform="translate(30 8) scale(.7)">${cat({ fur: ORANGE, extra: `<g transform="translate(100 150)"><rect x="-23" y="-30" width="46" height="60" rx="8" fill="${INK}"/><rect x="-18" y="-24" width="36" height="46" rx="3" fill="${BLUE}"/><path d="M-18 6 18-8M-4-24 4 22" stroke="#fff" stroke-width="4"/><ellipse cx="-24" cy="8" rx="9" ry="8" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/><ellipse cx="24" cy="8" rx="9" ry="8" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/></g>` })}</g>
       <g class="pin"><path d="M190 96c-22-24-16-44 0-44s22 20 0 44Z" fill="#F28FAD" stroke="${INK}" stroke-width="3"/><circle cx="190" cy="67" r="6" fill="#fff"/></g>
       <text x="196" y="132" font-size="24">🍜</text><text x="14" y="52" font-size="22">🍰</text>
       ${heart(100, 16, 1, "#F28FAD", "pop")}`),

    letter: () => svg("0 0 200 200", "A small cat holding an envelope", cat({ fur: CREAM, extra: envelope })),

    holding: () => svg("0 0 200 200", "A small cat holding a heart",
      cat({ fur: ORANGE, face: "happy", extra: heart(100, 152, 2.6) })),

    game: (happy) => svg("0 0 200 200", "A curious kitten", cat({ fur: LAV, face: happy ? "happy" : "open", paw: true })),

    hug: () => svg("0 0 200 200", "A fluffy kitten hugging a large pink heart",
      cat({ fur: CREAM, face: "happy", extra: `${heart(100, 158, 5.2, PINK)}<ellipse cx="58" cy="146" rx="15" ry="12" fill="${CREAM}" stroke="${INK}" stroke-width="3.5"/><ellipse cx="142" cy="146" rx="15" ry="12" fill="${CREAM}" stroke="${INK}" stroke-width="3.5"/>` })),

    peek: () => svg("0 0 200 200", "", cat({ fur: LAV }))
  };
})();
