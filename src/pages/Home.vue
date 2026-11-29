<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { highlights, latestEdition, shows } from '../data/history'

const latest = latestEdition()
const next = shows[0]

// Until there is a band photo, the hero shows slow grey smoke with film grain,
// drawn once per size. Same seed every time, so it always looks the same.
const smoke = ref(null)
function draw() {
  const c = smoke.value
  if (!c) return
  const ctx = c.getContext('2d')
  const w = (c.width = c.offsetWidth)
  const h = (c.height = c.offsetHeight)
  ctx.fillStyle = '#0a0a0b'
  ctx.fillRect(0, 0, w, h)
  let s = 7
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = h * (0.15 + r() * 0.75), rad = 60 + r() * 260
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    const a = 0.03 + r() * 0.07
    g.addColorStop(0, `rgba(205,200,190,${a})`)
    g.addColorStop(1, 'rgba(205,200,190,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2)
  }
  const img = ctx.getImageData(0, 0, w, h), d = img.data
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 22; d[i] += n; d[i + 1] += n; d[i + 2] += n }
  ctx.putImageData(img, 0, 0)
  const v = ctx.createLinearGradient(0, 0, 0, h)
  v.addColorStop(0, 'rgba(10,10,11,.55)')
  v.addColorStop(0.5, 'rgba(10,10,11,0)')
  v.addColorStop(1, 'rgba(10,10,11,.9)')
  ctx.fillStyle = v
  ctx.fillRect(0, 0, w, h)
}
// Redraw only when the hero's size changes (its height follows the window).
let size = ''
const onResize = () => { const c = smoke.value; const now = c && `${c.offsetWidth}x${c.offsetHeight}`; if (now && now !== size) { size = now; draw() } }
onMounted(() => { onResize(); addEventListener('resize', onResize) })
onUnmounted(() => removeEventListener('resize', onResize))
</script>

<template>
  <Layout current="Home">
    <template #hero>
      <section class="hero">
        <canvas ref="smoke" class="smoke" aria-hidden="true"></canvas>
        <div class="centre">
          <h1 lang="en"><img src="/logo.png" alt="Pitch Black Process" width="3600" height="471"></h1>
          <p class="eyebrow">{{ t('tagline') }}</p>
        </div>
        <div class="card">
          <a href="/timeline/">
            <span class="eyebrow">{{ t('who') }}</span>
            <span class="v">{{ t('whoTitle') }}</span>
            <span class="s">{{ t('whoText') }} <em lang="en">Pitch Black Process</em> · 2011<abbr class="q" :title="t('unsure')">?</abbr></span>
          </a>
          <a :href="`/music/#${latest.release.id}`">
            <span class="eyebrow">{{ t('latest') }}</span>
            <span class="v" lang="en">{{ latest.release.title }}</span>
            <span class="s"><em v-if="latest.edition.kind === 'reissue'">{{ t('kinds').reissue }}</em>{{ latest.edition.kind === 'reissue' ? ' · ' : '' }}{{ latest.edition.date.slice(0, 4) }}<template v-if="latest.edition.label"> · {{ latest.edition.label }}</template> →</span>
          </a>
          <a :href="next ? '/shows/' : '/contact/'">
            <span class="eyebrow">{{ t('next') }}</span>
            <span class="v">{{ next ? `${next.city}, ${next.date}` : t('noDates') }}</span>
            <span class="s">{{ next ? next.venue : t('booking') }} →</span>
          </a>
        </div>
      </section>
    </template>

    <section class="short">
      <h2 class="display">{{ t('inShort') }}</h2>
      <div>
        <ol>
          <li v-for="h in highlights" :key="h.year"><span>{{ h.year }}<abbr v-if="h.unsure" class="q" :title="t('unsure')">?</abbr></span>{{ h.text[lang] }}</li>
        </ol>
        <p><a class="more" href="/timeline/">{{ t('fullTimeline') }} →</a></p>
      </div>
    </section>
  </Layout>
</template>

<style>
/* Full-bleed hero over the smoke canvas. To use a band photo instead,
   add it to public/ and set background:url(/hero.jpg) center/cover on .hero
   with .smoke hidden. */
.hero { position:relative; isolation:isolate; min-height:min(78vh, 46rem); display:grid; grid-template-rows:1fr auto; background:var(--bg); }
.smoke { position:absolute; inset:0; width:100%; height:100%; z-index:-1; display:block; }
.hero .centre { align-self:end; display:grid; gap:1.25rem; justify-items:center; text-align:center; padding:6rem 1rem 2.5rem; }
.hero h1 { margin:0; }
.hero h1 img { display:block; width:min(86vw, 46rem); height:auto; }
.hero .eyebrow { margin:0; letter-spacing:.22em; }
.card { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); border-top:1px solid var(--line); border-bottom:1px solid var(--line); background:rgba(10,10,11,.85); }
.card a { display:grid; gap:.4rem; align-content:start; padding:1.25rem 1.75rem; text-decoration:none; border-right:1px solid var(--line); min-width:0; }
.card a:last-child { border-right:0; }
.card a:hover { background:#141414; color:var(--fg); }
.card .v { font:800 1.35rem/1.1 var(--display); font-stretch:75%; text-transform:uppercase; }
.card .s { color:var(--dim); font-size:.85rem; }
.card em { color:var(--accent); font-style:normal; }
.short { display:grid; grid-template-columns:minmax(0, 14rem) minmax(0, 1fr); gap:2rem; padding:3.5rem 0 1rem; }
.short h2 { font-size:1.6rem; border:0; padding:0; }
.short ol { list-style:none; margin:0; padding:0; display:grid; gap:.75rem; font-size:1.1rem; }
.short li { display:grid; grid-template-columns:3.5rem minmax(0, 1fr); gap:.75rem; }
.short li span { font:400 .8rem/2 var(--mono); color:var(--dim); font-variant-numeric:tabular-nums; }
.more { font:600 .7rem/1 var(--mono); letter-spacing:.1em; text-transform:uppercase; text-decoration:none; color:var(--dim); }
.more:hover { color:var(--fg); }
/* Wider than a phone: the home page fills exactly one screen. The hero takes
   whatever height the strip, bio and footer leave (flex), and the logo shrinks
   on short screens so it all still fits. */
@media (min-width: 40.0625rem) {
  #app:has(.hero) { display:flex; flex-direction:column; min-height:100vh; min-height:100dvh; }
  #app:has(.hero) > main { width:100%; }
  #app:has(.hero) > footer { padding:1.5rem 1rem; }
  .hero { min-height:0; flex:1 0 auto; }
  .hero .centre { padding:4.25rem 1rem 1.5rem; gap:1rem; }
  .hero h1 img { width:max(12rem, min(86vw, 46rem, calc((100vh - 36rem) * 7.64))); width:max(12rem, min(86vw, 46rem, calc((100dvh - 36rem) * 7.64))); }
  .card a { padding:1rem 1.75rem; }
  .short { padding:2rem 0 0; }
  .short ol { gap:.4rem; font-size:1.05rem; }
}
@media (min-width: 40.0625rem) and (max-height: 50rem) {
  .short { padding-top:1.25rem; }
  .short ol { gap:.15rem; font-size:1rem; }
  .card a { padding:.75rem 1.75rem; gap:.25rem; }
}
@media (max-width: 44rem) {
  .card { grid-template-columns:1fr; } .card a { border-right:0; border-bottom:1px solid var(--line); } .card a:last-child { border-bottom:0; }
  .short { grid-template-columns:1fr; gap:1rem; }
}
</style>
