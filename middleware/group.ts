export default defineNuxtRouteMiddleware((to) => {
  const user = useSupabaseUser()

  // Check if user is authenticated
  if (!user.value) {
    return navigateTo('/login')
  }

  // Get required groups from route meta
  const requiredGroups = to.meta.requiredGroups as string[] | undefined

  if (!requiredGroups || requiredGroups.length === 0) {
    // No specific group required, just authentication
    return
  }

  // Get user's group from metadata
  const userGroup = user.value.user_metadata?.group || 'guest'

  // Check if user's group is in the required groups
  if (!requiredGroups.includes(userGroup)) {
    // User doesn't have required group, redirect to unauthorized page
    return navigateTo('/unauthorized')
  }
})
