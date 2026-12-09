// Žánry a kurátorský výběr českých stanic.
// Streamy se nehardcodují (adresy se mění) – aplikace je dohledá
// v otevřeném katalogu Radio Browser podle `match` (normalizovaný název:
// malá písmena, bez diakritiky). Stačí, aby název obsahoval jednu z variant.
// `stream` = ověřená https adresa (má přednost před katalogem).

export const GENRES = [
  { id: 'all', label: 'Vše', icon: '📻', color: '#F5A623' },
  { id: 'fav', label: 'Oblíbené', icon: '★', color: '#FFD166' },
  { id: 'spoken', label: 'Povídky, hry & humor', icon: '🎭', color: '#E9C46A' },
  { id: 'news', label: 'Zprávy & slovo', icon: '🗞', color: '#4EA8DE' },
  { id: 'regional', label: 'Regionální', icon: '📍', color: '#7FB7BE' },
  { id: 'pop', label: 'Pop & hity', icon: '🎤', color: '#FF6B9A' },
  { id: 'rock', label: 'Rock & alternativa', icon: '🎸', color: '#E4572E' },
  { id: 'dance', label: 'Dance & elektro', icon: '🎧', color: '#9B5DE5' },
  { id: 'oldies', label: 'Oldies & retro', icon: '📼', color: '#F4A259' },
  { id: 'classic', label: 'Klasika & jazz', icon: '🎻', color: '#43AA8B' },
  { id: 'folk', label: 'Country, folk & dechovka', icon: '🪕', color: '#B5838D' },
  { id: 'kids', label: 'Pro děti', icon: '🧸', color: '#90BE6D' },
  { id: 'spirit', label: 'Duchovní', icon: '🕊', color: '#A0C4FF' },
];

