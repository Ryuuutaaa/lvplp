<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  name: '', 
  message: '', 
  photos: [] as string[],
})

const isUploading = ref(false)
const generatedUrl = ref('');
const errorMsg = ref('');

const handleFiles = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (!target.files) return

  errorMsg.value = ''
  
  const files = Array.from(target.files)
  if (files.length > 5) {
    errorMsg.value = 'Maksimal 5 foto ya!'
    target.value = '' 
    return
  }

  form.value.photos = [] 
  
  files.forEach(file => {
    if (file.size > 2 * 1024 * 1024) {
       errorMsg.value = 'Ukuran foto maksimal 2MB per file.'
       return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      form.value.photos.push(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  })
}

const generateLink = async () => {
  isUploading.value = true
  try {
    const { id } = await $fetch<{ id: string }>('/api/create', {
      method: 'POST',
      body: form.value
    })
    generatedUrl.value = `${window.location.origin}/p/${id}`
  } catch (err) {
    errorMsg.value = 'Hadeh, gagal bikin link. Coba lagi.'
    console.error(err)
  } finally {
    isUploading.value = false
  }
}

</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
    <div class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
      <h1 class="text-2xl font-bold text-pink-500 text-center mb-6">Buat MyBini 💌</h1>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Nama Dia</label>
          <input v-model="form.name" type="text" class="mt-1 w-full border rounded-lg p-2" placeholder="Cth: Adinda" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Pesan Cinta</label>
          <textarea v-model="form.message" maxlength="250" class="mt-1 w-full border rounded-lg p-2" rows="3" placeholder="Tulis perasaanmu..."></textarea>
          <div class="text-right text-xs text-gray-400 mt-1">
            {{ form.message.length }} / 250 karakter
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Upload Foto (Max 5, @2MB)</label>
          <input type="file" multiple accept="image/*" @change="handleFiles" class="mt-1 w-full border rounded-lg p-2 text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100" />
          <p v-if="errorMsg" class="text-sm text-red-500 mt-1">{{ errorMsg }}</p>
          <div v-if="form.photos.length > 0" class="flex gap-2 mt-2 overflow-x-auto p-2">
            <img v-for="(photo, i) in form.photos" :key="i" :src="photo" class="w-16 h-16 object-cover rounded-lg border shadow-sm" />
          </div>
        </div>

        <button @click="generateLink" :disabled="isUploading" class="w-full bg-pink-500 text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition disabled:opacity-50">
          {{ isUploading ? 'Lagi Bikin Link... ⏳' : 'Buat Link Spesial ✨' }}
        </button>
      </div>

      <div v-if="generatedUrl" class="mt-6 p-4 bg-pink-50 rounded-lg border border-pink-200 break-all">
        <p class="text-sm font-semibold text-gray-700 mb-2">Link berhasil dibuat! Copy & kirim ke dia:</p>
        <a :href="generatedUrl" target="_blank" class="text-pink-600 text-sm hover:underline">
          {{ generatedUrl }}
        </a>
      </div>
    </div>
  </div>
</template>