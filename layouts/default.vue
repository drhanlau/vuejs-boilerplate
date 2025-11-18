<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center space-x-2">
            <span class="text-2xl font-bold text-blue-600">Nuxt Auth</span>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-6">
            <NuxtLink
              to="/"
              class="text-gray-700 hover:text-blue-600 transition-colors"
              :class="{ 'text-blue-600 font-semibold': $route.path === '/' }"
            >
              Home
            </NuxtLink>

            <template v-if="isAuthenticated">
              <NuxtLink
                to="/dashboard"
                class="text-gray-700 hover:text-blue-600 transition-colors"
                :class="{ 'text-blue-600 font-semibold': $route.path.startsWith('/dashboard') }"
              >
                Dashboard
              </NuxtLink>

              <!-- User Menu -->
              <div class="relative">
                <button
                  @click="showUserMenu = !showUserMenu"
                  class="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {{ userInitial }}
                  </div>
                  <span>{{ userName }}</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <!-- Dropdown Menu -->
                <div
                  v-if="showUserMenu"
                  v-click-outside="() => showUserMenu = false"
                  class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                >
                  <div class="px-4 py-2 border-b border-gray-200">
                    <p class="text-sm font-semibold text-gray-900">{{ userName }}</p>
                    <p class="text-xs text-gray-500">{{ user?.email }}</p>
                  </div>
                  <NuxtLink
                    to="/dashboard"
                    class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    @click="showUserMenu = false"
                  >
                    Dashboard
                  </NuxtLink>
                  <button
                    @click="handleSignOut"
                    class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </template>

            <template v-else>
              <NuxtLink to="/login" class="text-gray-700 hover:text-blue-600 transition-colors">
                Sign In
              </NuxtLink>
              <NuxtLink to="/signup" class="btn-primary">
                Sign Up
              </NuxtLink>
            </template>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="showMobileMenu = !showMobileMenu"
            class="md:hidden text-gray-700 hover:text-blue-600"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                v-if="!showMobileMenu"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div v-if="showMobileMenu" class="md:hidden py-4 border-t border-gray-200">
          <div class="space-y-2">
            <NuxtLink
              to="/"
              class="block py-2 text-gray-700 hover:text-blue-600"
              @click="showMobileMenu = false"
            >
              Home
            </NuxtLink>

            <template v-if="isAuthenticated">
              <NuxtLink
                to="/dashboard"
                class="block py-2 text-gray-700 hover:text-blue-600"
                @click="showMobileMenu = false"
              >
                Dashboard
              </NuxtLink>
              <div class="border-t border-gray-200 pt-2">
                <p class="text-sm font-semibold text-gray-900 py-2">{{ userName }}</p>
                <button
                  @click="handleSignOut"
                  class="block w-full text-left py-2 text-red-600 hover:text-red-700"
                >
                  Sign Out
                </button>
              </div>
            </template>

            <template v-else>
              <NuxtLink
                to="/login"
                class="block py-2 text-gray-700 hover:text-blue-600"
                @click="showMobileMenu = false"
              >
                Sign In
              </NuxtLink>
              <NuxtLink
                to="/signup"
                class="block py-2 text-blue-600 font-medium"
                @click="showMobileMenu = false"
              >
                Sign Up
              </NuxtLink>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-8 mt-auto">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="mb-4 md:mb-0">
            <p class="text-sm">&copy; 2024 Nuxt Auth Boilerplate. All rights reserved.</p>
          </div>
          <div class="flex space-x-6">
            <a href="#" class="text-sm hover:text-blue-400 transition-colors">Documentation</a>
            <a href="#" class="text-sm hover:text-blue-400 transition-colors">GitHub</a>
            <a href="#" class="text-sm hover:text-blue-400 transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const { user, signOut, isAuthenticated } = useAuth()
const router = useRouter()

const showUserMenu = ref(false)
const showMobileMenu = ref(false)

const userName = computed(() => {
  return user.value?.user_metadata?.full_name || user.value?.email?.split('@')[0] || 'User'
})

const userInitial = computed(() => {
  const name = user.value?.user_metadata?.full_name || user.value?.email || 'U'
  return name.charAt(0).toUpperCase()
})

const handleSignOut = async () => {
  showUserMenu.value = false
  showMobileMenu.value = false
  await signOut()
  await router.push('/')
}

// Custom directive for click outside
const vClickOutside = {
  mounted(el: any, binding: any) {
    el.clickOutsideEvent = (event: Event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el: any) {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}
</script>
