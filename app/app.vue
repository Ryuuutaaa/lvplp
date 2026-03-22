<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup>


useHead({
  title: 'MyBini 💌 - Kejutan Spesial Untuknya',
  meta: [
    { name: 'description', content: 'Buat halaman web romantis untuk pacarmu dalam hitungan detik.' },
    { name: 'theme-color', content: '#fbcfe8' }
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Poppins:wght@300;400;500;600&display=swap' }
  ]
})
</script>

<style>

body {
  font-family: 'Poppins', sans-serif;
  background-color: #f9fafb; /* gray-50 */
  color: #1f2937; /* gray-800 */
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
}


.font-romantic {
  font-family: 'Dancing Script', cursive;
}
</style>