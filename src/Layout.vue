<script setup>
import { lang, t } from './i18n'
defineProps({ current: String })
const nav = [['home', '/', 'Home'], ['timeline', '/timeline/', 'Timeline'], ['music', '/music/', 'Music'], ['shows', '/shows/', 'Shows'], ['about', '/biography/', 'Biography'], ['contact', '/contact/', 'Contact']]
</script>

<template>
  <header class="top" :class="{ over: current === 'Home' }">
    <a class="mark" href="/" lang="en"><img src="/logo.png" alt="Pitch Black Process" width="3600" height="471"></a>
    <nav>
      <a v-for="[key, href, id] in nav" :key="key" :href="href" :aria-current="current === id ? 'page' : null">{{ t(key) }}</a>
    </nav>
    <div class="langs">
      <button v-for="l in ['tr', 'en']" :key="l" class="flag" :disabled="lang === l" :aria-label="l === 'tr' ? 'Türkçe' : 'English'" :aria-pressed="lang === l" @click="lang = l">
        <svg v-if="l === 'tr'" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#e30a17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.5" cy="10" r="4" fill="#e30a17"/><path d="M19 10l3.4-1.1-2.1 2.9v-3.6l2.1 2.9z" fill="#fff"/></svg>
        <svg v-else viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="3"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/></svg>
      </button>
    </div>
  </header>
  <slot name="hero" />
  <main><slot /></main>
  <footer lang="en">© Pitch Black Process</footer>
</template>

<style>
.top { position:relative; z-index:2; display:flex; align-items:center; justify-content:space-between; gap:1rem 2rem; flex-wrap:wrap; padding:1.25rem max(1rem, env(safe-area-inset-right, 0px)) 1.25rem max(1rem, env(safe-area-inset-left, 0px)); }
.top.over { position:absolute; inset:0 0 auto; }
.mark img { display:block; height:1rem; width:auto; }
.top nav { display:flex; gap:.5rem 1.5rem; flex-wrap:wrap; font:600 .75rem/1 var(--mono); letter-spacing:.12em; text-transform:uppercase; }
.top nav a { text-decoration:none; color:var(--dim); }
.top nav a:hover, .top nav a[aria-current] { color:var(--fg); }
.langs { display:flex; }
main { max-width:68rem; margin:0 auto; padding:0 max(1rem, env(safe-area-inset-right, 0px)) 0 max(1rem, env(safe-area-inset-left, 0px)); }
main p { max-width:42rem; }
h2 { border-bottom:1px solid var(--line); padding-bottom:.25rem; }
ul { padding:0; list-style:none; }
h3 { font-size:1rem; color:var(--dim); }
small, footer { color:var(--dim); }
footer { text-align:center; padding:4rem 1rem 3rem; font:400 .75rem/1 var(--mono); }
@media (max-width: 40rem) {
  .top nav { order:3; width:100%; flex-wrap:nowrap; justify-content:space-between; gap:.35rem; font-size:clamp(.56rem, 2.85vw, .72rem); letter-spacing:0; }
  .top nav a { white-space:nowrap; }
}
</style>
