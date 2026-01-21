<script setup>
  import { auth } from '@/firebase/config'
  import { onAuthStateChanged } from 'firebase/auth'
  import { ref, onMounted } from 'vue'

  const currentUser = ref(null)

  onMounted(() => {
    onAuthStateChanged(auth, (user) => {
      currentUser.value = user
    })
  })
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <div class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-6xl mx-auto px-6 py-4">
        <h1 class="text-2xl font-bold text-gray-800">My Blog</h1>
        <div class="flex gap-4 items-center">
          <span class="text-gray-600">Welcome, {{ currentUser?.email }}</span>
        </div>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-6 py-8">
      <div class="space-y-6">
        <article class="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h2 class="text-xl font-semibold text-gray-800 mb-2">Blog Post Title 1</h2>
          <p class="text-sm text-gray-500 mb-3">Published on January 15, 2024</p>
          <p class="text-gray-600 mb-4">
            This is a sample blog post content. Here you can write about anything you want to share with your readers.
          </p>
          <a href="#" class="text-blue-600 hover:text-blue-800 text-sm font-medium">Read more →</a>
        </article>

        <article class="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h2 class="text-xl font-semibold text-gray-800 mb-2">Blog Post Title 2</h2>
          <p class="text-sm text-gray-500 mb-3">Published on January 10, 2024</p>
          <p class="text-gray-600 mb-4">
            Another blog post example. You can add more content here and customize it as needed.
          </p>
          <a href="#" class="text-blue-600 hover:text-blue-800 text-sm font-medium">Read more →</a>
        </article>

        <article class="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h2 class="text-xl font-semibold text-gray-800 mb-2">Blog Post Title 3</h2>
          <p class="text-sm text-gray-500 mb-3">Published on January 5, 2024</p>
          <p class="text-gray-600 mb-4">
            More blog content goes here. Keep writing and sharing your thoughts with the world.
          </p>
          <a href="#" class="text-blue-600 hover:text-blue-800 text-sm font-medium">Read more →</a>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
