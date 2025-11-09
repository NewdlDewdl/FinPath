import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Gracefully handle missing auth session (for guest users)
export async function getCurrentUserSafe() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) {
      // Silently handle auth errors for guest users
      if (error.message.includes('session') || error.message.includes('Auth')) {
        return null;
      }
      throw error;
    }
    return user;
  } catch (error) {
    console.warn('Auth session check failed (expected for guest users)');
    return null;
  }
}

// Helper to get current user
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) {
    // Don't throw for missing session (guest mode)
    if (error.message.includes('session') || error.message.includes('Auth')) {
      return null;
    }
    throw error;
  }
  return user;
}

// Helper to sign out
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

