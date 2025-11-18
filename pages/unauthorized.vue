<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="card max-w-md w-full text-center">
      <div class="text-6xl mb-4">🚫</div>
      <h1 class="text-3xl font-bold mb-2">Access Denied</h1>
      <p class="text-gray-600 mb-6">
        You don't have permission to access this page. This area requires
        <span class="font-semibold">{{ requiredGroup }}</span> access.
      </p>

      <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
        <p class="text-sm text-gray-700 mb-2">
          <span class="font-semibold">Your current group:</span>
          <span class="capitalize ml-2">{{ userGroup }}</span>
        </p>
        <p class="text-sm text-gray-600">
          Contact an administrator to request access to this area.
        </p>
      </div>

      <div class="flex gap-3 justify-center">
        <NuxtLink to="/dashboard" class="btn-primary">
          Go to Dashboard
        </NuxtLink>
        <NuxtLink to="/" class="btn-secondary">
          Go Home
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth()
const route = useRoute()

const userGroup = computed(() => user.value?.user_metadata?.group || 'guest')
const requiredGroup = computed(() => route.query.required || 'special permissions')

useHead({
  title: 'Unauthorized - Nuxt Auth Boilerplate'
})
</script>
