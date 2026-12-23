import React, { useState } from 'react';

interface GoogleAuthModalProps {
 isOpen: boolean;
 onClose: () => void;
 serviceName: 'calendar' | 'drive' | 'docs' | 'sheets' | 'tasks' | 'maps';
 onConfirm: () => Promise<void> | void;
}

const SERVICE_CONFIGS: Record<string, { title: string; icon: string; what: string; why: string; whatHappens: string }> = {
 calendar: {
 title: 'Google Calendar',
 icon: 'calendar_month',
 what: 'RIVER cần quyền truy cập tạo sự kiện Google Calendar.',
 why: 'Để tự động đồng bộ lịch học tuần đã cá nhân hóa vào ứng dụng Lịch của bạn.',
 whatHappens: 'RIVER chỉ tạo và cập nhật các buổi học do RIVER lên kế hoạch. Tuyệt đối không đọc hay thay đổi các lịch trình cá nhân khác.',
 },
 drive: {
 title: 'Google Drive',
 icon: 'cloud_download',
 what: 'RIVER cần quyền đọc tài liệu học tập từ Google Drive.',
 why: 'Để bạn có thể chọn và nhập trực tiếp file bài giảng, giáo trình vào luồng Chuyển đổi tài liệu (Document Transformation).',
 whatHappens: 'RIVER chỉ đọc nội dung file bạn chủ động chọn để phân tích bài học. Tuyệt đối không ghi đè hoặc chỉnh sửa file gốc trên Drive.',
 },
 docs: {
 title: 'Google Docs',
 icon: 'description',
 what: 'RIVER cần quyền tạo tài liệu Google Docs mới.',
 why: 'Để lưu bài học đã chuyển đổi, các ghi chú tóm tắt và bảng câu hỏi kiểm tra thành file Google Doc trong Drive của bạn.',
 whatHappens: 'RIVER chỉ tạo file mới được gắn nhãn AI-generated rõ ràng. Không chỉnh sửa các tài liệu có sẵn.',
 },
 sheets: {
 title: 'Google Sheets',
 icon: 'table_chart',
 what: 'RIVER cần quyền tạo bảng tính Google Sheets.',
 why: 'Để xuất dữ liệu thống kê tiến độ học tập (ngày, số phút, môn học, số buổi hoàn thành) sang bảng tính.',
 whatHappens: 'Chỉ xuất các thông số học tập khách quan. Không xuất cảm xúc, ghi chú riêng tư hay nội dung trò chuyện cá nhân.',
 },
 tasks: {
 title: 'Google Tasks',
 icon: 'task_alt',
 what: 'RIVER cần quyền tạo việc cần làm trong Google Tasks.',
 why: 'Để tạo nhắc nhở cho từng phiên học trong tuần trên danh sách việc của bạn.',
 whatHappens: 'Chỉ tạo các đầu việc học tập từ RIVER Planner. Tránh trùng lặp với các đầu việc khác.',
 },
 maps: {
 title: 'Bối cảnh địa lý (Google Maps)',
 icon: 'location_on',
 what: 'RIVER cần quyền xác định bối cảnh địa lý khái quát.',
 why: 'Để Gemini tự động cá nhân hóa các ví dụ trong bài học phù hợp với môi trường sống (ví dụ: bối cảnh đô thị, ven biển, đồng bằng hay miền núi).',
 whatHappens: 'RIVER chỉ ghi nhận dạng địa hình chung (ví dụ: ven biển / đô thị), tuyệt đối không lưu trữ hay chia sẻ tọa độ GPS cụ thể của bạn.',
 },
};

export default function GoogleAuthModal({ isOpen, onClose, serviceName, onConfirm }: GoogleAuthModalProps) {
 const [isProcessing, setIsProcessing] = useState(false);
 if (!isOpen) return null;

 const config = SERVICE_CONFIGS[serviceName] || SERVICE_CONFIGS.calendar;

 const handleAccept = async () => {
 setIsProcessing(true);
 try {
 await onConfirm();
 onClose();
 } finally {
 setIsProcessing(false);
 }
 };

 return (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/40 backdrop-blur-sm animate-in fade-in duration-200">
 <div className="bg-surface-container-lowest border border-surface-variant rounded-3xl max-w-md w-full p-6 shadow-ambient-lg space-y-5">
 {/* Header */}
 <div className="flex items-center gap-3">
 <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center">
 <span className="material-symbols-outlined text-2xl">{config.icon}</span>
 </div>
 <div>
 <div className="text-xs font-bold text-primary uppercase tracking-wider">Hệ sinh thái Google</div>
 <h3 className="font-headline-md text-on-surface">{config.title}</h3>
 </div>
 </div>

 {/* Informative breakdown */}
 <div className="space-y-3 text-sm">
 <div className="bg-surface-container-low p-3.5 rounded-2xl border border-surface-variant/40 space-y-1">
 <div className="font-semibold text-xs text-on-surface-variant uppercase tracking-wider">Yêu cầu truy cập</div>
 <p className="text-on-surface font-medium leading-relaxed">{config.what}</p>
 </div>

 <div className="bg-surface-container-low p-3.5 rounded-2xl border border-surface-variant/40 space-y-1">
 <div className="font-semibold text-xs text-on-surface-variant uppercase tracking-wider">Mục đích sử dụng</div>
 <p className="text-on-surface leading-relaxed">{config.why}</p>
 </div>

 <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/15 text-xs text-on-surface-variant leading-relaxed flex items-start gap-2">
 <span className="material-symbols-outlined text-primary text-base flex-shrink-0 mt-0.5">verified_user</span>
 <span>{config.whatHappens}</span>
 </div>
 </div>

 {/* Actions */}
 <div className="flex items-center gap-3 pt-2">
 <button
 onClick={onClose}
 disabled={isProcessing}
 className="flex-1 py-3 px-4 rounded-xl border border-surface-variant text-on-surface-variant hover:bg-surface-container font-label-md transition-all text-sm font-semibold"
 >
 Không, cảm ơn
 </button>
 <button
 onClick={handleAccept}
 disabled={isProcessing}
 className="flex-1 py-3 px-4 rounded-xl bg-primary text-on-primary font-label-md transition-all text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 active:scale-95 shadow-sm"
 >
 {isProcessing ? (
 <span>Đang kết nối...</span>
 ) : (
 <>
 <span className="material-symbols-outlined text-base">lock_open</span>
 <span>Kết nối</span>
 </>
 )}
 </button>
 </div>
 </div>
 </div>
 );
}
