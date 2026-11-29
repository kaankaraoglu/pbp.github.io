// The band's history in one place. The timeline, the music pages and the
// home page all read from here, so a rename, a label move or a reissue is
// entered once.
//
// Text fields are { tr, en }. `unsure: true` marks a fact the band has not
// confirmed yet; pages show it with a question mark.

// Band names over time. `to: null` means current.
export const names = [
  { name: 'Affliction', from: 1999, to: 2011 },
  { name: 'Pitch Black Process', from: 2011, to: null, unsure: true },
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
    spotify: '47yRdyCKeH9hC7TjMS4BPm',
    editions: [
      { date: '2013-06-16', kind: 'original', label: 'Sliptrick Records' },
      { date: '2021-02-28', kind: 'reissue', label: 'Rakun Müzik' },
    ],
  },
  {
    id: 'derin', title: 'Derin', type: 'album', cover: 'derin',
    spotify: '7FBYbZcTb9kokf6U8Lu0Q6',
    editions: [{ date: '2016-12-02', kind: 'original', label: 'Atlantis Yapım / EMP Label Group' }],
  },
  {
    id: 'zahid-bizi-tan-eyleme', title: 'Zahid Bizi Tan Eyleme', type: 'single', from: 'SIR',
    feat: 'Hayko Cepkin',
    editions: [{ date: '2019-03-15', kind: 'original', label: '1877 PM' }],
  },
  {
    id: 'heroes-of-2020', title: 'Heroes of 2020', type: 'single', feat: 'Cengiz Tural',
    editions: [{ date: '2020', kind: 'original', label: null }],
  },
  {
    id: 'buselik-makamina', title: 'Buselik Makamına', type: 'single', from: 'SIR',
    editions: [{ date: '2020-11', kind: 'original', label: null }],
  },
]

// Short notes shown on a release's timeline row, keyed by `id/kind`.
const releaseNotes = {
  'one-reality/original': { tr: 'İlk albüm.', en: 'Debut album.' },
  'deceiver/original': { tr: 'Pitch Black Process adıyla ilk yayın.', en: 'First release as Pitch Black Process.' },
  'hand-of-god/original': { tr: "Uppsala'da Dugout Studios'ta, Daniel Bergstrand ile kaydedildi.", en: 'Recorded at Dugout Studios, Uppsala, with Daniel Bergstrand.' },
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
  { date: '2019', kind: 'live', text: { tr: "Londra'da ilki düzenlenen Dünya Metal Kongresi'nde Türkiye'yi temsil etti.", en: 'Represented Turkey at the first World Metal Congress, London.' } },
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
      kind: ed.kind === 'reissue' ? 'reissue' : r.type,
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