export const CURATED = [
  // Povídky, rozhlasové hry & humor (also = zobrazit i v dalším žánru)
  { id: 'povidka', name: 'Rádio Povídka', genre: 'spoken', stream: 'https://ice3.abradio.cz/povidka128.mp3', match: ['povidka'] },
  { id: 'humor', name: 'Rádio Humor', genre: 'spoken', stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_HUMOR.aac', match: ['radio humor', 'humor 2'] },
  { id: 'diana', name: 'Comedy Club Rádio Diana', genre: 'spoken', stream: 'https://westradio.cz/listen/comedy_club/radio.mp3', alt: ['https://westradio.cz/radio/8010/radio.mp3'], match: ['comedy club'] },

  // Zprávy & mluvené slovo
  { id: 'cro-radiozurnal', name: 'ČRo Radiožurnál', genre: 'news', stream: 'https://rozhlas.stream/radiozurnal_mp3_128.mp3', match: ['radiozurnal'], exclude: ['sport'] },
  { id: 'cro-plus', name: 'ČRo Plus', genre: 'news', stream: 'https://rozhlas.stream/plus_mp3_128.mp3', match: ['cro plus', 'rozhlas plus'] },
  { id: 'cro-dvojka', name: 'ČRo Dvojka', genre: 'news', also: ['spoken'], stream: 'https://rozhlas.stream/dvojka_mp3_128.mp3', match: ['dvojka'] },
  { id: 'cro-rzsport', name: 'ČRo Radiožurnál Sport', genre: 'news', match: ['radiozurnal sport'] },

  // Pop & hity
  { id: 'evropa2', name: 'Evropa 2', genre: 'pop', match: ['evropa 2'] },
  { id: 'frekvence1', name: 'Frekvence 1', genre: 'pop', match: ['frekvence 1'] },
  { id: 'impuls', name: 'Rádio Impuls', genre: 'pop', match: ['radio impuls', 'impuls'] },
  { id: 'kiss', name: 'Kiss', genre: 'pop', stream: 'https://icecast4.play.cz/kiss128.mp3', match: ['radio kiss', 'kiss 98'] },
  { id: 'hitradio', name: 'Hitrádio', genre: 'pop', match: ['hitradio'] },
  { id: 'fajn', name: 'Fajn Rádio', genre: 'pop', match: ['fajn'] },
  { id: 'krokodyl', name: 'Rádio Krokodýl', genre: 'pop', stream: 'https://icecast-u2.play.cz/krokodyl128.mp3', match: ['krokodyl'] },
  { id: 'cas', name: 'Rádio Čas', genre: 'pop', match: ['radio cas'], exclude: ['rock'] },

  // Rock & alternativa
  { id: 'rockradio', name: 'Rock Radio', genre: 'rock', match: ['rock radio'] },
  { id: 'beat', name: 'Radio Beat', genre: 'rock', stream: 'https://icecast2.play.cz/beat128aac', match: ['radio beat'] },
  { id: 'radio1', name: 'Radio 1', genre: 'rock', match: ['radio 1'], exclude: ['radio 10', 'radio 11'] },
  { id: 'wave', name: 'ČRo Radio Wave', genre: 'rock', stream: 'https://rozhlas.stream/wave_mp3_128.mp3', match: ['radio wave', 'cro wave'] },
  { id: 'cas-rock', name: 'Rádio Čas Rock', genre: 'rock', match: ['cas rock'] },

  // Dance & elektro
  { id: 'dance', name: 'Dance Radio', genre: 'dance', match: ['dance radio'] },
  { id: 'spin', name: 'Rádio Spin', genre: 'dance', stream: 'https://icecast4.play.cz/spin128.mp3', match: ['spin'] },

  // Oldies & retro
  { id: 'blanik', name: 'Rádio Blaník', genre: 'oldies', match: ['blanik'] },
  { id: 'retro-diana', name: 'Retro Club Rádio Diana', genre: 'oldies', stream: 'https://westradio.cz/listen/retro_club/radio.mp3', match: ['retro club'] },
  { id: 'oldies', name: 'Oldies Rádio', genre: 'oldies', match: ['oldies radio', 'oldiesradio'] },
  { id: 'cro-pohoda', name: 'ČRo Pohoda', genre: 'oldies', stream: 'https://rozhlas.stream/pohoda.mp3', match: ['pohoda'] },

  // Klasika & jazz
  { id: 'cro-vltava', name: 'ČRo Vltava', genre: 'classic', also: ['spoken'], stream: 'https://rozhlas.stream/vltava_mp3_128.mp3', match: ['vltava'] },
  { id: 'cro-ddur', name: 'ČRo D-dur', genre: 'classic', match: ['d dur'] },
  { id: 'cro-jazz', name: 'ČRo Jazz', genre: 'classic', stream: 'https://rozhlas.stream/jazz.mp3', match: ['cro jazz', 'rozhlas jazz'] },
  { id: 'classic-praha', name: 'Classic Praha', genre: 'classic', stream: 'https://icecast8.play.cz/classic128.mp3', match: ['classic praha', 'classic fm'] },

  // Country, folk & dechovka
  { id: 'country', name: 'Country Radio', genre: 'folk', stream: 'https://icecast4.play.cz/country128.mp3', match: ['country radio'] },

  // Pro děti
  { id: 'pohadka', name: 'Rádio Pohádka', genre: 'kids', stream: 'https://ice3.radia.cz/pohadka128.mp3', match: ['pohadka'] },
  { id: 'cro-junior', name: 'Rádio Junior', genre: 'kids', stream: 'https://rozhlas.stream/radio_junior.mp3', match: ['junior'] },

  // Duchovní
  { id: 'proglas', name: 'Rádio Proglas', genre: 'spirit', stream: 'https://icecast2.play.cz/proglas128', match: ['proglas'] },
  { id: 'radio7', name: 'Rádio 7', genre: 'spirit', stream: 'https://icecast8.play.cz/radio7-128.mp3', match: ['radio 7'], exclude: ['radio 70'] },

  // ---- doplněno 12/2026 (všechny adresy ověřeny přehráním) ----
  // Regionální stanice Českého rozhlasu
  { id: 'cro-brno', name: 'ČRo Brno', genre: 'regional', stream: 'https://rozhlas.stream/brno.mp3', match: ['rozhlas brno', 'cro brno'] },
  { id: 'cro-cb', name: 'ČRo České Budějovice', genre: 'regional', stream: 'https://rozhlas.stream/ceske_budejovice.mp3', match: ['rozhlas ceske budejovice', 'cro ceske budejovice'] },
  { id: 'cro-hk', name: 'ČRo Hradec Králové', genre: 'regional', stream: 'https://rozhlas.stream/hradec_kralove.mp3', match: ['rozhlas hradec kralove', 'cro hradec kralove'] },
  { id: 'cro-kv', name: 'ČRo Karlovy Vary', genre: 'regional', stream: 'https://rozhlas.stream/karlovy_vary.mp3', match: ['rozhlas karlovy vary', 'cro karlovy vary'] },
  { id: 'cro-liberec', name: 'ČRo Liberec', genre: 'regional', stream: 'https://rozhlas.stream/liberec.mp3', match: ['rozhlas liberec', 'cro liberec'] },
  { id: 'cro-olomouc', name: 'ČRo Olomouc', genre: 'regional', stream: 'https://rozhlas.stream/olomouc.mp3', match: ['rozhlas olomouc', 'cro olomouc'] },
  { id: 'cro-ostrava', name: 'ČRo Ostrava', genre: 'regional', stream: 'https://rozhlas.stream/ostrava.mp3', match: ['rozhlas ostrava', 'cro ostrava'] },
  { id: 'cro-pardubice', name: 'ČRo Pardubice', genre: 'regional', stream: 'https://rozhlas.stream/pardubice.mp3', match: ['rozhlas pardubice', 'cro pardubice'] },
  { id: 'cro-plzen', name: 'ČRo Plzeň', genre: 'regional', stream: 'https://rozhlas.stream/plzen.mp3', match: ['rozhlas plzen', 'cro plzen'] },
  { id: 'cro-sever', name: 'ČRo Sever', genre: 'regional', stream: 'https://rozhlas.stream/sever.mp3', match: ['rozhlas sever', 'cro sever'] },
  { id: 'cro-sc', name: 'ČRo Střední Čechy', genre: 'regional', stream: 'https://rozhlas.stream/region.mp3', match: ['rozhlas stredni cechy', 'cro stredni cechy', 'cro region'] },
  { id: 'cro-vysocina', name: 'ČRo Vysočina', genre: 'regional', stream: 'https://rozhlas.stream/vysocina.mp3', match: ['rozhlas vysocina', 'cro vysocina'] },
  { id: 'cro-zlin', name: 'ČRo Zlín', genre: 'regional', stream: 'https://rozhlas.stream/zlin.mp3', match: ['rozhlas zlin', 'cro zlin'] },
  { id: 'cro-rpi', name: 'Radio Prague International', genre: 'news', stream: 'https://rozhlas.stream/cro7_mp3_128.mp3', match: ['radio prague international'] },

  // Regionální soukromé stanice
  { id: 'hana', name: 'Rádio Haná', genre: 'regional', stream: 'https://icecast8.play.cz/hana128.mp3', match: ['hana'] },
  { id: 'signal', name: 'Signál Rádio', genre: 'regional', stream: 'https://icecast1.play.cz/signal128.mp3', match: ['signal radio'], exclude: ['brno'] },
  { id: 'signal-brno', name: 'Signál Rádio Brno', genre: 'regional', stream: 'https://icecast6.play.cz/signal-brno128.mp3', match: ['signal radio brno'] },
  { id: 'hit-orion', name: 'Hitrádio Orion', genre: 'regional', stream: 'https://ice.abradio.cz/orion128.mp3', match: ['hitradio orion', 'hit radio orion'] },
  { id: 'hit-fm', name: 'Hitrádio FM', genre: 'regional', stream: 'https://ice.abradio.cz/hitradiofm128.mp3', match: ['hitradio fm'], exclude: ['crystal', 'plus'] },
  { id: 'hit-crystal', name: 'Hitrádio FM Crystal', genre: 'regional', stream: 'https://ice.abradio.cz/crystal128.mp3', match: ['fm crystal'] },
  { id: 'hit-vysocina', name: 'Hitrádio Vysočina', genre: 'regional', stream: 'https://ice5.abradio.cz/hitvysocina128.mp3', match: ['hitradio vysocina'] },
  { id: 'hit-citybrno', name: 'Hitrádio City Brno', genre: 'regional', stream: 'https://ice.abradio.cz/magicbrno128.mp3', match: ['hitradio city brno'] },
  { id: 'kiss-delta', name: 'Kiss Delta', genre: 'regional', stream: 'https://icecast1.play.cz/kissdelta192.mp3', match: ['kiss delta'] },
  { id: 'kiss-hady', name: 'Kiss Hády', genre: 'regional', stream: 'https://icecast8.play.cz/kisshady128.mp3', match: ['kiss hady'] },
  { id: 'kiss-proton', name: 'Kiss Proton', genre: 'regional', stream: 'https://icecast1.play.cz/kissproton128.mp3', match: ['kiss proton'] },
  { id: 'kromeriz', name: 'Rádio Kroměříž', genre: 'regional', stream: 'https://icecast6.play.cz/radio-kromeriz128.mp3', match: ['kromeriz'] },
  { id: 'ostravan', name: 'Radio Ostravan', genre: 'regional', stream: 'https://icecast9.play.cz/radio-ostravan-256.mp3', match: ['ostravan'] },
  { id: 'jih', name: 'Rádio Jih', genre: 'regional', stream: 'https://icecast6.play.cz/jih128.mp3', match: ['radio jih'], exclude: ['cimbalka'] },
  { id: 'free-brno', name: 'Free Rádio Brno', genre: 'regional', stream: 'https://icecast8.play.cz/freeradio128.mp3', match: ['free radio'] },

  // Pop
  { id: 'bonton', name: 'Rádio Bonton', genre: 'pop', stream: 'https://ice.actve.net/fm-bonton-128', match: ['radio bonton'] },
  { id: 'expres', name: 'Expres FM', genre: 'pop', stream: 'https://icecast8.play.cz/expres128mp3', match: ['express fm', 'expres fm', 'expresradio'] },
  { id: 'hey', name: 'HEY Rádio', genre: 'pop', stream: 'https://icecast3.play.cz/hey-radio128.mp3', match: ['hey radio'] },

  // Rock
  { id: 'rockmax', name: 'Rock Max', genre: 'rock', stream: 'https://ice.abradio.cz/rockmax256.mp3', match: ['rock max'] },
  { id: 'fajnrock', name: 'Fajn Rock Music', genre: 'rock', stream: 'https://icecast2.play.cz/fajnrock192.mp3', match: ['fajn rock'] },
  { id: 'sumava', name: 'Rock Rádio Šumava', genre: 'rock', stream: 'https://ice.abradio.cz/sumava128.mp3', match: ['rock radio sumava'] },
  { id: 'rockzabava', name: 'Rocková zábava', genre: 'rock', stream: 'https://ice.abradio.cz/rockzabava128.mp3', match: ['rockova zabava'] },
  { id: 'skyrock', name: 'SKYROCK', genre: 'rock', stream: 'https://icecast8.play.cz/skyrock128.mp3', match: ['skyrock'] },
  { id: 'metalomanie', name: 'Metalománie', genre: 'rock', stream: 'https://ice.abradio.cz/metalomanie128.mp3', match: ['metalomanie'] },

  // Dance
  { id: 'seejay', name: 'SeeJay Radio', genre: 'dance', stream: 'https://icecast6.play.cz/seejay128.mp3', match: ['seejay'] },

  // Oldies
  { id: 'f1-legendy', name: 'Frekvence 1 Legendy', genre: 'oldies', stream: 'https://ice.actve.net/web-f1-legendy', match: ['youradio legendy'] },
  { id: 'f1-80', name: 'Frekvence 1 Osmdesátky', genre: 'oldies', stream: 'https://ice.actve.net/web-80', match: ['youradio osmdesatky'] },
  { id: 'f1-cs', name: 'Československé hity', genre: 'oldies', stream: 'https://ice.actve.net/web-e2-csweb', match: ['ceskoslovenske hity'] },
  { id: 'radiomb', name: 'Rádio MB', genre: 'oldies', stream: 'https://icecast3.play.cz/radiomb.mp3', match: ['radio mb'] },

  // Country, folk & lidovky
  { id: 'samson', name: 'Rádio Samson', genre: 'folk', stream: 'https://icecast8.play.cz/samsonfm128.mp3', match: ['samson'] },
  { id: 'cimbalka', name: 'Rádio Jih Cimbálka', genre: 'folk', stream: 'https://icecast6.play.cz/jihcimbalka128.mp3', match: ['cimbalka'] },

  // Pro děti
  { id: 'pigy-pohadky', name: 'Pigy – Pohádky', genre: 'kids', stream: 'https://ice.actve.net/web-pg-pohadky', match: ['pigy cz pohadky', 'pigy pohadky'] },
  { id: 'pigy-pisnicky', name: 'Pigy – Písničky z pohádek', genre: 'kids', stream: 'https://ice.actve.net/web-pg-pisnicky', match: ['pisnicky z pohadek'] },
  { id: 'pigy-disko', name: 'Pigy – Disko Trysko', genre: 'kids', stream: 'https://ice.actve.net/web-pg-disko', match: ['disko trysko'] },

  // Duchovní
  { id: 'vaticana', name: 'Rádio Vatikán (česky)', genre: 'spirit', stream: 'https://radio.vaticannews.va/stream-cs', match: ['vaticana cestina'] },
];

// Mapování tagů z katalogu na žánry (pro stanice mimo kurátorský výběr).
export const TAG_RULES = [
  ['kids', ['child', 'kids', 'deti', 'pohadk']],
  ['regional', ['regional', 'local', 'regionalni']],
  ['spoken', ['comedy', 'humor', 'stories', 'audiobook', 'drama', 'povid', 'spoken word']],
  ['spirit', ['christian', 'krestan', 'religio', 'catholic', 'gospel']],
  ['news', ['news', 'talk', 'zpravy', 'publicservice', 'public radio', 'information', 'sport']],
  ['classic', ['classical', 'klasick', 'jazz', 'blues', 'opera', 'swing']],
  ['folk', ['country', 'folk', 'dechov', 'trampsk', 'polka', 'bluegrass']],
  ['dance', ['dance', 'electro', 'techno', 'house', 'trance', 'edm', 'dnb', 'drum and bass', 'club']],
  ['rock', ['rock', 'metal', 'punk', 'alternative', 'indie', 'grunge']],
  ['oldies', ['oldies', 'retro', '60s', '70s', '80s', '90s', 'classic hits', 'evergreen', 'disco']],
  ['pop', ['pop', 'hits', 'top 40', 'chart', 'contemporary']],
];

export const normalize = (s = '') =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export function genreFromTags(tags = '', name = '') {
  const hay = normalize(tags + ' ' + name);
  for (const [genre, words] of TAG_RULES) {
    if (words.some((w) => hay.includes(normalize(w)))) return genre;
  }
  return null;
}

export const genreById = (id) => GENRES.find((g) => g.id === id) || GENRES[0];
