// PromptFlix poster art: every poster is drawn in SVG from the data below.
// Each film: [title, genre, premise, tagline, sky top, sky bottom, accent, fallback scene]. Photos live in photos/<slug>.jpg
window.FILMS = {
  horror: [
    ["Salt Light", "horror", "A lighthouse keeper hears knocking from inside the lamp room", "The light keeps them out. Usually.", "#0b1820", "#34505e", "#fff0bf", "lighthouse"],
    ["Room Nine", "horror", "A roadside motel room that books its guests back", "Check-out is not an option.", "#160b08", "#5a2616", "#ff8a3a", "motel"],
    ["Last Crossing", "horror", "A night ferry that never reaches port", "Nobody remembers boarding.", "#06131a", "#1d4752", "#a6ecff", "ferry"],
    ["The Flatmate", "horror", "The new flatmate never sleeps, and never blinks", "Rent is cheap for a reason.", "#120e15", "#3c2e47", "#ffd3e4", "window"],
    ["The 2:14", "horror", "The last bus home takes a route that isn’t on the map", "Stay in your seat.", "#0a0a0f", "#28283a", "#ffe066", "bus"],
    ["Hollow Wood", "horror", "Four friends camp in a wood that moves at night", "The trees were closer this morning.", "#08100b", "#22402a", "#e2ffd8", "forest"],
    ["Nursery", "horror", "A baby monitor picks up a voice answering back", "Someone else is listening.", "#0e0f12", "#33363f", "#b8f2ff", "monitor"],
    ["The Night Shift", "horror", "A hospital porter finds a ward that isn't on any floor plan", "Some patients never leave.", "#0b1214", "#2c3d40", "#d8f0ff", "window"]
  ],
  thriller: [
    ["Cold Exchange", "thriller", "A courier realises the package she carries is a bomb, and the clock is running", "Deliver it. Or else.", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["Dead Signal", "thriller", "A late-night radio host takes a call from someone describing the room she's sitting in", "", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["The Quiet Neighbour", "thriller", "A woman becomes sure the man next door is watching her through the wall", "", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["Fifteen Floors", "thriller", "Strangers stuck in a lift realise one of them planned it", "", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["Black Box", "thriller", "An air crash investigator finds the cockpit recording has been edited", "", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["Witness", "thriller", "A teenager films a crime on her phone, and the wrong people find out", "", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["Tailgate", "thriller", "On an empty motorway at night, a driver can't lose the car behind her", "", "#0c1014", "#2c3e4c", "#ff4d3a", "city"],
    ["The Lodger", "thriller", "A widow takes in a lodger who knows too much about her late husband", "He paid in cash. And in secrets.", "#0c1014", "#2a3440", "#ffd27a", "city"]
  ],
  comedy: [
    ["Best Man, Worst Day", "comedy", "A best man loses the rings, the groom and the wedding cake, in that order", "He had one job. He had several, actually.", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["Nan's Got a Date", "comedy", "A grandmother's first date in forty years goes better than her grandson's", "", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["Reply All", "comedy", "An intern accidentally sends the whole company the wrong video", "", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["Two Left Feet", "comedy", "A clumsy dad enters a dance contest to impress his daughter", "", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["Wrong Holiday", "comedy", "A family boards the wrong flight and lands in Iceland in shorts", "", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["Driving Test", "comedy", "A nervous learner's examiner is having an even worse day than him", "", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["The Parrot Knows", "comedy", "House-sitting a neighbour's parrot that repeats all their secrets", "", "#ffcf3a", "#ff8f3a", "#ffffff", "cake"],
    ["Open Mic Night", "comedy", "A shy accountant signs up for stand-up to win back his ex", "Tough crowd.", "#1a0f05", "#6a3a12", "#ffd84a", "cake"]
  ],
  romance: [
    ["Platform Seven", "romance", "Two strangers keep missing the same train, and each other", "Some trains are worth waiting for.", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["Last Dance at the Palais", "romance", "Two old flames meet again on the closing night of their dance hall", "", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["The Bookshop on Rye Lane", "romance", "A bookshop owner falls for the customer who never buys anything", "", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["Snowed In", "romance", "Two rivals get stranded at a Highland hotel on Christmas Eve", "", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["Letters to Lisbon", "romance", "A woman finds her grandmother's love letters and follows them", "", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["The Plus One", "romance", "Hired as a fake wedding date, he forgets he's pretending", "", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["Summer at Seaview", "romance", "A lifeguard and a tourist have one summer to decide", "", "#2a1020", "#b04a5a", "#ffd9b8", "platform"],
    ["The Last Ferry Home", "romance", "Two strangers miss the last ferry and spend one night on an island", "One night. One island. No ferry.", "#1a0d14", "#6a3046", "#ffc2d6", "boat"]
  ],
  scifi: [
    ["Signal from Europa", "scifi", "A lone engineer on an ice moon receives a reply to a message nobody sent", "We were never the first to call.", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["Echo Station", "scifi", "The crew of a space station keep waking up on the same morning", "", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["Tomorrow's Texts", "scifi", "A woman finds a phone that shows messages from tomorrow", "", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["The Last Gardener", "scifi", "A robot looks after the final greenhouse on a dying Earth", "", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["Colony Nine", "scifi", "Settlers on Mars find footprints that aren't theirs", "", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["Upload", "scifi", "A dying man tests a service that copies his mind", "", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["Static Sky", "scifi", "Every satellite goes dark at once, except one", "", "#02040e", "#14306e", "#9fdcff", "planet"],
    ["Dark Orbit", "scifi", "A lone repair engineer on a space station hears knocking from outside the hull", "Nobody else is up here.", "#050a18", "#1c2d5a", "#9fd8ff", "planet"]
  ],
  drama: [
    ["Paper Boats", "drama", "A father and daughter rebuild their life after the flood takes their home", "Start again. Together.", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["Last Orders", "drama", "A café owner on her final day before closing for good", "", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["The Long Way Home", "drama", "A soldier comes back to a family that has learned to live without him", "", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["Half Time", "drama", "A Sunday league coach gets one last chance with his estranged son", "", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["Grandad's Allotment", "drama", "A boy and his grandfather grow one last harvest together", "", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["The Interview", "drama", "A refugee doctor's job interview could change everything", "", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["Northern Lights", "drama", "Two sisters scatter their mum's ashes in Norway", "", "#f2a65a", "#4a6a8a", "#fff4dc", "boat"],
    ["The Choir", "drama", "A struggling mining town forms a choir to save its closing school", "Every voice counts.", "#14110c", "#4a3e2a", "#ffe2a8", "city"]
  ],
  action: [
    ["Overrun", "action", "An off-duty paramedic must get a witness across a city under siege", "One road out. No way back.", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["Hard Stop", "action", "A getaway driver's last job goes wrong at every turn", "", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["Breakwater", "action", "A coastguard swimmer races a storm to reach a sinking trawler", "", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["Red Line", "action", "A tube driver has to stop a runaway train", "", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["The Courier", "action", "A motorbike courier carries the only proof of a cover-up", "", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["Night Market", "action", "An undercover officer is spotted in a crowded night market", "", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["Free Fall", "action", "A skydiving instructor discovers her parachute has been cut", "", "#1a0c06", "#8a2a0a", "#ffb02e", "blast"],
    ["Rooftop Run", "action", "A parkour courier is chased across the city's rooftops with stolen evidence", "Don't look down.", "#0f0a08", "#4a2414", "#ff9a3c", "city"]
  ],
  mystery: [
    ["The Ashcombe Affair", "mystery", "A country house, a missing heir and seven guests with something to hide", "Everyone had a reason.", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["The Vanishing at Hartley Pier", "mystery", "A magician disappears mid-show on a Victorian pier", "", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["Murder on the Sleeper", "mystery", "A body is found on the overnight train to Inverness", "", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["The Empty Frame", "mystery", "A gallery guard is blamed when a masterpiece vanishes", "", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["Low Tide", "mystery", "A tide reveals a car that went missing in 1987", "", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["The Locked Library", "mystery", "A professor is found dead in a room locked from inside", "", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["Final Round", "mystery", "A village pub quiz ends with one contestant dead", "", "#0d1110", "#3a4a44", "#f5e6b0", "manor"],
    ["The Silent Bell", "mystery", "A village church bell rings at midnight, but the tower has been locked for years", "Who rang it?", "#0d0f14", "#2e3446", "#cfd8ff", "manor"]
  ],
  fantasy: [
    ["The Ember Crown", "fantasy", "A blacksmith’s apprentice forges a crown that remembers every king", "Whoever wears it, burns.", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["The Lantern Keeper", "fantasy", "A girl guards the last light keeping the forest spirits away", "", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["Stormbound", "fantasy", "A sailor makes a deal with a sea witch to save his ship", "", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["The Clockwork Prince", "fantasy", "A toymaker's creation wakes up wanting to be king", "", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["Wolfsong", "fantasy", "A shepherd boy discovers he can understand the wolves", "", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["The Glass Mountain", "fantasy", "Three sisters climb a glass mountain to rescue their brother", "", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["The Dragon Upstairs", "fantasy", "A dragon takes a room above a village bakery", "", "#160a24", "#5a2a6a", "#ffb347", "crown"],
    ["The Moon Orchard", "fantasy", "A gardener tends an orchard whose fruit grants one wish each full moon", "Be careful what you pick.", "#0c0a24", "#2a2a6a", "#e8e2ff", "forest"]
  ],
  anime: [
    ["Skybreaker", "anime", "A girl who can hear the wind races a storm to save her island", "", "#0b1530", "#3a4a9a", "#ffd36b", "forest"]
  ],
  foreign: [
    ["Far From Home", "foreign", "A story told in the language you choose", "", "#1a1208", "#6a4a2a", "#ffcf8a", "forest"]
  ]
};

window.GENRE_FONT = {
  horror: "'Anton', Impact, sans-serif",
  thriller: "'Oswald', 'Arial Narrow', sans-serif",
  comedy: "'Bowlby One', 'Arial Black', sans-serif",
  romance: "'Playfair Display', Georgia, serif",
  scifi: "'Orbitron', 'Arial', sans-serif",
  drama: "'Libre Baskerville', Georgia, serif",
  action: "'Bebas Neue', Impact, sans-serif",
  mystery: "'Cormorant Garamond', Georgia, serif",
  fantasy: "'Cinzel', Georgia, serif",
  anime: "'Bowlby One', 'Arial Black', sans-serif",
  foreign: "'Oswald', 'Arial Narrow', sans-serif"
};

{
const man = (x, y, s = 1, c = '#050505') =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="-34" r="5.5"/><path d="M-7 -27Q0 -30 7 -27L9 0H-9Z"/><rect x="-6" y="-1" width="4.5" height="16"/><rect x="1.5" y="-1" width="4.5" height="16"/></g>`;

const S = {
  lighthouse: a => `
    <polygon points="104,104 200,70 200,140" fill="${a}" opacity=".22"/><polygon points="104,104 0,80 0,128" fill="${a}" opacity=".14"/>
    <path d="M150 0L138 40L150 38L132 82" stroke="#eaf2ff" stroke-width="1.6" fill="none" opacity=".75"/>
    <path d="M30 230C50 200 80 192 92 186H118C134 196 160 206 176 230Z" fill="#07090a"/>
    <path d="M92 188L97 114H111L116 188Z" fill="#d9d4cc"/><path d="M106 114H111L116 188H109Z" fill="#8c877f"/>
    <path d="M94 160H114L115 172H93ZM95 132H112L113 142H95Z" fill="#a3122a"/>
    <rect x="94" y="96" width="20" height="18" fill="#15191b"/><rect x="97" y="99" width="14" height="13" fill="${a}"/>
    <path d="M91 96L104 84L117 96Z" fill="#15191b"/><rect x="102" y="150" width="4" height="6" fill="${a}" opacity=".8"/>
    <path d="M0 224C40 214 80 230 120 220S180 226 200 220V300H0Z" fill="#05090c"/>`,
  motel: a => `
    <rect x="20" y="120" width="160" height="110" fill="#120806"/><rect x="20" y="114" width="160" height="8" fill="#0a0403"/>
    <rect x="34" y="70" width="70" height="26" rx="3" fill="none" stroke="${a}" stroke-width="2"/>
    <text x="69" y="89" text-anchor="middle" font-family="Oswald, sans-serif" font-size="15" fill="${a}">MOTEL</text>
    <rect x="44" y="96" width="3" height="18" fill="#0a0403"/><rect x="91" y="96" width="3" height="18" fill="#0a0403"/>
    <rect x="112" y="140" width="40" height="90" fill="${a}"/><rect x="112" y="140" width="40" height="90" fill="url(#doorfade)"/>
    ${man(132, 216, 1.15)}
    <rect x="38" y="148" width="40" height="28" fill="#2a1208"/><text x="132" y="134" text-anchor="middle" font-family="Inter" font-weight="600" font-size="12" fill="${a}">9</text>
    <path d="M112 230L152 230L190 280H74Z" fill="${a}" opacity=".22"/><rect y="230" width="200" height="70" fill="#080302"/>`,
  ferry: a => `
    <rect y="120" width="200" height="16" fill="#ffffff" opacity=".05"/><rect y="150" width="200" height="10" fill="#ffffff" opacity=".04"/>
    <path d="M34 196H168L156 214H46Z" fill="#040708"/><rect x="62" y="172" width="78" height="24" fill="#040708"/><rect x="88" y="154" width="22" height="18" fill="#040708"/>
    ${[0,1,2,3,4].map(i => `<rect x="${68+i*14}" y="180" width="7" height="6" fill="${a}" opacity="${i==2?.25:.9}"/>`).join('')}
    <rect x="95" y="140" width="3" height="14" fill="#040708"/>
    <path d="M0 214C30 208 60 220 100 212S170 218 200 212V300H0Z" fill="#03080a"/>
    <path d="M60 214L140 214L150 260H50Z" fill="${a}" opacity=".08"/>`,
  window: a => `
    <rect x="40" y="70" width="120" height="170" fill="#0d0a10"/><path d="M34 70L100 30L166 70Z" fill="#08060a"/>
    <rect x="58" y="96" width="30" height="40" fill="#1a1520"/><rect x="112" y="96" width="30" height="40" fill="${a}"/>
    ${man(127, 140, .95)}
    <rect x="58" y="160" width="30" height="40" fill="#1a1520"/><rect x="112" y="160" width="30" height="40" fill="#1a1520"/>
    <rect y="240" width="200" height="60" fill="#060408"/><path d="M112 136H142L160 240H96Z" fill="${a}" opacity=".08"/>`,
  bus: a => `
    <rect y="214" width="200" height="86" fill="#060609"/><rect x="0" y="236" width="200" height="2" fill="${a}" opacity=".25"/>
    <rect x="24" y="166" width="132" height="54" rx="6" fill="#0c0c12"/>
    ${[0,1,2,3].map(i => `<rect x="${32+i*28}" y="174" width="22" height="18" fill="${a}" opacity="${i==3?.95:.55}"/>`).join('')}
    ${man(127, 192, .5, '#0c0c12')}
    <circle cx="50" cy="222" r="9" fill="#000"/><circle cx="130" cy="222" r="9" fill="#000"/>
    <polygon points="156,206 200,196 200,226" fill="${a}" opacity=".3"/>
    <rect x="176" y="150" width="2.5" height="66" fill="#15151c"/><rect x="170" y="146" width="14" height="10" fill="#15151c"/>`,
  forest: a => `
    <circle cx="100" cy="62" r="20" fill="${a}" opacity=".9"/>
    ${[[8,110,.55],[44,96,.6],[80,116,.5],[122,100,.6],[160,108,.55],[194,98,.6]].map(([x,t,o]) => `<path d="M${x} 240L${x-20} 240L${x} ${t}L${x+20} 240Z" fill="#0c1a10" opacity="${o}"/>`).join('')}
    ${[[20,130],[62,140],[140,134],[182,128]].map(([x,t]) => `<path d="M${x} 250L${x-26} 250L${x} ${t}L${x+26} 250Z" fill="#030604"/>`).join('')}
    <path d="M88 236L100 214L112 236Z" fill="${a}" opacity=".9"/><path d="M100 214L104 236H96Z" fill="#7a6a40" opacity=".6"/>
    <rect y="236" width="200" height="64" fill="#020403"/>`,
  monitor: a => `
    ${[0,1,2,3,4,5,6].map(i => `<rect x="${30+i*24}" y="70" width="5" height="150" fill="#060708"/>`).join('')}
    <rect x="22" y="66" width="160" height="7" fill="#060708"/>
    <rect x="70" y="150" width="60" height="72" rx="10" fill="#d8dde2"/><rect x="78" y="160" width="44" height="30" rx="3" fill="#0b1316"/>
    <path d="M80 176H88L91 166L95 186L99 170L103 182L106 176H120" stroke="${a}" stroke-width="1.6" fill="none"/>
    ${[0,1,2].map(i => `<circle cx="${88+i*12}" cy="206" r="3" fill="#9aa3aa"/>`).join('')}
    <rect y="222" width="200" height="78" fill="#050607"/>`,
  city: a => `
    ${[[0,120,26],[24,90,22],[44,130,30],[72,70,24],[96,110,28],[122,84,26],[146,124,24],[168,96,32]].map(([x,y,w]) => `<rect x="${x}" y="${y}" width="${w}" height="${230-y}" fill="#070a0d"/>`).join('')}
    ${Array.from({length:40},(_,i)=>`<rect x="${(i*37)%196+3}" y="${95+(i*53)%120}" width="2.5" height="3" fill="${a}" opacity="${(i%3)?.25:.7}"/>`).join('')}
    <circle cx="100" cy="150" r="46" fill="none" stroke="${a}" stroke-width="1.4"/><path d="M100 98V122M100 178V202M48 150H72M128 150H152" stroke="${a}" stroke-width="1.4"/>
    ${man(100, 176, 1.2, '#000')}
    <rect y="230" width="200" height="70" fill="#040608"/>`,
  cake: a => `
    <circle cx="100" cy="130" r="90" fill="#ffe27a" opacity=".5"/>
    <g transform="rotate(-14 100 200)"><rect x="56" y="170" width="88" height="40" rx="4" fill="${a}"/><rect x="68" y="138" width="64" height="34" rx="4" fill="${a}"/><rect x="80" y="112" width="40" height="28" rx="4" fill="${a}"/>
    <path d="M56 178Q66 186 76 178T96 178T116 178T136 178T144 178" stroke="#f4b6c2" stroke-width="4" fill="none"/>
    ${man(100, 112, .6, '#3a2a1a')}${man(90, 112, .55, '#ffffff')}</g>
    ${[[30,90],[170,80],[40,170],[166,160],[150,110]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%3*2}" fill="${a}"/>`).join('')}
    ${man(164, 240, 1.3, '#2a1a0a')}<circle cx="168" cy="204" r="2" fill="#ffcf3a"/>
    <rect y="240" width="200" height="60" fill="#e0602a"/>`,
  platform: a => `
    <circle cx="100" cy="84" r="34" fill="${a}" opacity=".35"/>
    ${Array.from({length:30},(_,i)=>`<path d="M${(i*29)%200} ${(i*47)%220} l-3 10" stroke="#ffffff" stroke-width=".8" opacity=".35"/>`).join('')}
    <rect x="98" y="70" width="4" height="160" fill="#1a0a12"/><path d="M86 70H114L108 80H92Z" fill="#1a0a12"/><circle cx="100" cy="82" r="4" fill="${a}"/>
    <path d="M100 82L60 230H140Z" fill="${a}" opacity=".18"/>
    ${man(84, 228, 1.1, '#140810')}${man(116, 228, 1.05, '#140810')}<rect x="88" y="206" width="24" height="4" fill="#140810"/>
    <rect y="228" width="200" height="72" fill="#120610"/><rect y="244" width="200" height="3" fill="${a}" opacity=".3"/>`,
  planet: a => `
    ${Array.from({length:60},(_,i)=>`<circle cx="${(i*67)%200}" cy="${(i*31)%180}" r="${i%5?.5:1}" fill="#fff" opacity=".8"/>`).join('')}
    <circle cx="120" cy="110" r="62" fill="#2a4e9a"/><circle cx="120" cy="110" r="62" fill="url(#planetshade)"/>
    <ellipse cx="120" cy="110" rx="96" ry="14" fill="none" stroke="${a}" stroke-width="2" opacity=".7" transform="rotate(-16 120 110)"/>
    <path d="M0 236C40 214 70 206 100 210S160 226 200 220V300H0Z" fill="#c9dcef"/><path d="M0 250C60 236 120 246 200 238V300H0Z" fill="#8fa8c4"/>
    <g fill="#f4f7fb"><circle cx="64" cy="190" r="7"/><rect x="57" y="196" width="14" height="18" rx="3"/><rect x="58" y="214" width="5" height="10"/><rect x="65" y="214" width="5" height="10"/></g>
    <rect x="61" y="187" width="8" height="5" rx="2" fill="${a}"/><path d="M71 200L86 188" stroke="#f4f7fb" stroke-width="2"/>`,
  boat: a => `
    <circle cx="100" cy="150" r="40" fill="${a}" opacity=".9"/>
    <rect y="150" width="200" height="150" fill="#3a5a7a"/>
    ${[0,1,2,3].map(i=>`<rect x="${70-i*6}" y="${160+i*14}" width="${60+i*12}" height="2" fill="${a}" opacity="${.5-i*.1}"/>`).join('')}
    <path d="M70 200H130L118 214H82Z" fill="#fbf6ea"/><path d="M100 168L100 200H80Z" fill="#fbf6ea"/><path d="M100 172L100 200H116Z" fill="#d8d2c4"/>
    <path d="M70 216H130L118 230H82Z" fill="#fbf6ea" opacity=".25"/>
    <path d="M0 150C30 140 50 146 70 142S100 132 130 140S170 146 200 138V150H0Z" fill="#2f4a66"/>`,
  blast: a => `
    <polygon points="100,40 118,96 172,70 138,120 196,142 136,154 160,212 108,170 86,226 78,166 24,190 62,140 6,116 66,108 40,58 90,94" fill="${a}"/>
    <circle cx="100" cy="132" r="38" fill="#fff3c0"/>
    ${[[30,70],[170,60],[20,200],[180,190],[150,40]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="${6+i}" height="${4+i}" fill="#140804" transform="rotate(${i*30} ${x} ${y})"/>`).join('')}
    <rect y="226" width="200" height="74" fill="#120604"/>
    ${man(100, 254, 1.9, '#0a0402')}`,
  manor: a => `
    <circle cx="150" cy="70" r="18" fill="${a}" opacity=".85"/>
    <path d="M20 230V130L60 110V100H70V106L100 90L130 106V100H140V110L180 130V230Z" fill="#070a09"/>
    ${[[40,150],[64,150],[128,150],[152,150],[40,190],[152,190]].map(([x,y])=>`<rect x="${x}" y="${y}" width="10" height="16" fill="#151c19"/>`).join('')}
    <rect x="96" y="150" width="10" height="16" fill="${a}"/>
    <rect x="92" y="196" width="18" height="34" fill="#151c19"/>
    <circle cx="70" cy="244" r="30" fill="#d8e4de" opacity=".12" stroke="${a}" stroke-width="3"/><rect x="88" y="264" width="30" height="7" rx="3" fill="${a}" transform="rotate(40 88 264)"/>
    <path d="M62 236q4-6 8 0t-4 12zM74 250q4-6 8 0t-4 12z" fill="${a}" opacity=".8"/>
    <rect y="230" width="200" height="70" fill="#050706" opacity=".7"/>`,
  crown: a => `
    <path d="M0 210L30 150L54 180L92 110L126 170L150 140L200 200V300H0Z" fill="#2a1440"/>
    <path d="M140 140V112L146 106L152 112V140Z" fill="#120820"/><path d="M152 140V120L158 114L164 120V140Z" fill="#120820"/>
    <path d="M0 236L40 200L80 226L120 196L160 222L200 204V300H0Z" fill="#0c0514"/>
    <circle cx="100" cy="110" r="44" fill="${a}" opacity=".25"/>
    <path d="M74 126L70 92L86 108L100 84L114 108L130 92L126 126Z" fill="${a}"/><rect x="74" y="122" width="52" height="10" fill="#e08a20"/>
    ${[86,100,114].map(x=>`<circle cx="${x}" cy="127" r="2.6" fill="#b31a3a"/>`).join('')}
    ${Array.from({length:14},(_,i)=>`<circle cx="${70+(i*23)%64}" cy="${80+(i*17)%70}" r="1.2" fill="${a}"/>`).join('')}`
};

const titleSvg = (t, g, a) => {
  const font = GENRE_FONT[g];
  const words = t.split(' ');
  const lines = t.length > 13 && words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [t];
  const caps = !['romance', 'drama', 'mystery'].includes(g);
  const size = Math.min(34, 260 / Math.max(...lines.map(l => l.length)) * (caps ? (g === 'comedy' ? .88 : 1) : 1.15));
  return lines.map((l, i) => `<text x="100" y="${280 - (lines.length - 1 - i) * size * .95}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${g==='romance'||g==='mystery'?700:400}" ${g==='romance'?'font-style="italic"':''} fill="#fff">${caps ? l.toUpperCase() : l}</text>`).join('');
};

const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
window.posterSlug = slug;
window.posterSvg = (f, id) => {
  const [title, genre, , tag, top, bot, acc, scene] = f;
  return `<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title} poster">
  <defs>
   <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
   <radialGradient id="vig${id}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
   <linearGradient id="foot${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
   <filter id="grain${id}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .09 0"/></filter>
  </defs>
  <linearGradient id="doorfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
  <radialGradient id="planetshade" cx=".3" cy=".3" r=".8"><stop offset="0" stop-color="#9fd0ff" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  <rect width="200" height="300" fill="url(#sky${id})"/>
  ${window.POSTER_PHOTOS!==false?`<image href="photos/${f[8]||slug(title)}.jpg" width="200" height="300" preserveAspectRatio="xMidYMid slice"/>`:S[scene](acc)}
  <rect width="200" height="300" fill="url(#vig${id})"/>
  <rect y="190" width="200" height="110" fill="url(#foot${id})"/>
  ${titleSvg(title, genre, acc)}
  ${window.POSTER_PHOTOS===false?`<rect width="200" height="300" filter="url(#grain${id})" opacity=".7"/>`:''}
 </svg>`;
};
}
