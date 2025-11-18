<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div class="container mx-auto px-4 py-20">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-5xl font-bold mb-6">Welcome to Nuxt Auth Boilerplate</h1>
          <p class="text-xl mb-8 text-blue-100">
            A complete authentication solution with Google OAuth and email/password login,
            featuring group-based access control.
          </p>
          <div class="flex gap-4 justify-center">
            <NuxtLink v-if="!isAuthenticated" to="/signup" class="btn-primary text-lg px-8 py-3">
              Get Started
            </NuxtLink>
            <NuxtLink v-if="!isAuthenticated" to="/login" class="btn-secondary text-lg px-8 py-3 bg-white text-blue-600 hover:bg-blue-50">
              Sign In
            </NuxtLink>
            <NuxtLink v-if="isAuthenticated" to="/dashboard" class="btn-primary text-lg px-8 py-3">
              Go to Dashboard
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="container mx-auto px-4 py-16">
      <h2 class="text-3xl font-bold text-center mb-12">Features</h2>
      <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div class="card text-center">
          <div class="text-4xl mb-4">🔐</div>
          <h3 class="text-xl font-semibold mb-2">Secure Authentication</h3>
          <p class="text-gray-600">
            Multiple authentication methods including Google OAuth and email/password.
          </p>
        </div>
        <div class="card text-center">
          <div class="text-4xl mb-4">👥</div>
          <h3 class="text-xl font-semibold mb-2">Group-Based Access</h3>
          <p class="text-gray-600">
            Control access to different sections based on user groups and roles.
          </p>
        </div>
        <div class="card text-center">
          <div class="text-4xl mb-4">⚡</div>
          <h3 class="text-xl font-semibold mb-2">Modern Stack</h3>
          <p class="text-gray-600">
            Built with Nuxt 3, Vue 3, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </div>

    <!-- How It Works Section -->
    <div class="bg-gray-100 py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div class="max-w-3xl mx-auto space-y-6">
          <div class="card flex items-start gap-4">
            <div class="text-2xl font-bold text-blue-600 bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">1</div>
            <div>
              <h3 class="text-xl font-semibold mb-2">Sign Up or Log In</h3>
              <p class="text-gray-600">Create an account using email/password or sign in with your Google account.</p>
            </div>
          </div>
          <div class="card flex items-start gap-4">
            <div class="text-2xl font-bold text-blue-600 bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">2</div>
            <div>
              <h3 class="text-xl font-semibold mb-2">Access Protected Areas</h3>
              <p class="text-gray-600">Once authenticated, you can access protected sections of the application.</p>
            </div>
          </div>
          <div class="card flex items-start gap-4">
            <div class="text-2xl font-bold text-blue-600 bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">3</div>
            <div>
              <h3 class="text-xl font-semibold mb-2">Group-Based Features</h3>
              <p class="text-gray-600">Different user groups (admin, member) have access to different features.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="container mx-auto px-4 py-16">
      <div class="card max-w-2xl mx-auto text-center bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">
        <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p class="text-gray-700 mb-6">
          {{ isAuthenticated ? 'Explore your dashboard and discover all features.' : 'Create your account today and explore the full potential of this boilerplate.' }}
        </p>
        <NuxtLink
          :to="isAuthenticated ? '/dashboard' : '/signup'"
          class="btn-primary text-lg px-8 py-3 inline-block"
        >
          {{ isAuthenticated ? 'Go to Dashboard' : 'Sign Up Now' }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { isAuthenticated } = useAuth()

useHead({
  title: 'Home - Nuxt Auth Boilerplate',
  meta: [
    { name: 'description', content: 'A complete NuxtJS authentication boilerplate with Google OAuth and email/password login' }
  ]
})
</script>
