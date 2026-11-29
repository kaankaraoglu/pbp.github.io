// The band's history in one place. The timeline, the music pages and the
// home page all read from here, so a rename, a label move or a reissue is
// entered once.
//
// Text fields are { tr, en }. `unsure: true` marks a fact the band has not
// confirmed yet; pages show it with a question mark.

// Band names over time. `to: null` means current. `start` is the month the
// name came into use (YYYY-MM); the era bar is drawn to scale from it.
export const names = [
  { name: 'Affliction', from: 1999, to: 2011, start: '1999-02' },
  { name: 'Pitch Black Process', from: 2011, to: null, start: '2011-01', unsure: true },
]

// A release is the work itself. Each time it came out is an edition.
export const releases = [
  {
    id: 'one-reality', title: 'One Reality', type: 'album',
    editions: [{ date: '2003-05', kind: 'original', label: null }],
  },
  {
    id: 'execution-is-necessary', title: 'Execution Is Necessary', type: 'album', cover: 'execution',
    spotify: '43D3hE1fJ3x9njXoUPJnks',
    editions: [{ date: '2007-07', kind: 'original', label: null }],
  },
  {
    id: 'deceiver', title: 'Deceiver', type: 'ep',
    editions: [{ date: '2013-01-02', kind: 'original', label: 'Sliptrick Records' }],
  },
  {
    id: 'hand-of-god', title: 'Hand of God?', type: 'album', cover: 'hand-of-god',
    spotify: '47yRdyCKeH9hC7TjMS4BPm', length: '42:52',
    editions: [
      { date: '2013-06-16', kind: 'original', label: 'Sliptrick Records' },
      { date: '2017', kind: 'withdrawn', label: null, unsure: true },
      { date: '2021-02-28', kind: 'reissue', label: 'Rakun Müzik' },
    ],
    tracks: ['To the Villain', 'Hand of God?', 'Deceiver', 'Fabricated Lives', 'Wither Away', 'Personal Apocalypse', 'Distant Spheres', 'Blinded', 'Sophisticated Facade', 'Affliction Defiant'],
    credits: [
      { role: { tr: 'Prodüksiyon', en: 'Produced' }, who: 'Daniel Bergstrand & PBP' },
      { role: { tr: 'Kayıt ve miks', en: 'Recorded & mixed' }, who: 'Dugout Studios, Uppsala' },
      { role: { tr: 'Mastering', en: 'Mastered' }, who: 'Thomas Eberger, Stockholm Mastering' },
    ],
  },
  {
    id: 'derin', title: 'Derin', type: 'album', cover: 'derin',
    spotify: '7FBYbZcTb9kokf6U8Lu0Q6',
    editions: [{ date: '2016-12-02', kind: 'original', label: 'Atlantis Yapım / EMP Label Group' }],
    credits: [{ role: { tr: 'Kayıt', en: 'Recorded' }, who: 'Dugout Studios, Uppsala (2015)' }],
  },
  {
    id: 'zahid-bizi-tan-eyleme', title: 'Zahid Bizi Tan Eyleme', type: 'single', from: 'SIR',
    feat: 'Hayko Cepkin',
    credits: [{ role: { tr: 'Kayıt', en: 'Recorded' }, who: 'Dugout Studios, Uppsala, with Daniel Bergstrand' }],
    editions: [{ date: '2019-03-15', kind: 'original', label: '1877 PM' }],
  },
  {
    id: 'heroes-of-2020', title: 'Heroes of 2020', type: 'single', feat: 'Cengiz Tural',
    editions: [{ date: '2020', kind: 'original', label: null }],
  },
  {
    id: 'buselik-makamina', title: 'Buselik Makamına', type: 'single', from: 'SIR',
    credits: [{ role: { tr: 'Kayıt', en: 'Recorded' }, who: 'Dugout Studios, Uppsala, with Daniel Bergstrand' }],
    editions: [{ date: '2020-11', kind: 'original', label: null }],
  },
]

