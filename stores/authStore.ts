import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import { Tables } from '@/types/database';

type Profile = Tables<'profiles'>;
type UserRole = 'teacher' | 'student' | 'parent';

interface AuthState {
  user: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  setUser: (user: Profile | null) => void;
  setLoading: (loading: boolean) => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: string | null; userId?: string }>;
  signOut: () => Promise<void>;
  updateRole: (role: UserRole) => Promise<{ error: string | null }>;
  fetchProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setLoading: (isLoading) => set({ isLoading }),

  signIn: async (email, password) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        set({ isLoading: false });
        return { error: error.message };
      }

      if (data.user) {
        await get().fetchProfile();
      }

      set({ isLoading: false });
      return { error: null };
    } catch (e) {
      set({ isLoading: false });
      return { error: '로그인 중 오류가 발생했습니다.' };
    }
  },

  signUp: async (email, password, name) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        set({ isLoading: false });
        return { error: error.message };
      }

      if (data.user) {
        // Create profile with pending role
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            email,
            name,
            role: 'student', // Default, will be updated in role-select
          });

        if (profileError) {
          set({ isLoading: false });
          return { error: profileError.message };
        }

        set({ isLoading: false });
        return { error: null, userId: data.user.id };
      }

      set({ isLoading: false });
      return { error: '회원가입 중 오류가 발생했습니다.' };
    } catch (e) {
      set({ isLoading: false });
      return { error: '회원가입 중 오류가 발생했습니다.' };
    }
  },

  signOut: async () => {
    set({ isLoading: true });
    await supabase.auth.signOut();
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  updateRole: async (role) => {
    const { user } = get();
    if (!user) return { error: '사용자를 찾을 수 없습니다.' };

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role })
        .eq('id', user.id);

      if (error) {
        return { error: error.message };
      }

      set({ user: { ...user, role } });
      return { error: null };
    } catch (e) {
      return { error: '역할 업데이트 중 오류가 발생했습니다.' };
    }
  },

  fetchProfile: async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();

      if (!authUser) {
        set({ user: null, isAuthenticated: false, isLoading: false });
        return;
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (error || !profile) {
        set({ user: null, isAuthenticated: false, isLoading: false });
        return;
      }

      set({ user: profile, isAuthenticated: true, isLoading: false });
    } catch (e) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
