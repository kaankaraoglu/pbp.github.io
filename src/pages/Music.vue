<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { names, nameIn, releases } from '../data/history'

const first = (r) => r.editions[0].date
const year = (date) => Number(date.slice(0, 4))
const newest = [...releases].sort((a, b) => first(b).localeCompare(first(a)))
const isOld = (r) => nameIn(year(first(r))) === names[0].name
const groups = computed(() => [
  { key: 'albums', items: newest.filter((r) => r.type !== 'single' && !isOld(r)) },
  { key: 'singles', items: newest.filter((r) => r.type === 'single') },
  { key: 'asAffliction', items: newest.filter((r) => isOld(r)) },
])

// The selected release lives in the URL hash, e.g. /music/#hand-of-god.
const pick = () => releases.find((r) => r.id === location.hash.slice(1)) ?? newest.find((r) => r.type === 'album')
const current = ref(pick())
const onHash = () => { current.value = pick() }
onMounted(() => addEventListener('hashchange', onHash))
onUnmounted(() => removeEventListener('hashchange', onHash))

const years = (r) => [...new Set(r.editions.filter((e) => e.kind !== 'withdrawn').map((e) => e.date.slice(0, 4)))].join(' / ')
const typeLabel = (r) => t('kinds')[r.type]
</script>