// Short notes shown on a release's timeline row, keyed by `id/kind`.
const releaseNotes = {
  'one-reality/original': { tr: 'İlk albüm.', en: 'Debut album.' },
  'deceiver/original': { tr: 'Pitch Black Process adıyla ilk yayın.', en: 'First release as Pitch Black Process.' },
  'hand-of-god/original': { tr: "Uppsala'da Dugout Studios'ta, Daniel Bergstrand ile kaydedildi.", en: 'Recorded at Dugout Studios, Uppsala, with Daniel Bergstrand.' },
  'hand-of-god/withdrawn': { tr: 'Dijital platformlardan kaldırıldı.', en: 'Taken off streaming platforms.' },
  'hand-of-god/reissue': { tr: '2013 albümünün yeniden basımı.', en: 'Reissue of the 2013 album.' },
  'zahid-bizi-tan-eyleme/original': { tr: "SIR EP'sinin ilk parçası.", en: 'First track from the SIR EP.' },
  'heroes-of-2020/original': { tr: 'Karantinada, uzaktan kaydedildi.', en: 'Recorded remotely during lockdown.' },
  'buselik-makamina/original': { tr: "SIR EP'sinin ikinci parçası. Bir MFÖ yorumu.", en: 'Second track from the SIR EP. An MFÖ cover.' },
}

// Everything on the timeline that is not a release.
// kind: name | label | live | partner
export const events = [
  { date: '1999-02', kind: 'name', text: { tr: "İzmir'de Affliction adıyla kuruldu.", en: 'Formed in İzmir as Affliction.' } },
  { date: '2009-11', kind: 'live', text: { tr: "İlk Avrupa turnesi. 20'den fazla konser.", en: 'First European tour. More than 20 shows.' } },
  { date: '2010-02', kind: 'live', text: { tr: "Warbringer ile Avrupa'da 18 konser.", en: '18 dates across Europe with Warbringer.' } },
  { date: '2010', kind: 'partner', text: { tr: 'PRS Guitars sponsorluğu.', en: 'PRS Guitars endorsement.' } },
  { date: '2011', kind: 'name', unsure: true, text: { tr: '12 yılın sonunda Affliction, Pitch Black Process oldu.', en: 'After 12 years, Affliction becomes Pitch Black Process.' } },
  { date: '2013-09', kind: 'live', text: { tr: '82. İzmir Enternasyonal Fuarı ana sahnesinde çalan ilk metal grubu.', en: 'First metal band on the main stage of the 82nd İzmir International Fair.' } },
  { date: '2015', kind: 'partner', text: { tr: 'EVH ve Fender ailesine katıldı.', en: 'Joined the EVH and Fender family.' } },
  { date: '2016', kind: 'label', text: { tr: "Avrupa için EMP Label Group ile anlaştı.", en: 'Signed with EMP Label Group for Europe.' } },
  { date: '2017-09-01', kind: 'live', text: { tr: 'kRock Festival, Herson, Ukrayna.', en: 'kRock Festival, Kherson, Ukraine.' } },
  { date: '2019', kind: 'live', text: { tr: "Zahid Bizi Tan Eyleme videosuyla, Londra'da ilki düzenlenen Dünya Metal Kongresi'nde Türkiye'yi temsil etti.", en: 'Zahid Bizi Tan Eyleme chosen to represent Turkey at the first World Metal Congress, London.' } },
  { date: '2021', kind: 'label', text: { tr: "Eski albümler Rakun Müzik'e taşınıyor.", en: 'Back catalogue moves to Rakun Müzik.' } },
]

const year = (date) => Number(date.slice(0, 4))

// Name in use in a given year (the later name wins in the changeover year).
export const nameIn = (y) => [...names].reverse().find((n) => y >= n.from)?.name

// Timeline rows, grouped by year, oldest first. Each row:
// { date, kind, filter, unsure, text, release, edition }
export function timeline() {
  const rows = [
    ...events.map((e) => ({ ...e, filter: e.kind === 'live' ? 'live' : 'biz' })),
    ...releases.flatMap((r) => r.editions.map((ed) => ({
      date: ed.date,
      kind: ed.kind === 'original' ? r.type : ed.kind,
      unsure: ed.unsure,
      filter: 'rel',
      release: r,
      edition: ed,
      text: releaseNotes[`${r.id}/${ed.kind}`],
    }))),
  ].sort((a, b) => a.date.localeCompare(b.date))

  const years = []
  for (const row of rows) {
    const y = year(row.date)
    if (years.at(-1)?.year !== y) years.push({ year: y, rows: [] })
    years.at(-1).rows.push(row)
  }
  return years
}

// Current line-up, as in the band's official bio. `unsure` marks someone the band has not confirmed.
export const members = [
  { name: 'Emrah Demirel', roles: ['vocals', 'guitar'] },
  { name: 'Kerem İnci', roles: ['guitar'] },
  { name: 'Emre Demirel', roles: ['bass'] },
]

