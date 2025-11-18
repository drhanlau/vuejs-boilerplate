<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <!-- Back Button -->
      <NuxtLink to="/dashboard" class="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
        <span class="mr-2">←</span> Back to Dashboard
      </NuxtLink>

      <!-- Header -->
      <div class="card mb-8">
        <div class="flex items-center gap-4 mb-4">
          <span class="text-4xl">🔒</span>
          <div>
            <h1 class="text-3xl font-bold">Protected Area</h1>
            <p class="text-gray-600">This area is accessible to members and admins</p>
          </div>
        </div>
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
          <p class="text-green-800">
            ✓ You have access to this area as a <span class="font-semibold capitalize">{{ userGroup }}</span>
          </p>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="grid md:grid-cols-2 gap-6">
        <!-- Exclusive Content -->
        <div class="card">
          <h2 class="text-xl font-bold mb-4">Member Exclusive Content</h2>
          <div class="space-y-4">
            <div class="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <h3 class="font-semibold text-lg mb-2">Premium Feature 1</h3>
              <p class="text-gray-700 text-sm">
                This is an example of content only available to authenticated members.
              </p>
            </div>
            <div class="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
              <h3 class="font-semibold text-lg mb-2">Premium Feature 2</h3>
              <p class="text-gray-700 text-sm">
                Access to advanced tools and resources for your projects.
              </p>
            </div>
            <div class="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h3 class="font-semibold text-lg mb-2">Premium Feature 3</h3>
              <p class="text-gray-700 text-sm">
                Exclusive insights and analytics dashboard.
              </p>
            </div>
          </div>
        </div>

        <!-- Resources -->
        <div class="card">
          <h2 class="text-xl font-bold mb-4">Member Resources</h2>
          <div class="space-y-3">
            <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <span class="text-2xl">📚</span>
              <div>
                <h3 class="font-semibold">Documentation</h3>
                <p class="text-sm text-gray-600">Access comprehensive guides and tutorials</p>
              </div>
            </div>
            <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <span class="text-2xl">🎥</span>
              <div>
                <h3 class="font-semibold">Video Library</h3>
                <p class="text-sm text-gray-600">Watch exclusive training videos</p>
              </div>
            </div>
            <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <span class="text-2xl">💬</span>
              <div>
                <h3 class="font-semibold">Community Forum</h3>
                <p class="text-sm text-gray-600">Connect with other members</p>
              </div>
            </div>
            <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <span class="text-2xl">🎯</span>
              <div>
                <h3 class="font-semibold">Project Templates</h3>
                <p class="text-sm text-gray-600">Download ready-to-use templates</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics -->
      <div class="card mt-6">
        <h2 class="text-xl font-bold mb-4">Your Activity</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="text-center p-4 bg-blue-50 rounded-lg">
            <div class="text-3xl font-bold text-blue-600">12</div>
            <div class="text-sm text-gray-600">Resources Accessed</div>
          </div>
          <div class="text-center p-4 bg-green-50 rounded-lg">
            <div class="text-3xl font-bold text-green-600">8</div>
            <div class="text-sm text-gray-600">Projects Created</div>
          </div>
          <div class="text-center p-4 bg-purple-50 rounded-lg">
            <div class="text-3xl font-bold text-purple-600">24</div>
            <div class="text-sm text-gray-600">Forum Posts</div>
          </div>
          <div class="text-center p-4 bg-orange-50 rounded-lg">
            <div class="text-3xl font-bold text-orange-600">5</div>
            <div class="text-sm text-gray-600">Badges Earned</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'group',
  requiredGroups: ['member', 'admin']
})

const { user } = useAuth()
const userGroup = computed(() => user.value?.user_metadata?.group || 'guest')

useHead({
  title: 'Protected Area - Nuxt Auth Boilerplate'
})
</script>
