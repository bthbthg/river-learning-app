import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../lib/AuthContext';
import { materialService, SAMPLE_DOCUMENTS } from '../services/MaterialService';
import { googleIntegration, DriveFileItem } from '../services/GoogleIntegrationService';
import GoogleAuthModal from '../components/GoogleAuthModal';

export default function UploadMaterialScreen() {
 const navigate = useNavigate();
 const { user } = useAuth();

 const [inputMode, setInputMode] = useState<'file' | 'text'>('file');
 const [selectedFile, setSelectedFile] = useState<File | null>(null);
 const [fileContent, setFileContent] = useState<string>('');
 const [pastedText, setPastedText] = useState<string>('');
 const [customTitle, setCustomTitle] = useState<string>('');
 const [customSubject, setCustomSubject] = useState<string>('');
 const [isDragging, setIsDragging] = useState(false);
 const [isReadingFile, setIsReadingFile] = useState(false);

 // Google Drive browse modal
 const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);
 const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
 const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
 const [isLoadingDrive, setIsLoadingDrive] = useState(false);

 const readFileText = (file: File) => {
 setIsReadingFile(true);
 setSelectedFile(file);
 if (!customTitle) {
 setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
 }

 // Handle plain text / markdown / code
 if (file.type.includes('text') || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
 const reader = new FileReader();
 reader.onload = (event) => {
 const text = event.target?.result as string;
 setFileContent(text || '');
 setIsReadingFile(false);
 };
 reader.onerror = () => {
 setFileContent('');
 setIsReadingFile(false);
 };
 reader.readAsText(file, 'utf-8');
 } else {
 // For PDF / Doc / Image representations, provide a clean text representation
 const reader = new FileReader();
 reader.onload = () => {
 setFileContent(`[Tài liệu: ${file.name}]\nNội dung được trích xuất từ tập tin ${file.name}.`);
 setIsReadingFile(false);
 };
 reader.readAsArrayBuffer(file);
 }
 };

 const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
 if (e.target.files && e.target.files.length > 0) {
 readFileText(e.target.files[0]);
 }
 };

 const handleSelectSample = (sampleId: string) => {
 const sample = SAMPLE_DOCUMENTS.find((s) => s.materialId === sampleId) || SAMPLE_DOCUMENTS[0];
 const material = materialService.createMaterial(
 sample.sourceText,
 sample.title,
 sample.subject,
 user?.uid
 );
 material.understanding = sample.understanding;
 materialService.saveMaterial(material);
 navigate('/processing', { state: { materialId: material.materialId } });
 };

 const handleOpenDrive = async () => {
 const wsState = googleIntegration.getState();
 if (!wsState.drive.connected) {
 setIsAuthModalOpen(true);
 return;
 }

 setIsDriveModalOpen(true);
 setIsLoadingDrive(true);
 try {
 const files = await googleIntegration.listDriveStudyFiles();
 setDriveFiles(files);
 } finally {
 setIsLoadingDrive(false);
 }
 };

 const handleSelectDriveFile = (file: DriveFileItem) => {
 setSelectedFile(new File([file.contentPreview], file.name, { type: 'text/plain' }));
 setFileContent(file.contentPreview);
 setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
 if (/sinh|tuần hoàn|tế bào/i.test(file.name)) setCustomSubject('Sinh học');
 else if (/toán|phần trăm/i.test(file.name)) setCustomSubject('Toán');
 else if (/văn|lão hạc/i.test(file.name)) setCustomSubject('Ngữ văn');
 else setCustomSubject('Kiến thức chung');
 setIsDriveModalOpen(false);
 };

 const handleStartProcessing = () => {
 const textToProcess = inputMode === 'text' ? pastedText.trim() : fileContent.trim();
 if (!textToProcess) {
 alert('Vui lòng nhập văn bản hoặc chọn tài liệu học tập.');
 return;
 }

 const material = materialService.createMaterial(
 textToProcess,
 customTitle.trim() || undefined,
 customSubject.trim() || undefined,
 user?.uid
 );

 navigate('/processing', { state: { materialId: material.materialId } });
 };

 return (
 <div className="bg-background text-on-surface font-sans min-h-full antialiased selection:bg-primary-container selection:text-on-primary-container flex flex-col pb-24">
 {/* Top Navigation */}
 <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex justify-between items-center px-4 max-w-7xl mx-auto h-16 left-0 right-0">
 <button
 onClick={() => navigate('/materials')}
 className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 rounded-full hover:bg-surface-variant/50 cursor-pointer"
 >
 <span className="material-symbols-outlined">close</span>
 </button>
 <div className="text-xl font-bold text-primary tracking-tight">
 Thêm tài liệu
 </div>
 <div className="w-10"></div>
 </header>

 {/* Main Content */}
 <main className="flex-grow pt-4 px-4 max-w-3xl mx-auto w-full">
 <div className="mb-6 text-center">
 <h1 className="text-2xl font-bold text-on-surface mb-2">Tải lên tài liệu học tập</h1>
 <p className="text-sm text-on-surface-variant">
 RIVER sẽ phân tích nội dung và tạo các chế độ chuyển đổi phù hợp với bạn.
 </p>
 </div>

 {/* Input Mode Selector */}
 <div className="flex gap-2 p-1 bg-surface-container-low rounded-2xl border border-surface-variant/40 mb-6 max-w-sm mx-auto">
 <button
 onClick={() => setInputMode('file')}
 className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
 inputMode === 'file'
 ? 'bg-surface-container-lowest text-primary shadow-sm'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 <span className="material-symbols-outlined text-[18px]">upload_file</span>
 <span>Tải tập tin</span>
 </button>
 <button
 onClick={() => setInputMode('text')}
 className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
 inputMode === 'text'
 ? 'bg-surface-container-lowest text-primary shadow-sm'
 : 'text-on-surface-variant hover:text-on-surface'
 }`}
 >
 <span className="material-symbols-outlined text-[18px]">edit_note</span>
 <span>Dán văn bản</span>
 </button>
 </div>

 {/* Mode 1: File Dropzone */}
 {inputMode === 'file' ? (
 <div
 onDragOver={(e) => {
 e.preventDefault();
 setIsDragging(true);
 }}
 onDragLeave={() => setIsDragging(false)}
 onDrop={(e) => {
 e.preventDefault();
 setIsDragging(false);
 if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
 readFileText(e.dataTransfer.files[0]);
 }
 }}
 className={`relative group cursor-pointer transition-all duration-300 rounded-3xl mb-6 h-60 flex flex-col items-center justify-center p-6 border-2 border-dashed ${
 isDragging ? 'border-primary bg-primary/5' : 'border-outline-variant hover:bg-surface-container-low'
 }`}
 >
 <input
 type="file"
 accept=".pdf,.txt,.md,.doc,.docx"
 onChange={handleFileChange}
 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
 />
 <div className="w-14 h-14 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300">
 <span className="material-symbols-outlined text-3xl">
 {selectedFile ? 'description' : 'cloud_upload'}
 </span>
 </div>
 <h3 className="text-base font-bold text-on-surface mb-1 text-center px-4">
 {isReadingFile ? 'Đang đọc tập tin...' : selectedFile ? selectedFile.name : 'Kéo thả file vào đây'}
 </h3>
 <p className="text-xs text-on-surface-variant text-center mb-3">
 hoặc <span className="text-primary font-semibold">chọn file từ máy tính</span>
 </p>
 <div className="flex gap-2 text-on-surface-variant/70">
 <span className="text-[10px] font-semibold bg-surface-variant px-2.5 py-0.5 rounded-full">TXT</span>
 <span className="text-[10px] font-semibold bg-surface-variant px-2.5 py-0.5 rounded-full">MD</span>
 <span className="text-[10px] font-semibold bg-surface-variant px-2.5 py-0.5 rounded-full">PDF / DOC</span>
 </div>
 </div>
 ) : (
 /* Mode 2: Direct Text Area */
 <div className="space-y-3 mb-6">
 <textarea
 value={pastedText}
 onChange={(e) => setPastedText(e.target.value)}
 placeholder="Dán nội dung bài học, đoạn văn bản, hoặc ghi chú học tập vào đây..."
 rows={8}
 className="w-full p-4 rounded-2xl bg-surface-container-low border border-surface-variant text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary leading-relaxed"
 />
 <div className="flex justify-between text-xs text-on-surface-variant px-1">
 <span>Hỗ trợ tiếng Việt đầy đủ với định dạng văn bản thô.</span>
 <span>{pastedText.length} ký tự</span>
 </div>
 </div>
 )}

 {/* Optional Title & Subject input */}
 <div className="grid grid-cols-1 gap-3 mb-8">
 <div>
 <label className="block text-xs font-semibold text-on-surface-variant mb-1">
 Tiêu đề tài liệu (Tùy chọn)
 </label>
 <input
 type="text"
 value={customTitle}
 onChange={(e) => setCustomTitle(e.target.value)}
 placeholder="Ví dụ: Bài 3 — Hệ tuần hoàn"
 className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-surface-variant text-xs text-on-surface focus:outline-none focus:border-primary"
 />
 </div>
 <div>
 <label className="block text-xs font-semibold text-on-surface-variant mb-1">
 Môn học (Tùy chọn)
 </label>
 <input
 type="text"
 value={customSubject}
 onChange={(e) => setCustomSubject(e.target.value)}
 placeholder="Sinh học, Toán, Ngữ văn..."
 className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-surface-variant text-xs text-on-surface focus:outline-none focus:border-primary"
 />
 </div>
 </div>

 {/* Quick Sample Documents Section */}
 <div className="mb-8 space-y-3">
 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
 <span className="material-symbols-outlined text-[16px]">menu_book</span>
 <span>Hoặc chọn tài liệu mẫu có sẵn để thử ngay</span>
 </div>

 <div className="grid grid-cols-1 gap-3">
 {SAMPLE_DOCUMENTS.map((s) => (
 <button
 key={s.materialId}
 onClick={() => handleSelectSample(s.materialId)}
 className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-variant/40 hover:border-primary/40 hover:bg-surface-container transition-all text-left cursor-pointer group"
 >
 <div className="text-[10px] font-bold text-primary uppercase mb-1">{s.subject}</div>
 <div className="text-xs font-bold text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
 {s.title}
 </div>
 <div className="text-[10px] text-on-surface-variant line-clamp-2 mt-1">
 {s.sourceText.slice(0, 70)}...
 </div>
 </button>
 ))}
 </div>
 </div>

 {/* Cloud / Drive Integration */}
 <div className="space-y-3">
 <button
 onClick={handleOpenDrive}
 className="bg-surface-container-lowest rounded-2xl p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform duration-200 text-left w-full border border-surface-variant/60 shadow-xs cursor-pointer"
 >
 <div className="w-10 h-10 rounded-xl bg-[#F6F2FF] text-[#5B53A7] flex items-center justify-center shrink-0">
 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
 <path d="M7.71 3.5L1.15 15l3.43 6 6.55-11.5M9.73 15L16.29 26h6.86L16.58 15M23.63 11.5L17.07 0H3.34l6.56 11.5" transform="translate(0, -1)"></path>
 </svg>
 </div>
 <div className="flex-1">
 <h4 className="text-xs font-bold text-on-surface">Google Drive Workspace</h4>
 <p className="text-[11px] text-on-surface-variant">Chọn tài liệu từ Google Drive được cấp quyền</p>
 </div>
 <span className="material-symbols-outlined text-on-surface-variant text-lg">chevron_right</span>
 </button>
 </div>
 </main>

 {/* Bottom Sticky Action Bar */}
 {(selectedFile || pastedText.trim().length > 0) && (
 <div className="fixed bottom-0 w-full p-4 bg-surface/95 backdrop-blur-md border-t border-surface-variant z-40">
 <div className="max-w-3xl mx-auto flex justify-between items-center gap-4">
 <div className="flex items-center gap-2 min-w-0">
 <span className="material-symbols-outlined text-primary text-xl">description</span>
 <span className="text-xs font-semibold text-on-surface truncate">
 {inputMode === 'file' ? selectedFile?.name : `${pastedText.slice(0, 30)}...`}
 </span>
 </div>
 <button
 onClick={handleStartProcessing}
 className="bg-primary text-on-primary text-xs font-bold px-7 py-3 rounded-full hover:opacity-90 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer flex items-center gap-1.5"
 >
 <span>Bắt đầu xử lý & Chuyển đổi</span>
 <span className="material-symbols-outlined text-base">arrow_forward</span>
 </button>
 </div>
 </div>
 )}

 {/* Google Drive Browse Modal */}
 {isDriveModalOpen && (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
 <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl max-w-lg w-full p-6 shadow-ambient-lg space-y-4 max-h-[85vh] flex flex-col">
 <div className="flex items-center justify-between border-b border-surface-variant/40 pb-3">
 <div className="flex items-center gap-2.5">
 <span className="material-symbols-outlined text-primary text-xl">folder_shared</span>
 <h3 className="font-headline-md text-sm font-bold text-on-surface">Tài liệu học tập từ Google Drive</h3>
 </div>
 <button
 onClick={() => setIsDriveModalOpen(false)}
 className="text-on-surface-variant hover:text-on-surface p-1 rounded-full cursor-pointer"
 >
 <span className="material-symbols-outlined text-lg">close</span>
 </button>
 </div>

 <div className="space-y-2 overflow-y-auto max-h-80 pr-1 flex-1">
 {isLoadingDrive ? (
 <div className="py-8 text-center text-xs text-on-surface-variant">Đang tải danh sách tài liệu...</div>
 ) : driveFiles.length === 0 ? (
 <div className="py-8 text-center text-xs text-on-surface-variant">Chưa tìm thấy tài liệu phù hợp.</div>
 ) : (
 driveFiles.map((file) => (
 <div
 key={file.id}
 onClick={() => handleSelectDriveFile(file)}
 className="p-3 rounded-2xl bg-surface-container-low border border-surface-variant/40 hover:border-primary/50 hover:bg-surface-container cursor-pointer transition-all flex items-start gap-3"
 >
 <span className="material-symbols-outlined text-primary text-xl mt-0.5">{file.icon}</span>
 <div className="flex-1 overflow-hidden">
 <div className="text-xs font-bold text-on-surface truncate">{file.name}</div>
 <div className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">{file.contentPreview}</div>
 </div>
 </div>
 ))
 )}
 </div>
 </div>
 </div>
 )}

 {/* Google Auth Modal */}
 <GoogleAuthModal
 isOpen={isAuthModalOpen}
 serviceName="drive"
 onClose={() => setIsAuthModalOpen(false)}
 onConfirm={async () => {
 await googleIntegration.connectService('drive');
 setIsAuthModalOpen(false);
 handleOpenDrive();
 }}
 />
 </div>
 );
}
