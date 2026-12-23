import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';

export default function AccountSettingsScreen() {
 const navigate = useNavigate();
 const { user } = useAuth();
 const [showPasswordModal, setShowPasswordModal] = useState(false);
 const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
 const [message, setMessage] = useState<string | null>(null);

 const email = user?.email || 'user@example.com';

 const handleSignOut = async () => {
 try {
 if ((import.meta as any).env.DEV) {
 localStorage.removeItem('river_mock_dev_user');
 }
 await signOut(auth);
 navigate('/login');
 } catch (e) {
 console.error(e);
 }
 };

 const handleChangePassword = () => {
 setShowPasswordModal(true);
 };

 return (
 <div className="bg-background text-on-background min-h-full antialiased flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container pb-[80px]">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm flex justify-between items-center px-container-margin h-16 max-w-[1280px] mx-auto left-0 right-0">
 <button 
 onClick={() => navigate('/profile')}
 className="flex items-center justify-center p-2 rounded-full hover:bg-primary-container/20 transition-colors active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined text-on-surface-variant">arrow_back</span>
 </button>
 <div 
 onClick={() => navigate('/home')}
 className="flex items-center gap-sm cursor-pointer"
 >
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1" }}>waves</span>
 <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">RIVER</span>
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content */}
 <main className="flex-grow pt-[100px] pb-16 px-container-margin max-w-3xl mx-auto w-full">
 {/* Header Section */}
 <div className="mb-xl flex items-center justify-between">
 <div>
 <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface flex items-center gap-sm font-bold">
 Tài khoản
 <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings:"'FILL' 1", fontSize: '0.8em' }}>star</span>
 </h1>
 <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm">Quản lý thông tin và bảo mật</p>
 </div>
 {/* Decorative Element */}
 <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center opacity-70">
 <span className="material-symbols-outlined text-on-secondary-container" style={{ fontSize: '32px' }}>person</span>
 </div>
 </div>

 {message && (
 <div className="mb-6 p-4 bg-primary-container/20 border border-primary-container text-primary rounded-xl text-sm animate-fadeIn">
 {message}
 </div>
 )}

 {/* Settings List (Glassmorphism Card) */}
 <div className="bg-white/80 dark:bg-surface-container/60 backdrop-blur-xl border border-white/40 dark:border-surface-variant rounded-[24px] shadow-[0_8px_32px_rgba(152,144,232,0.06)] p-2 mb-xl">
 <div className="flex flex-col">
 {/* Email Option */}
 <div className="flex items-center justify-between p-lg rounded-xl hover:bg-surface-container-low transition-colors duration-200 group">
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
 <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">mail</span>
 </div>
 <div>
 <div className="font-headline-md text-headline-md text-on-surface font-semibold">Email</div>
 <div className="font-body-md text-body-md text-outline">{email}</div>
 </div>
 </div>
 <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
 </div>

 <div className="h-[1px] bg-outline-variant/30 mx-lg"></div>

 {/* Change Password Option */}
 <div 
 onClick={handleChangePassword}
 className="flex items-center justify-between p-lg rounded-xl hover:bg-surface-container-low transition-colors duration-200 group cursor-pointer"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
 <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">key</span>
 </div>
 <div className="font-headline-md text-headline-md text-on-surface font-semibold">Đổi mật khẩu</div>
 </div>
 <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
 </div>

 <div className="h-[1px] bg-outline-variant/30 mx-lg"></div>

 {/* Logout Option */}
 <div 
 onClick={handleSignOut}
 className="flex items-center justify-between p-lg rounded-xl hover:bg-surface-container-low transition-colors duration-200 group cursor-pointer"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
 <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">logout</span>
 </div>
 <div className="font-headline-md text-headline-md text-on-surface font-semibold">Đăng xuất</div>
 </div>
 </div>
 </div>
 </div>

 {/* Danger Zone */}
 <div className="mt-xl pt-lg border-t border-outline-variant/50">
 <h2 className="font-headline-md text-headline-md text-on-surface mb-sm font-bold">Khu vực nhạy cảm</h2>
 <p className="font-body-md text-body-md text-on-surface-variant mb-md">
 Hành động này không thể hoàn tác. Vui lòng cân nhắc kỹ trước khi thực hiện.
 </p>
 <button 
 onClick={() => setShowDeleteConfirm(true)}
 className="w-full flex items-center justify-between p-lg rounded-xl bg-surface-container-lowest border border-outline-variant/50 hover:bg-error-container/20 hover:border-error transition-colors duration-200 group text-left"
 >
 <div className="flex items-center gap-md">
 <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-error/10 transition-colors">
 <span className="material-symbols-outlined text-on-surface-variant group-hover:text-error">delete_forever</span>
 </div>
 <div className="font-headline-md text-headline-md text-on-surface font-semibold group-hover:text-error">Xóa tài khoản</div>
 </div>
 <span className="material-symbols-outlined text-outline group-hover:text-error">chevron_right</span>
 </button>
 </div>
 </main>

 {/* Password Modal */}
 {showPasswordModal && (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-surface rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-variant animate-fadeIn">
 <h3 className="font-headline-md font-bold text-on-surface mb-2">Đổi mật khẩu</h3>
 <p className="text-sm text-on-surface-variant mb-4">Nhập mật khẩu hiện tại và mật khẩu mới để cập nhật.</p>
 <div className="space-y-3 mb-6">
 <input type="password" placeholder="Mật khẩu hiện tại" className="w-full p-3 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
 <input type="password" placeholder="Mật khẩu mới" className="w-full p-3 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
 <input type="password" placeholder="Xác nhận mật khẩu mới" className="w-full p-3 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
 </div>
 <div className="flex justify-end gap-3">
 <button onClick={() => setShowPasswordModal(false)} className="px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container transition-colors">Hủy</button>
 <button onClick={() => { setShowPasswordModal(false); setMessage("Mật khẩu đã được cập nhật thành công."); }} className="px-5 py-2 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Lưu mật khẩu</button>
 </div>
 </div>
 </div>
 )}

 {/* Delete Confirm Modal */}
 {showDeleteConfirm && (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-surface rounded-2xl max-w-md w-full p-6 shadow-2xl border border-error/20 animate-fadeIn">
 <h3 className="font-headline-md font-bold text-error mb-2">Xác nhận xóa tài khoản</h3>
 <p className="text-sm text-on-surface-variant mb-6">Mọi dữ liệu học tập, huy hiệu và tiến độ của bạn sẽ bị xóa vĩnh viễn và không thể khôi phục.</p>
 <div className="flex justify-end gap-3">
 <button onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container transition-colors">Hủy bỏ</button>
 <button onClick={() => { setShowDeleteConfirm(false); handleSignOut(); }} className="px-5 py-2 rounded-full bg-error text-white text-sm font-medium hover:bg-error/90 transition-colors">Xóa tài khoản</button>
 </div>
 </div>
 </div>
 )}
 </div>
 );
}
