import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signInAnonymously } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function LoginScreen() {
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [isLogin, setIsLogin] = useState(true);
 const [error, setError] = useState('');
 const [loadingDemo, setLoadingDemo] = useState(false);
 const [loadingDev, setLoadingDev] = useState(false);
 const navigate = useNavigate();

 useEffect(() => {
 // Clear mock dev user on landing on the login screen to ensure sign out works
 if ((import.meta as any).env.DEV) {
 localStorage.removeItem('river_mock_dev_user');
 }
 }, []);

 const handleDevLogin = async () => {
 setLoadingDev(true);
 setError('');
 const devEmail = 'dev@river.edu.vn';
 const devPassword = 'devpassword123';

 try {
 // 1. Try to sign in using real Firebase Email/Password Auth
 let userCred;
 try {
 userCred = await signInWithEmailAndPassword(auth, devEmail, devPassword);
 } catch (signInErr: any) {
 if (
 signInErr.code === 'auth/user-not-found' || 
 signInErr.code === 'auth/invalid-credential' || 
 signInErr.code === 'auth/invalid-email'
 ) {
 // Attempt to create/sign up the dev account if it does not exist
 userCred = await createUserWithEmailAndPassword(auth, devEmail, devPassword);
 } else {
 throw signInErr;
 }
 }

 // 2. Real client-side session succeeded. Sync profile & check onboarding.
 const uid = userCred.user.uid;
 const userRef = doc(db, 'users', uid);
 const userDoc = await getDoc(userRef);

 if (!userDoc.exists()) {
 // Enforce onboarding for newly created dev account so onboarding checks can be tested
 await setDoc(userRef, {
 uid,
 displayName: 'Dev Learner',
 email: devEmail,
 onboardingCompleted: false, // Enforce onboarding!
 createdAt: serverTimestamp(),
 updatedAt: serverTimestamp()
 });

 // Seed 5 check-ins for streak calculations
 const days = [0, 1, 2, 3, 4];
 for (const day of days) {
 const checkinRef = doc(db, 'checkIns', `${uid}_day_${day}`);
 await setDoc(checkinRef, {
 userId: uid,
 energyLevel: day % 2 === 0 ? 'high' : 'med',
 availableMinutes: 15,
 createdAt: new Date(Date.now() - day * 24 * 60 * 60 * 1000)
 }, { merge: true });
 }
 navigate('/onboarding');
 } else {
 const data = userDoc.data();
 if (data?.onboardingCompleted) {
 navigate('/home');
 } else {
 navigate('/onboarding');
 }
 }
 } catch (err: any) {
 console.warn("Dev client-side signin attempt failed:", err);

 // 3. Detect Firebase configuration block / console restrictions
 const isConfigRestricted = 
 err.code === 'auth/operation-not-allowed' || 
 err.code === 'auth/admin-restricted-operation' || 
 err.code === 'auth/configuration-not-found' ||
 err.message?.includes('admin-restricted') || 
 err.message?.includes('restricted-operation') ||
 err.message?.includes('operation-not-allowed');

 if ((import.meta as any).env.DEV && isConfigRestricted) {
 console.log("Firebase Auth console restrictions detected. Activating dev-only local mock fallback...");
 
 const mockUid = 'dev_mock_uid_12345';
 const mockUser = {
 uid: mockUid,
 email: devEmail,
 displayName: 'Dev Learner',
 emailVerified: true,
 isAnonymous: false,
 metadata: {},
 providerData: []
 };

 // Save mock user locally
 localStorage.setItem('river_mock_dev_user', JSON.stringify(mockUser));

 // Try writing profile to Firestore (if Firestore rules allow)
 try {
 const userRef = doc(db, 'users', mockUid);
 const userDoc = await getDoc(userRef);
 if (!userDoc.exists()) {
 await setDoc(userRef, {
 uid: mockUid,
 displayName: 'Dev Learner',
 email: devEmail,
 onboardingCompleted: false, // Enforce onboarding!
 createdAt: serverTimestamp(),
 updatedAt: serverTimestamp()
 });

 const days = [0, 1, 2, 3, 4];
 for (const day of days) {
 const checkinRef = doc(db, 'checkIns', `${mockUid}_day_${day}`);
 await setDoc(checkinRef, {
 userId: mockUid,
 energyLevel: day % 2 === 0 ? 'high' : 'med',
 availableMinutes: 15,
 createdAt: new Date(Date.now() - day * 24 * 60 * 60 * 1000)
 }, { merge: true });
 }
 }
 } catch (firestoreErr) {
 console.warn("Firestore access blocked, seeding profile locally in localStorage instead:", firestoreErr);
 const localProfileKey = `river_mock_dev_profile_${mockUid}`;
 if (!localStorage.getItem(localProfileKey)) {
 localStorage.setItem(localProfileKey, JSON.stringify({
 uid: mockUid,
 displayName: 'Dev Learner',
 email: devEmail,
 onboardingCompleted: false, // Enforce onboarding!
 createdAt: Date.now(),
 updatedAt: Date.now()
 }));
 }
 }

 // Show configuration notice and reload page
 alert("Thông báo Dev: Phát hiện cấu hình Firebase Auth bị giới hạn (auth/admin-restricted-operation hoặc tương tự).\n\nHệ thống đã chuyển sang chế độ Mock Dev Login dành riêng cho môi trường phát triển.");
 window.location.reload();
 } else {
 setError('Đăng nhập Dev thất bại: ' + err.message);
 }
 } finally {
 setLoadingDev(false);
 }
 };

 const handleDemoLogin = async () => {
 setLoadingDemo(true);
 setError('');
 const demoEmail = 'ha@river.edu.vn';
 const demoPassword = 'demopassword123';

 try {
 let userCred;
 try {
 userCred = await signInWithEmailAndPassword(auth, demoEmail, demoPassword);
 } catch (signInErr: any) {
 if (
 signInErr.code === 'auth/user-not-found' || 
 signInErr.code === 'auth/invalid-credential' || 
 signInErr.code === 'auth/invalid-email'
 ) {
 userCred = await createUserWithEmailAndPassword(auth, demoEmail, demoPassword);
 } else {
 throw signInErr;
 }
 }

 const uid = userCred.user.uid;
 const userRef = doc(db, 'users', uid);
 await setDoc(userRef, {
 uid,
 displayName: 'Hà',
 email: demoEmail,
 ageRange: '13 - 15',
 subjects: ['math', 'bio'],
 learningStyles: ['read', 'challenge'],
 onboardingCompleted: true,
 createdAt: serverTimestamp(),
 updatedAt: serverTimestamp()
 }, { merge: true });

 navigate('/home');
 } catch (err: any) {
 console.warn("Demo signin failed:", err);
 
 const isConfigRestricted = 
 err.code === 'auth/operation-not-allowed' || 
 err.code === 'auth/admin-restricted-operation' || 
 err.code === 'auth/configuration-not-found' ||
 err.message?.includes('admin-restricted') || 
 err.message?.includes('restricted-operation') ||
 err.message?.includes('operation-not-allowed');

 if ((import.meta as any).env.DEV && isConfigRestricted) {
 const mockUid = 'demo_user_ha_123';
 const mockUser = {
 uid: mockUid,
 email: demoEmail,
 displayName: 'Hà',
 emailVerified: true,
 isAnonymous: false,
 metadata: {},
 providerData: []
 };
 localStorage.setItem('river_mock_dev_user', JSON.stringify(mockUser));
 localStorage.setItem(`river_mock_dev_profile_${mockUid}`, JSON.stringify({
 uid: mockUid,
 displayName: 'Hà',
 email: demoEmail,
 ageRange: '13 - 15',
 subjects: ['math', 'bio'],
 learningStyles: ['read', 'challenge'],
 onboardingCompleted: true,
 createdAt: Date.now(),
 updatedAt: Date.now()
 }));
 window.location.reload();
 } else {
 setError('Không thể tạo tài khoản demo: ' + err.message);
 }
 } finally {
 setLoadingDemo(false);
 }
 };

 const handleEmailAuth = async (e: React.FormEvent) => {
 e.preventDefault();
 setError('');
 try {
 if (isLogin) {
 await signInWithEmailAndPassword(auth, email, password);
 } else {
 await createUserWithEmailAndPassword(auth, email, password);
 }
 // Do NOT navigate directly to /home.
 // AuthContext will detect the new auth state and load/create the profile.
 // ProtectedRoute will route to /onboarding (new user) or /home (existing user).
 } catch (err: any) {
 setError(err.message || 'Có lỗi xảy ra');
 }
 };

 const handleGoogleAuth = async () => {
 try {
 const provider = new GoogleAuthProvider();
 await signInWithPopup(auth, provider);
 // Do NOT navigate directly to /home.
 // AuthContext handles profile loading and ProtectedRoute handles routing.
 } catch (err: any) {
 setError(err.message || 'Có lỗi xảy ra khi đăng nhập bằng Google');
 }
 };

 return (
 <div className="bg-background text-on-background min-h-full flex flex-col antialiased px-container-margin py-xl relative overflow-hidden">
 <div className="absolute inset-0 pointer-events-none -z-10">
 <div className="subtle-wash"></div>
 </div>
 
 <div className="flex-1 flex flex-col justify-center max-w-[448px] mx-auto w-full z-10">
 <div className="text-center mb-12">
 <h1 className="font-display-md text-display-md-mobile text-on-surface mb-2">
 {isLogin ? 'Chào mừng trở lại' : 'Bắt đầu hành trình'}
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant">Vui lòng {isLogin ? 'đăng nhập' : 'đăng ký'} để tiếp tục</p>
 </div>

 <form onSubmit={handleEmailAuth} className="flex flex-col gap-md">
 <input
 type="email"
 placeholder="Email"
 className="w-full px-6 py-4 rounded-2xl bg-surface-container-lowest border border-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 shadow-sm"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 required
 />
 <input
 type="password"
 placeholder="Mật khẩu"
 className="w-full px-6 py-4 rounded-2xl bg-surface-container-lowest border border-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 shadow-sm"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 required
 />
 
 {error && <p className="text-error font-body-sm text-sm text-center bg-error-container text-on-error-container p-3 rounded-lg">{error}</p>}
 
 <button type="submit" className="w-full py-4 mt-sm rounded-full bg-primary text-on-primary font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md shadow-primary/20">
 {isLogin ? 'Đăng nhập' : 'Đăng ký'}
 </button>
 </form>

 <div className="relative my-8">
 <div className="absolute inset-0 flex items-center">
 <div className="w-full border-t border-surface-variant/50"></div>
 </div>
 <div className="relative flex justify-center text-sm">
 <span className="px-4 bg-background text-on-surface-variant font-label-sm text-xs uppercase tracking-wider">Hoặc tiếp tục với</span>
 </div>
 </div>

 <button onClick={handleGoogleAuth} className="w-full py-4 rounded-full bg-surface-container-lowest border border-surface-variant text-on-surface font-label-md text-label-md hover:bg-surface-container-low active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm">
 <svg className="w-5 h-5" viewBox="0 0 24 24">
 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
 </svg>
 Google
 </button>

 <button 
 type="button"
 onClick={handleDemoLogin} 
 disabled={loadingDemo || loadingDev}
 className="w-full mt-3 py-3.5 rounded-full bg-primary-container/30 border border-primary/20 text-primary font-label-md text-label-md hover:bg-primary-container/50 active:scale-95 transition-all flex items-center justify-center gap-2"
 >
 <span className="material-symbols-outlined text-[18px]">play_circle</span>
 {loadingDemo ? 'Đang khởi tạo...' : 'Trải nghiệm nhanh (Tài khoản Demo - Hà)'}
 </button>

 {(import.meta as any).env.DEV && (
 <button 
 type="button"
 onClick={handleDevLogin} 
 disabled={loadingDev || loadingDemo}
 className="w-full mt-3 py-3.5 rounded-full bg-secondary-container/30 border border-secondary/20 text-secondary font-label-md text-label-md hover:bg-secondary-container/50 active:scale-95 transition-all flex items-center justify-center gap-2"
 >
 <span className="material-symbols-outlined text-[18px]">bug_report</span>
 {loadingDev ? 'Đang khởi tạo Dev...' : '🛠 Dev Login'}
 </button>
 )}
 
 <button 
 className="mt-xl text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors text-center w-full"
 onClick={() => setIsLogin(!isLogin)}
 >
 {isLogin ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
 </button>
 </div>
 </div>
 );
}