// The short bio: one dated sentence per line.
export const highlights = [
  { year: 1999, text: { tr: "İzmir'de Affliction adıyla kuruldu.", en: 'Formed in İzmir as Affliction.' } },
  { year: 2003, text: { tr: 'İlk albüm One Reality.', en: 'First album, One Reality.' } },
  { year: 2010, text: { tr: "Warbringer ile Avrupa'da 18 konser.", en: '18 dates across Europe with Warbringer.' } },
  { year: 2011, unsure: true, text: { tr: '12 yılın sonunda adı Pitch Black Process oldu.', en: 'After 12 years, the band became Pitch Black Process.' } },
  { year: 2013, text: { tr: "Hand of God? İsveç'te Daniel Bergstrand ile kaydedildi.", en: 'Hand of God?, recorded in Sweden with Daniel Bergstrand.' } },
  { year: 2019, text: { tr: "Londra'daki ilk Dünya Metal Kongresi'nde Türkiye'yi temsil etti.", en: 'Represented Turkey at the first World Metal Congress, London.' } },
]

export const collaborators = [
  { name: 'Daniel Bergstrand', what: { tr: 'Prodüktör', en: 'Producer' } },
  { name: 'Niclas Engelin', what: { tr: 'Deceiver (2021)', en: 'Deceiver (2021)' } },
  { name: 'Hayko Cepkin', what: { tr: 'Zahid Bizi Tan Eyleme', en: 'Zahid Bizi Tan Eyleme' } },
  { name: 'Cengiz Tural', what: { tr: 'Heroes of 2020', en: 'Heroes of 2020' } },
]

// The band's official bio, shown at the top of the Band page.
// One entry per paragraph. Album and single lists are built from `releases`.
export const bio = [
  {
    en: 'Pitch Black Process, formerly known as Affliction, now consisting of Emrah Demirel, Kerem İnci and Emre Demirel, formed in February 1999 in İzmir, Turkey.',
    tr: "An itibarıyla Emrah Demirel, Kerem İnci ve Emre Demirel'den oluşan Pitch Black Process, 1999'un Şubat ayında Affliction adıyla kuruldu.",
  },
  {
    en: 'After 12 years, the band made the difficult decision to change its name and continue as Pitch Black Process. PBP has released 4 albums and 3 singles.',
    tr: '12 yılın sonunda grubun adını Pitch Black Process olarak değiştirdiler. Grup şu ana kadar 4 albüm, 3 tekli yayınladı.',
  },
  {
    en: 'Zahid Bizi Tan Eyleme was chosen to represent Turkey at the World Metal Congress, held for the first time in London in 2019.',
    tr: "PBP, Zahid Bizi Tan Eyleme videosu ile, 2019 yılında Londra'da ilki düzenlenen Dünya Metal Kongresi'nde Türkiye'yi temsil etmesi için davet aldı.",
  },
  {
    en: 'Hand of God?, Derin and SIR were recorded at Dugout Studios, Sweden, with the renowned producer Daniel Bergstrand.',
    tr: "Hand of God?, Derin ve SIR, İsveç'te dünyaca ünlü prodüktör Daniel Bergstrand ile kaydedildi.",
  },
]

// Upcoming shows: { date: 'YYYY-MM-DD', venue, city }.
export const shows = []

// Where to listen. Shown as icons on the home page, in the brand colour on hover.
export const listen = [
  { label: 'Spotify', icon: 'spotify', colour: '#1ED760', url: 'https://open.spotify.com/artist/3L90fW1E5CXEebumAP3CvD' },
  { label: 'YouTube', icon: 'youtube', colour: '#FF0000', url: 'https://youtube.com/pitchblackprocess' },
]

export const links = [
  { label: 'Spotify', url: 'https://open.spotify.com/album/47yRdyCKeH9hC7TjMS4BPm' },
  { label: 'YouTube', url: 'https://youtube.com/pitchblackprocess' },
  { label: 'Facebook', url: 'https://www.facebook.com/pitchblackprocess' },
  { label: 'pitchblackprocess.com', url: 'https://www.pitchblackprocess.com/' },
]

// Every edition of every release, newest first.
export const latestEdition = () => releases
  .flatMap((r) => r.editions.filter((e) => e.kind !== 'withdrawn').map((e) => ({ release: r, edition: e })))
  .sort((a, b) => b.edition.date.localeCompare(a.edition.date))[0]
