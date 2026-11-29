<script setup>
import Layout from '../Layout.vue'
import { t } from '../i18n'
import { links } from '../data/history'
</script>

<template>
  <Layout current="Contact">
    <h1 class="display page-title">{{ t('contact') }}</h1>
    <h2 class="eyebrow list-head">{{ t('links') }}</h2>
    <ul class="out">
      <li v-for="l in links" :key="l.label"><a :href="l.url" target="_blank" rel="noopener">{{ l.label }} <span aria-hidden="true">↗</span></a></li>
    </ul>
  </Layout>
</template>

<style>
.out { margin:0; }
.out a { display:flex; justify-content:space-between; padding:.9rem 0; border-top:1px solid var(--line); text-decoration:none; font:800 1.6rem/1 var(--display); font-stretch:75%; text-transform:uppercase; }
.out a span { color:var(--dim); font-size:1rem; }
</style>