<template>
  <Layout current="Music">
    <div class="music">
      <nav class="shelf" :aria-label="t('discography')">
        <template v-for="g in groups" :key="g.key">
          <h2 class="eyebrow">{{ t(g.key) }}</h2>
          <a v-for="r in g.items" :key="r.id" :href="`#${r.id}`" :aria-current="current.id === r.id ? 'true' : null">
            <img v-if="r.cover" :src="`/covers/${r.cover}.jpg`" alt="" width="44" height="44">
            <span v-else class="ph" aria-hidden="true">{{ r.type === 'single' ? 'S' : r.type.toUpperCase() }}</span>
            <span lang="en">{{ r.title }}<small>{{ typeLabel(r) }} · {{ years(r) }}</small></span>
          </a>
        </template>
      </nav>

      <article class="release" :key="current.id">
        <div class="head">
          <img v-if="current.cover" :src="`/covers/${current.cover}.jpg`" :alt="current.title" width="300" height="300">
          <div v-else class="ph big" aria-hidden="true">{{ current.title }}</div>
          <div>
            <p class="eyebrow">{{ typeLabel(current) }} · {{ year(first(current)) }}<template v-if="current.from"> · SIR EP</template></p>
            <h1 class="display" lang="en">{{ current.title }}</h1>
            <p class="meta">
              <template v-if="current.tracks">{{ current.tracks.length }} {{ t('tracks').toLowerCase() }}</template>
              <template v-if="current.length"> · {{ current.length }}</template>
              <template v-if="current.feat"> {{ lang === 'tr' ? `${current.feat} ile` : `with ${current.feat}` }}</template>
            </p>
            <p v-if="current.spotify" class="listen">
              <a :href="`https://open.spotify.com/album/${current.spotify}`" target="_blank" rel="noopener">Spotify ↗</a>
            </p>
          </div>
        </div>

        <section>
          <h2 class="eyebrow">{{ t('editions') }}</h2>
          <div class="scroll">
            <table>
              <thead><tr><th>{{ t('date') }}</th><th>{{ t('edition') }}</th><th>{{ t('label') }}</th><th>{{ t('as') }}</th></tr></thead>
              <tbody>
                <tr v-for="e in current.editions" :key="e.date + e.kind">
                  <td class="d">{{ e.date }}<abbr v-if="e.unsure" class="q" :title="t('unsure')">?</abbr></td>
                  <td><span class="badge" :class="{ mark: e.kind === 'reissue' }">{{ t('kinds')[e.kind] }}</span></td>
                  <td>{{ e.label ?? (e.kind === 'withdrawn' ? '' : t('labelUnknown')) }}</td>
                  <td lang="en">{{ e.kind === 'withdrawn' ? '' : nameIn(year(e.date)) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div class="cols">
          <section v-if="current.tracks">
            <h2 class="eyebrow">{{ t('tracks') }}</h2>
            <ol class="tracks" lang="en"><li v-for="tr in current.tracks" :key="tr">{{ tr }}</li></ol>
          </section>
          <section v-if="current.credits">
            <h2 class="eyebrow">{{ t('credits') }}</h2>
            <dl class="credits">
              <template v-for="c in current.credits" :key="c.who"><dt>{{ c.role[lang] }}</dt><dd>{{ c.who }}</dd></template>
            </dl>
          </section>
        </div>
      </article>
    </div>
  </Layout>
</template>

<style>
.music { display:grid; grid-template-columns:14rem minmax(0, 1fr); gap:2.5rem; margin-top:2rem; }
.shelf { display:grid; gap:.6rem; align-content:start; }
.shelf h2 { margin:1rem 0 .2rem; border:0; padding:0; }
.shelf h2:first-child { margin-top:0; }
.shelf a { display:grid; grid-template-columns:2.75rem minmax(0, 1fr); gap:.75rem; align-items:center; text-decoration:none; color:var(--dim); font-size:.9rem; line-height:1.25; }
.shelf a:hover, .shelf a[aria-current] { color:var(--fg); }
.shelf a[aria-current] img, .shelf a[aria-current] .ph { outline:1px solid var(--fg); outline-offset:2px; }
.shelf small { display:block; font:400 .68rem/1.5 var(--mono); }
.shelf img { width:2.75rem; height:2.75rem; object-fit:cover; display:block; }
.ph { width:2.75rem; height:2.75rem; display:grid; place-items:center; background:var(--era); color:var(--dim); font:600 .6rem/1 var(--mono); }
.ph.big { width:100%; height:auto; aspect-ratio:1; padding:1rem; text-align:center; font-size:.9rem; line-height:1.3; }

.release { display:grid; grid-template-columns:minmax(0, 1fr); gap:2rem; min-width:0; }
.release > * { min-width:0; }
.release h2 { margin:0 0 .75rem; border:0; padding:0; }
.head { display:grid; grid-template-columns:minmax(0, 16rem) minmax(0, 1fr); gap:1.75rem; align-items:end; }
.head img { width:100%; height:auto; display:block; }
.head p { margin:0; }
.head h1 { font-size:clamp(2.5rem, 6vw, 4.25rem); margin:.4rem 0 .6rem; text-wrap:balance; }
.meta { font:400 .8rem/1.6 var(--mono); color:var(--dim); }
.listen { margin-top:1rem !important; }
.listen a { display:inline-block; font:600 .7rem/1 var(--mono); letter-spacing:.08em; text-transform:uppercase; padding:.65rem .8rem; background:var(--fg); color:var(--bg); text-decoration:none; }
.listen a:hover { background:var(--dim); color:var(--bg); }
.scroll { overflow-x:auto; }
table { border-collapse:collapse; width:100%; font-size:.9rem; min-width:30rem; }
th { text-align:left; font:600 .65rem/1 var(--mono); letter-spacing:.1em; text-transform:uppercase; color:var(--dim); padding:0 .75rem .6rem 0; }
td { padding:.6rem .75rem .6rem 0; border-top:1px solid var(--line); vertical-align:top; }
td.d { font:400 .8rem/1.6 var(--mono); font-variant-numeric:tabular-nums; white-space:nowrap; }
.badge { font:600 .6rem/1 var(--mono); letter-spacing:.08em; text-transform:uppercase; padding:.25rem .35rem; border:1px solid var(--line); color:var(--dim); white-space:nowrap; }
.badge.mark { color:var(--bg); background:var(--accent); border-color:var(--accent); }
.cols { display:grid; grid-template-columns:repeat(auto-fit, minmax(14rem, 1fr)); gap:2rem; }
.tracks { margin:0; padding:0; list-style:none; counter-reset:t; font-size:.9rem; }
.tracks li { counter-increment:t; padding:.25rem 0; }
.tracks li::before { content:counter(t, decimal-leading-zero); font:400 .7rem/1 var(--mono); color:var(--dim); margin-right:.75rem; }
.credits { margin:0; display:grid; grid-template-columns:max-content minmax(0, 1fr); gap:.4rem 1rem; font-size:.9rem; }
.credits dt { font:400 .75rem/1.7 var(--mono); color:var(--dim); }
.credits dd { margin:0; }
@media (max-width: 48rem) {
  .music { grid-template-columns:minmax(0, 1fr); }
  .shelf { grid-template-columns:repeat(auto-fill, minmax(10rem, 1fr)); }
  .shelf h2 { grid-column:1 / -1; }
  .head { grid-template-columns:1fr; } .head img, .ph.big { max-width:14rem; }
}
</style>
