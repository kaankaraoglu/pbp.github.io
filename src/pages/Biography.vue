<script setup>
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { bio, collaborators, highlights, members, releases } from '../data/history'

const first = (r) => r.editions[0].date.slice(0, 4)
const disc = [
  { key: 'albumsOnly', items: releases.filter((r) => r.type === 'album') },
  { key: 'singles', items: releases.filter((r) => r.type === 'single') },
]
</script>

<template>
  <Layout current="Biography">
    <h1 class="display page-title">{{ t('about') }}</h1>
    <div class="band">
      <section>
        <h2 class="eyebrow">{{ t('bio') }}</h2>
        <div class="bio">
          <p v-for="(p, i) in bio" :key="i">{{ p[lang] }}</p>
        </div>
        <div class="disc">
          <div v-for="g in disc" :key="g.key">
            <h3 class="eyebrow">{{ t(g.key) }}</h3>
            <ul>
              <li v-for="r in g.items" :key="r.id"><span class="y">{{ first(r) }}</span><span><a :href="`/music/#${r.id}`" lang="en">{{ r.title }}</a><small v-if="r.from">{{ ` (${r.from} EP)` }}</small></span></li>
            </ul>
          </div>
        </div>
        <h2 class="eyebrow">{{ t('inShort') }}</h2>
        <ol class="lines">
          <li v-for="h in highlights" :key="h.year"><span>{{ h.year }}<abbr v-if="h.unsure" class="q" :title="t('unsure')">?</abbr></span>{{ h.text[lang] }}</li>
        </ol>
        <p><a class="more" href="/timeline/">{{ t('fullTimeline') }} →</a></p>
      </section>
      <section>
        <h2 class="eyebrow">{{ t('members') }}</h2>
        <ul class="people">
          <li v-for="m in members" :key="m.name"><b>{{ m.name }}<abbr v-if="m.unsure" class="q" :title="t('unsure')">?</abbr></b><span>{{ m.roles.map((r) => t('roles')[r]).join(', ') }}</span></li>
        </ul>
        <h2 class="eyebrow">{{ t('worked') }}</h2>
        <ul class="people">
          <li v-for="c in collaborators" :key="c.name"><b>{{ c.name }}</b><span>{{ c.what[lang] }}</span></li>
        </ul>
      </section>
    </div>
  </Layout>
</template>

<style>
.band { display:grid; grid-template-columns:minmax(0, 1.4fr) minmax(0, 1fr); gap:3rem; }
.band h2 { margin:0 0 1rem; border:0; padding:0; }
.band section > h2:not(:first-child) { margin-top:2.5rem; }
.bio { display:grid; gap:1rem; font-size:1.1rem; line-height:1.55; max-width:38rem; }
.bio p { margin:0; }
.disc { display:grid; grid-template-columns:repeat(auto-fit, minmax(13rem, 1fr)); gap:1.5rem; margin:2rem 0 0; }
.disc h3 { margin:0 0 .6rem; }
.disc ul { list-style:none; margin:0; padding:0; display:grid; gap:.4rem; }
.disc li { display:grid; grid-template-columns:3.5rem minmax(0, 1fr); gap:.75rem; align-items:baseline; }
.disc .y { font:400 .8rem/1 var(--mono); color:var(--dim); font-variant-numeric:tabular-nums; }
.disc a { text-decoration:none; } .disc a:hover { text-decoration:underline; }
.disc small { color:var(--dim); font-size:.8rem; white-space:nowrap; }
.lines { list-style:none; margin:0; padding:0; display:grid; gap:.75rem; font-size:1.1rem; }
.lines li { display:grid; grid-template-columns:3.5rem minmax(0, 1fr); gap:.75rem; }
.lines span { font:400 .8rem/2 var(--mono); color:var(--dim); font-variant-numeric:tabular-nums; }
.people { margin:0; display:grid; gap:0; }
.people li { display:flex; justify-content:space-between; gap:1rem; flex-wrap:wrap; padding:.6rem 0; border-top:1px solid var(--line); }
.people b { font-weight:600; }
.people span { color:var(--dim); font:400 .8rem/1.9 var(--mono); }
@media (max-width: 44rem) { .band { grid-template-columns:1fr; gap:2rem; } }
</style>
