import React, { useState } from 'react';
import { useNavigate } from 'react-router';

interface InterestItem {
 id: string;
 name: string;
 icon: string;
 selected: boolean;
}

import { adaptiveLearningService } from '../services/AdaptiveLearningService';

export default function InterestsScreen() {
 const navigate = useNavigate();

 const [interests, setInterests] = useState<InterestItem[]>([
 { id: 'soccer', name: 'Bóng đá', icon: 'sports_soccer', selected: true },
 { id: 'science', name: 'Khoa học', icon: 'science', selected: true },
 { id: 'space', name: 'Vũ trụ', icon: 'rocket_launch', selected: false },
 { id: 'gaming', name: 'Công nghệ & Game', icon: 'sports_esports', selected: false },
 { id: 'music', name: 'Âm nhạc', icon: 'music_note', selected: false },
 { id: 'animals', name: 'Động vật & Tự nhiên', icon: 'pets', selected: false },
 ]);

 const [showAddModal, setShowAddModal] = useState(false);
 const [newInterestName, setNewInterestName] = useState('');
 const [savedFeedback, setSavedFeedback] = useState(false);

  // Load active interests on mount
  React.useEffect(() => {
    try {
      const profile = adaptiveLearningService.getProfile();
      const savedRaw = localStorage.getItem('river_user_interests');
      const savedList: string[] = savedRaw ? JSON.parse(savedRaw) : (profile as any)?.interests || ['Bóng đá', 'Khoa học'];
      
      if (savedList && Array.isArray(savedList)) {
        setInterests(prev => prev.map(item => ({
          ...item,
          selected: savedList.some(name => name.toLowerCase() === item.name.toLowerCase())
        })));
      }
    } catch {}
  }, []);

 const toggleInterest = (id: string) => {
 setInterests(prev =>
 prev.map(item =>
 item.id === id ? { ...item, selected: !item.selected } : item
 )
 );
 };

 const handleAddCustom = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newInterestName.trim()) return;
 const newItem: InterestItem = {
 id: `custom_${Date.now()}`,
 name: newInterestName.trim(),
 icon: 'auto_awesome',
 selected: true,
 };
 setInterests(prev => [...prev, newItem]);
 setNewInterestName('');
 setShowAddModal(false);
 };

 const handleSave = () => {
    const selectedNames = interests.filter(i => i.selected).map(i => i.name);
    adaptiveLearningService.updateProfile({ interests: selectedNames } as any);
    try {
      localStorage.setItem('river_user_interests', JSON.stringify(selectedNames));
    } catch {}
 setSavedFeedback(true);
 setTimeout(() => {
 navigate('/profile');
 }, 800);
 };

 return (
 <div className="bg-background text-on-background antialiased min-h-full flex flex-col pt-16 pb-24 font-sans selection:bg-primary-container selection:text-on-primary-container">
 {/* TopAppBar */}
 <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-surface/80 shadow-sm transition-all duration-300">
 <div className="flex justify-between items-center px-container-margin h-16 w-full max-w-[1280px] mx-auto">
 <button 
 onClick={() => navigate('/profile')}
 aria-label="Go back" 
 className="text-on-surface-variant hover:bg-primary-container/20 transition-colors rounded-full p-2 active:scale-95 duration-200"
 >
 <span className="material-symbols-outlined">arrow_back</span>
 </button>
 <div 
 onClick={() => navigate('/home')}
 className="font-headline-md text-headline-md font-bold text-primary tracking-tight cursor-pointer"
 >
 RIVER
 </div>
 <div className="w-10"></div>
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-grow w-full max-w-[1280px] mx-auto px-container-margin py-xl flex flex-col">
 {/* Header Section */}
 <div className="max-w-2xl w-full text-center mb-xl">
 <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background mb-sm font-bold">
 Sở thích
 </h1>
 <p className="font-body-md text-body-md text-on-surface-variant">
 RIVER dùng những điều bạn thích để tìm ví dụ và câu hỏi phù hợp hơn.
 </p>
 </div>

 {savedFeedback && (
 <div className="mb-6 px-6 py-3 bg-primary-container/20 border border-primary-container text-primary rounded-full text-sm font-medium flex items-center gap-2 animate-fadeIn">
 <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings:"'FILL' 1" }}>check_circle</span>
 Đã lưu sở thích của bạn!
 </div>
 )}

 {/* Interests Chips Container */}
 <div className="max-w-3xl w-full">
 <div className="bg-surface-container-low/50 backdrop-blur-md rounded-2xl p-lg border border-outline-variant/30 shadow-[0_4px_24px_-4px_rgba(152,144,232,0.08)]">
 <div className="flex flex-wrap gap-md justify-center">
 {interests.map((item) => (
 <button
 key={item.id}
 onClick={() => toggleInterest(item.id)}
 className={`group flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 active:scale-95 text-sm font-medium cursor-pointer ${
 item.selected
 ? 'bg-primary-container text-on-primary-container shadow-[0_2px_8px_-2px_rgba(152,144,232,0.4)] border border-primary-container'
 : 'bg-surface border border-outline-variant text-on-surface-variant hover:bg-surface-container-high hover:text-primary hover:border-primary-fixed-dim'
 }`}
 >
 <span className="font-label-md text-label-md">{item.name}</span>
 <span 
 className="material-symbols-outlined text-[18px]" 
 style={{ fontVariationSettings: item.selected ?"'FILL' 1" :"'FILL' 0" }}
 >
 {item.icon}
 </span>
 </button>
 ))}

 {/* Add Custom Interest Button */}
 <button 
 onClick={() => setShowAddModal(true)}
 className="group flex items-center gap-2 px-6 py-3 rounded-full bg-secondary-container/30 border border-secondary-fixed-dim border-dashed text-on-surface hover:bg-secondary-container/60 hover:text-primary transition-all duration-300 active:scale-95 text-sm font-medium cursor-pointer"
 >
 <span className="material-symbols-outlined text-[18px]">add</span>
 <span className="font-label-md text-label-md">Thêm sở thích khác</span>
 </button>
 </div>
 </div>
 </div>

 {/* Actions Area */}
 <div className="mt-auto w-full max-w-2xl flex flex-col gap-md pt-xl border-t border-outline-variant/20">
 <button 
 onClick={handleSave}
 className="w-full py-4 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-[0_4px_12px_-2px_rgba(91,83,167,0.3)] hover:bg-on-primary-fixed-variant hover:shadow-[0_6px_16px_-2px_rgba(91,83,167,0.4)] transition-all duration-300 active:scale-[0.98] font-semibold"
 >
 Lưu thay đổi
 </button>
 </div>
 </main>

 {/* Add Custom Interest Modal */}
 {showAddModal && (
 <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
 <div className="bg-surface rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-variant animate-fadeIn">
 <h3 className="font-headline-md font-bold text-on-surface mb-2">Thêm sở thích của bạn</h3>
 <p className="text-sm text-on-surface-variant mb-4">Nhập chủ đề bạn yêu thích (ví dụ: Hội họa, Robot, Nấu ăn, Anime...).</p>
 <form onSubmit={handleAddCustom}>
 <input 
 type="text" 
 required 
 placeholder="Tên sở thích..." 
 value={newInterestName}
 onChange={(e) => setNewInterestName(e.target.value)}
 className="w-full p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-6" 
 autoFocus
 />
 <div className="flex justify-end gap-3">
 <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container transition-colors">Hủy</button>
 <button type="submit" className="px-5 py-2 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Thêm</button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
