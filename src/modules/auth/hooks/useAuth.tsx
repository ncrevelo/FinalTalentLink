'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter, usePathname } from 'next/navigation';
import { auth, db } from '../../../shared/config/firebase';
import { AuthService } from '../services/AuthService';
import { UserProfileService } from '../../onboarding/services/UserProfileService';
import { AuthContextType } from '../types';
import { UserRole } from '../../onboarding/types';
import { ROUTES } from '@/shared/constants';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [requiresMfa, setRequiresMfa] = useState(false);
  const [hasMfaDoc, setHasMfaDoc] = useState(false);
  const [isMfaDocLoading, setIsMfaDocLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const checkOnboardingStatus = async (user: User) => {
    try {
      const needsOnboardingCheck = await UserProfileService.needsOnboarding(user.uid);
      setNeedsOnboarding(needsOnboardingCheck);
      
      // Si el usuario no necesita onboarding, obtener su perfil
      if (!needsOnboardingCheck) {
        const profile = await UserProfileService.getUserProfile(user.uid);
        setUserProfile(profile);
        
        // Actualizar último acceso
        if (profile?.role) {
          await AuthService.updateLastAccess(user.uid, profile.role);
        }
        
        // Si todavía no sabemos el estado de MFA, lo resolverá la lógica de mfa más abajo
      } else {
        setUserProfile(null);
        // Si necesita onboarding y no está ya ahí, redirigir
        if (pathname !== '/onboarding') {
          router.push('/onboarding');
        }
      }
      
      return !needsOnboardingCheck; // Return true if profile is complete
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setNeedsOnboarding(true);
      setUserProfile(null);
      return false;
    }
  };

  const refreshOnboardingStatus = async () => {
    if (user) {
      await checkOnboardingStatus(user);
    }
  };

  useEffect(() => {
    // Solo inicializar en el cliente
    if (typeof window === 'undefined') {
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('[Auth] onAuthStateChanged user:', user ? user.uid : null);
      setUser(user);
      
      if (user) {
        console.log('[Auth] Checking onboarding status for user', user.uid);
        await checkOnboardingStatus(user);
        // Comprobar si el usuario tiene MFA configurado
        setIsMfaDocLoading(true);
        try {
          const mfaRef = doc(db, 'talentlink_users', 'users', 'mfa', user.uid);
          const mfaSnap = await getDoc(mfaRef);
          const mfaExists = mfaSnap.exists();
          const hasMfaEnabled = mfaExists && !!mfaSnap.data()?.enabled;
          console.log('[Auth] MFA doc exists:', mfaExists, 'enabled:', hasMfaEnabled);
          setHasMfaDoc(mfaExists);
          setRequiresMfa(hasMfaEnabled);
        } catch (err) {
          console.error('Error comprobando MFA:', err);
          setHasMfaDoc(false);
          setRequiresMfa(false);
        } finally {
          setIsMfaDocLoading(false);
        }
      } else {
        setNeedsOnboarding(false);
        setHasMfaDoc(false);
        setRequiresMfa(false);
        setIsMfaDocLoading(false);
      }
      
      setLoading(false);
      setInitialized(true);
    });

    return () => {
      setIsMfaDocLoading(true);
      unsubscribe();
    };
  }, []);

  // Redirección automática para onboarding, MFA y dashboard
  useEffect(() => {
    console.log('[Auth] redirect effect', {
      user: !!user,
      needsOnboarding,
      hasMfaDoc,
      requiresMfa,
      isMfaDocLoading,
      loading,
      initialized,
      pathname,
      hasProfile: !!userProfile,
    });

    if (!loading && initialized && user) {
      // 1) Si necesita onboarding, priorizar onboarding
      if (needsOnboarding) {
        if (pathname !== '/onboarding') {
          router.push('/onboarding');
        }
        return;
      }

      // 2) Si no necesita onboarding, no tiene aún doc de MFA y sí tiene perfil,
      // forzar SIEMPRE la pantalla de configuración inicial MFA
      if (!isMfaDocLoading && !hasMfaDoc && userProfile && pathname !== '/security/mfa-setup') {
        router.push('/security/mfa-setup');
        return;
      }

      // 3) Si tiene MFA habilitado, forzar la verificación en dos pasos,
      // excepto si ya estamos en algún dashboard (asumimos MFA ya pasado)
      const isDashboardPath =
        pathname === ROUTES.DASHBOARD ||
        pathname.startsWith('/actor/dashboard') ||
        pathname.startsWith('/hirer/dashboard');

      if (!isMfaDocLoading && requiresMfa && pathname !== '/auth/two-factor' && !isDashboardPath) {
        router.push('/auth/two-factor');
        return;
      }

      // 4) Si ya pasó MFA (o no aplica) y tiene perfil, enviar a dashboard según rol
      if (userProfile) {
        const isAuthEntryPoint = ['/auth/login', '/onboarding', ROUTES.DASHBOARD].includes(pathname);
        if (isAuthEntryPoint) {
          if (userProfile.role === UserRole.HIRER) {
            router.push(ROUTES.HIRER.DASHBOARD);
          } else if (userProfile.role === UserRole.ACTOR) {
            router.push(ROUTES.ACTOR.DASHBOARD);
          } else {
            router.push(ROUTES.DASHBOARD);
          }
        } else if (pathname === ROUTES.DASHBOARD && userProfile?.role === UserRole.HIRER) {
          router.push(ROUTES.HIRER.DASHBOARD);
        } else if (pathname === ROUTES.DASHBOARD && userProfile?.role === UserRole.ACTOR) {
          router.push(ROUTES.ACTOR.DASHBOARD);
        }
      }
    }
  }, [user, needsOnboarding, hasMfaDoc, requiresMfa, isMfaDocLoading, loading, initialized, pathname, router, userProfile]);

  // Si estamos en el servidor, renderizar inmediatamente
  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    await AuthService.signInWithEmail(email, password);
    // El listener onAuthStateChanged se encargará de fijar requiresMfa y redirigir.
  };

  const signUp = async (email: string, password: string) => {
    await AuthService.signUpWithEmail(email, password);
  };

  const signInWithGoogle = async () => {
    await AuthService.signInWithGoogle();
  };

  const signOut = async () => {
    await AuthService.signOut();
  };

  const resetPassword = async (email: string) => {
    await AuthService.resetPassword(email);
  };

  const markMfaVerified = () => {
    setRequiresMfa(false);
  };

  const value = {
    user,
    userProfile,
    loading: loading || !initialized,
    needsOnboarding,
    requiresMfa,
    isMfaDocLoading,
    markMfaVerified,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    resetPassword,
    refreshOnboardingStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
