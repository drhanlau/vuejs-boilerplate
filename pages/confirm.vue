<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="card max-w-md w-full text-center">
      <div v-if="loading" class="py-8">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Confirming your login...</p>
      </div>

      <div v-else-if="error" class="py-8">
        <div class="text-6xl mb-4">❌</div>
        <h1 class="text-2xl font-bold mb-2">Authentication Failed</h1>
        <p class="text-gray-600 mb-6">{{ error }}</p>
        <NuxtLink to="/login" class="btn-primary">
          Try Again
        </NuxtLink>
      </div>

      <div v-else class="py-8">
        <div class="text-6xl mb-4">✓</div>
        <h1 class="text-2xl font-bold mb-2">Successfully Authenticated!</h1>
        <p class="text-gray-600 mb-6">Redirecting to your dashboard...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    // Wait a moment for the auth state to update
    await new Promise(resolve => setTimeout(resolve, 1000))

    const user = useSupabaseUser()

    if (user.value) {
      // Successfully authenticated, redirect to dashboard
      setTimeout(() => {
        router.push('/dashboard')
      }, 1500)
    } else {
      error.value = 'Could not verify your authentication. Please try again.'
    }
  } catch (e: any) {
    error.value = e.message || 'An error occurred during authentication.'
  } finally {
    loading.value = false
  }
})

useHead({
  title: 'Confirming Authentication - Nuxt Auth Boilerplate'
})
</script>
