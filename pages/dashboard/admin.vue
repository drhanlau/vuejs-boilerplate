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
          <span class="text-4xl">⚙️</span>
          <div>
            <h1 class="text-3xl font-bold">Admin Panel</h1>
            <p class="text-gray-600">Administrative tools and settings</p>
          </div>
        </div>
        <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <p class="text-purple-800">
            ⚡ You have admin access - handle with care!
          </p>
        </div>
      </div>

      <!-- Admin Tools Grid -->
      <div class="grid md:grid-cols-3 gap-6 mb-8">
        <div class="card hover:shadow-lg transition-shadow cursor-pointer">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">👥</span>
            <h3 class="text-lg font-semibold">User Management</h3>
          </div>
          <p class="text-gray-600 text-sm">Manage users, roles, and permissions</p>
          <div class="mt-4 text-blue-600 text-sm font-medium">Configure →</div>
        </div>

        <div class="card hover:shadow-lg transition-shadow cursor-pointer">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">📊</span>
            <h3 class="text-lg font-semibold">Analytics</h3>
          </div>
          <p class="text-gray-600 text-sm">View detailed analytics and reports</p>
          <div class="mt-4 text-blue-600 text-sm font-medium">View Reports →</div>
        </div>

        <div class="card hover:shadow-lg transition-shadow cursor-pointer">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">🔧</span>
            <h3 class="text-lg font-semibold">System Settings</h3>
          </div>
          <p class="text-gray-600 text-sm">Configure application settings</p>
          <div class="mt-4 text-blue-600 text-sm font-medium">Settings →</div>
        </div>

        <div class="card hover:shadow-lg transition-shadow cursor-pointer">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">🗄️</span>
            <h3 class="text-lg font-semibold">Database</h3>
          </div>
          <p class="text-gray-600 text-sm">Database management and backups</p>
          <div class="mt-4 text-blue-600 text-sm font-medium">Manage →</div>
        </div>

        <div class="card hover:shadow-lg transition-shadow cursor-pointer">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">📧</span>
            <h3 class="text-lg font-semibold">Email Templates</h3>
          </div>
          <p class="text-gray-600 text-sm">Customize email notifications</p>
          <div class="mt-4 text-blue-600 text-sm font-medium">Edit →</div>
        </div>

        <div class="card hover:shadow-lg transition-shadow cursor-pointer">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-3xl">🔐</span>
            <h3 class="text-lg font-semibold">Security</h3>
          </div>
          <p class="text-gray-600 text-sm">Security settings and audit logs</p>
          <div class="mt-4 text-blue-600 text-sm font-medium">Review →</div>
        </div>
      </div>

      <!-- System Overview -->
      <div class="card mb-6">
        <h2 class="text-xl font-bold mb-4">System Overview</h2>
        <div class="grid md:grid-cols-4 gap-4">
          <div class="text-center p-4 bg-blue-50 rounded-lg">
            <div class="text-3xl font-bold text-blue-600">142</div>
            <div class="text-sm text-gray-600">Total Users</div>
          </div>
          <div class="text-center p-4 bg-green-50 rounded-lg">
            <div class="text-3xl font-bold text-green-600">98.5%</div>
            <div class="text-sm text-gray-600">Uptime</div>
          </div>
          <div class="text-center p-4 bg-purple-50 rounded-lg">
            <div class="text-3xl font-bold text-purple-600">3.2GB</div>
            <div class="text-sm text-gray-600">Storage Used</div>
          </div>
          <div class="text-center p-4 bg-orange-50 rounded-lg">
            <div class="text-3xl font-bold text-orange-600">1.2K</div>
            <div class="text-sm text-gray-600">API Calls/day</div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="card">
        <h2 class="text-xl font-bold mb-4">Recent Admin Activity</h2>
        <div class="space-y-3">
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div class="flex items-center gap-3">
              <span class="text-2xl">👤</span>
              <div>
                <p class="font-medium text-sm">New user registered</p>
                <p class="text-xs text-gray-500">2 minutes ago</p>
              </div>
            </div>
            <span class="text-xs text-gray-500">john@example.com</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div class="flex items-center gap-3">
              <span class="text-2xl">⚙️</span>
              <div>
                <p class="font-medium text-sm">Settings updated</p>
                <p class="text-xs text-gray-500">1 hour ago</p>
              </div>
            </div>
            <span class="text-xs text-gray-500">System</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div class="flex items-center gap-3">
              <span class="text-2xl">🗄️</span>
              <div>
                <p class="font-medium text-sm">Database backup completed</p>
                <p class="text-xs text-gray-500">3 hours ago</p>
              </div>
            </div>
            <span class="text-xs text-gray-500">Automated</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'group',
  requiredGroups: ['admin']
})

const { user } = useAuth()

useHead({
  title: 'Admin Panel - Nuxt Auth Boilerplate'
})
</script>
