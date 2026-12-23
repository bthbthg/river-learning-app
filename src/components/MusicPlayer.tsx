import React, { useEffect, useState } from 'react';
import {
 musicService,
 MusicPlayerState,
 SoundAsset,
 RIVER_SOUND_LIBRARY,
 AudioFamily,
} from '../services/MusicService';

export default function MusicPlayer() {
 const [state, setState] = useState<MusicPlayerState>(musicService.getState());
 const [isOpen, setIsOpen] = useState<boolean>(false);
 const [activeFamilyTab, setActiveFamilyTab] = useState<'all' | AudioFamily>('all');

 useEffect(() => {
 const unsubscribe = musicService.subscribe((updatedState) => {
 setState(updatedState);
 });
 return () => unsubscribe();
 }, []);

 // If user explicitly chose"Không nhạc" (mode === 'none' and disabled), keep mini-player minimal or hidden unless user wants to open
 const filteredAssets =
 activeFamilyTab === 'all'
 ? RIVER_SOUND_LIBRARY.filter((a) => a.family !== 'completion')
 : RIVER_SOUND_LIBRARY.filter((a) => a.family === activeFamilyTab);

 return (
 <div className="fixed bottom-20 right-4 z-40">
 {/* Expanded Sound Selection Drawer */}
 {isOpen && (
 <div className="mb-3 bg-surface-container-lowest/98 backdrop-blur-2xl border border-surface-variant/80 rounded-3xl p-5 shadow-ambient-lg w-[320px] space-y-4 transition-all animate-in fade-in slide-in-from-bottom-4 duration-200 max-h-[80vh] flex flex-col">
 {/* Header */}
 <div className="flex items-center justify-between border-b border-surface-variant/40 pb-3">
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-primary-container/40 text-primary flex items-center justify-center">
 <span className="material-symbols-outlined text-[18px]">graphic_eq</span>
 </div>
 <div>
 <div className="flex items-center gap-1.5">
 <span className="font-label-md text-xs uppercase font-bold text-on-surface tracking-wider">
 RIVER Sound
 </span>
 <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary">
 Lo-fi & Tự nhiên
 </span>
 </div>
 <span className="text-[11px] text-on-surface-variant">
 Âm thanh học tập không xao nhãng
 </span>
 </div>
 </div>
 <button
 onClick={() => setIsOpen(false)}
 className="text-on-surface-variant hover:text-on-surface p-1.5 rounded-full hover:bg-surface-variant/50 cursor-pointer"
 >
 <span className="material-symbols-outlined text-[18px]">close</span>
 </button>
 </div>

 {/* Family Tabs */}
 <div className="flex gap-1 p-1 bg-surface-container-low rounded-2xl border border-surface-variant/40">
 {[
 { id: 'all' as const, label: 'Tất cả' },
 { id: 'lofi' as const, label: 'Lo-fi' },
 { id: 'nature' as const, label: 'Tự nhiên' },
 { id: 'hybrid' as const, label: 'Kết hợp' },
 ].map((tab) => (
 <button
 key={tab.id}
 onClick={() => setActiveFamilyTab(tab.id)}
 className={`flex-1 py-1.5 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
 activeFamilyTab === tab.id
 ? 'bg-surface-container-lowest text-primary shadow-sm'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 {tab.label}
 </button>
 ))}
 </div>

 {/* Track / Sound List */}
 <div className="space-y-2 overflow-y-auto max-h-[220px] pr-1">
 {filteredAssets.map((asset) => {
 const isSelected = state.activeAsset.id === asset.id;
 return (
 <div
 key={asset.id}
 onClick={() => {
 if (isSelected && state.isPlaying) {
 musicService.pause();
 } else {
 musicService.selectTrack(asset);
 musicService.play(asset);
 }
 }}
 className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
 isSelected
 ? 'bg-primary-container/20 border-primary/60 shadow-ambient'
 : 'bg-surface-container-low/60 border-surface-variant/30 hover:bg-surface-container'
 }`}
 >
 <div className="flex items-center gap-3 overflow-hidden">
 <div
 className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
 isSelected && state.isPlaying
 ? 'bg-primary text-white'
 : 'bg-surface-container text-on-surface-variant group-hover:text-primary'
 }`}
 >
 <span className="material-symbols-outlined text-[16px]">
 {isSelected && state.isPlaying ? 'equalizer' : asset.family === 'nature' ? 'nature' : 'piano'}
 </span>
 </div>
 <div className="overflow-hidden">
 <div className="text-xs font-bold text-on-surface truncate">{asset.title}</div>
 <div className="text-[10px] text-on-surface-variant truncate">{asset.categoryName}</div>
 </div>
 </div>

 <div className="flex items-center gap-1.5 shrink-0">
 <span className="text-[10px] text-on-surface-variant font-medium">{asset.duration}</span>
 </div>
 </div>
 );
 })}
 </div>

 {/* Quick Volume Slider in Drawer */}
 <div className="pt-2 border-t border-surface-variant/40 space-y-1.5">
 <div className="flex justify-between text-[11px] text-on-surface-variant font-medium">
 <span>Âm lượng</span>
 <span className="font-bold text-primary">{Math.round(state.musicVolume * 100)}%</span>
 </div>
 <input
 type="range"
 min="0"
 max="1"
 step="0.05"
 value={state.musicVolume}
 onChange={(e) => musicService.setMusicVolume(parseFloat(e.target.value))}
 className="w-full h-1 bg-surface-variant rounded-lg accent-primary cursor-pointer"
 />
 </div>
 </div>
 )}

 {/* Persistent Compact Floating Pill */}
 <div className="bg-surface-container-lowest/95 backdrop-blur-xl border border-surface-variant/70 rounded-full px-3.5 py-2 shadow-ambient-lg flex items-center gap-2.5 transition-all hover:shadow-ambient hover:border-primary/40 group">
 {/* Toggle / Drawer Trigger */}
 <button
 onClick={() => setIsOpen(!isOpen)}
 className="flex items-center gap-2 text-left cursor-pointer group/btn"
 title="Chọn khung cảnh âm thanh"
 >
 <div
 className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
 state.isPlaying
 ? 'bg-primary text-white animate-pulse'
 : 'bg-primary-container/40 text-primary'
 }`}
 >
 <span className="material-symbols-outlined text-[15px]">
 {state.isPlaying ? 'graphic_eq' : 'music_note'}
 </span>
 </div>
 <div className="hidden max-w-[120px] overflow-hidden">
 <div className="text-[11px] font-bold text-on-surface truncate">
 {state.activeAsset.title}
 </div>
 <div className="text-[9px] text-on-surface-variant truncate">
 {state.isPlaying ? 'Đang phát' : 'Tạm dừng'}
 </div>
 </div>
 </button>

 <div className="h-4 w-px bg-surface-variant/60"></div>

 {/* Previous Button */}
 <button
 onClick={() => musicService.previousTrack()}
 className="p-1 text-on-surface-variant hover:text-on-surface rounded-full transition-colors cursor-pointer"
 title="Bài trước"
 >
 <span className="material-symbols-outlined text-[17px]">skip_previous</span>
 </button>

 {/* Play/Pause Button */}
 <button
 onClick={() => musicService.togglePlayPause()}
 className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
 state.isPlaying
 ? 'bg-primary text-white shadow-sm'
 : 'bg-surface-container-high text-primary hover:bg-surface-container-highest'
 }`}
 title={state.isPlaying ? 'Tạm dừng' : 'Phát'}
 >
 <span className="material-symbols-outlined text-[16px]">
 {state.isPlaying ? 'pause' : 'play_arrow'}
 </span>
 </button>

 {/* Next Button */}
 <button
 onClick={() => musicService.nextTrack()}
 className="p-1 text-on-surface-variant hover:text-on-surface rounded-full transition-colors cursor-pointer"
 title="Bài kế"
 >
 <span className="material-symbols-outlined text-[17px]">skip_next</span>
 </button>

 {/* Mute Button */}
 <button
 onClick={() => musicService.toggleMute()}
 className={`p-1 rounded-full transition-colors cursor-pointer ${
 state.isMuted || !state.musicEnabled
 ? 'text-error'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 title={state.isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
 >
 <span className="material-symbols-outlined text-[17px]">
 {state.isMuted || !state.musicEnabled ? 'volume_off' : 'volume_up'}
 </span>
 </button>
 </div>
 </div>
 );
}
