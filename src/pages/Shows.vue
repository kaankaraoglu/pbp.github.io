<script setup>
import Layout from '../Layout.vue'
import { lang, t } from '../i18n'
import { events, shows } from '../data/history'

const past = events.filter((e) => e.kind === 'live').reverse()
</script>

<template>
  <Layout current="Shows">
    <h1 class="display page-title">{{ t('shows') }}</h1>
    <h2 class="eyebrow list-head">{{ t('upcoming') }}</h2>
    <p v-if="!shows.length" class="empty">{{ t('noShows') }}</p>
    <ul v-else class="gigs"><li v-for="s in shows" :key="s.date + s.venue"><span>{{ s.date }}</span><b>{{ s.city }}</b>{{ s.venue }}</li></ul>
    <h2 class="eyebrow list-head">{{ t('past') }}</h2>
    <ul class="gigs"><li v-for="e in past" :key="e.date"><span>{{ e.date.slice(0, 7) }}</span>{{ e.text[lang] }}</li></ul>
  </Layout>
</template>

<style>
.list-head { margin:2.5rem 0 .75rem; border:0; padding:0; }
.empty { color:var(--dim); }
.gigs { margin:0; }
.gigs li { display:grid; grid-template-columns:6rem minmax(0, 1fr); gap:1rem; padding:.7rem 0; border-top:1px solid var(--line); }
.gigs span { font:400 .8rem/1.9 var(--mono); color:var(--dim); font-variant-numeric:tabular-nums; }
.gigs b { font-weight:600; margin-right:.5rem; }
</style>
