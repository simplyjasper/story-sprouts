/* Story Sprouts · original illustrations. © 2026 Jasper Ang */
const K='stroke="#2f1845" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const sky=(a,b)=>`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="250" fill="url(#sk)"/>`;
const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="22" fill="#ffd23f" ${K}/>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" ${K}><path d="M0 20a14 14 0 0 1 14-14 20 20 0 0 1 36-2 14 14 0 0 1 20 16z"/></g>`;
const hill=(c,y=170)=>`<path d="M-10 ${y}Q100 ${y-30} 210 ${y}T410 ${y-10}V260H-10z" fill="${c}" ${K}/>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="50" fill="#a0723f" ${K}/><circle cx="0" cy="-12" r="34" fill="#5cb85c" ${K}/><circle cx="-20" cy="2" r="18" fill="#6ccb5f" ${K}/><circle cx="22" cy="0" r="20" fill="#6ccb5f" ${K}/></g>`;
const eye=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#2f1845"/><circle cx="${x+1.5}" cy="${y-1.5}" r="1.5" fill="#fff"/>`;
const smile=(x,y,w=10)=>`<path d="M${x-w/2} ${y}q${w/2} ${w*.6} ${w} 0" fill="none" ${K}/>`;
const SCENES={
pig:`${sky('#bfe7ff','#e8f7ff')}${sun(340,45)}${cloud(40,30)}${hill('#8fd16a',175)}
<ellipse cx="200" cy="205" rx="130" ry="28" fill="#8a5a33" ${K}/><ellipse cx="160" cy="200" rx="30" ry="6" fill="#a06b3c"/>
<g><path d="M268 168q22-8 14-22q-6-8 4-12" fill="none" ${K}/><ellipse cx="215" cy="170" rx="62" ry="40" fill="#ffb3c7" ${K}/>
<rect x="175" y="195" width="16" height="22" rx="6" fill="#ffb3c7" ${K}/><rect x="240" y="195" width="16" height="22" rx="6" fill="#ffb3c7" ${K}/>
<circle cx="150" cy="150" r="36" fill="#ffb3c7" ${K}/><path d="M125 122l-8-22 24 10zM172 118l14-18 2 26z" fill="#ff8fb1" ${K}/>
<ellipse cx="132" cy="160" rx="14" ry="11" fill="#ff8fb1" ${K}/><circle cx="127" cy="160" r="2.6" fill="#2f1845"/><circle cx="137" cy="160" r="2.6" fill="#2f1845"/>
${eye(146,140)}${eye(166,142)}${smile(158,172,12)}
<circle cx="200" cy="185" r="7" fill="#8a5a33"/><circle cx="240" cy="160" r="5" fill="#8a5a33"/><circle cx="180" cy="200" r="9" fill="#8a5a33"/></g>
<g fill="#8a5a33"><circle cx="95" cy="178" r="5"/><circle cx="300" cy="182" r="6"/><circle cx="315" cy="170" r="3.5"/></g>`,
hen:`${sky('#ffe9b3','#fff6dc')}${sun(60,45)}${cloud(260,30,.9)}${hill('#9bd772',180)}
<ellipse cx="250" cy="208" rx="80" ry="22" fill="#c98b4a" ${K}/><path d="M178 205l20-8M200 212l24-10M240 214l28-8M280 210l26-10" ${K} fill="none"/>
${[205,228,252,276,298].map((x,i)=>`<ellipse cx="${x}" cy="${196-(i%2)*4}" rx="11" ry="14" fill="#fffaf0" ${K}/>`).join('')}
<g><ellipse cx="120" cy="160" rx="55" ry="42" fill="#e63946" ${K}/><path d="M68 150q-24-22-8-40q6 18 22 24z" fill="#c1121f" ${K}/>
<path d="M110 150q20 22 44 6" fill="#c1121f" ${K}/><circle cx="165" cy="118" r="26" fill="#e63946" ${K}/>
<path d="M150 94q4-14 12-4q4-12 12 0q8-6 8 8" fill="#ff5d8f" ${K}/><path d="M188 116l18 6-18 6z" fill="#ff9f1c" ${K}/><path d="M178 132q6 10 0 16q-6-6 0-16z" fill="#ff5d8f" ${K}/>
${eye(170,113)}<path d="M100 200v16M140 200v16M92 216h16M132 216h16" ${K} fill="none"/></g>
<g transform="translate(330 150)"><path d="M-18 20q0 22 18 22t18-22l-6-6-6 6-6-6-6 6-6-6z" fill="#fffaf0" ${K}/><circle cx="0" cy="0" r="16" fill="#ffe14d" ${K}/>${eye(-5,-3)}${eye(6,-3)}<path d="M-2 4l4 4 4-4z" fill="#ff9f1c" ${K}/></g>`,
van:`${sky('#cdeefe','#eefaff')}${sun(345,42)}${cloud(30,25)}${cloud(200,40,.7)}
<path d="M-10 150Q120 70 260 120T410 100V260H-10z" fill="#9bd772" ${K}/><path d="M-10 205Q150 170 410 150V200Q180 220 -10 250z" fill="#8d8d99" ${K}/>
<path d="M30 230Q160 205 380 180" stroke="#fff" stroke-width="4" stroke-dasharray="16 14" fill="none"/>
<g transform="translate(120 112) rotate(-7)"><path d="M0 70V20q0-14 14-14h120q20 0 32 24l14 20q6 8 6 20v0z" fill="#e2c08d" ${K}/>
<path d="M108 14h26q12 0 20 18l6 14h-52z" fill="#bfe7ff" ${K}/><rect x="16" y="16" width="38" height="28" rx="5" fill="#bfe7ff" ${K}/><rect x="62" y="16" width="38" height="28" rx="5" fill="#bfe7ff" ${K}/>
<g transform="translate(82 36)"><path d="M-12 8v-16l6 6h12l6-6v16z" fill="#ff9f1c" ${K}/>${eye(-5,1)}${eye(5,1)}</g>
<circle cx="40" cy="72" r="16" fill="#2f1845"/><circle cx="40" cy="72" r="6" fill="#ccc"/><circle cx="148" cy="72" r="16" fill="#2f1845"/><circle cx="148" cy="72" r="6" fill="#ccc"/>
<circle cx="180" cy="54" r="5" fill="#ffd23f" ${K}/></g>
<g transform="translate(70 185)">${''}</g>`,
cat:`<rect width="400" height="250" fill="#ffe3ec"/><rect y="0" width="400" height="20" fill="#ffd0de"/>${[30,110,190,270,350].map(x=>`<circle cx="${x}" cy="70" r="5" fill="#ffc2d4"/>`).join('')}
<rect x="270" y="30" width="90" height="70" rx="6" fill="#bfe7ff" ${K}/><path d="M315 30v70M270 65h90" ${K}/>
<path d="M0 170H400V250H0z" fill="#d9a66b" ${K}/><path d="M0 200H400M0 230H400" stroke="#c48d52" stroke-width="2"/>
<rect x="40" y="175" width="150" height="34" rx="6" fill="#4cc9f0" ${K}/><path d="M60 175v34M85 175v34M110 175v34M135 175v34M160 175v34" stroke="#fff" stroke-width="5"/>
<ellipse cx="300" cy="210" rx="78" ry="22" fill="#8b5cf6" ${K}/><ellipse cx="300" cy="210" rx="56" ry="14" fill="none" stroke="#c4b5fd" stroke-width="4"/>
<g transform="translate(300 205)"><ellipse rx="11" ry="8" fill="#e63946" ${K}/><path d="M0 -8v16" ${K}/><circle cx="-4" cy="-2" r="2" fill="#2f1845"/><circle cx="4" cy="3" r="2" fill="#2f1845"/><circle cx="12" cy="-2" r="4" fill="#2f1845"/></g>
<g><path d="M150 178q40 0 30-34" fill="none" stroke="#2f1845" stroke-width="12" stroke-linecap="round"/><path d="M150 178q40 0 30-34" fill="none" stroke="#ff9f1c" stroke-width="6" stroke-linecap="round"/>
<path d="M80 180q-6-60 35-70q41 10 35 70z" fill="#ff9f1c" ${K}/><circle cx="115" cy="100" r="30" fill="#ff9f1c" ${K}/><path d="M91 86l-4-28 22 16zM139 86l4-28-22 16z" fill="#ff9f1c" ${K}/>
${eye(104,98)}${eye(126,98)}<path d="M112 108l3 3 3-3z" fill="#ff5d8f"/><path d="M108 112q3 4 7 0q4 4 7 0" fill="none" stroke="#2f1845" stroke-width="2"/><path d="M95 108h-16M95 113h-14M135 108h16M135 113h14" stroke="#2f1845" stroke-width="1.5"/>
<path d="M100 140q15 6 30 0" fill="none" stroke="#e08a12" stroke-width="3"/></g>`,
frog:`${sky('#bfe7ff','#e6f6ff')}${sun(330,50)}${cloud(50,30)}<path d="M-10 140H410V260H-10z" fill="#8fd16a" ${K}/>
<ellipse cx="200" cy="200" rx="190" ry="45" fill="#4cc9f0" ${K}/><ellipse cx="80" cy="215" rx="22" ry="8" fill="#5cb85c" ${K}/><ellipse cx="320" cy="222" rx="26" ry="9" fill="#5cb85c" ${K}/>
<path d="M60 205q30-8 60 0M260 225q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
<rect x="130" y="168" width="150" height="34" rx="17" fill="#a0723f" ${K}/><ellipse cx="280" cy="185" rx="10" ry="17" fill="#d9a66b" ${K}/><path d="M150 180h40M200 192h50" stroke="#7a5230" stroke-width="3"/>
<g><ellipse cx="205" cy="150" rx="40" ry="26" fill="#3fbf5f" ${K}/><path d="M168 165q-14 6-4 10h20M242 165q14 6 4 10h-20" fill="#3fbf5f" ${K}/>
<circle cx="188" cy="124" r="13" fill="#3fbf5f" ${K}/><circle cx="222" cy="124" r="13" fill="#3fbf5f" ${K}/><circle cx="188" cy="124" r="7" fill="#fff"/><circle cx="222" cy="124" r="7" fill="#fff"/>${eye(189,125)}${eye(223,125)}
<path d="M185 150q20 14 40 0" fill="none" ${K}/><circle cx="178" cy="146" r="5" fill="#ff8fb1" opacity=".7"/><circle cx="232" cy="146" r="5" fill="#ff8fb1" opacity=".7"/></g>
<path d="M330 120l6-6M340 132l9-3" ${K}/>`,
bird:`${sky('#bfe7ff','#eaf8ff')}${sun(70,45)}${cloud(250,22)}${hill('#8fd16a',200)}
<rect x="140" y="110" width="26" height="110" fill="#a0723f" ${K}/><path d="M166 140q40-6 70-30" fill="none" stroke="#2f1845" stroke-width="12" stroke-linecap="round"/><path d="M166 140q40-6 70-30" fill="none" stroke="#a0723f" stroke-width="6" stroke-linecap="round"/>
<circle cx="150" cy="80" r="58" fill="#5cb85c" ${K}/><circle cx="105" cy="105" r="30" fill="#6ccb5f" ${K}/><circle cx="196" cy="98" r="30" fill="#6ccb5f" ${K}/>
<g transform="translate(240 98)"><ellipse rx="26" ry="20" fill="#4cc9f0" ${K}/><path d="M-8 -2q-10 16 10 14z" fill="#2fa8d5" ${K}/><path d="M-24 4l-18 -6 4 14z" fill="#2fa8d5" ${K}/>
<circle cx="18" cy="-16" r="15" fill="#4cc9f0" ${K}/>${eye(22,-18)}<path d="M32 -16l12 4-12 4z" fill="#ff9f1c" ${K}/><path d="M-4 20v8M8 20v8" ${K}/></g>
<g fill="#8b5cf6"><path d="M300 60v-24l14 -4v22" fill="none" ${K}/><circle cx="296" cy="60" r="6"/><circle cx="310" cy="56" r="6"/><path d="M335 95v-22" ${K}/><circle cx="331" cy="96" r="6"/></g>`,
fish:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd8ff"/><stop offset="1" stop-color="#1f7fc2"/></linearGradient></defs><rect width="400" height="250" fill="url(#sk)"/>
<path d="M0 230Q100 215 200 228T400 222V250H0z" fill="#f3d8a2" ${K}/>
${[[40,230],[70,232],[330,226],[360,228]].map(([x,y])=>`<path d="M${x} ${y}q-14-40 6-70q-16 30 8 70" fill="#3fbf5f" ${K}/>`).join('')}
${[[300,60,8],[312,40,5],[290,30,4],[120,70,6],[132,50,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="2"/>`).join('')}
<g transform="translate(200 140)"><path d="M40 0l34-24v48z" fill="#ff5d8f" ${K}/><ellipse rx="52" ry="34" fill="#e63946" ${K}/><path d="M-6 -30q14 -22 30 -4" fill="#ff5d8f" ${K}/>
<path d="M10 -26q8 26 0 52" fill="none" stroke="#c1121f" stroke-width="3"/>${eye(-28,-6)}<circle cx="-28" cy="-6" r="9" fill="none" stroke="#2f1845" stroke-width="2"/><path d="M-46 10q6 4 10 -2" fill="none" ${K}/></g>
<g transform="translate(330 120) scale(.45)" opacity=".75"><path d="M40 0l34-24v48z" fill="#ff5d8f" ${K}/><ellipse rx="52" ry="34" fill="#e63946" ${K}/></g>`,
elephant:`${sky('#ffe0a3','#fff3d6')}${sun(320,50)}<path d="M-10 150H410V260H-10z" fill="#e8c27a" ${K}/>
<ellipse cx="300" cy="215" rx="90" ry="22" fill="#4cc9f0" ${K}/><path d="M250 215q25-6 50 0" stroke="#fff" stroke-width="3" fill="none"/>
${tree(40,110,.8)}
<g><ellipse cx="150" cy="160" rx="75" ry="52" fill="#a7a9c0" ${K}/><rect x="95" y="190" width="24" height="36" rx="8" fill="#a7a9c0" ${K}/><rect x="175" y="190" width="24" height="36" rx="8" fill="#a7a9c0" ${K}/>
<path d="M76 150q-14 6-10 22" fill="none" ${K}/><circle cx="215" cy="130" r="42" fill="#a7a9c0" ${K}/><path d="M188 108q-36-10-40 30q8 26 40 14z" fill="#c4c6d9" ${K}/>
<path d="M245 140q30 10 36 40q4 22 18 30" fill="none" stroke="#2f1845" stroke-width="22" stroke-linecap="round"/><path d="M245 140q30 10 36 40q4 22 18 30" fill="none" stroke="#a7a9c0" stroke-width="15" stroke-linecap="round"/>
${eye(228,120)}<path d="M240 158l14 6" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/><circle cx="216" cy="140" r="6" fill="#ff8fb1" opacity=".7"/></g>
<g fill="#4cc9f0" ${K}><path d="M300 202q-6-12 0-18q6 6 0 18z"/><path d="M318 200q-6-10 0-15q6 5 0 15z"/></g>`,
moon:`<rect width="400" height="250" fill="#1f1a4d"/>${[[30,30],[90,70],[150,25],[220,60],[60,120],[260,30],[370,110],[340,40],[200,110],[120,150]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?2:3}" fill="#ffe680"/>`).join('')}
<circle cx="300" cy="80" r="48" fill="#fff3b0" ${K}/><circle cx="285" cy="70" r="8" fill="#f0e090"/><circle cx="315" cy="95" r="6" fill="#f0e090"/><circle cx="310" cy="60" r="4" fill="#f0e090"/>
${hill('#3d6b4f',190)}
<g transform="translate(130 160)"><ellipse cx="0" cy="22" rx="30" ry="26" fill="#fff" ${K}/><path d="M-12 -40q-10-34 4-36q10 6 4 40zM8 -38q6-34 20-30q6 10-10 36z" fill="#fff" ${K}/>
<path d="M-6 -40q-4-20 2-26M14 -38q4-18 10-22" stroke="#ffb3c7" stroke-width="5" stroke-linecap="round"/><circle cx="4" cy="-14" r="24" fill="#fff" ${K}/>
${eye(8,-20)}${eye(20,-18)}<circle cx="16" cy="-8" r="3" fill="#ff8fb1"/><circle cx="-2" cy="-6" r="5" fill="#ffb3c7" opacity=".8"/><circle cx="32" cy="34" r="8" fill="#fff" ${K}/></g>
<path d="M175 120q20-14 40-10" stroke="#ffe680" stroke-width="2" stroke-dasharray="4 6" fill="none"/>`,
rain:`${sky('#cfe8f7','#eef7ff')}
<path d="M40 210A160 160 0 0 1 360 210" fill="none" stroke="#ff5d8f" stroke-width="10"/><path d="M50 210A150 150 0 0 1 350 210" fill="none" stroke="#ff9f1c" stroke-width="10"/><path d="M60 210A140 140 0 0 1 340 210" fill="none" stroke="#ffd23f" stroke-width="10"/><path d="M70 210A130 130 0 0 1 330 210" fill="none" stroke="#3fbf5f" stroke-width="10"/><path d="M80 210A120 120 0 0 1 320 210" fill="none" stroke="#4cc9f0" stroke-width="10"/><path d="M90 210A110 110 0 0 1 310 210" fill="none" stroke="#8b5cf6" stroke-width="10"/>
${cloud(20,20,1.3)}${cloud(300,30,1)}${[[40,70],[70,90],[100,75],[320,80],[350,100]].map(([x,y])=>`<path d="M${x} ${y}l-4 12" stroke="#4c9fe0" stroke-width="3" stroke-linecap="round"/>`).join('')}
<path d="M-10 205H410V260H-10z" fill="#8fd16a" ${K}/><ellipse cx="300" cy="225" rx="40" ry="8" fill="#9fd3f5" ${K}/>
<g transform="translate(150 150)"><path d="M0 -10v58" ${K}/><path d="M-42 -10a42 34 0 0 1 84 0q-10-8-21 0q-10-8-21 0q-11-8-21 0q-11-8-21 0z" fill="#e63946" ${K}/>
<circle cx="0" cy="20" r="16" fill="#ffd9b8" ${K}/><path d="M-16 14q4-16 16-14q14-2 16 14q-8-6-16-4q-8-2-16 4z" fill="#2f1845"/>${eye(-5,22)}${eye(6,22)}${smile(1,28,8)}
<path d="M-14 36h28l6 30h-40z" fill="#ffd23f" ${K}/><path d="M-6 66v10M6 66v10" ${K}/></g>
<g transform="translate(230 140)"><path d="M0 -10v66" ${K}/><path d="M-46 -10a46 36 0 0 1 92 0q-11-8-23 0q-11-8-23 0q-12-8-23 0q-12-8-23 0z" fill="#4cc9f0" ${K}/>
<circle cx="0" cy="22" r="18" fill="#ffd9b8" ${K}/><path d="M-20 26q-4-26 20-24q24-2 20 24q-6-12-20-12q-14 0-20 12z" fill="#7a3e2e"/>${eye(-6,24)}${eye(6,24)}${smile(0,31,9)}
<path d="M-16 40h32l10 42h-52z" fill="#ff8fb1" ${K}/><path d="M-6 82v6M6 82v6" ${K}/></g>`
};
Object.assign(SCENES,{
dog:`${sky('#bfe7ff','#eaf8ff')}${sun(60,45)}${cloud(250,25)}${hill('#8fd16a',165)}${tree(350,105,.8)}
<circle cx="290" cy="190" r="20" fill="#e63946" ${K}/><path d="M276 180q14 8 28 0" stroke="#fff" stroke-width="4" fill="none"/>
<g><path d="M110 170q-30-20-20-50" fill="none" stroke="#2f1845" stroke-width="12" stroke-linecap="round"/><path d="M110 170q-30-20-20-50" fill="none" stroke="#c98b4a" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="160" cy="175" rx="58" ry="32" fill="#c98b4a" ${K}/><rect x="120" y="190" width="16" height="30" rx="7" fill="#c98b4a" ${K}/><rect x="180" y="190" width="16" height="30" rx="7" fill="#c98b4a" ${K}/>
<circle cx="220" cy="140" r="32" fill="#c98b4a" ${K}/><ellipse cx="243" cy="152" rx="18" ry="13" fill="#f2d2a9" ${K}/><ellipse cx="256" cy="146" rx="7" ry="5" fill="#2f1845"/>
<path d="M196 120q-20 10-14 44q14-4 18-30z" fill="#7a5230" ${K}/>${eye(222,132)}${eye(238,134)}<path d="M240 160q4 12 12 8" fill="#ff5d8f" ${K}/>
<path d="M140 165h40" stroke="#e63946" stroke-width="6"/><circle cx="196" cy="168" r="5" fill="#ffd23f" ${K}/></g>`,
bus:`${sky('#cdeefe','#eefaff')}${sun(340,45)}${cloud(40,30)}<path d="M-10 160H410V260H-10z" fill="#9bd772" ${K}/><path d="M-10 200H410V240H-10z" fill="#8d8d99" ${K}/><path d="M10 220h40M90 220h40M170 220h40M250 220h40M330 220h40" stroke="#fff" stroke-width="4"/>
<g transform="translate(70 105)"><rect x="0" y="0" width="260" height="100" rx="18" fill="#e63946" ${K}/><rect x="0" y="62" width="260" height="10" fill="#c1121f"/>
${[18,78,138].map(x=>`<rect x="${x}" y="14" width="48" height="36" rx="6" fill="#bfe7ff" ${K}/>`).join('')}<rect x="200" y="14" width="44" height="70" rx="6" fill="#bfe7ff" ${K}/>
<g transform="translate(42 38)"><circle r="13" fill="#ffd9b8" ${K}/><path d="M-13 -4q2-12 13-12t13 12q-6-6-13-4q-7-2-13 4z" fill="#2f1845"/>${eye(-4,0)}${eye(5,0)}${smile(0,6,8)}</g>
<g transform="translate(102 38)"><circle r="13" fill="#f0c49a" ${K}/><path d="M-15 2q-2-18 15-18t15 18q-4-10-15-10t-15 10z" fill="#7a3e2e"/>${eye(-4,0)}${eye(5,0)}${smile(0,6,8)}</g>
<circle cx="60" cy="100" r="20" fill="#2f1845"/><circle cx="60" cy="100" r="8" fill="#ccc"/><circle cx="205" cy="100" r="20" fill="#2f1845"/><circle cx="205" cy="100" r="8" fill="#ccc"/><circle cx="252" cy="78" r="6" fill="#ffd23f" ${K}/></g>`,
fox:`${sky('#ffe0b8','#fff4e0')}${sun(330,48)}${cloud(40,28,.9)}${hill('#9bd772',175)}
<rect x="110" y="190" width="190" height="34" rx="17" fill="#a0723f" ${K}/><ellipse cx="300" cy="207" rx="10" ry="17" fill="#d9a66b" ${K}/>
<g><path d="M150 120h110v72H150z" fill="#d9a66b" ${K}/><path d="M150 120l-20-20h110l20 20" fill="#e8bf86" ${K}/>
<path d="M170 128q-10-40 30-48q40 8 30 48z" fill="#ff7b2e" ${K}/><path d="M178 88l-6-26 20 16zM222 88l6-26-20 16z" fill="#ff7b2e" ${K}/>
<path d="M186 112q14 16 28 0q-6 14-14 14t-14-14z" fill="#fff" ${K}/><circle cx="200" cy="114" r="4" fill="#2f1845"/>${eye(190,100)}${eye(210,100)}
<path d="M164 160h82M164 176h82" stroke="#b98a52" stroke-width="3"/></g>
<path d="M120 90l-8-10M280 90l8-10M200 56v-12" ${K}/>`,
hat:`${sky('#d6f0ff','#f2faff')}${cloud(250,30)}${cloud(30,50,.7)}${hill('#8fd16a',185)}
<path d="M10 70q40-10 70 0M20 90q40-10 80 0M300 120q40-10 80 0" stroke="#9fc6e0" stroke-width="4" fill="none" stroke-linecap="round"/>
<g transform="translate(270 70) rotate(15)"><ellipse rx="46" ry="12" fill="#ff8fb1" ${K}/><path d="M-26 -2q0-34 26-34t26 34z" fill="#ff8fb1" ${K}/><path d="M-26 -8h52" stroke="#8b5cf6" stroke-width="6"/></g>
<g transform="translate(140 130)"><path d="M-22 40h44l12 54h-68z" fill="#4cc9f0" ${K}/><path d="M-22 50l-26 -26M22 50l30 -30" ${K} fill="none"/>
<circle cx="0" cy="18" r="24" fill="#ffd9b8" ${K}/><path d="M-26 14q0-30 26-30t26 30q-10-12-26-12t-26 12z" fill="#2f1845"/><path d="M-24 14q-12 22-2 34M24 14q12 22 2 34" stroke="#2f1845" stroke-width="7" fill="none" stroke-linecap="round"/>
${eye(-8,20)}${eye(8,20)}<ellipse cx="0" cy="32" rx="5" ry="6" fill="#2f1845"/><path d="M-12 94v12M10 94v12" ${K}/></g>`,
duck:`${sky('#bfe7ff','#e6f6ff')}${sun(60,45)}${cloud(260,25)}<path d="M-10 130H410V260H-10z" fill="#8fd16a" ${K}/>
<ellipse cx="200" cy="200" rx="195" ry="52" fill="#4cc9f0" ${K}/><path d="M50 200q30-8 60 0M280 220q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
<g transform="translate(300 205)"><path d="M22 0l16-10v20z" fill="#ff9f1c" ${K}/><ellipse rx="24" ry="13" fill="#ff9f1c" ${K}/>${eye(-12,-2)}</g>
<g><path d="M120 176q-6 30 40 30h60q36 0 30-36" fill="#ffd23f" ${K}/><path d="M130 178q20-34 70-20q30 8 50 12q-30 30-120 8z" fill="#ffd23f" ${K}/>
<path d="M150 170q30 14 56 0" fill="#f5c518" ${K}/><circle cx="235" cy="128" r="26" fill="#ffd23f" ${K}/><path d="M258 128l24 2-22 10z" fill="#ff7b2e" ${K}/>${eye(240,122)}<circle cx="230" cy="138" r="5" fill="#ff8fb1" opacity=".7"/></g>
<path d="M300 90q8-8 0-16M318 96q12-12 0-26" ${K} fill="none"/>`,
kitten:`<rect width="400" height="250" fill="#e9e3ff"/><rect x="270" y="30" width="96" height="76" rx="6" fill="#1f1a4d" ${K}/><path d="M318 30v76M270 68h96" ${K}/><circle cx="340" cy="52" r="10" fill="#fff3b0"/><circle cx="290" cy="90" r="2" fill="#ffe680"/>
<path d="M0 195H400V250H0z" fill="#c9a27a" ${K}/>
<g><rect x="40" y="130" width="230" height="56" rx="10" fill="#8b5cf6" ${K}/><rect x="40" y="110" width="22" height="90" rx="6" fill="#a0723f" ${K}/><rect x="262" y="140" width="18" height="60" rx="6" fill="#a0723f" ${K}/>
<rect x="66" y="112" width="60" height="26" rx="12" fill="#fff" ${K}/><path d="M60 140h210v14H60z" fill="#c4b5fd"/>
<path d="M150 134q-10-40 40-40q48 0 44 40z" fill="#ff9f1c" ${K}/><circle cx="140" cy="118" r="22" fill="#ff9f1c" ${K}/><path d="M124 104l-6-18 16 10zM154 102l8-18 4 20z" fill="#ff9f1c" ${K}/>
<path d="M130 118q5 4 10 0M146 118q5 4 10 0" fill="none" ${K}/><path d="M232 130q24-6 18-26" fill="none" stroke="#2f1845" stroke-width="10" stroke-linecap="round"/><path d="M232 130q24-6 18-26" fill="none" stroke="#ff9f1c" stroke-width="5" stroke-linecap="round"/>
<text x="176" y="80" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="#8b5cf6">z</text><text x="192" y="62" font-family="Fredoka,sans-serif" font-size="28" font-weight="700" fill="#8b5cf6">Z</text></g>
<g transform="translate(330 200)"><path d="M16 0l14-10v20z" fill="#4cc9f0" ${K}/><ellipse rx="20" ry="11" fill="#4cc9f0" ${K}/>${eye(-10,-2)}</g>`,
spring:`${sky('#c7ecff','#f0fbff')}${sun(330,48)}${cloud(40,30)}${hill('#8ee06a',175)}
${tree(60,120,.75)}${[[150,205,'#ff5d8f'],[190,215,'#ffd23f'],[240,200,'#8b5cf6'],[290,212,'#ff9f1c'],[340,205,'#ff5d8f'],[110,220,'#4cc9f0']].map(([x,y,c])=>`<path d="M${x} ${y}v22" stroke="#3a8f2b" stroke-width="3"/><g fill="${c}" ${K}>${[0,72,144,216,288].map(a=>`<circle cx="${x+7*Math.cos(a*Math.PI/180)}" cy="${y+7*Math.sin(a*Math.PI/180)}" r="5"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="4" fill="#ffd23f" stroke="#2f1845" stroke-width="2"/>`).join('')}
${[[200,80,1],[260,110,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 14l-6 18 11-12 11 12-6-18z" fill="#1f3b73" stroke="#2f1845" stroke-width="2"/><path d="M0 0q-30-20-50-10q20 0 30 16zM0 0q30-20 50-10q-20 0-30 16z" fill="#1f3b73" stroke="#2f1845" stroke-width="2"/><ellipse cx="0" cy="4" rx="9" ry="12" fill="#1f3b73" stroke="#2f1845" stroke-width="2"/><ellipse cx="0" cy="9" rx="5" ry="6" fill="#fff"/><circle cx="0" cy="-3" r="3.5" fill="#e63946"/><circle cx="-3" cy="-6" r="1.6" fill="#fff"/></g>`).join('')}`,
family:`<rect width="400" height="250" fill="#fff0d6"/><rect x="40" y="26" width="80" height="60" rx="6" fill="#bfe7ff" ${K}/><path d="M80 26v60M40 56h80" ${K}/>
<path d="M260 30h90v54h-90z" fill="#ffd0de" ${K}/><path d="M290 70q15-30 30 0" fill="#ff5d8f" ${K}/>
${[[95,'#ffd9b8','#2f1845',58,'#4cc9f0'],[165,'#f0c49a','#7a3e2e',54,'#ff8fb1'],[235,'#ffd9b8','#2f1845',46,'#3fbf5f'],[300,'#ffd9b8','#2f1845',40,'#ffd23f']].map(([x,sk,hr,h,sh])=>`<g transform="translate(${x} ${170-h})"><path d="M-20 34h40l6 50h-52z" fill="${sh}" ${K}/><circle cx="0" cy="14" r="20" fill="${sk}" ${K}/><path d="M-20 10q0-24 20-24t20 24q-8-10-20-10t-20 10z" fill="${hr}"/>${eye(-7,16)}${eye(7,16)}${smile(0,24,9)}</g>`).join('')}
<rect x="40" y="168" width="320" height="22" rx="6" fill="#c98b4a" ${K}/><path d="M60 190v50M340 190v50" stroke="#2f1845" stroke-width="10"/>
${[110,170,230,290].map(x=>`<ellipse cx="${x}" cy="168" rx="22" ry="7" fill="#fff" ${K}/>`).join('')}<path d="M196 150q4-14 8 0q4-14 8 0" stroke="#bbb" stroke-width="2" fill="none"/>`,
bear:`${sky('#cdeefe','#eefaff')}${sun(60,45)}${cloud(250,25)}<path d="M-10 120Q100 100 200 120T410 110V260H-10z" fill="#8fd16a" ${K}/>
<path d="M-10 175Q120 160 240 180T410 170V250H-10z" fill="#4cc9f0" ${K}/><path d="M40 205q30-8 60 0M240 215q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
<g transform="translate(300 205)"><path d="M18 0l14-10v20z" fill="#ff9f1c" ${K}/><ellipse rx="20" ry="11" fill="#ff9f1c" ${K}/>${eye(-9,-2)}</g><path d="M340 196l10-6M346 210l12 2" ${K}/>
<g transform="translate(140 120)"><ellipse cx="0" cy="40" rx="44" ry="38" fill="#a0723f" ${K}/><ellipse cx="0" cy="48" rx="24" ry="20" fill="#d9a66b"/>
<circle cx="-30" cy="-26" r="13" fill="#a0723f" ${K}/><circle cx="30" cy="-26" r="13" fill="#a0723f" ${K}/><circle cx="0" cy="-6" r="34" fill="#a0723f" ${K}/><ellipse cx="0" cy="6" rx="15" ry="11" fill="#d9a66b" ${K}/><ellipse cx="0" cy="1" rx="6" ry="4" fill="#2f1845"/>
${eye(-12,-12)}${eye(12,-12)}${smile(0,10,10)}<path d="M38 30q20 10 26 30" stroke="#2f1845" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M38 30q20 10 26 30" stroke="#a0723f" stroke-width="10" stroke-linecap="round" fill="none"/></g>`,
snow:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8d8f2"/><stop offset="1" stop-color="#e6f2fb"/></linearGradient></defs><rect width="400" height="250" fill="url(#sk)"/>
${[[30,30],[80,60],[140,20],[200,50],[260,25],[330,60],[370,30],[110,100],[300,100],[50,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#9fb8d0" stroke-width="1"/>`).join('')}
<path d="M-10 180Q120 150 240 175T410 165V260H-10z" fill="#fff" ${K}/>
<g transform="translate(200 120)"><circle cx="0" cy="70" r="42" fill="#fff" ${K}/><circle cx="0" cy="8" r="30" fill="#fff" ${K}/>${eye(-10,2)}${eye(10,2)}
<path d="M0 10l26 6-26 4z" fill="#e63946" ${K}/><path d="M-12 22q12 8 24 0" fill="none" ${K}/><path d="M-26 34h52" stroke="#4cc9f0" stroke-width="10" stroke-linecap="round"/>
<circle cx="0" cy="56" r="4" fill="#2f1845"/><circle cx="0" cy="74" r="4" fill="#2f1845"/><path d="M-28 50l-30-18M28 50l30-18" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/>
<path d="M-22 -16h44l-6-26h-32z" fill="#2f1845"/><rect x="-28" y="-20" width="56" height="8" rx="3" fill="#2f1845"/></g>
<g transform="translate(90 140)"><path d="M-20 40h40l8 50h-56z" fill="#3a6bc4" ${K}/><circle cx="0" cy="18" r="22" fill="#ffd9b8" ${K}/><path d="M-22 12q0-26 22-26t22 26z" fill="#e63946" ${K}/><circle cx="0" cy="-16" r="6" fill="#fff" ${K}/>${eye(-7,20)}${eye(7,20)}${smile(0,28,9)}</g>
<g transform="translate(320 100)"><path d="M-24 44h48l8 84h-64z" fill="#3fbf5f" ${K}/><path d="M-24 60l-20 30M24 60l20 30" ${K} fill="none"/><circle cx="0" cy="20" r="24" fill="#f0c49a" ${K}/><path d="M-24 14q0-28 24-28t24 28q-10-12-24-12t-24 12z" fill="#7a3e2e"/>${eye(-8,20)}${eye(8,20)}<path d="M-9 30q9-5 18 0" fill="none" stroke="#7a3e2e" stroke-width="4" stroke-linecap="round"/>${smile(0,35,8)}<path d="M-26 46h52" stroke="#e63946" stroke-width="9" stroke-linecap="round"/></g>`
});
const kid=(x,y,s,skin,hair,shirt,o='')=>`<g transform="translate(${x} ${y}) scale(${s})">${o}<path d="M-18 34h36l7 46h-50z" fill="${shirt}" ${K}/><path d="M-8 80v10M8 80v10" ${K}/><circle cx="0" cy="14" r="20" fill="${skin}" ${K}/><path d="M-20 10q0-24 20-24t20 24q-8-10-20-10t-20 10z" fill="${hair}"/>${eye(-7,16)}${eye(7,16)}${smile(0,24,9)}</g>`;
const star5=(x,y,r,c)=>`<path d="${[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;return (i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1)}).join('')}z" fill="${c}" stroke="#2f1845" stroke-width="2" stroke-linejoin="round"/>`;
const night=()=>`<rect width="400" height="250" fill="#1f1a4d"/>${[[30,30],[90,70],[150,25],[220,60],[60,120],[260,30],[370,110],[340,40],[200,110],[120,150]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?2:3}" fill="#ffe680"/>`).join('')}`;
const room=(c='#ffe9d6')=>`<rect width="400" height="250" fill="${c}"/><path d="M0 190H400V250H0z" fill="#d9a66b" ${K}/>`;
Object.assign(SCENES,{
sand:`${sky('#bfe7ff','#eaf8ff')}${sun(340,45)}${cloud(40,30)}<path d="M-10 120H410V170H-10z" fill="#4cc9f0" ${K}/><path d="M-10 160Q200 140 410 165V260H-10z" fill="#f3d8a2" ${K}/>
<ellipse cx="250" cy="205" rx="45" ry="14" fill="#c9a26b" ${K}/>${kid(210,120,1,'#ffd9b8','#2f1845','#3fbf5f')}<path d="M230 170l26 22" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/>
${kid(110,118,1,'#f0c49a','#7a3e2e','#ff8fb1')}<g transform="translate(150 170)"><path d="M-14 0h28l-4 28h-20z" fill="#e63946" ${K}/><path d="M-12 0q12-18 24 0" fill="none" ${K}/></g>`,
rat:`${room('#e9f3ff')}<rect x="250" y="120" width="100" height="70" fill="#d9a66b" ${K}/><path d="M250 120l20-18h100l-20 18M350 120l20-18v68l-20 20" fill="#e8bf86" ${K}/>
<ellipse cx="300" cy="140" rx="12" ry="9" fill="#a0723f" ${K}/><path d="M300 131v-6" ${K}/>
<g transform="translate(140 160)"><path d="M50 20q40 10 60-10" fill="none" stroke="#ff8fb1" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="10" rx="56" ry="34" fill="#a7a9c0" ${K}/>
<circle cx="-50" cy="-10" r="28" fill="#a7a9c0" ${K}/><circle cx="-62" cy="-40" r="16" fill="#ffb3c7" ${K}/><circle cx="-34" cy="-40" r="16" fill="#ffb3c7" ${K}/><circle cx="-80" cy="-4" r="6" fill="#ff8fb1" ${K}/>
${eye(-58,-14)}${eye(-42,-14)}<path d="M-70 4h-24M-70 10h-22" stroke="#2f1845" stroke-width="1.5"/><ellipse cx="-12" cy="34" rx="12" ry="7" fill="#a7a9c0" ${K}/><ellipse cx="22" cy="36" rx="12" ry="7" fill="#a7a9c0" ${K}/></g>`,
bat:`${night()}<circle cx="300" cy="80" r="50" fill="#fff3b0" ${K}/>${hill('#3d6b4f',200)}${tree(70,150,.9)}
<g transform="translate(200 110)"><path d="M0 0q-30-30-70-20q16 8 14 22q12-6 22 4q10-8 20 2zM0 0q30-30 70-20q-16 8-14 22q-12-6-22 4q-10-8-20 2z" fill="#6b4fa3" ${K}/>
<ellipse cx="0" cy="0" rx="18" ry="22" fill="#6b4fa3" ${K}/><path d="M-12 -16l-4-18 12 10zM12 -16l4-18-12 10z" fill="#6b4fa3" ${K}/>${eye(-6,-4)}${eye(6,-4)}<path d="M-6 8l3 5 3-5M2 8l3 5 3-5" fill="#fff" stroke="#2f1845" stroke-width="1.5"/></g>`,
bed:`${room('#fbe9ff')}<rect x="270" y="30" width="90" height="70" rx="6" fill="#bfe7ff" ${K}/><path d="M315 30v70M270 65h90" ${K}/>
<rect x="30" y="140" width="220" height="50" rx="10" fill="#4cc9f0" ${K}/><rect x="30" y="110" width="20" height="90" rx="6" fill="#a0723f" ${K}/><rect x="240" y="130" width="18" height="70" rx="6" fill="#a0723f" ${K}/>
<rect x="56" y="118" width="56" height="26" rx="12" fill="#fff" ${K}/><path d="M60 146h190v12H60z" fill="#9be1f7"/>
<g transform="translate(90 120)"><circle r="20" fill="#ffd9b8" ${K}/><path d="M-20 -4q0-22 20-22t20 22q-8-10-20-10t-20 10z" fill="#2f1845"/>${eye(-7,2)}${eye(7,2)}<path d="M-5 12q5-4 10 0" fill="none" ${K}/><circle cx="-12" cy="8" r="4" fill="#ff8fb1"/></g>
${kid(310,98,1.25,'#f0c49a','#7a3e2e','#ff8fb1')}<g transform="translate(272 150)"><rect x="-12" y="-10" width="24" height="26" rx="4" fill="#fff" ${K}/><path d="M12 -2q10 0 10 8t-10 8" fill="none" ${K}/><path d="M-4 -16q4-8 0-14M4 -16q4-8 0-14" stroke="#bbb" stroke-width="2" fill="none"/></g>`,
pup:`${sky('#ffe9c7','#fff6e6')}${sun(60,45)}${hill('#9bd772',175)}<rect x="230" y="150" width="140" height="14" rx="4" fill="#a0723f" ${K}/><path d="M250 164v40M350 164v40" stroke="#2f1845" stroke-width="8"/>
<ellipse cx="300" cy="142" rx="34" ry="14" fill="#f0b86a" ${K}/><path d="M276 136q24-12 48 0" stroke="#fff" stroke-width="3" fill="none"/>
<g transform="translate(140 160)"><path d="M48 0q20-14 14-30" fill="none" stroke="#2f1845" stroke-width="10" stroke-linecap="round"/><path d="M48 0q20-14 14-30" fill="none" stroke="#e2c08d" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="10" cy="8" rx="48" ry="26" fill="#e2c08d" ${K}/><rect x="-24" y="20" width="14" height="24" rx="6" fill="#e2c08d" ${K}/><rect x="26" y="20" width="14" height="24" rx="6" fill="#e2c08d" ${K}/>
<circle cx="-40" cy="-20" r="28" fill="#e2c08d" ${K}/><path d="M-64 -36q-14 14-4 34q12-6 12-24zM-18 -38q14 12 6 32q-12-6-10-24z" fill="#a0723f" ${K}/>${eye(-48,-24)}${eye(-32,-24)}<ellipse cx="-40" cy="-10" rx="6" ry="4" fill="#2f1845"/><path d="M-40 -4q2 10 8 8" fill="#ff5d8f" ${K}/></g>`,
net:`${sky('#bfe7ff','#e6f6ff')}${sun(340,45)}<path d="M-10 140H410V260H-10z" fill="#8fd16a" ${K}/><ellipse cx="260" cy="205" rx="150" ry="40" fill="#4cc9f0" ${K}/>
${kid(110,110,1.1,'#ffd9b8','#ffd23f','#8b5cf6')}<path d="M130 150l90 30" stroke="#a0723f" stroke-width="6" stroke-linecap="round"/><ellipse cx="236" cy="188" rx="26" ry="18" fill="none" stroke="#2f1845" stroke-width="3"/><path d="M214 180l44 16M218 194l36-14M228 172v32M244 172v32" stroke="#2f1845" stroke-width="1.5"/>
<g transform="translate(236 186)"><path d="M14 0l12-8v16z" fill="#ff9f1c" ${K}/><ellipse rx="16" ry="9" fill="#ff9f1c" ${K}/>${eye(-7,-2)}</g><g fill="#fff" stroke="#4cc9f0"><circle cx="270" cy="170" r="4"/><circle cx="278" cy="160" r="3"/></g>`,
jam:`${room('#fff3d6')}<rect x="40" y="150" width="320" height="18" rx="6" fill="#c98b4a" ${K}/><path d="M60 168v60M340 168v60" stroke="#2f1845" stroke-width="10"/>
<g transform="translate(250 112)"><rect x="-22" y="0" width="44" height="40" rx="8" fill="#e63946" ${K}/><rect x="-24" y="-10" width="48" height="12" rx="4" fill="#fff" ${K}/><rect x="-12" y="12" width="24" height="14" rx="3" fill="#fff"/></g>
<g transform="translate(160 140)"><ellipse rx="34" ry="12" fill="#f0b86a" ${K}/><path d="M-26 -4q26-14 52 0" fill="#c1121f" ${K}/></g>
${kid(330,60,1.3,'#f0c49a','#2f1845','#4cc9f0')}${kid(70,82,1,'#ffd9b8','#2f1845','#ff9f1c')}`,
fan:`${room('#fff0e0')}<rect x="40" y="30" width="80" height="60" rx="6" fill="#bfe7ff" ${K}/>${sun(80,60).replace('r="22"','r="12"')}<path d="M80 30v60M40 60h80" ${K}/>
<g transform="translate(250 110)"><rect x="-6" y="40" width="12" height="44" fill="#a7a9c0" ${K}/><ellipse cx="0" cy="86" rx="34" ry="8" fill="#a7a9c0" ${K}/><circle r="46" fill="#e6f6ff" ${K}/>
${[0,120,240].map(a=>`<path d="M0 0q30-14 34 10q-14 8-34-10z" fill="#4cc9f0" ${K} transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#2f1845"/><path d="M60 -10q10 10 0 20M70 -20q18 20 0 40" fill="none" stroke="#9fc6e0" stroke-width="4" stroke-linecap="round"/></g>
${kid(110,100,1.1,'#ffd9b8','#2f1845','#ff5d8f')}`,
web:`${sky('#d6f0ff','#f2faff')}${cloud(40,30)}${tree(-10,100,1.6)}${tree(420,100,1.6)}
<g transform="translate(200 115)" stroke="#9aa0b8" stroke-width="1.6" fill="none">${[0,45,90,135].map(a=>`<path d="M-90 0H90" transform="rotate(${a})"/>`).join('')}${[22,42,62,82].map(r=>`<polygon points="${[...Array(8)].map((_,i)=>{const an=i*Math.PI/4;return (r*Math.cos(an)).toFixed(1)+','+(r*Math.sin(an)).toFixed(1)}).join(' ')}"/>`).join('')}</g>
<g transform="translate(200 115)"><g ${K} fill="none">${[-40,-15,15,40].map(a=>`<path d="M-10 0q-20 ${a/2} -32 ${a}M10 0q20 ${a/2} 32 ${a}"/>`).join('')}</g><ellipse rx="20" ry="16" fill="#8b5cf6" ${K}/><circle cx="0" cy="-20" r="13" fill="#8b5cf6" ${K}/>${eye(-5,-21)}${eye(5,-21)}${smile(0,-14,7)}</g>
<g transform="translate(262 66)"><ellipse rx="8" ry="6" fill="#2f1845"/><ellipse cx="-6" cy="-7" rx="7" ry="5" fill="#cfefff" ${K}/><ellipse cx="6" cy="-7" rx="7" ry="5" fill="#cfefff" ${K}/><circle cx="-3" cy="-1" r="1.6" fill="#fff"/></g>`,
tub:`<rect width="400" height="250" fill="#d9f4ff"/>${[...Array(8)].map((_,i)=>`<path d="M${i*50} 0v150" stroke="#bfe7f5" stroke-width="2"/>`).join('')}<path d="M0 190H400V250H0z" fill="#9fd3f5" ${K}/>
<path d="M70 130h260v40q0 40-50 40H120q-50 0-50-40z" fill="#fff" ${K}/><path d="M60 130h280" stroke="#2f1845" stroke-width="10" stroke-linecap="round"/><path d="M100 210v14M300 210v14" stroke="#2f1845" stroke-width="8"/>
<g transform="translate(170 110)"><circle r="22" fill="#ffd9b8" ${K}/><path d="M-22 -6q0-22 22-22t22 22q-8-10-22-10t-22 10z" fill="#7a3e2e"/>${eye(-7,0)}${eye(7,0)}${smile(0,9,9)}</g>
${[[110,118,12],[130,108,9],[220,116,11],[250,106,8],[280,118,12],[300,108,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#9fc6e0" stroke-width="2"/>`).join('')}
<g transform="translate(250 120)"><path d="M-16 6q-4 14 16 14h12q14 0 12-16" fill="#ffd23f" ${K}/><circle cx="10" cy="-6" r="10" fill="#ffd23f" ${K}/><path d="M19 -6l9 2-9 4z" fill="#ff7b2e" ${K}/>${eye(12,-8)}</g>`,
apple:`${sky('#cdeefe','#eefaff')}${sun(340,45)}${hill('#8fd16a',185)}
<rect x="150" y="110" width="30" height="100" fill="#a0723f" ${K}/><circle cx="165" cy="80" r="70" fill="#5cb85c" ${K}/><circle cx="110" cy="100" r="34" fill="#6ccb5f" ${K}/><circle cx="220" cy="96" r="36" fill="#6ccb5f" ${K}/>
${[[130,60],[170,50],[205,75],[120,105],[160,100],[230,108],[190,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#e63946" ${K}/><path d="M${x} ${y-10}l2-5" ${K}/>`).join('')}
${kid(290,120,1.1,'#ffd9b8','#2f1845','#ffd23f')}<circle cx="268" cy="166" r="14" fill="#e63946" ${K}/>`,
panda:`${sky('#d8f3dc','#f1fbf2')}${[40,80,330,370].map(x=>`<path d="M${x} 250V30" stroke="#5cb85c" stroke-width="10"/><path d="M${x-6} 90h12M${x-6} 160h12" stroke="#2f1845" stroke-width="3"/><path d="M${x} 70q20-16 34-10q-14 12-34 10zM${x} 130q-20-16-34-10q14 12 34 10z" fill="#6ccb5f" ${K}/>`).join('')}<path d="M-10 200H410V260H-10z" fill="#8fd16a" ${K}/>
<g transform="translate(200 150)"><ellipse cx="0" cy="40" rx="62" ry="50" fill="#fff" ${K}/><ellipse cx="-50" cy="30" rx="18" ry="30" fill="#2f1845" transform="rotate(20 -50 30)"/><ellipse cx="50" cy="20" rx="18" ry="30" fill="#2f1845" transform="rotate(-30 50 20)"/>
<circle cx="-36" cy="-62" r="17" fill="#2f1845"/><circle cx="36" cy="-62" r="17" fill="#2f1845"/><circle cx="0" cy="-30" r="44" fill="#fff" ${K}/><ellipse cx="-17" cy="-32" rx="11" ry="14" fill="#2f1845" transform="rotate(-20 -17 -32)"/><ellipse cx="17" cy="-32" rx="11" ry="14" fill="#2f1845" transform="rotate(20 17 -32)"/>
<circle cx="-15" cy="-33" r="4" fill="#fff"/><circle cx="15" cy="-33" r="4" fill="#fff"/><ellipse cx="0" cy="-16" rx="6" ry="4" fill="#2f1845"/>${smile(0,-8,10)}<path d="M60 0l20-60" stroke="#5cb85c" stroke-width="8" stroke-linecap="round"/><path d="M80 -60q16-8 24 0q-12 8-24 0z" fill="#6ccb5f" ${K}/></g>`,
sunrise:`${sky('#ffd6a5','#fff1d6')}<circle cx="200" cy="150" r="56" fill="#ff7b2e" ${K}/>${[...Array(9)].map((_,i)=>{const a=Math.PI+i*Math.PI/8;return `<path d="M${200+70*Math.cos(a)} ${150+70*Math.sin(a)}L${200+92*Math.cos(a)} ${150+92*Math.sin(a)}" stroke="#ff9f1c" stroke-width="6" stroke-linecap="round"/>`}).join('')}
${hill('#8ee06a',165)}${[[70,200,'#ff5d8f'],[120,215,'#ffd23f'],[300,205,'#8b5cf6'],[350,218,'#ff5d8f']].map(([x,y,c])=>`<path d="M${x} ${y}v24" stroke="#3a8f2b" stroke-width="3"/><g fill="${c}" ${K}>${[0,72,144,216,288].map(a=>`<circle cx="${x+8*Math.cos(a*Math.PI/180)}" cy="${y+8*Math.sin(a*Math.PI/180)}" r="6"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="5" fill="#ffd23f" stroke="#2f1845" stroke-width="2"/>${eye(x-2,y-1).replace(/r="4.5"/,'r="1.6"')}`).join('')}
${[180,200,220,240].map(x=>`<path d="M${x} 232q-6-14 0-22q6 8 0 22z" fill="#3fbf5f" ${K}/>`).join('')}`,
soccer:`${sky('#cdeefe','#eefaff')}${sun(60,40)}<path d="M-10 140H410V260H-10z" fill="#7fcf5f" ${K}/><path d="M-10 200H410" stroke="#fff" stroke-width="4"/>
<g transform="translate(260 80)"><path d="M0 0h120v100" fill="none" stroke="#fff" stroke-width="8"/><path d="M0 0v100" stroke="#fff" stroke-width="8"/><path d="M4 4h112v96H4z" fill="none" stroke="#dfe6ee" stroke-width="1.5" stroke-dasharray="6 6"/></g>
<g transform="translate(320 150)"><circle r="16" fill="#fff" ${K}/><path d="M0 -6l6 4-2 7h-8l-2-7z" fill="#2f1845"/></g>
${kid(140,110,1.15,'#ffd9b8','#2f1845','#e63946','<path d="M14 80l26 -10" stroke="#2f1845" stroke-width="4" stroke-linecap="round"/>')}<path d="M180 150q60-10 120 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 8"/>`,
turtle:`${sky('#cdeefe','#eefaff')}${sun(340,45)}${hill('#8fd16a',170)}<path d="M300 180Q360 170 410 180V260H280z" fill="#4cc9f0" ${K}/>
<g transform="translate(120 190)"><ellipse cx="0" cy="0" rx="46" ry="30" fill="#3fbf5f" ${K}/><path d="M-30 -10q30-30 60 0M-20 10q20-20 40 0" fill="none" stroke="#2a8f45" stroke-width="3"/><circle cx="52" cy="-4" r="15" fill="#9be07a" ${K}/>${eye(56,-8)}<path d="M-34 22v10M-10 26v10M14 26v10M34 22v10" stroke="#2f1845" stroke-width="7" stroke-linecap="round"/></g>
<g transform="translate(240 150)"><ellipse cx="0" cy="20" rx="26" ry="22" fill="#fff" ${K}/><path d="M-6 -26q-6-30 4-30q8 6 4 30zM10 -24q8-28 18-24q2 10-12 28z" fill="#fff" ${K}/><circle cx="4" cy="-8" r="18" fill="#fff" ${K}/>${eye(8,-12)}${eye(-2,-12)}<circle cx="12" cy="-3" r="2.5" fill="#ff8fb1"/><path d="M20 30l18 10" ${K}/></g>`,
cake:`${room('#ffe9f2')}${[60,120,280,340].map((x,i)=>`<path d="M${x} 20q10 30 0 60" fill="none" stroke="${['#ff5d8f','#ffd23f','#4cc9f0','#8b5cf6'][i]}" stroke-width="3"/><circle cx="${x}" cy="90" r="16" fill="${['#ff5d8f','#ffd23f','#4cc9f0','#8b5cf6'][i]}" ${K}/>`).join('')}
<rect x="80" y="170" width="240" height="16" rx="6" fill="#c98b4a" ${K}/>
<g transform="translate(200 170)"><rect x="-70" y="-56" width="140" height="56" rx="10" fill="#ffb3c7" ${K}/><path d="M-70 -40q12 12 23 0t23 0 23 0 23 0 24 0 24 0" fill="none" stroke="#fff" stroke-width="5"/>
${[-50,-30,-10,10,30,50].map(x=>`<rect x="${x-4}" y="-84" width="8" height="28" rx="2" fill="#4cc9f0" ${K}/><path d="M${x} -90q-6-8 0-14q6 6 0 14z" fill="#ff9f1c" ${K}/>`).join('')}</g>`,
garden:`${sky('#cdeefe','#eefaff')}${sun(60,40)}<path d="M-10 150H410V260H-10z" fill="#a0723f" ${K}/>${[180,215,250].map(y=>`<path d="M-10 ${y}H410" stroke="#7a5230" stroke-width="3"/>`).join('')}
${[[260,170,'#e63946'],[300,178,'#e63946'],[340,168,'#e63946']].map(([x,y,c])=>`<path d="M${x} ${y}v-30" stroke="#3a8f2b" stroke-width="4"/><path d="M${x} ${y-14}q-12-6-16 2q8 6 16-2z" fill="#6ccb5f" ${K}/><g fill="${c}" ${K}>${[0,72,144,216,288].map(a=>`<circle cx="${x+8*Math.cos(a*Math.PI/180)}" cy="${y-38+8*Math.sin(a*Math.PI/180)}" r="6"/>`).join('')}</g><circle cx="${x}" cy="${y-38}" r="5" fill="#ffd23f" stroke="#2f1845" stroke-width="2"/>`).join('')}
<g transform="translate(110 72) scale(1.25)"><path d="M-20 36h40l8 54h-56z" fill="#8b5cf6" ${K}/><circle cx="0" cy="16" r="20" fill="#f0c49a" ${K}/><path d="M-20 10q0-24 20-24t20 24q-6-12-20-12t-20 12z" fill="#ddd"/><circle cx="0" cy="-12" r="9" fill="#ddd" ${K}/>${eye(-7,16)}${eye(7,16)}${smile(0,24,9)}<path d="M-12 12h8M4 12h8" stroke="#2f1845" stroke-width="1.5"/></g>
${kid(205,110,1,'#ffd9b8','#2f1845','#ff9f1c')}<g transform="translate(238 150)"><path d="M0 0h22v18H0z" fill="#4cc9f0" ${K}/><path d="M22 4l16 10" stroke="#4cc9f0" stroke-width="5" stroke-linecap="round"/><path d="M42 18l4 8M48 16l6 6" stroke="#4cc9f0" stroke-width="3" stroke-linecap="round"/></g>`,
clean:`${room('#eef7ff')}<rect x="250" y="20" width="110" height="90" rx="6" fill="#bfe7ff" ${K}/><path d="M305 20v90M250 65h110" ${K}/>
${kid(230,60,1.35,'#f0c49a','#2f1845','#4cc9f0')}<path d="M246 120l26-30" stroke="#2f1845" stroke-width="4" stroke-linecap="round"/><rect x="266" y="78" width="16" height="12" rx="3" fill="#ffd23f" ${K}/>
${kid(110,80,1.3,'#ffd9b8','#7a3e2e','#ff8fb1')}<path d="M80 130l-20 82" stroke="#a0723f" stroke-width="5" stroke-linecap="round"/><path d="M48 208h24l6 16h-36z" fill="#ffd23f" ${K}/>
<g transform="translate(330 200)"><rect x="-30" y="-24" width="60" height="30" rx="4" fill="#e2c08d" ${K}/><circle cx="-12" cy="-30" r="8" fill="#e63946" ${K}/><rect x="2" y="-40" width="16" height="16" rx="3" fill="#3fbf5f" ${K}/></g>`,
boat:`${sky('#cdeefe','#eefaff')}${sun(340,45)}${cloud(40,30)}<path d="M-10 120Q60 110 120 125V260H-10z" fill="#8fd16a" ${K}/><path d="M320 140Q370 130 410 138V260H300z" fill="#8fd16a" ${K}/>
<path d="M100 140H330V260H100z" fill="#4cc9f0"/><path d="M110 200q30-8 60 0M220 225q30-8 60 0M230 170q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
<g transform="translate(220 170)"><path d="M-46 0h92l-16 22h-60z" fill="#fff" ${K}/><path d="M0 0V-52L-30 0z" fill="#fff" ${K}/><path d="M0 -52L26 0H0z" fill="#e8f0ff" ${K}/></g>
${kid(55,70,1.05,'#ffd9b8','#2f1845','#ff5d8f')}`,
stars:`${night()}${[[60,40,14],[140,70,10],[230,35,16],[320,80,12],[360,30,9],[100,120,8],[280,130,9]].map(([x,y,r])=>star5(x,y,r,'#ffe680')).join('')}
<path d="M-10 190Q200 160 410 190V260H-10z" fill="#3d6b4f" ${K}/>${kid(200,130,1.2,'#ffd9b8','#2f1845','#8b5cf6','<path d="M16 40l22-34" stroke="#2f1845" stroke-width="5" stroke-linecap="round"/>')}`
});
