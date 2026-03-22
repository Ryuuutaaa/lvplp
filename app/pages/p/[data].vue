<template>
  <div class="min-h-screen relative overflow-hidden flex flex-col items-center justify-center bg-linear-to-br from-pink-100 via-rose-50 to-red-50 font-sans p-4">
    
    <audio ref="bgMusic" :src="musicUrl" preload="auto" loop></audio>

    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div 
        v-for="heart in hearts" 
        :key="heart.id"
        class="absolute text-pink-300 opacity-40 heart-float"
        :style="{
          left: heart.left + '%',
          top: '110%',
          fontSize: heart.size + 'px',
          animationDuration: heart.animationDuration + 's',
          animationDelay: heart.animationDelay + 's'
        }">
        {{ heart.icon }}
      </div>
    </div>

    <div v-if="isPopping" class="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
      <div v-for="pop in popParticles" :key="pop.id" class="absolute text-4xl animate-pop drop-shadow-md"
           :style="{
              '--tx': pop.tx + 'px',
              '--ty': pop.ty + 'px',
              animationDelay: pop.delay + 's',
              transform: `rotate(${pop.rotate}deg)`
           }">
        {{ pop.icon }}
      </div>
    </div>

    <div v-if="pending" class="z-10 text-center animate-pulse flex flex-col items-center">
      <div class="text-6xl mb-4">💌</div>
      <h1 class="text-2xl text-pink-600 font-bold tracking-widest font-serif">Menyiapkan suratnya...</h1>
    </div>

    <div v-else-if="!biniData" class="z-10 bg-white/70 backdrop-blur rounded-3xl p-8 max-w-sm text-center shadow-xl border border-white">
      <div class="text-6xl mb-4">💔</div>
      <h1 class="text-2xl text-red-500 font-bold mb-2">Pesan Tidak Ditemukan</h1>
      <p class="text-gray-600">Pastikan link referensi yang kamu buka sudah tepat ya.</p>
    </div>

    <div v-else class="z-10 w-full max-w-xl flex flex-col items-center justify-center">
      
      <transition name="fade" mode="out-in">
        <div v-if="!isOpen" class="flex flex-col items-center justify-center cursor-pointer group mt-10" @click="openLetter">
          
          <div class="relative w-48 h-32 md:w-64 md:h-48 bg-rose-200 rounded-lg shadow-2xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-4">
            <div class="absolute top-0 left-0 w-0 h-0 border-l-[96px] md:border-l-[128px] border-r-[96px] md:border-r-[128px] border-t-[72px] md:border-t-[100px] border-transparent border-t-rose-300 z-10 drop-shadow-sm envelope-flap"></div>
            <div class="absolute inset-0 border-l-[96px] md:border-l-[128px] border-r-[96px] md:border-r-[128px] border-b-[64px] md:border-b-[100px] border-transparent border-b-rose-400 border-l-rose-200 border-r-rose-200 z-0 rounded-b-lg"></div>
            <div class="absolute z-20 text-4xl md:text-5xl drop-shadow-md animate-pulse mt-4 md:mt-8">💖</div>
          </div>

          <p class="mt-12 text-lg md:text-xl font-bold text-pink-600 tracking-wider group-hover:text-red-500 transition-colors bg-white/60 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-pink-100 animate-bounce">
            Ketuk untuk Buka 💌
          </p>

        </div>

        <div v-else class="w-full">
          <div class="bg-[#fffdf7] backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-2xl w-full border border-pink-100 relative overflow-hidden slide-up-animation group">
            
            <div class="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-pink-300 rounded-tl-3xl m-3 opacity-30 transition-opacity group-hover:opacity-60"></div>
            <div class="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-pink-300 rounded-br-3xl m-3 opacity-30 transition-opacity group-hover:opacity-60"></div>

            <div v-if="biniData.photos && biniData.photos.length > 0" class="mb-10 w-full relative z-10">
              
              <div v-if="biniData.photos.length === 1" class="flex justify-center">
                <div class="bg-white p-3 pb-8 rounded shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-500 max-w-[240px] border border-gray-100 relative">
                  <div class="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl drop-shadow-sm z-20">📌</div>
                  <img :src="biniData.photos[0]" class="w-full h-auto aspect-square object-cover rounded-sm shadow-inner" alt="Foto Kesayangan" />
                  <div class="text-center mt-4 text-pink-400 font-serif italic text-base">~ Kesayangan ~</div>
                </div>
              </div>
              
              <div v-else class="flex flex-wrap justify-center gap-4 py-6 relative">
                <div v-for="(photo, index) in biniData.photos" :key="index" 
                    class="bg-white p-2 pb-6 rounded transition-all duration-300 transform hover:scale-125 hover:z-50 cursor-pointer border border-gray-100 shadow-[0_10px_20px_rgba(200,100,150,0.15)] group/photo relative"
                    :class="[index % 2 === 0 ? '-rotate-6' : 'rotate-6', biniData.photos.length > 3 ? 'w-24 h-32' : 'w-32 h-40']"
                    :style="{ zIndex: index + 10 }">
                  <div class="absolute -top-3 left-1/2 -translate-x-1/2 text-xl opacity-0 transition-opacity group-hover/photo:opacity-100 z-20">🌸</div>
                  <img :src="photo" class="w-full h-full object-cover rounded-sm shadow-inner" alt="Gallery" />
                  <div class="text-center absolute bottom-1 left-0 right-0 text-pink-400 opacity-70 text-xs">♡</div>
                </div>
              </div>
            </div>
            
            <div class="space-y-4 relative z-10 flex flex-col items-center w-full mt-4">
              <h1 class="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-rose-400 mb-0 font-serif text-center" style="line-height: 1.4;">
                Hai, {{ biniData.name }} ✨
              </h1>
              
              <div class="flex items-center justify-center gap-3 text-rose-300 py-1 w-full">
                <span class="w-16 md:w-24 h-px bg-linear-to-l from-rose-300 to-transparent"></span>
                <span class="text-2xl animate-pulse">❦</span>
                <span class="w-16 md:w-24 h-px bg-linear-to-r from-rose-300 to-transparent"></span>
              </div>

              <div v-if="!isMessageOpen" class="w-full text-center mt-6">
                <button @click="isMessageOpen = true" class="bg-linear-to-r from-pink-400 to-rose-400 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-white/50 animate-bounce">
                  Baca Pesan Surat 💌
                </button>
              </div>

              <transition name="letter-paper">
                <div v-if="isMessageOpen" class="w-full mt-2 bg-[#fffcf5] rounded-bl-3xl rounded-br-3xl rounded-tl-md rounded-tr-md p-6 md:p-8 shadow-[0_20px_50px_rgba(200,100,150,0.2)] border-t-8 border-rose-300 relative z-20">
                  <div class="max-h-[45vh] md:max-h-[50vh] overflow-y-auto custom-scrollbar pr-2 w-full text-center">
                    <p class="text-lg md:text-xl text-gray-800 leading-relaxed whitespace-pree-wrap wrap-break-word font-serif drop-shadow-sm text-center">
                      {{ biniData.message }}
                    </p>
                  </div>
                </div>
              </transition>
            </div>
            
          </div>
        </div>
      </transition>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const { data: biniData, pending, error } = await useFetch(`/api/get/${route.params.data}`)

