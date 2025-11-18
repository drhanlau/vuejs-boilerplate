import type { UserProfile } from '~/types/auth'

export const useAuth = () => {
  const supabase = useSupabaseClient()
  const user = useSupabaseUser()

  const signUp = async (email: string, password: string, fullName?: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          group: 'member' // Default group for new users
        }
      }
    })

    if (error) throw error
    return data
  }

  const signInWithEmail = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error
    return data
  }

  const signInWithGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/confirm`
      }
    })

    if (error) throw error
    return data
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error

    // Redirect to home page after logout
    await navigateTo('/')
  }

  const getUserProfile = async (): Promise<UserProfile | null> => {
    if (!user.value) return null

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.value.id)
        .single()

      if (error) {
        // If profile doesn't exist, create one
        if (error.code === 'PGRST116') {
          return await createUserProfile()
        }
        throw error
      }

      return data
    } catch (err) {
      console.error('Error fetching user profile:', err)
      return null
    }
  }

  const createUserProfile = async (): Promise<UserProfile | null> => {
    if (!user.value) return null

    const profile = {
      id: user.value.id,
      email: user.value.email || '',
      full_name: user.value.user_metadata?.full_name || '',
      avatar_url: user.value.user_metadata?.avatar_url || '',
      group: user.value.user_metadata?.group || 'member',
      created_at: new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('profiles')
      .insert(profile)
      .select()
      .single()

    if (error) {
      console.error('Error creating user profile:', error)
      return null
    }

    return data
  }

  const updateUserGroup = async (userId: string, group: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .update({ group })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  }

  const hasGroup = (requiredGroup: string | string[]): boolean => {
    if (!user.value) return false

    const userGroup = user.value.user_metadata?.group || 'guest'

    if (Array.isArray(requiredGroup)) {
      return requiredGroup.includes(userGroup)
    }

    return userGroup === requiredGroup
  }

  return {
    user,
    signUp,
    signInWithEmail,
    signInWithGoogle,
    signOut,
    getUserProfile,
    updateUserGroup,
    hasGroup,
    isAuthenticated: computed(() => !!user.value)
  }
}
