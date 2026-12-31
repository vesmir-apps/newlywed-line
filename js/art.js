/*
 * art.js — the drawings of the app, as SVG text.
 *
 *   journeyScene(language)  big picture of the home page
 *   smallTram()             little tram that marks the next stop on the map
 *
 * The scene is drawn for Arabic: Alexandria on the right, Bratislava on the left,
 * because Arabic is read from right to left. For English it is mirrored, so the
 * tram always travels in the reading direction. The sign with letters is drawn
 * outside the mirrored group, otherwise the letters would come out backwards.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.art = (function () {
  // The drawing measures 900. SIDE is extra landscape at each side: phones cut it off
  // and wide windows show it, so the castles are never cut.
  const SCENE_WIDTH = 900;
  const SIDE = 260;

  // ----- Alexandria: the Qaitbay citadel, palm trees and the sea -----
  const alexandria = `
    <g>
      <path d="M560 262 Q640 246 720 252 T900 244 Q1040 236 1170 262 V330 H560Z" fill="#c9a56a"/>
      <path d="M560 262 Q640 246 720 252 T900 244 Q1040 236 1170 262 V274 Q1040 248 900 256 Q800 256 720 264 T560 272Z" fill="#dfc089"/>
      <rect x="650" y="196" width="230" height="62" fill="#e9cf9c"/>
      <rect x="650" y="196" width="60" height="62" fill="#cfae74"/>
      <path d="M650 196v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h14v9z" fill="#e9cf9c"/>
      <rect x="708" y="122" width="116" height="100" fill="#f4dfb3"/>
      <rect x="708" y="122" width="34" height="100" fill="#d8b97f"/>
      <path d="M708 122v-10h12v10h12v-10h12v10h12v-10h12v10h12v-10h12v10h12v-10h12v10h20z" fill="#f4dfb3"/>
      <g fill="#e9cf9c"><rect x="696" y="112" width="24" height="112" rx="10"/><rect x="812" y="112" width="24" height="112" rx="10"/></g>
      <g fill="#c79f60"><rect x="696" y="112" width="8" height="112" rx="4"/><rect x="812" y="112" width="8" height="112" rx="4"/></g>
      <g fill="#7b5a34"><path d="M754 258v-30a12 12 0 0 1 24 0v30z"/><rect x="752" y="146" width="8" height="16" rx="4"/><rect x="772" y="146" width="8" height="16" rx="4"/><rect x="792" y="146" width="8" height="16" rx="4"/><rect x="762" y="182" width="8" height="14" rx="4"/><rect x="782" y="182" width="8" height="14" rx="4"/></g>
      <path d="M766 112V84" stroke="#7b5a34" stroke-width="3"/><path d="M766 84h-30l8 8-8 8h30z" fill="#d6272f"/>
      <g stroke="#8a6238" stroke-width="7" fill="none" stroke-linecap="round"><path d="M622 270q-4-40 6-74"/><path d="M592 276q4-26-4-52"/></g>
      <g fill="none" stroke="#2f7d5b" stroke-width="7" stroke-linecap="round">
        <path d="M628 196q-20-16-36 0M628 196q-14-26-30-20M628 196q4-26 22-24M628 196q22-12 34 6M628 196q10 6 12 22"/>
        <path d="M588 224q-16-12-28 0M588 224q-8-20-22-16M588 224q6-18 20-14M588 224q16-6 24 8"/>
      </g>
    </g>`;

  // ----- Bratislava: the castle on its hill and the bridge with the round tower -----
  const bratislava = `
    <g>
      <path d="M-270 300V268Q-120 250 -10 226Q60 178 150 172 T330 262 V300Z" fill="#4d9a72"/>
      <path d="M-270 300V284Q-110 280 -10 258Q90 206 200 226 T330 280V300Z" fill="#3a8060"/>
      <rect x="66" y="112" width="150" height="70" fill="#fdf6e4"/>
      <rect x="66" y="112" width="150" height="70" fill="#1c4f9f" opacity=".08"/>
      <path d="M62 114l12-20h134l12 20z" fill="#c4452f"/>
      <g fill="#fdf6e4"><rect x="54" y="92" width="26" height="92"/><rect x="202" y="78" width="30" height="106"/><rect x="100" y="98" width="20" height="50"/><rect x="164" y="98" width="20" height="50"/></g>
      <g fill="#d9d0bd"><rect x="54" y="92" width="8" height="92"/><rect x="202" y="78" width="9" height="106"/></g>
      <g fill="#a93623"><path d="M50 94l17-30 17 30z"/><path d="M197 80l20-36 20 36z"/><path d="M97 100l13-20 13 20z"/><path d="M161 100l13-20 13 20z"/></g>
      <g fill="#6c7f96"><rect x="90" y="130" width="9" height="14"/><rect x="108" y="130" width="9" height="14"/><rect x="126" y="130" width="9" height="14"/><rect x="144" y="130" width="9" height="14"/><rect x="162" y="130" width="9" height="14"/><rect x="180" y="130" width="9" height="14"/><rect x="90" y="156" width="9" height="14"/><rect x="108" y="156" width="9" height="14"/><rect x="162" y="156" width="9" height="14"/><rect x="180" y="156" width="9" height="14"/><rect x="63" y="112" width="8" height="12"/><rect x="213" y="98" width="8" height="12"/></g>
      <path d="M130 184v-18a10 10 0 0 1 20 0v18z" fill="#6c7f96"/>
      <g stroke="#e8eef2" stroke-width="2"><path d="M330 126L250 282M330 126L286 282M330 126L322 282M330 126L470 282M330 126L430 282"/></g>
      <path d="M326 118l-22 172h12l20-150 20 150h12l-22-172z" fill="#b9c6d2"/>
      <path d="M326 118l-22 172h6l24-172z" fill="#8fa1b3"/>
      <ellipse cx="331" cy="112" rx="40" ry="11" fill="#dfe7ee"/><path d="M297 106h68l-10-14h-48z" fill="#f7fafc"/><rect x="304" y="101" width="54" height="6" fill="#4d6a8b"/>
      <rect x="225" y="280" width="260" height="8" fill="#8fa1b3"/>
    </g>`;

  // ----- The tram: cream above, blue below, luggage on the roof -----
  const tramBody = `
    <g class="tram">
      <ellipse cx="452" cy="430" rx="232" ry="9" fill="#0d1b33" opacity=".28"/>
      <!-- luggage -->
      <g>
        <rect x="520" y="214" width="86" height="46" rx="6" fill="#b5532c"/><rect x="520" y="214" width="16" height="46" rx="6" fill="#8d3c1d"/><path d="M548 214v-8h28v8" fill="none" stroke="#5b2814" stroke-width="5"/><path d="M590 214v46" stroke="#f0c987" stroke-width="5"/>
        <rect x="536" y="180" width="60" height="27" rx="5" fill="#2f7d5b"/><rect x="536" y="180" width="12" height="27" rx="5" fill="#1f5a40"/><path d="M572 180v27" stroke="#f0c987" stroke-width="4"/>
        <rect x="440" y="226" width="68" height="34" rx="5" fill="#e0a63a"/><rect x="440" y="226" width="12" height="34" rx="5" fill="#b67f1f"/><path d="M462 226v-7h22v7" fill="none" stroke="#7b5414" stroke-width="4"/>
        <path d="M432 262q90-110 184 0" fill="none" stroke="#6a4a2a" stroke-width="3"/>
      </g>
      <!-- current collector -->
      <path d="M352 260l-34-30 34-28" fill="none" stroke="#33445c" stroke-width="5" stroke-linejoin="round"/><path d="M330 201h46" stroke="#33445c" stroke-width="5" stroke-linecap="round"/>
      <rect x="244" y="256" width="416" height="16" rx="8" fill="#e6d6ac"/>
      <!-- body -->
      <path d="M236 292q4-24 30-24h372q26 0 30 24v106q0 10-10 10H246q-10 0-10-10z" fill="#fff3d1"/>
      <path d="M234 344h436v54q0 10-10 10H244q-10 0-10-10z" fill="#1c4f9f"/>
      <path d="M234 388h436v10q0 10-10 10H244q-10 0-10-10z" fill="#133a78"/>
      <rect x="234" y="340" width="436" height="6" fill="#f6c445"/>
      <!-- windows -->
      <g fill="#bfe3ea"><path d="M246 334v-34q0-12 12-12h32v46z"/><rect x="348" y="288" width="60" height="46" rx="5"/><rect x="418" y="288" width="60" height="46" rx="5"/><rect x="488" y="288" width="60" height="46" rx="5"/><path d="M614 288h32q12 0 12 12v34h-44z"/></g>
      <g fill="#fff" opacity=".5"><path d="M258 334l20-46h10l-20 46z"/><path d="M360 334l20-46h8l-20 46z"/><path d="M500 334l20-46h8l-20 46z"/><path d="M628 334l18-44 6 4-16 40z"/></g>
      <!-- two glasses of tea in the middle window -->
      <g>
        <path d="M428 312h14l-2 20h-10z" fill="#a8431c"/><path d="M454 312h14l-2 20h-10z" fill="#a8431c"/>
        <path d="M427 306h16l-3 27h-10zM453 306h16l-3 27h-10z" fill="none" stroke="#fff" stroke-width="2"/>
        <g class="steam" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M435 303q-4-5 0-9t0-6"/><path d="M461 303q-4-5 0-9t0-6"/></g>
      </g>
      <!-- doors -->
      <g><rect x="298" y="284" width="42" height="116" rx="4" fill="#133a78"/><rect x="302" y="290" width="16" height="66" rx="3" fill="#bfe3ea"/><rect x="321" y="290" width="16" height="66" rx="3" fill="#bfe3ea"/></g>
      <g><rect x="558" y="284" width="46" height="116" rx="4" fill="#133a78"/><rect x="562" y="290" width="18" height="66" rx="3" fill="#bfe3ea"/><rect x="583" y="290" width="18" height="66" rx="3" fill="#bfe3ea"/></g>
      <circle cx="248" cy="368" r="9" fill="#ffe9a8" stroke="#f6c445" stroke-width="3"/>
      <!-- wheels -->
      <g fill="#26364d"><circle cx="300" cy="414" r="16"/><circle cx="346" cy="414" r="16"/><circle cx="556" cy="414" r="16"/><circle cx="602" cy="414" r="16"/></g>
      <g fill="#9fb0c3"><circle cx="300" cy="414" r="6"/><circle cx="346" cy="414" r="6"/><circle cx="556" cy="414" r="6"/><circle cx="602" cy="414" r="6"/></g>
      <!-- tin cans tied behind, as on a wedding car -->
      <g class="cans"><path d="M668 398q30 10 44 22M668 398q44 0 76 20" fill="none" stroke="#6a4a2a" stroke-width="2.5"/>
        <rect x="704" y="412" width="24" height="16" rx="3" fill="#d6272f"/><rect x="710" y="412" width="8" height="16" fill="#fff3d1"/>
        <rect x="738" y="409" width="24" height="16" rx="3" fill="#2f7d5b"/><rect x="744" y="409" width="8" height="16" fill="#fff3d1"/></g>
    </g>`;

  function journeyScene(language, altText, signText) {
    const mirror = language === 'ar' ? '' : `transform="translate(${SCENE_WIDTH} 0) scale(-1 1)"`;
    // The middle of the sign, on the blue part below the windows; mirrored in English.
    const signCenter = language === 'ar' ? 413 : SCENE_WIDTH - 413;
    return `
    <svg class="scene" viewBox="-${SIDE} 0 ${SCENE_WIDTH + 2 * SIDE} 460" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${altText}">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--sky-top)"/><stop offset="1" stop-color="var(--sky-low)"/></linearGradient>
        <linearGradient id="water" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5fbac4"/><stop offset="1" stop-color="#2b8aa3"/></linearGradient>
      </defs>
      <rect x="-${SIDE}" width="${SCENE_WIDTH + 2 * SIDE}" height="460" fill="url(#sky)"/>
      <g ${mirror}>
        <circle cx="520" cy="96" r="38" fill="var(--sun)"/>
        <g fill="#fff" opacity=".75"><path d="M392 78q6-20 26-14 14-16 30 0 20-2 20 14z"/><path d="M238 54q4-14 20-10 10-12 22 0 14-2 14 10z"/></g>
        ${bratislava}
        <rect x="-${SIDE}" y="280" width="${SCENE_WIDTH + 2 * SIDE}" height="110" fill="url(#water)"/>
        ${alexandria}
        <g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"><path d="M690 306q12-8 24 0t24 0"/><path d="M790 322q12-8 24 0t24 0"/><path d="M80 312q12-8 24 0t24 0"/><path d="M170 334q12-8 24 0t24 0"/></g>
        <g><path d="M820 300h54l-10 14h-34z" fill="#d6272f"/><path d="M846 298v-46l26 40z" fill="#fff3d1"/></g>
        <!-- quay, rails and overhead wire -->
        <rect x="-${SIDE}" y="372" width="${SCENE_WIDTH + 2 * SIDE}" height="100" fill="#e2cb98"/>
        <rect x="-${SIDE}" y="372" width="${SCENE_WIDTH + 2 * SIDE}" height="10" fill="#fff3d1"/>
        <path d="M-${SIDE} 432H${SCENE_WIDTH + SIDE}" stroke="#6b5a3e" stroke-width="7"/><path d="M-${SIDE} 448H${SCENE_WIDTH + SIDE}" stroke="#b79d68" stroke-width="5"/>
        <path d="M-${SIDE} 200H${SCENE_WIDTH + SIDE}" stroke="#33445c" stroke-width="2.5"/>
        ${tramBody}
      </g>
      <g class="tram">
        <rect x="${signCenter - 66}" y="352" width="132" height="32" rx="6" fill="#fff3d1"/>
        <text x="${signCenter}" y="375" text-anchor="middle" font-size="${language === 'ar' ? 22 : 15}" fill="#133a78" font-family="Lalezar, sans-serif">${signText}</text></g>
    </svg>`;
  }

  function smallTram() {
    return `<svg class="small-tram" viewBox="0 0 48 40" aria-hidden="true">
      <path d="M24 6V1M14 1h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M8 12q1-6 7-6h18q6 0 7 6l2 20q0 3-3 3H9q-3 0-3-3z" fill="#fff3d1"/>
      <path d="M7 22h34l1 10q0 3-3 3H9q-3 0-3-3z" fill="#1c4f9f"/>
      <path d="M12 11h11v9H11zM25 11h11l1 9H25z" fill="#7cc3d0"/>
      <circle cx="13" cy="28" r="2.5" fill="#ffe9a8"/><circle cx="35" cy="28" r="2.5" fill="#ffe9a8"/>
    </svg>`;
  }

  return { journeyScene, smallTram };
})();
