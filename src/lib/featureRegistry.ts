// RIVER Central Feature Registry
// Single Source of Truth for Feature Implementation Status & Availability

export type FeatureStatus = 'available' | 'inDevelopment' | 'comingSoon' | 'planned';

export interface FeatureMetadata {
  id: string;
  name: string;
  category: 'core' | 'subject' | 'integration' | 'support' | 'personalization';
  status: FeatureStatus;
  description: string;
  estimatedRelease?: string;
  icon: string;
}

export const FEATURE_REGISTRY: Record<string, FeatureMetadata> = {
  // Core Available Capabilities
  documentImport: {
    id: 'documentImport',
    name: 'Nhập & Xử lý tài liệu',
    category: 'core',
    status: 'available',
    description: 'Thấu hiểu văn bản, tách đoạn và trích xuất ý chính tự động.',
    icon: 'auto_stories',
  },
  documentTransformation: {
    id: 'documentTransformation',
    name: 'Đa dạng hóa định dạng học tập',
    category: 'core',
    status: 'available',
    description: 'Chuyển đổi văn bản thành Audio đọc hiểu, Sơ đồ khối, Thử thách và Quiz.',
    icon: 'transform',
  },
  personalizedLearning: {
    id: 'personalizedLearning',
    name: 'Cá nhân hóa theo nhịp sinh học',
    category: 'personalization',
    status: 'available',
    description: 'Tự động thích ứng độ khó, nhịp học và mật độ thông tin theo nhu cầu.',
    icon: 'accessibility_new',
  },
  fourSubjects: {
    id: 'fourSubjects',
    name: '4 Động cơ môn học',
    category: 'subject',
    status: 'available',
    description: 'Toán học thực tế, Văn học trực quan, Tiếng Anh phản xạ và Tư duy Lập trình.',
    icon: 'school',
  },
  progressHeatmap: {
    id: 'progressHeatmap',
    name: 'Bản đồ nhịp học & Tiến độ',
    category: 'core',
    status: 'available',
    description: 'Theo dõi nhịp học theo ngày, tuần, tháng với biểu đồ trực quan.',
    icon: 'calendar_month',
  },
  dailyCheckIn: {
    id: 'dailyCheckIn',
    name: 'Check-in Năng lượng & Thời gian',
    category: 'core',
    status: 'available',
    description: 'Đánh giá năng lượng hàng ngày để điều chỉnh phiên học vừa vặn.',
    icon: 'battery_charging_full',
  },
  goalsPlanner: {
    id: 'goalsPlanner',
    name: 'Lên kế hoạch & Thiết lập mục tiêu',
    category: 'core',
    status: 'available',
    description: 'Phân bổ thời gian học thông minh và theo dõi thời khóa biểu.',
    icon: 'edit_calendar',
  },
  googleCalendar: {
    id: 'googleCalendar',
    name: 'Tích hợp Google Calendar',
    category: 'integration',
    status: 'available',
    description: 'Đồng bộ buổi học tự động vào lịch cá nhân.',
    icon: 'event_available',
  },
  googleDrive: {
    id: 'googleDrive',
    name: 'Nhập từ Google Drive',
    category: 'integration',
    status: 'available',
    description: 'Chọn và nhập giáo trình, tài liệu từ đám mây.',
    icon: 'add_to_drive',
  },
  musicGlobal: {
    id: 'musicGlobal',
    name: 'Âm thanh học tập RIVER',
    category: 'support',
    status: 'available',
    description: 'Không gian âm thanh Lo-fi và Thiên nhiên nhẹ nhàng, không gây xao nhãng.',
    icon: 'graphic_eq',
  },
  personalTime: {
    id: 'personalTime',
    name: 'Dành thời gian cho bản thân',
    category: 'support',
    status: 'available',
    description: 'Khoảng nghỉ tự nguyện nhẹ nhàng, giúp hồi phục năng lượng mà không làm gián đoạn chuỗi học.',
    icon: 'self_improvement',
  },
  literatureHub: {
    id: 'literatureHub',
    name: 'Xưởng tác phẩm Văn học',
    category: 'subject',
    status: 'available',
    description: 'Trò chuyện cùng nhân vật và phân tích văn bản theo nghĩa đen & biểu tượng.',
    icon: 'menu_book',
  },
  visualMath: {
    id: 'visualMath',
    name: 'Toán học trực quan',
    category: 'subject',
    status: 'available',
    description: 'Mô phỏng hình học và giải quyết các bài toán đời sống.',
    icon: 'calculate',
  },
  parentConnect: {
    id: 'parentConnect',
    name: 'Kết nối Phụ huynh & Giao ước',
    category: 'support',
    status: 'available',
    description: 'Thiết lập giao ước học tập và chia sẻ kết quả với gia đình.',
    icon: 'family_restroom',
  },

  // Undeveloped / In Development Features
  membershipSubscription: {
    id: 'membershipSubscription',
    name: 'Gói cước & Cổng thanh toán',
    category: 'support',
    status: 'inDevelopment',
    description: 'Tính năng gói cước thành viên cao cấp đang được chuẩn bị và tích hợp với cổng thanh toán bảo mật.',
    estimatedRelease: 'Phiên bản tiếp theo',
    icon: 'workspace_premium',
  },
  cameraScan: {
    id: 'cameraScan',
    name: 'Quét tài liệu qua Camera',
    category: 'core',
    status: 'inDevelopment',
    description: 'Chụp trực tiếp trang sách để tự động nhận dạng OCR và đưa vào xưởng chuyển đổi.',
    estimatedRelease: 'Phiên bản tiếp theo',
    icon: 'photo_camera',
  },
  googleTasksIntegration: {
    id: 'googleTasksIntegration',
    name: 'Tự động tạo Google Tasks',
    category: 'integration',
    status: 'comingSoon',
    description: 'Tự động biến mục tiêu học tập thành danh sách công việc trên Google Tasks.',
    estimatedRelease: 'Quý sau',
    icon: 'task_alt',
  },
  advancedSheetsExport: {
    id: 'advancedSheetsExport',
    name: 'Xuất báo cáo Google Sheets nâng cao',
    category: 'integration',
    status: 'comingSoon',
    description: 'Xuất chi tiết toàn bộ nhật ký học tập thành bảng tính phân tích sâu.',
    estimatedRelease: 'Quý sau',
    icon: 'table_chart',
  },
  socialStudyRooms: {
    id: 'socialStudyRooms',
    name: 'Phòng học nhóm trực tuyến',
    category: 'support',
    status: 'planned',
    description: 'Không gian học tập cùng bạn bè trong sự tĩnh lặng và tôn trọng quyền riêng tư.',
    estimatedRelease: 'Đang nghiên cứu',
    icon: 'groups',
  },
};

export function getFeatureStatus(featureId: string): FeatureStatus {
  return FEATURE_REGISTRY[featureId]?.status || 'comingSoon';
}

export function isFeatureAvailable(featureId: string): boolean {
  return FEATURE_REGISTRY[featureId]?.status === 'available';
}