const isOpen = ref(false)
const isPopping = ref(false)
const isMessageOpen = ref(false)
const bgMusic = ref(null)

const musicUrl = ''

const openLetter = () => {
  isOpen.value = true
  isPopping.value = true
  
  setTimeout(() => {
    isPopping.value = false
  }, 2000)

  if (bgMusic.value) {
    bgMusic.value.play().catch(err => {
      console.warn("Autoplay audio dicegah oleh browser:", err)
    })
  }
}

const icons = ['❤', '🌸', '✨', '💕', '💘']
const hearts = ref(Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  icon: icons[Math.floor(Math.random() * icons.length)],
  left: Math.random() * 100,
  animationDuration: 4 + Math.random() * 8, 
  animationDelay: Math.random() * 5, 
  size: 14 + Math.random() * 20 
})))

const popIcons = ['✨', '💖', '🎉', '🌸', '💘']
const popParticles = ref(Array.from({ length: 30 }).map((_, i) => {
  const angle = Math.random() * Math.PI * 2
  const velocity = 100 + Math.random() * 250 
  return {
    id: i,
    icon: popIcons[Math.floor(Math.random() * popIcons.length)],
    tx: Math.cos(angle) * velocity,
    ty: Math.sin(angle) * velocity - 100, 
    delay: Math.random() * 0.1,
    rotate: Math.random() * 360
  }
}))
</script>

<style scoped>
@keyframes float {
  0% {
    transform: translateY(0) scale(0.8) rotate(0deg);
    opacity: 0;
  }
  20% {
    opacity: 0.8;
  }
  80% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(-120vh) scale(1.5) rotate(360deg);
    opacity: 0;
  }
}

.heart-float {
  animation: float linear infinite;
  will-change: transform;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
.fade-enter-from {
  opacity: 0;
}

@keyframes slide-up {
  0% { opacity: 0; transform: translateY(100px) scale(0.9); }
  60% { opacity: 1; transform: translateY(-10px) scale(1.02); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

.slide-up-animation {
  animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes pop {
  0% { transform: scale(0.5) translate(0, 0) rotate(0deg); opacity: 1; }
  80% { opacity: 1; }
  100% { transform: scale(1.5) translate(var(--tx), var(--ty)) rotate(180deg); opacity: 0; }
}

.animate-pop {
  animation: pop 1s cubic-bezier(0.25, 1, 0.5, 1) forwards;
  will-change: transform, opacity;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 192, 203, 0.2); 
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(244, 114, 182, 0.5); 
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(244, 114, 182, 0.8); 
}

.letter-paper-enter-active {
  transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); 
  transform-origin: top center;
}
.letter-paper-leave-active {
  transition: all 0.3s ease-in;
  transform-origin: top center;
}
.letter-paper-enter-from,
.letter-paper-leave-to {
  opacity: 0;
  transform: scaleY(0.4) translateY(-30px);
}
</style>