<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <!-- Header -->
      <div class="card mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold mb-2">Dashboard</h1>
            <p class="text-gray-600">Welcome back, {{ user?.user_metadata?.full_name || user?.email }}!</p>
          </div>
          <div class="flex items-center gap-4">
            <div class="text-right">
              <div class="text-sm text-gray-500">Your Group</div>
              <div class="font-semibold text-lg capitalize">
                {{ userGroup }}
              </div>
            </div>
            <button @click="handleSignOut" class="btn-secondary">
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid md:grid-cols-3 gap-6 mb-8">
        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Account Status</p>
              <p class="text-2xl font-bold text-green-600">Active</p>
            </div>
            <div class="text-4xl">✓</div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">User Group</p>
              <p class="text-2xl font-bold capitalize">{{ userGroup }}</p>
            </div>
            <div class="text-4xl">👤</div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Member Since</p>
              <p class="text-2xl font-bold">{{ memberSince }}</p>
            </div>
            <div class="text-4xl">📅</div>
          </div>
        </div>
      </div>

      <!-- Content Sections -->
      <div class="grid md:grid-cols-2 gap-6">
        <!-- Profile Information -->
        <div class="card">
          <h2 class="text-xl font-bold mb-4">Profile Information</h2>
          <div class="space-y-3">
            <div>
              <p class="text-sm text-gray-600">Email</p>
              <p class="font-medium">{{ user?.email }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Full Name</p>
              <p class="font-medium">{{ user?.user_metadata?.full_name || 'Not provided' }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">User ID</p>
              <p class="font-mono text-sm">{{ user?.id }}</p>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="card">
          <h2 class="text-xl font-bold mb-4">Quick Actions</h2>
          <div class="space-y-3">
            <NuxtLink
              to="/dashboard/protected"
              class="block p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-medium text-blue-900">Protected Area</p>
                  <p class="text-sm text-blue-700">Access group-restricted content</p>
                </div>
                <span class="text-2xl">🔒</span>
              </div>
            </NuxtLink>

            <NuxtLink
              v-if="isAdmin"
              to="/dashboard/admin"
              class="block p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-medium text-purple-900">Admin Panel</p>
                  <p class="text-sm text-purple-700">Admin-only features</p>
                </div>
                <span class="text-2xl">⚙️</span>
              </div>
            </NuxtLink>

            <div v-else class="p-4 bg-gray-50 border border-gray-200 rounded-lg opacity-50">
              <div class="flex items-center justify-between">
                <div>
                  <p class="font-medium text-gray-600">Admin Panel</p>
                  <p class="text-sm text-gray-500">Requires admin access</p>
                </div>
                <span class="text-2xl">🔒</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Group Information -->
      <div class="card mt-6">
        <h2 class="text-xl font-bold mb-4">Group Access Information</h2>
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p class="text-sm text-gray-700 mb-2">
            You are currently in the <span class="font-semibold capitalize">{{ userGroup }}</span> group.
          </p>
          <p class="text-sm text-gray-600">
            {{ getGroupDescription() }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const { user, signOut, hasGroup } = useAuth()
const router = useRouter()

const userGroup = computed(() => user.value?.user_metadata?.group || 'guest')
const isAdmin = computed(() => hasGroup('admin'))

const memberSince = computed(() => {
  if (!user.value?.created_at) return 'Unknown'
  const date = new Date(user.value.created_at)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
})

const handleSignOut = async () => {
  await signOut()
  await router.push('/')
}

const getGroupDescription = () => {
  switch (userGroup.value) {
    case 'admin':
      return 'As an admin, you have full access to all features including the admin panel.'
    case 'member':
      return 'As a member, you have access to protected areas and member features.'
    default:
      return 'You have basic access to the platform. Contact an admin to upgrade your group.'
  }
}

useHead({
  title: 'Dashboard - Nuxt Auth Boilerplate'
})
</script>
