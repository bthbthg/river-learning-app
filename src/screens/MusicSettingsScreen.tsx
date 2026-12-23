import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
 musicService,
 MusicPlayerState,
 RIVER_SOUND_LIBRARY,
 MusicMode,
 AudioFamily,
 SensoryVolumeLevel,
} from '../services/MusicService';

export default function MusicSettingsScreen() {
 const navigate = useNavigate();
 const [state, setState] = useState<MusicPlayerState>(musicService.getState());

 useEffect(() => {
 const unsubscribe = musicService.subscribe((updated) => {
 setState(updated);
 });
 return () => unsubscribe();
 }, []);

 const handleModeChange = (mode: MusicMode) => {
 musicService.setMusicMode(mode);
 };

 const handleSceneChange = (sceneId: string) => {
 const asset = RIVER_SOUND_LIBRARY.find((a) => a.id === sceneId);
 if (asset) {
 musicService.selectTrack(asset);
 }
 };

 return (
 <div className="min-h-full bg-background text-on-background flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container pb-24">
 {/* Top App Bar */}
 <header className="sticky top-0 w-full z-40 bg-surface/80 backdrop-blur-xl border-b border-surface-variant/30">
 <div className="flex justify-between items-center px-gutter h-16 max-w-2xl mx-auto w-full">
 <div className="flex items-center gap-3">
 <button
 onClick={() => navigate(-1)}
 className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95 cursor-pointer"
 aria-label="Quay lại"
 >
 <span className="material-symbols-outlined text-xl">arrow_back</span>
 </button>
 <h1 className="font-headline-md text-base font-bold text-on-surface">
 Âm thanh & Nhạc nền
 </h1>
 </div>
 <div className="flex items-center gap-1.5 text-xs text-primary font-semibold">
 <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
 <span>RIVER Sound</span>
 </div>
 </div>
 </header>

 {/* Main Settings Body */}
 <main className="flex-1 max-w-2xl mx-auto w-full px-gutter pt-24 space-y-6">
 {/* Intro Info Banner */}
 <div className="bg-surface-container-lowest rounded-3xl p-5 border border-surface-variant/40 shadow-ambient space-y-2">
 <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
 <span className="material-symbols-outlined text-base">graphic_eq</span>
 <span>Nguyên tắc âm thanh RIVER</span>
 </div>
 <p className="text-xs text-on-surface-variant leading-relaxed">
 Âm thanh là một phần của môi trường học tập, nâng đỡ sự tập trung và giảm xao nhãng. Không chứa giọng hát, không tiết tấu dồn dập, tự động hạ nhỏ khi gia sư AI lên tiếng.
 </p>
 </div>

 {/* Setting Group 1: General Audio Mode */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-ambient space-y-5">
 <h2 className="font-label-md text-xs font-bold uppercase tracking-wider text-primary">
 Chế độ âm thanh học tập
 </h2>

 <div className="grid grid-cols-2 gap-3">
 {[
 { id: 'lofi' as MusicMode, label: 'Lo-fi Instrumental', desc: 'Rhodes, felt piano, guitar muted', icon: 'piano' },
 { id: 'nature' as MusicMode, label: 'Thiên nhiên', desc: 'Suối, mưa bên cửa sổ, gió lá', icon: 'nature' },
 { id: 'hybrid' as MusicMode, label: 'Lo-fi + Thiên nhiên', desc: 'Giai điệu hòa cùng tiếng suối/mưa', icon: 'auto_awesome' },
 { id: 'none' as MusicMode, label: 'Không nhạc', desc: 'Tĩnh lặng hoàn toàn', icon: 'volume_off' },
 ].map((item) => {
 const isSelected = state.musicMode === item.id;
 return (
 <button
 key={item.id}
 onClick={() => handleModeChange(item.id)}
 className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[90px] ${
 isSelected
 ? 'bg-primary-container/25 border-primary shadow-sm ring-1 ring-primary'
 : 'bg-surface-container-low border-surface-variant/40 hover:bg-surface-container'
 }`}
 >
 <div className="flex items-center justify-between w-full mb-1">
 <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
 {isSelected && (
 <span className="material-symbols-outlined text-primary text-base">check_circle</span>
 )}
 </div>
 <div>
 <div className="text-xs font-bold text-on-surface">{item.label}</div>
 <div className="text-[10px] text-on-surface-variant line-clamp-1">{item.desc}</div>
 </div>
 </button>
 );
 })}
 </div>
 </div>

 {/* Setting Group 2: Scene Selection (if not none) */}
 {state.musicMode !== 'none' && (
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-ambient space-y-4">
 <h2 className="font-label-md text-xs font-bold uppercase tracking-wider text-primary">
 Khung cảnh âm thanh ({state.musicMode === 'lofi' ? 'Lo-fi' : state.musicMode === 'nature' ? 'Thiên nhiên' : 'Kết hợp'})
 </h2>

 <div className="space-y-2">
 {RIVER_SOUND_LIBRARY.filter((s) => {
 if (state.musicMode === 'lofi') return s.family === 'lofi';
 if (state.musicMode === 'nature') return s.family === 'nature';
 if (state.musicMode === 'hybrid') return s.family === 'hybrid';
 return false;
 }).map((asset) => {
 const isSelected = state.activeAsset.id === asset.id;
 return (
 <div
 key={asset.id}
 onClick={() => handleSceneChange(asset.id)}
 className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
 isSelected
 ? 'bg-primary-container/20 border-primary shadow-ambient'
 : 'bg-surface-container-low border-surface-variant/30 hover:bg-surface-container'
 }`}
 >
 <div className="flex items-center gap-3">
 <div
 className={`w-9 h-9 rounded-xl flex items-center justify-center ${
 isSelected ? 'bg-primary text-white' : 'bg-surface-container-high text-primary'
 }`}
 >
 <span className="material-symbols-outlined text-base">
 {asset.family === 'nature' ? 'water_drop' : 'queue_music'}
 </span>
 </div>
 <div>
 <div className="text-xs font-bold text-on-surface">{asset.title}</div>
 <div className="text-[11px] text-on-surface-variant">{asset.moodDescriptor}</div>
 </div>
 </div>
 {isSelected && (
 <span className="text-[11px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
 Đang chọn
 </span>
 )}
 </div>
 );
 })}
 </div>
 </div>
 )}

 {/* Setting Group 3: Volume & Ducking */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-ambient space-y-5">
 <h2 className="font-label-md text-xs font-bold uppercase tracking-wider text-primary">
 Âm lượng & Môi trường
 </h2>

 {/* Music Volume */}
 <div className="space-y-2">
 <div className="flex justify-between text-xs text-on-surface-variant">
 <span className="font-medium">Âm lượng nhạc nền</span>
 <span className="font-bold text-primary">{Math.round(state.musicVolume * 100)}%</span>
 </div>
 <input
 type="range"
 min="0"
 max="1"
 step="0.05"
 value={state.musicVolume}
 onChange={(e) => musicService.setMusicVolume(parseFloat(e.target.value))}
 className="w-full h-1.5 bg-surface-variant rounded-lg accent-primary cursor-pointer"
 />
 </div>

 {/* Effects Volume */}
 <div className="space-y-2">
 <div className="flex justify-between text-xs text-on-surface-variant">
 <span className="font-medium">Âm thanh hoàn thành & Hiệu ứng</span>
 <span className="font-bold text-primary">{Math.round(state.effectsVolume * 100)}%</span>
 </div>
 <input
 type="range"
 min="0"
 max="1"
 step="0.05"
 value={state.effectsVolume}
 onChange={(e) => musicService.setEffectsVolume(parseFloat(e.target.value))}
 className="w-full h-1.5 bg-surface-variant rounded-lg accent-primary cursor-pointer"
 />
 </div>

 {/* Voice Volume */}
 <div className="space-y-2">
 <div className="flex justify-between text-xs text-on-surface-variant">
 <span className="font-medium">Giọng đọc gia sư AI</span>
 <span className="font-bold text-primary">{Math.round(state.voiceVolume * 100)}%</span>
 </div>
 <input
 type="range"
 min="0"
 max="1"
 step="0.05"
 value={state.voiceVolume}
 onChange={(e) => musicService.setVoiceVolume(parseFloat(e.target.value))}
 className="w-full h-1.5 bg-surface-variant rounded-lg accent-primary cursor-pointer"
 />
 </div>
 </div>

 {/* Setting Group 4: Sensory Level & Crossfade */}
 <div className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-ambient space-y-4">
 <h2 className="font-label-md text-xs font-bold uppercase tracking-wider text-primary">
 Hỗ trợ cảm quan & Chuyển đoạn
 </h2>

 {/* Sensory level selector */}
 <div className="space-y-2">
 <span className="text-xs font-medium text-on-surface">Mức độ kích thích thính giác</span>
 <div className="grid grid-cols-3 gap-2">
 {[
 { id: 'very-low' as SensoryVolumeLevel, label: 'Rất êm dịu' },
 { id: 'low' as SensoryVolumeLevel, label: 'Nhẹ nhàng' },
 { id: 'normal' as SensoryVolumeLevel, label: 'Bình thường' },
 ].map((lvl) => (
 <button
 key={lvl.id}
 onClick={() => musicService.setSensoryLevel(lvl.id)}
 className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
 state.sensoryLevel === lvl.id
 ? 'bg-primary text-white shadow-sm'
 : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
 }`}
 >
 {lvl.label}
 </button>
 ))}
 </div>
 </div>

 {/* Crossfade switch */}
 <div className="flex items-center justify-between pt-2 border-t border-surface-variant/40">
 <div>
 <div className="text-xs font-semibold text-on-surface">Chuyển bài êm ái (Crossfade)</div>
 <div className="text-[11px] text-on-surface-variant">Không cắt âm đột ngột khi chuyển luồng</div>
 </div>
 <button
 onClick={() => musicService.setCrossfade(!state.crossfadeEnabled)}
 className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
 state.crossfadeEnabled ? 'bg-primary' : 'bg-surface-variant'
 }`}
 >
 <div
 className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
 state.crossfadeEnabled ? 'left-6' : 'left-1'
 }`}
 ></div>
 </button>
 </div>
 </div>
 </main>
 </div>
 );
}
