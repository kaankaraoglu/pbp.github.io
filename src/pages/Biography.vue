<script setup>
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { collaborators, highlights, members } from '../data/history'
</script>

<template>
  <Layout current="Biography">
    <h1 class="display page-title">{{ t('about') }}</h1>
    <div class="band">
      <section>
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
.lines { list-style:none; margin:0; padding:0; display:grid; gap:.75rem; font-size:1.1rem; }
.lines li { display:grid; grid-template-columns:3.5rem minmax(0, 1fr); gap:.75rem; }
.lines span { font:400 .8rem/2 var(--mono); color:var(--dim); font-variant-numeric:tabular-nums; }
.people { margin:0; display:grid; gap:0; }
.people li { display:flex; justify-content:space-between; gap:1rem; flex-wrap:wrap; padding:.6rem 0; border-top:1px solid var(--line); }
.people b { font-weight:600; }
.people span { color:var(--dim); font:400 .8rem/1.9 var(--mono); }
@media (max-width: 44rem) { .band { grid-template-columns:1fr; gap:2rem; } }
</style>
