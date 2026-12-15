/* 선 아이콘 (24×24, stroke) */
const ICON = {
 back:'<path d="m15 18-6-6 6-6"/>', next:'<path d="m9 18 6-6-6-6"/>', close:'<path d="M18 6 6 18M6 6l12 12"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', more:'<circle cx="12" cy="5" r=".8"/><circle cx="12" cy="12" r=".8"/><circle cx="12" cy="19" r=".8"/>',
 dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 home:'<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>', plus:'<path d="M12 5v14M5 12h14"/>',
 play:'<path d="m7 4 13 8-13 8z" fill="currentColor"/>', pause:'<path d="M8 5v14M16 5v14"/>',
 star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
 like:'<path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM7 10l4-7a3 3 0 0 1 3 3v3h5a2 2 0 0 1 2 2.3l-1.3 7.5A2 2 0 0 1 17.700 21H7"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.600 10.500 6.800-4M8.600 13.500l6.800 4"/>',
 sound:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>', mute:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
 full:'<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>', undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/>', check:'<path d="m5 12 5 5L20 7"/>',
 folder:'<path d="M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>', folderGo:'<path d="M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M8 14h7M13 11.500l2.500 2.500-2.500 2.500"/>',
 trash:'<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 11v6M14 11v6"/>',
 later:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>', compass:'<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
 flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 2-2 0-5 2-9.500z"/>', film:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v18M16 3v18M3 12h18M3 7.500h5M3 16.500h5M16 7.500h5M16 16.500h5"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>', sliders:'<path d="M3 8h18M3 16h18M9 5v6M15 13v6"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 17v.100"/>', upload:'<path d="M12 15V3M7 8l5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4-4L6 21"/>', chat:'<path d="M21 12a9 8 0 0 1-13 7l-5 2 1.500-4.500A8 8 0 0 1 3 12a9 8 0 0 1 18 0z"/><path d="M8 10.500h8M8 14h5"/>',
 heart:'<path d="M12 20S3 15 3 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.300C21 15 12 20 12 20z"/>', userPlus:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M19 8v6M16 11h6"/>',
 minus:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>', edit:'<path d="m4 20 1-5L16 4l4 4L9 19z"/>',
 tv:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="m8 3 4 4 4-4M9 12v2M15 12v2"/>', spark:'<path d="m11 4 1.800 5.200L18 11l-5.200 1.800L11 18l-1.800-5.200L4 11l5.200-1.800zM19 3v4M17 5h4M19 17v4M17 19h4"/>',
 docu:'<rect x="3" y="5" width="12" height="14" rx="2"/><path d="m15 11 6-4v10l-6-4M7 9h4"/>', clap:'<path d="M3 10h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 10l-.500-3.500L19.500 3l.700 3.300zM8 5.500l3 3.300M13.500 4.300l3 3.300"/>',
 drama:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m10 8 5 2.500-5 2.500zM8 21h8M12 17v4"/>', wand:'<path d="m4 20 10-10 2 2L6 22zM15 3v3M20 5l-2 2M21 11h-3M10 4l1 2"/>',
 ent:'<path d="M10 19s-7-4-7-9a3.800 3.800 0 0 1 7-2 3.800 3.800 0 0 1 7 1M18 12v7M14.500 15.500h7"/>', music:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M9 18V5l12-2v13"/>',
 dance:'<circle cx="15" cy="4" r="1.800"/><path d="m5 10 4-3 4 1 3 4h4M12 9l-3 6 4 2v5M9 15l-5 4"/>', layers:'<path d="m12 3 9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>',
 paint:'<path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.300-2.500-.800-1.300 0-2.500 1.700-2.500h2a4 4 0 0 0 4-4c0-5-4-9-9-9z"/><circle cx="8" cy="10" r=".6"/><circle cx="12" cy="7.500" r=".6"/><circle cx="16" cy="10" r=".6"/>',
 mad:'<rect x="4" y="7" width="16" height="10" rx="1"/><path d="m10 10 4 2-4 2zM5 3.500h14M5 20.500h14"/>', game:'<path d="M7 7h10a5 5 0 0 1 5 5.500c0 4-1 5.500-2.500 5.500-2 0-2.500-3-4.500-3H9c-2 0-2.500 3-4.500 3C3 18 2 16.500 2 12.500A5 5 0 0 1 7 7zM7 10v3M5.500 11.500h3M16 10.500v.100M18 12.500v.100"/>',
 news:'<rect x="3" y="4" width="14" height="16" rx="1"/><path d="M17 9h4v9a2 2 0 0 1-4 0M7 8h6M7 12h6M7 16h4"/>', book:'<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>',
 chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>', car:'<path d="m4 11 2-5h12l2 5M3 11h18v6H3zM6 17v2M18 17v2M7 14h.100M17 14h.100"/>',
 shirt:'<path d="m8 3-6 4 2 4 3-1v11h10V10l3 1 2-4-6-4a4 4 0 0 1-8 0z"/>', house:'<path d="m3 11 9-8 9 8M5 9.500V21h14V9.500M10 21v-6h4v6"/>', mount:'<path d="m2 20 7-11 4 6 2-3 7 8zM17 4.500v.100"/><circle cx="17" cy="5" r="2"/>',
 gym:'<path d="M7 7v10M17 7v10M4 9v6M20 9v6M7 12h10"/>', ball:'<circle cx="12" cy="12" r="9"/><path d="M5 6c5 2 6 8 4 14M19 18c-5-2-6-8-4-14"/>', cut:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 8 20 19M8.500 16 20 5"/>',
 food:'<path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18M19 21v-7h-3V8c0-3 1.500-5 3-5z"/>', clip:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m10 9 5 3-5 3z"/>', plane:'<path d="m21 3-7 18-4-8-8-4zM21 3 10 13"/>'
};
const ic = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;

/* 발견 배너 그림 (피그마 일러스트를 벡터로 옮김) */
const ART = `<svg class="art" viewBox="0 0 650 530" aria-hidden="true"><g stroke="#203450" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">
<rect x="112" y="68" width="430" height="290" rx="52" transform="rotate(10 327 213)" fill="#D9F2FA"/><path d="m178 104 130 22" stroke="#9FDBEC" stroke-width="18"/>
<rect x="52" y="148" width="490" height="340" rx="52" transform="rotate(-9 297 318)" fill="#068FBF"/><rect x="38" y="124" width="490" height="330" rx="52" transform="rotate(-9 283 289)" fill="#0DA9DC"/>
<path d="m80 224 51-8M86 260l24-4"/><path d="m573 26 20 57 49 21-51 20-27 50-18-50-52-30 54-18z" fill="#FF7199"/></g>
<path d="m242 230 130 54-110 92z" fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round"/></svg>`;
