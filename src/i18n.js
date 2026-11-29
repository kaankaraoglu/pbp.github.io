import { ref, watchEffect } from 'vue'

export const messages = {
  en: {
    home: 'Home', timeline: 'Timeline', music: 'Music', shows: 'Shows', about: 'Band', contact: 'Contact',
    noShows: 'No shows announced.',
    members: 'Line-up', albums: 'Albums & EPs', singles: 'Singles', asAffliction: 'As Affliction',
    filters: { all: 'All', rel: 'Releases', biz: 'Name & label', live: 'Live' },
    kinds: { name: 'Name', label: 'Label', live: 'Live', partner: 'Partner', album: 'Album', ep: 'EP', single: 'Single', reissue: 'Reissue', withdrawn: 'Withdrawn', original: 'Original' },
    today: 'today', filterLabel: 'Filter the timeline', namesLabel: 'Band names over time',
    unsure: 'Not yet confirmed', labelUnknown: 'Label unknown', firstOut: 'first released',
    editions: 'Editions', credits: 'Credits', tracks: 'Tracks', trackCount: 'tracks', listen: 'Listen',
    date: 'Date', edition: 'Edition', label: 'Label', as: 'Released as',
    who: 'Who', latest: 'Latest', next: 'Next', inShort: 'In short', fullTimeline: 'Full timeline',
    whoTitle: 'Metal from İzmir', whoText: 'Formed in 1999 as Affliction.', noDates: 'No dates yet', booking: 'Get in touch',
    tagline: 'Metal · İzmir · since 1999', upcoming: 'Upcoming', past: 'Selected past shows',
    worked: 'Worked with', links: 'Links', discography: 'Discography', bio: 'Biography', albumsOnly: 'Albums',
    roles: { vocals: 'Vocals', guitar: 'Guitar', bass: 'Bass', drums: 'Drums' },
  },
  tr: {
    home: 'Ana Sayfa', timeline: 'Tarihçe', music: 'Müzik', shows: 'Konserler', about: 'Grup', contact: 'İletişim',
    noShows: 'Duyurulmuş konser yok.',
    members: 'Kadro', albums: 'Albümler ve EP\'ler', singles: 'Single\'lar', asAffliction: 'Affliction adıyla',
    filters: { all: 'Tümü', rel: 'Yayınlar', biz: 'İsim ve şirket', live: 'Sahne' },
    kinds: { name: 'İsim', label: 'Şirket', live: 'Sahne', partner: 'Sponsor', album: 'Albüm', ep: 'EP', single: 'Single', reissue: 'Yeni basım', withdrawn: 'Kaldırıldı', original: 'İlk basım' },
    today: 'bugün', filterLabel: 'Tarihçeyi süz', namesLabel: 'Yıllar içinde grubun adı',
    unsure: 'Henüz doğrulanmadı', labelUnknown: 'Şirket bilinmiyor', firstOut: 'ilk yayın',
    editions: 'Basımlar', credits: 'Künye', tracks: 'Parçalar', trackCount: 'parça', listen: 'Dinle',
    date: 'Tarih', edition: 'Basım', label: 'Şirket', as: 'Grup adı',
    who: 'Kim', latest: 'En son', next: 'Sırada', inShort: 'Kısaca', fullTimeline: 'Tüm tarihçe',
    whoTitle: 'İzmir\'den metal', whoText: '1999\'da Affliction adıyla kuruldu.', noDates: 'Henüz tarih yok', booking: 'İletişime geç',
    tagline: 'Metal · İzmir · 1999\'dan beri', upcoming: 'Yaklaşan', past: 'Geçmişten seçmeler',
    worked: 'Birlikte çalıştıkları', links: 'Bağlantılar', discography: 'Diskografi', bio: 'Biyografi', albumsOnly: 'Albümler',
    roles: { vocals: 'Vokal', guitar: 'Gitar', bass: 'Bas', drums: 'Davul' },
  },
}

const saved = localStorage.getItem('lang')
export const lang = ref(saved in messages ? saved : 'tr')

watchEffect(() => {
  document.documentElement.lang = lang.value
  localStorage.setItem('lang', lang.value)
})

export const t = (key) => messages[lang.value][key]
