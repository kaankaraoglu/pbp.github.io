<script setup>
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { highlights, latestEdition, shows } from '../data/history'

const latest = latestEdition()
const next = shows[0]
</script>

<template>
  <Layout>
    <template #hero>
      <section class="hero">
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
/* Full-bleed hero. Swap the gradient for a band photo by setting
   --photo: url(/hero.jpg) on .hero. */
.hero { --photo: none; position:relative; min-height:min(78vh, 46rem); display:grid; grid-template-rows:1fr auto; margin-top:-4.5rem;
  background:
    linear-gradient(to bottom, rgba(10,10,11,.6), rgba(10,10,11,0) 35%, rgba(10,10,11,.2) 60%, var(--bg)),
    var(--photo) center / cover no-repeat,
    radial-gradient(ellipse 60% 45% at 30% 55%, rgba(235,231,222,.12), transparent 70%),
    radial-gradient(ellipse 50% 40% at 72% 45%, rgba(235,231,222,.09), transparent 70%),
    radial-gradient(ellipse 90% 60% at 50% 100%, rgba(235,231,222,.06), transparent 70%),
    var(--bg); }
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
@media (max-width: 44rem) {
  .card { grid-template-columns:1fr; } .card a { border-right:0; border-bottom:1px solid var(--line); } .card a:last-child { border-bottom:0; }
  .short { grid-template-columns:1fr; gap:1rem; }
}
</style>
