<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// Initialize Supabase client
const supabase = useSupabaseClient()

// Listen for auth state changes
onMounted(() => {
  supabase.auth.onAuthStateChange((event, session) => {
    // Handle auth state changes if needed
    if (event === 'SIGNED_IN') {
      console.log('User signed in:', session?.user?.email)
    } else if (event === 'SIGNED_OUT') {
      console.log('User signed out')
    }
  })
})
</script>
