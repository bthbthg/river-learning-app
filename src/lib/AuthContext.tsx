import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';

export type AuthStatus = 'authenticating' | 'unauthenticated' | 'authenticated';
export type ProfileStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  authStatus: AuthStatus;
  profileStatus: ProfileStatus;
  profile: any | null;
  profileError: string | null;
  retryProfileLoad: () => void;
  continueWithDevFallbackProfile?: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  authStatus: 'authenticating',
  profileStatus: 'idle',
  profile: null,
  profileError: null,
  retryProfileLoad: () => {},
  continueWithDevFallbackProfile: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus>('authenticating');
  const [profileStatus, setProfileStatus] = useState<ProfileStatus>('idle');
  const [profile, setProfile] = useState<any | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const unsubProfileRef = useRef<(() => void) | null>(null);
  const profileTimeoutRef = useRef<any>(null);

  // Helper to start the single active profile listener with safety timeout
  const initProfileListener = (currentUser: User): (() => void) => {
    // 1. Clean up any existing listener and timeout
    if (unsubProfileRef.current) {
      unsubProfileRef.current();
      unsubProfileRef.current = null;
    }
    if (profileTimeoutRef.current) {
      clearTimeout(profileTimeoutRef.current);
      profileTimeoutRef.current = null;
    }

    setProfileStatus('loading');
    setLoading(true);

    const userRef = doc(db, 'users', currentUser.uid);
    let hasResolved = false;

    // 2. Safety Timeout: do not stay stuck on loading indefinitely if Firestore is slow or unreachable
    const timeoutMs = (import.meta as any).env.DEV ? 4000 : 8000;
    profileTimeoutRef.current = setTimeout(() => {
      if (!hasResolved) {
        hasResolved = true;
        console.warn(`Firestore profile response timed out (${timeoutMs}ms).`);
        setProfileStatus('error');
        setProfileError('Không thể tải hồ sơ học viên (Hết thời gian chờ kết nối máy chủ).');
        setLoading(false);
      }
    }, timeoutMs);

    // 3. Proactively ensure document exists without blocking snapshot
    getDoc(userRef).then((docSnap) => {
      if (!docSnap.exists()) {
        const newProfile = {
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.displayName || 'Học viên',
          onboardingCompleted: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        setDoc(userRef, newProfile).catch(err => {
          console.warn("Auto-create profile document warning:", err);
        });
      }
    }).catch(err => {
      console.warn("Check profile document warning:", err);
    });

    // 4. Start realtime Firestore listener
    const unsub = onSnapshot(userRef, (snapshot) => {
      if (profileTimeoutRef.current) {
        clearTimeout(profileTimeoutRef.current);
        profileTimeoutRef.current = null;
      }
      hasResolved = true;

      if (snapshot.exists()) {
        setProfile(snapshot.data());
        setProfileStatus('ready');
        setProfileError(null);
      } else {
        // Doc might not exist yet, set a minimal placeholder
        setProfile({
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.displayName || 'Học viên',
          onboardingCompleted: false,
        });
        setProfileStatus('ready');
        setProfileError(null);
      }
      setLoading(false);
    }, (err) => {
      if (profileTimeoutRef.current) {
        clearTimeout(profileTimeoutRef.current);
        profileTimeoutRef.current = null;
      }
      hasResolved = true;
      console.warn("Firestore onSnapshot error:", err);

      // Check if local dev profile fallback exists
      const localProfile = (import.meta as any).env.DEV ? localStorage.getItem(`river_mock_dev_profile_${currentUser.uid}`) : null;
      if (localProfile) {
        const MOJIBAKE_PATTERN = /(?:\u00C3[\u0020-\u00BF\u0080-\u009F]|\u00C4[\u0080-\u00BF]|\u00E1\u00BB[\u0080-\u00BF]|\u00E1\u00BA[\u0080-\u00BF]|\u00E2\u20AC[\u0080-\u00BF]|\u00EF\u00BF\u00BD|\uFFFD)/;
        if (MOJIBAKE_PATTERN.test(localProfile)) {
          localStorage.removeItem(`river_mock_dev_profile_${currentUser.uid}`);
        } else {
          try {
            setProfile(JSON.parse(localProfile));
            setProfileStatus('ready');
            setProfileError(null);
            setLoading(false);
            return;
          } catch (e) {}
        }
      }

      setProfileStatus('error');
      setProfileError('Không thể đồng bộ hồ sơ học viên từ máy chủ.');
      setLoading(false);
    });

    return () => {
      if (profileTimeoutRef.current) {
        clearTimeout(profileTimeoutRef.current);
        profileTimeoutRef.current = null;
      }
      unsub();
    };
  };

  const retryProfileLoad = () => {
    if (user) {
      setProfileError(null);
      unsubProfileRef.current = initProfileListener(user);
    }
  };

  const continueWithDevFallbackProfile = () => {
    if ((import.meta as any).env.DEV && user) {
      if (profileTimeoutRef.current) {
        clearTimeout(profileTimeoutRef.current);
        profileTimeoutRef.current = null;
      }
      const fallbackProfile = {
        uid: user.uid,
        email: user.email || 'dev@river.edu.vn',
        displayName: user.displayName || 'Dev Learner',
        onboardingCompleted: true,
        ageRange: '13 - 15',
        subjects: ['math', 'bio', 'lit', 'eng'],
        learningStyles: ['read', 'challenge'],
        weeklyGoalMinutes: 120,
        interests: ['Khoa học', 'Lập trình', 'Bóng đá'],
      };
      try {
        localStorage.setItem(`river_mock_dev_profile_${user.uid}`, JSON.stringify(fallbackProfile));
      } catch (e) {}
      setProfile(fallbackProfile);
      setProfileStatus('ready');
      setProfileError(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Check DEV mock user session first
    if ((import.meta as any).env.DEV) {
      const savedMock = localStorage.getItem('river_mock_dev_user');
      if (savedMock) {
        try {
          const mockUser = JSON.parse(savedMock);
          setUser(mockUser);
          setAuthStatus('authenticated');
          unsubProfileRef.current = initProfileListener(mockUser);
          return () => {
            if (unsubProfileRef.current) {
              unsubProfileRef.current();
              unsubProfileRef.current = null;
            }
          };
        } catch (e) {
          console.error("Error loading mock dev user:", e);
        }
      }
    }

    // 2. Firebase native onAuthStateChanged
    setAuthStatus('authenticating');
    setLoading(true);

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (unsubProfileRef.current) {
        unsubProfileRef.current();
        unsubProfileRef.current = null;
      }

      if (currentUser) {
        setAuthStatus('authenticated');
        unsubProfileRef.current = initProfileListener(currentUser);
      } else {
        setAuthStatus('unauthenticated');
        setProfileStatus('idle');
        setProfile(null);
        setProfileError(null);
        setLoading(false);
      }
    });

    return () => {
      unsubAuth();
      if (unsubProfileRef.current) {
        unsubProfileRef.current();
        unsubProfileRef.current = null;
      }
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authStatus,
        profileStatus,
        profile,
        profileError,
        retryProfileLoad,
        continueWithDevFallbackProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
