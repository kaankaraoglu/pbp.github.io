<script setup>
import { ref } from 'vue'
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { names, nameIn, timeline } from '../data/history'

const years = timeline()
const filter = ref('all')
const shown = (row) => filter.value === 'all' || row.filter === filter.value
const span = (n) => `${n.from}–${n.to ?? t('today')}`
const feat = (who) => (lang.value === 'tr' ? `${who} ile.` : `With ${who}.`)
const note = (row) => [row.text?.[lang.value], row.release.feat && feat(row.release.feat)].filter(Boolean).join(' ')
const meta = (row) => [
  row.edition.label ?? (row.release.type === 'album' ? t('labelUnknown') : null),
  row.edition.kind === 'reissue' && `${t('firstOut')} ${row.release.editions[0].date.slice(0, 4)}`,
].filter(Boolean).join(' · ')
// Era widths are in proportion to the months each name was used, up to today.
const months = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + (m - 1) }
const today = new Date()
const nowMonths = today.getFullYear() * 12 + today.getMonth()
const width = (n, i) => (names[i + 1] ? months(names[i + 1].start) : nowMonths) - months(n.start)
</script>

<template>
  <Layout current="Timeline">
    <ol class="eras" :aria-label="t('namesLabel')" :style="{ gridTemplateColumns: names.map((n, i) => `minmax(0, ${width(n, i)}fr)`).join(' ') }">
      <li v-for="n in names" :key="n.name" :class="{ current: !n.to }" lang="en">
        <span>{{ n.name }}</span>
        <span>{{ span(n) }}<abbr v-if="n.unsure" class="q" :title="t('unsure')">?</abbr></span>
      </li>
    </ol>

    <div class="tl-head">
      <h1 class="display">{{ t('timeline') }}</h1>
      <div class="chips" role="group" :aria-label="t('filterLabel')">
        <button v-for="(label, key) in t('filters')" :key="key" class="chip" :aria-pressed="filter === key" @click="filter = key">{{ label }}</button>
      </div>
    </div>


    <ol class="years">
      <template v-for="y in years" :key="y.year">
        <li v-if="y.rows.some(shown)" class="yr" :class="{ old: nameIn(y.year) === names[0].name }">
          <h2 class="y">{{ y.year }}</h2>
          <ul>
            <template v-for="(row, i) in y.rows" :key="i">
              <li v-if="shown(row)">
                <span class="kind" :class="row.kind === 'name' || row.kind === 'reissue' ? 'mark' : row.release ? 'rel' : ''">{{ t('kinds')[row.kind] }}</span>
                <span v-if="row.release">
                  <a :href="`/music/#${row.release.id}`" lang="en"><b>{{ row.release.title }}</b></a>{{ /[?!]$/.test(row.release.title) ? '' : '.' }} {{ note(row) }}<abbr v-if="row.unsure" class="q" :title="t('unsure')">?</abbr>
                  <small>{{ meta(row) }}</small>
                </span>
                <span v-else>
                  {{ row.text[lang] }}<abbr v-if="row.unsure" class="q" :title="t('unsure')">?</abbr>
                </span>
              </li>
            </template>
          </ul>
        </li>
      </template>
    </ol>
  </Layout>
</template>

<style>
.tl-head { display:flex; justify-content:space-between; align-items:end; gap:1rem; flex-wrap:wrap; margin:0 0 1.5rem; }
.tl-head h1 { font-size:clamp(2.5rem, 7vw, 4rem); }
.chips { display:flex; gap:.4rem; flex-wrap:wrap; }
.chip { font:600 .7rem/1 var(--mono); letter-spacing:.08em; text-transform:uppercase; padding:.5rem .7rem; border:1px solid var(--line); border-radius:999px; color:var(--dim); background:none; cursor:pointer; }
.chip:hover { color:var(--fg); }
.chip[aria-pressed="true"] { color:var(--bg); background:var(--fg); border-color:var(--fg); }

.eras { display:grid; gap:3px; margin:1.5rem 0 2rem; padding:0; list-style:none; font:600 .7rem/1 var(--mono); letter-spacing:.1em; text-transform:uppercase; }
.eras li { min-width:0; display:flex; justify-content:space-between; gap:.5rem; flex-wrap:wrap; padding:.7rem .8rem; background:var(--era); color:var(--dim); }
.eras li.current { background:var(--fg); color:var(--bg); }

.years { list-style:none; margin:0; padding:0; }
.yr { display:grid; grid-template-columns:6rem minmax(0, 1fr); gap:1.25rem; padding:1rem 0; border-top:1px solid var(--line); }
.yr .y { margin:0; border:0; padding:0; font:800 2.2rem/1 var(--display); font-stretch:62%; font-variant-numeric:tabular-nums; }
.yr.old .y { color:var(--dim); }
.yr ul { margin:0; display:grid; gap:.6rem; }
.yr ul li { display:grid; grid-template-columns:5.5rem minmax(0, 1fr); gap:.8rem; align-items:baseline; }
.yr b { font-weight:600; }
.yr a { text-decoration:none; }
.yr a:hover b { text-decoration:underline; }
.yr small { font-size:.85rem; margin-left:.35em; }
.kind { font:600 .6rem/1 var(--mono); letter-spacing:.1em; text-transform:uppercase; color:var(--dim); border:1px solid var(--line); padding:.3rem .35rem; text-align:center; }
.kind.rel { color:var(--fg); border-color:#55534d; }
.kind.mark { color:var(--bg); background:var(--accent); border-color:var(--accent); }
.q { color:var(--accent); text-decoration:none; margin-left:.2em; cursor:help; }

@media (max-width: 36rem) {
  .yr { grid-template-columns:1fr; gap:.6rem; }
  .yr ul li { grid-template-columns:1fr; gap:.3rem; }
  .kind { justify-self:start; }
  .eras { font-size:.6rem; letter-spacing:.04em; }
  .eras li { flex-direction:column; gap:.35rem; padding:.6rem; }
}
</style>
