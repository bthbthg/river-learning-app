import { DeepLesson } from '../../types';

export const CODE_LESSONS: Record<string, DeepLesson> = {
  // 1. SEQUENCE & ALGORITHM
  'demo-code': {
    lessonId: 'demo-code',
    subject: 'Lập trình',
    themeId: 'code-sequence',
    title: 'Tuần tự lệnh (Sequence) & Tư duy thuật toán',
    objective: 'Hiểu nguyên lý máy tính thực thi từng câu lệnh từ trên xuống dưới và sắp xếp đúng thứ tự các bước thuật toán thực tế',
    estimatedMinutes: 12,
    tags: ['Sequence', 'Thuật toán', 'Logic', 'Nhập môn', 'Tư duy máy tính'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Tuần tự (Sequence) là cấu trúc cơ bản nhất: máy tính đọc và thực thi code theo đúng thứ tự từng dòng từ trên xuống dưới.',
      'Đảo lộn thứ tự hai lệnh có thể làm thay đổi hoàn toàn kết quả hoặc gây lỗi chương trình (Bug).',
      'Mọi thuật toán phức tạp đều được xây dựng từ chuỗi các lệnh tuần tự chuẩn xác.'
    ],
    activities: [
      {
        id: 'code-s-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Máy tính đọc lệnh như thế nào?',
        badge: 'Cơ bản',
        content: 'Máy tính là một cỗ máy cực kỳ trung thực và tuân thủ nguyên tắc. Khi bạn viết một chương trình gồm 5 dòng code, bộ vi xử lý (CPU) sẽ thực thi Dòng 1 trước, sau khi hoàn thành mới chuyển sang Dòng 2, rồi Dòng 3... theo đúng trình tự từ trên xuống dưới mà không tự ý nhảy cóc.',
        contextSnippet: 'Chủ đề: Nguyên lý thực thi lệnh tuần tự',
        visualType: 'code'
      },
      {
        id: 'code-s-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'codeTrace',
        title: 'Truy vết mã nguồn: Hoán đổi giá trị hai biến',
        badge: 'Code Trace',
        content: 'Xem xét đoạn mã TypeScript sau dùng biến tạm `temp` để hoán đổi cốc nước Cam (a) và cốc nước Táo (b):',
        question: {
          prompt: 'Quan sát từng bước thực thi code và tìm giá trị cuối cùng của a và b:',
          correctAnswer: 'a = "Táo", b = "Cam"',
          hints: ['temp giữ "Cam"', 'a nhận "Táo"', 'b nhận giá trị từ temp ("Cam")', 'Kết quả: a = "Táo", b = "Cam"'],
          explanation: 'Chính xác! Thứ tự 3 bước gán giúp hoán đổi giá trị hai biến một cách hoàn hảo mà không bị mất dữ liệu.',
          codeSnippet: `let a = "Cam";
let b = "Táo";

// 3 bước tuần tự:
let temp = a;   // Dòng 1: temp = "Cam"
a = b;          // Dòng 2: a = "Táo"
b = temp;       // Dòng 3: b = "Cam"`
        }
      },
      {
        id: 'code-s-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'ordering',
        title: 'Thuật toán đời thường: Pha cà phê phin',
        badge: 'Trình tự thực tế',
        content: 'Hãy sắp xếp các lệnh pha cà phê phin theo đúng thứ tự logic máy tính:',
        question: {
          prompt: 'Sắp xếp trình tự thuật toán pha cà phê:',
          items: [
            { id: 'seq-1', text: '1. Cho 20g bột cà phê vào phin và gài nắp nén nhẹ', correctOrder: 1 },
            { id: 'seq-2', text: '2. Rót 20ml nước sôi để ủ nở cà phê trong 2 phút', correctOrder: 2 },
            { id: 'seq-3', text: '3. Rót tiếp 60ml nước sôi và đậy nắp chờ nhỏ giọt', correctOrder: 3 },
            { id: 'seq-4', text: '4. Thêm sữa đặc, khuấy đều và thưởng thức', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Bột vào phin -> Rót nước ủ -> Rót nước chính -> Thêm sữa khuấy đều'],
          explanation: 'Tuyệt vời! Nếu đảo bước 4 lên đầu khi chưa có cà phê thì ly nước sẽ hỏng ngay.'
        }
      },
      {
        id: 'code-s-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'multipleChoice',
        title: 'Luyện tập có hướng dẫn: Phát hiện lỗi logic (Bug)',
        badge: 'Tìm Bug',
        content: 'Một lập trình viên viết đoạn mã tính tiền sau giảm giá:\n\n```ts\nlet giaGoc = 100000;\nlet tienGiam = giaGoc * 0.2; // 20%\nlet thucTra = giaGoc - tienGiam;\ngiaGoc = 50000; // Thay đổi giá gốc ở cuối\n```',
        question: {
          prompt: 'Dòng `giaGoc = 50000` ở cuối có làm thay đổi giá trị của biến `thucTra` đã tính ở dòng trước không?',
          options: [
            'Không, vì dòng tính thucTra đã thực thi xong trước đó rồi',
            'Có, máy tính sẽ tự động tính lại thucTra thành 40000',
            'Chương trình sẽ báo lỗi crash ngay',
            'Biến thucTra sẽ bị xóa'
          ],
          correctAnswer: 'Không, vì dòng tính thucTra đã thực thi xong trước đó rồi',
          hints: ['Máy tính chạy từ trên xuống dưới', 'Giá trị thucTra đã được lưu vào bộ nhớ trước khi giaGoc bị đổi', 'Đáp án là Không thay đổi'],
          explanation: 'Chính xác! Máy tính không tự động quay ngược lại dòng trước để tính lại trừ khi bạn viết lệnh gán lại.'
        }
      },
      {
        id: 'code-s-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'ordering',
        title: 'Thực hành độc lập: Thuật toán Rút tiền tại cây ATM',
        badge: 'Thử thách logic',
        content: 'Sắp xếp quy trình bảo mật rút tiền thẻ ATM theo thứ tự an toàn:',
        question: {
          prompt: 'Sắp xếp đúng thứ tự các bước rút tiền ATM:',
          items: [
            { id: 'atm-1', text: '1. Đưa thẻ ATM vào khe nhận và chọn ngôn ngữ', correctOrder: 1 },
            { id: 'atm-2', text: '2. Nhập mã PIN và hệ thống xác thực mật khẩu', correctOrder: 2 },
            { id: 'atm-3', text: '3. Nhập số tiền cần rút và kiểm tra số dư khả dụng', correctOrder: 3 },
            { id: 'atm-4', text: '4. Nhận lại thẻ ATM trước rồi nhận tiền mặt từ khe nhả tiền', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Đút thẻ -> Nhập PIN -> Chọn số tiền -> Nhận lại thẻ và tiền'],
          explanation: 'Xuất sắc! Cây ATM luôn nhả thẻ trước khi nhả tiền để khách không bị quên thẻ.'
        }
      },
      {
        id: 'code-s-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Quy trình tải trang web (Web Rendering Flow)',
        badge: 'Kỹ thuật phần mềm',
        content: 'Khi trình duyệt web nhận một file HTML, thứ tự xử lý chuẩn là: 1. Đọc mã HTML xây dựng cây DOM -> 2. Tải file CSS tính toán giao diện -> 3. Chạy JavaScript tương tác.',
        question: {
          prompt: 'Nếu đặt một đoạn mã JavaScript nặng ở ngay đầu trang HTML trước khi DOM được tải, điều gì sẽ xảy ra?',
          options: [
            'Trang web bị đơ trắng xóa (block rendering) vì JavaScript chặn trình duyệt đọc tiếp HTML bên dưới',
            'Trang web sẽ tải nhanh gấp đôi',
            'CSS sẽ tự động sửa lỗi',
            'Không có ảnh hưởng gì'
          ],
          correctAnswer: 'Trang web bị đơ trắng xóa (block rendering) vì JavaScript chặn trình duyệt đọc tiếp HTML bên dưới',
          hints: ['Máy tính thực thi tuần tự từ trên xuống', 'Code nặng ở đầu sẽ chặn các lệnh bên dưới'],
          explanation: 'Chính xác! Đó là lý do trong lập trình web, các lập trình viên thường đặt thẻ script ở cuối body hoặc dùng async/defer.'
        }
      },
      {
        id: 'code-s-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Nguyên lý Sequence',
        badge: 'Củng cố',
        content: 'Điền từ còn thiếu vào nguyên lý thực thi mã nguồn:',
        question: {
          prompt: 'Hoàn thiện nhận định:',
          blankSentence: 'Cấu trúc tuần tự đảm bảo máy tính luôn thực hiện các câu lệnh theo đúng thứ tự từ [[answer]] xuống dưới.',
          optionsBank: ['trên', 'dưới', 'phải', 'ngẫu nhiên'],
          correctAnswer: 'trên',
          hints: ['Top to bottom', 'Từ trên xuống dưới', 'Từ cần điền là "trên"', 'Đáp án là trên'],
          explanation: 'Rất chuẩn! Từ trên xuống dưới là hướng đọc lệnh mặc định của mọi ngôn ngữ lập trình.'
        }
      },
      {
        id: 'code-s-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững Tuần tự lệnh & Thuật toán',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ bài học Sequence:\n• Hiểu rõ cơ chế thực thi từng dòng lệnh tuần tự của máy tính.\n• Thành thạo tư duy sắp xếp các bước thuật toán trong đời sống và kỹ thuật.\n• Nhận biết nguyên nhân gây ra bug logic khi đặt sai vị trí dòng code.',
        visualType: 'code'
      }
    ]
  },

  // 2. VARIABLES & MEMORY
  'code-variables': {
    lessonId: 'code-variables',
    subject: 'Lập trình',
    themeId: 'code-variables',
    title: 'Biến số (Variables) & Kiểu dữ liệu trong bộ nhớ',
    objective: 'Làm chủ khái niệm ô nhớ, phép gán (=), các kiểu dữ liệu cơ bản (String, Number, Boolean) và hằng số (const vs let)',
    estimatedMinutes: 12,
    tags: ['Biến số', 'Kiểu dữ liệu', 'Bộ nhớ', 'TypeScript', 'Cơ bản'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Biến số (Variable) giống như chiếc hộp có nhãn dán trong bộ nhớ RAM dùng để lưu trữ dữ liệu.',
      'Dấu "=" trong lập trình là phép gán (đưa giá trị bên phải vào ô nhớ bên trái), không phải dấu bằng toán học.',
      'Dùng `const` cho giá trị không đổi (hằng số) và `let` cho giá trị cần cập nhật liên tục.'
    ],
    activities: [
      {
        id: 'code-v-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Chiếc hộp chứa nhãn dán trong bộ nhớ RAM',
        badge: 'Hình tượng hóa',
        content: 'Hãy tưởng tượng bộ nhớ máy tính giống như một dãy tủ có vô số ngăn kéo. Khi bạn khai báo `let diemSo = 100;`, bạn đang dán chiếc nhãn mang tên "diemSo" lên một ngăn kéo và đặt con số 100 vào bên trong đó. Sau này, bất cứ khi nào bạn cần điểm số, bạn chỉ việc gọi tên ngăn kéo.',
        contextSnippet: 'Chủ đề: Khai báo biến & Quản lý bộ nhớ',
        visualType: 'code'
      },
      {
        id: 'code-v-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'codeTrace',
        title: 'Phép gán tăng giảm giá trị: Biến đếm (Counter)',
        badge: 'Code Trace',
        content: 'Quan sát đoạn mã cập nhật giỏ hàng mua sắm:',
        question: {
          prompt: 'Theo dõi từng dòng lệnh và xác định giá trị cuối cùng của `soLuong`:',
          correctAnswer: '3',
          hints: ['Bắt đầu soLuong = 1', 'soLuong = 1 + 2 = 3', 'Giá trị cuối cùng là 3'],
          explanation: 'Chính xác! Lệnh `soLuong = soLuong + 2` lấy giá trị cũ (1) cộng thêm 2 rồi lưu đè lại vào ô nhớ thành 3.',
          codeSnippet: `let soLuong = 1;      // Khởi tạo: 1 sản phẩm
let giaTien = 45000;  // Giá 1 ly trà sữa

soLuong = soLuong + 2; // Khách mua thêm 2 ly nữa
let tongTien = soLuong * giaTien; // Tính tổng tiền`
        }
      },
      {
        id: 'code-v-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'matching',
        title: 'Ghép nối Kiểu dữ liệu (Data Types)',
        badge: 'Kiểu dữ liệu',
        content: 'Trong TypeScript/JavaScript, mỗi ô nhớ chứa một loại dữ liệu riêng biệt:',
        question: {
          prompt: 'Ghép tên biến với kiểu dữ liệu tương ứng:',
          pairs: [
            { left: 'userName = "Nguyen Van A"', right: 'String (Chuỗi ký tự đặt trong dấu ngoặc kép)' },
            { left: 'userAge = 25', right: 'Number (Số nguyên hoặc số thực dùng để tính toán)' },
            { left: 'isLoggedIn = true', right: 'Boolean (Giá trị đúng/sai dùng kiểm tra điều kiện)' },
            { left: 'CART_MAX_ITEMS = 50', right: 'Const (Hằng số cố định không thể gán lại)' }
          ],
          correctAnswer: 'matched',
          hints: ['Chữ là String', 'Số là Number', 'true/false là Boolean', 'const là hằng số'],
          explanation: 'Xuất sắc! Phân biệt đúng kiểu dữ liệu giúp tránh các lỗi ép kiểu tai hại.'
        }
      },
      {
        id: 'code-v-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'multipleChoice',
        title: 'Luyện tập có hướng dẫn: Phép cộng chuỗi (String Concatenation)',
        badge: 'Cộng chuỗi',
        content: 'Điều gì xảy ra khi bạn dùng dấu `+` giữa một chuỗi ký tự và một con số:\n\n```ts\nlet a = "50"; // Chuỗi ký tự\nlet b = 10;   // Con số\nlet ketQua = a + b;\n```',
        question: {
          prompt: 'Giá trị của biến `ketQua` là gì?',
          options: ['"5010" (Ghép nối hai chuỗi lại với nhau)', '60 (Cộng số)', '50', 'Báo lỗi SyntaxError'],
          correctAnswer: '"5010" (Ghép nối hai chuỗi lại với nhau)',
          hints: ['Vì a là chuỗi (có dấu ngoặc kép)', 'Toán tử + sẽ nối chuỗi "50" với chuỗi "10"', 'Kết quả là "5010"'],
          explanation: 'Chính xác! Khi có một toán hạng là String, JavaScript sẽ chuyển số còn lại thành chuỗi và ghép nối chúng lại thành "5010".'
        }
      },
      {
        id: 'code-v-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'fillBlank',
        title: 'Thực hành độc lập: Chọn giữa const và let',
        badge: 'Best Practice',
        content: 'Điền từ khóa khai báo thích hợp:',
        question: {
          prompt: 'Điền từ khóa khai báo biến:',
          blankSentence: 'Khi khai báo một giá trị không bao giờ được phép thay đổi trong suốt chương trình (như mã ID định danh), ta nên dùng từ khóa [[answer]].',
          optionsBank: ['const', 'let', 'var', 'temp'],
          correctAnswer: 'const',
          hints: ['Viết tắt của constant (hằng số)', 'Từ cần điền là const', 'Đáp án là const'],
          explanation: 'Tuyệt vời! Dùng `const` theo mặc định giúp code an toàn và tránh việc vô tình gán đè dữ liệu.'
        }
      },
      {
        id: 'code-v-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Quản lý State điểm số game',
        badge: 'Game Engine',
        content: 'Trong một trò chơi flappy bird hoặc game giải đố, biến `score` được cập nhật mỗi khi vượt qua chướng ngại vật: `score += 10;`. Khi người chơi chạm chướng ngại vật, biến `isGameOver` được gán thành `true`.',
        question: {
          prompt: 'Cơ chế lưu trữ biến này nằm ở đâu trong quá trình game đang chạy?',
          options: [
            'Nằm trong bộ nhớ RAM tạm thời của thiết bị và biến mất nếu tắt app không lưu',
            'Tự động khắc vĩnh viễn vào màn hình điện thoại',
            'Nằm trên thẻ SIM điện thoại',
            'Không tốn dung lượng bộ nhớ nào'
          ],
          correctAnswer: 'Nằm trong bộ nhớ RAM tạm thời của thiết bị và biến mất nếu tắt app không lưu',
          hints: ['Biến nằm trên bộ nhớ RAM tốc độ cao', 'Muốn lưu vĩnh viễn phải ghi vào ổ cứng / LocalStorage'],
          explanation: 'Chính xác! Biến trong code nằm ở bộ nhớ RAM tạm thời.'
        }
      },
      {
        id: 'code-v-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Phép gán',
        badge: 'Củng cố',
        content: 'Hoàn thiện nhận định về dấu bằng trong lập trình:',
        question: {
          prompt: 'Điền từ chính xác:',
          blankSentence: 'Dấu đơn "=" trong lập trình thực hiện phép [[answer]] giá trị từ bên phải vào biến bên trái.',
          optionsBank: ['gán', 'so sánh bằng', 'chia', 'xóa'],
          correctAnswer: 'gán',
          hints: ['Assignment operator', 'Phép gán', 'Từ cần điền là "gán"', 'Đáp án là gán'],
          explanation: 'Rất chuẩn! Muốn so sánh bằng ta dùng `===`, còn `=` là phép gán.'
        }
      },
      {
        id: 'code-v-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững Biến số & Bộ nhớ',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ Biến số:\n• Hiểu rõ bản chất biến số là ô nhớ được đặt tên.\n• Nắm vững các kiểu dữ liệu: String, Number, Boolean.\n• Sử dụng thành thạo `const` (hằng số) và `let` (biến thay đổi).',
        visualType: 'code'
      }
    ]
  },

  // 3. CONDITIONS (IF / ELSE)
  'code-conditions': {
    lessonId: 'code-conditions',
    subject: 'Lập trình',
    themeId: 'code-conditions',
    title: 'Điều kiện rẽ nhánh (If / Else) & Đưa ra quyết định',
    objective: 'Xây dựng luồng ra quyết định thông minh cho ứng dụng: kiểm tra pin yếu, xác thực quyền truy cập và tính phí ship',
    estimatedMinutes: 12,
    tags: ['If Else', 'Điều kiện', 'Rẽ nhánh', 'Logic', 'Bảo mật'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Cấu trúc If / Else giúp chương trình rẽ nhánh: thực thi khối lệnh A nếu điều kiện đúng (true), ngược lại chạy khối B.',
      'Các toán tử so sánh cốt lõi: `>` (lớn hơn), `<` (nhỏ hơn), `>=` (lớn hơn hoặc bằng), `===` (bằng chính xác), `!==` (khác nhau).',
      'If / Else là nền tảng cho mọi thuật toán thông minh và tính năng cá nhân hóa người dùng.'
    ],
    activities: [
      {
        id: 'code-c-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Ngã rẽ quyết định trong lập trình',
        badge: 'Ý tưởng',
        content: 'Cuộc sống đầy những ngã rẽ: "NẾU trời mưa THÌ mang ô, NGƯỢC LẠI THÌ đi bộ". Trong lập trình, câu lệnh `if (điều_kiện) { ... } else { ... }` trao cho máy tính khả năng tư duy và đưa ra hành động tương ứng với từng trường hợp dữ liệu cụ thể.',
        contextSnippet: 'Chủ đề: Cấu trúc rẽ nhánh If - Else',
        visualType: 'code'
      },
      {
        id: 'code-c-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'codeTrace',
        title: 'Truy vết mã nguồn: Cảnh báo pin yếu trên điện thoại',
        badge: 'Code Trace',
        content: 'Quan sát đoạn mã kiểm tra mức pin điện thoại:',
        question: {
          prompt: 'Với `batteryLevel = 15`, thông báo nào sẽ được in ra màn hình?',
          correctAnswer: 'Bật chế độ tiết kiệm pin ngay!',
          hints: ['batteryLevel = 15', 'Điều kiện: 15 <= 20 là ĐÚNG (true)', 'Khối if được chạy -> Bật chế độ tiết kiệm pin'],
          explanation: 'Chính xác! Vì 15 <= 20 là true, khối lệnh if được thực thi.',
          codeSnippet: `let batteryLevel = 15; // Phần trăm pin hiện tại

if (batteryLevel <= 20) {
  console.log("Bật chế độ tiết kiệm pin ngay!");
} else {
  console.log("Pin đầy đủ, sử dụng bình thường.");
}`
        }
      },
      {
        id: 'code-c-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'multipleChoice',
        title: 'Ví dụ: Miễn phí vận chuyển (Freeship)',
        badge: 'Ứng dụng thương mại',
        content: 'Một sàn thương mại điện tử quy định: Đơn hàng từ 300,000đ trở lên được miễn phí ship (0đ), đơn dưới 300,000đ phí ship là 30,000đ.\n\n```ts\nlet tongTienDonHang = 250000;\nlet phiShip = 0;\n\nif (tongTienDonHang >= 300000) {\n  phiShip = 0;\n} else {\n  phiShip = 30000;\n}\n```',
        question: {
          prompt: 'Với đơn hàng 250,000đ ở trên, khách hàng phải trả bao nhiêu tiền phí ship?',
          options: ['30,000đ', '0đ (miễn phí)', '15,000đ', '280,000đ'],
          correctAnswer: '30,000đ',
          hints: ['250,000 >= 300,000 là SAI (false)', 'Chương trình rơi vào nhánh else', 'phiShip = 30,000đ'],
          explanation: 'Đúng rồi! Vì đơn chưa đạt mốc 300,000đ nên điều kiện if sai, chương trình chạy khối else đặt phí ship 30,000đ.'
        }
      },
      {
        id: 'code-c-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'ordering',
        title: 'Luyện tập có hướng dẫn: Xếp loại học lực (If - Else If - Else)',
        badge: 'Đa điều kiện',
        content: 'Sắp xếp cấu trúc kiểm tra điểm số học sinh từ cao xuống thấp:',
        question: {
          prompt: 'Sắp xếp các nhánh điều kiện hợp lý:',
          items: [
            { id: 'if-1', text: '1. if (diem >= 8.5) { xepLoai = "Giỏi"; }', correctOrder: 1 },
            { id: 'if-2', text: '2. else if (diem >= 6.5) { xepLoai = "Khá"; }', correctOrder: 2 },
            { id: 'if-3', text: '3. else if (diem >= 5.0) { xepLoai = "Trung bình"; }', correctOrder: 3 },
            { id: 'if-4', text: '4. else { xepLoai = "Cần cố gắng thêm"; }', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Điểm từ cao đến thấp: >= 8.5 -> >= 6.5 -> >= 5.0 -> else còn lại'],
          explanation: 'Xuất sắc! Chuỗi `if - else if - else` giúp phân loại nhiều mức điểm một cách chặt chẽ.'
        }
      },
      {
        id: 'code-c-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: So sánh chính xác `===` vs `==`',
        badge: 'Bẫy lập trình',
        content: 'Trong TypeScript/JavaScript, toán tử `===` kiểm tra cả giá trị lẫn kiểu dữ liệu.\n\nBiểu thức `5 === "5"` sẽ trả về kết quả gì?',
        question: {
          prompt: '`5 === "5"` cho kết quả là gì?',
          options: [
            'false (vì số 5 khác kiểu dữ liệu với chuỗi "5")',
            'true (vì đều nhìn giống số 5)',
            'undefined',
            'Báo lỗi'
          ],
          correctAnswer: 'false (vì số 5 khác kiểu dữ liệu với chuỗi "5")',
          hints: ['Số 5 là Number', '"5" là String', 'Toán tử === đòi hỏi cùng kiểu dữ liệu', 'Đáp án là false'],
          explanation: 'Chính xác! `===` là toán tử so sánh nghiêm ngặt (strict equality), luôn được khuyên dùng trong code chuyên nghiệp.'
        }
      },
      {
        id: 'code-c-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Xác thực đăng nhập người dùng (Auth Guard)',
        badge: 'Bảo mật hệ thống',
        content: 'Trong ứng dụng ngân hàng hoặc mạng xã hội, trước khi cho người dùng xem số dư tài khoản, hệ thống luôn có một điều kiện bảo vệ (Guard Clause): `if (!isAuthenticated) { redirectToLogin(); }`.',
        question: {
          prompt: 'Mục đích của việc kiểm tra điều kiện này ở đầu trang là gì?',
          options: [
            'Ngăn chặn người lạ hoặc hacker xem dữ liệu nhạy cảm khi chưa đăng nhập hợp lệ',
            'Tăng tốc độ mạng Internet',
            'Xóa tài khoản người dùng',
            'Để trang web đổi màu nền'
          ],
          correctAnswer: 'Ngăn chặn người lạ hoặc hacker xem dữ liệu nhạy cảm khi chưa đăng nhập hợp lệ',
          hints: ['Bảo vệ dữ liệu cá nhân', 'Chuyển hướng về trang đăng nhập nếu chưa xác thực'],
          explanation: 'Chính xác! Rẽ nhánh điều kiện là lớp khiên bảo mật đầu tiên của mọi ứng dụng.'
        }
      },
      {
        id: 'code-c-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Khối lệnh Else',
        badge: 'Củng cố',
        content: 'Hoàn thiện quy tắc rẽ nhánh:',
        question: {
          prompt: 'Điền từ chính xác:',
          blankSentence: 'Khối lệnh trong `else` sẽ chỉ được thực thi khi biểu thức điều kiện trong `if` có giá trị là [[answer]].',
          optionsBank: ['false (sai)', 'true (đúng)', 'null', '100'],
          correctAnswer: 'false (sai)',
          hints: ['Khi điều kiện if không thỏa mãn (sai)', 'Từ cần điền là false', 'Đáp án là false (sai)'],
          explanation: 'Rất chuẩn! If chạy khi true, Else chạy khi false.'
        }
      },
      {
        id: 'code-c-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững Điều kiện If / Else',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ Điều kiện rẽ nhánh:\n• Nắm vững luồng thực thi If / Else và Else If.\n• Thành thạo các toán tử so sánh `>`, `<`, `>=`, `===`, `!==`.\n• Ứng dụng xây dựng tính năng phân loại, tính cước và bảo mật đăng nhập.',
        visualType: 'code'
      }
    ]
  },

  // 4. LOOPS (FOR & WHILE)
  'code-loops': {
    lessonId: 'code-loops',
    subject: 'Lập trình',
    themeId: 'code-loops',
    title: 'Vòng lặp (Loops) & Tự động hóa công việc lặp lại',
    objective: 'Làm chủ vòng lặp `for` và `while`, duyệt qua danh sách dữ liệu và tránh lỗi vòng lặp vô tận (Infinite loop)',
    estimatedMinutes: 12,
    tags: ['Vòng lặp', 'For', 'While', 'Tự động hóa', 'Thuật toán'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Vòng lặp (Loop) giúp thực thi lặp đi lặp lại một khối lệnh nhiều lần mà không cần viết lại mã thủ công.',
      'Vòng lặp `for (let i = 0; i < N; i++)`: Dùng khi ta biết trước số lần cần lặp.',
      'Vòng lặp `while (điều_kiện)`: Dùng khi ta muốn lặp cho tới khi một điều kiện nào đó không còn đúng nữa.'
    ],
    activities: [
      {
        id: 'code-l-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Sức mạnh giải phóng sức lao động của Vòng lặp',
        badge: 'Ý tưởng',
        content: 'Nếu bạn cần gửi email thông báo cho 1,000 học sinh, bạn sẽ không thể copy paste 1,000 dòng code giống hệt nhau. Vòng lặp ra đời để máy tính thay con người thực hiện các thao tác nhàm chán lặp đi lặp lại với tốc độ hàng triệu lần mỗi giây mà không bao giờ biết mệt mỏi hay nhầm lẫn.',
        contextSnippet: 'Chủ đề: Vòng lặp For & While',
        visualType: 'code'
      },
      {
        id: 'code-l-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'codeTrace',
        title: 'Giải mã 3 thành phần của vòng lặp For',
        badge: 'Code Trace',
        content: 'Xem cấu trúc 3 phần trong dấu ngoặc của `for`:\n\n```ts\nfor (let i = 1; i <= 3; i++) {\n  console.log("Hồi chuông thứ " + i);\n}\n```',
        question: {
          prompt: 'Dòng `console.log` bên trong vòng lặp sẽ được chạy tổng cộng bao nhiêu lần?',
          options: ['3 lần (với i = 1, 2, 3)', '1 lần', '4 lần', 'Vô tận'],
          correctAnswer: '3 lần (với i = 1, 2, 3)',
          hints: ['i bắt đầu từ 1', 'Lặp khi i <= 3', 'i tăng 1 sau mỗi lần: 1 -> 2 -> 3', 'Tổng cộng 3 lần'],
          explanation: 'Chính xác! Lần 1: i=1, Lần 2: i=2, Lần 3: i=3. Khi i=4 thì 4 <= 3 là false nên vòng lặp kết thúc.'
        }
      },
      {
        id: 'code-l-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'numeric',
        title: 'Ví dụ: Tính tổng điểm giỏ hàng với vòng lặp',
        badge: 'Thuật toán tính tổng',
        content: 'Quan sát đoạn mã tính tổng 3 món đồ trong giỏ hàng:\n\n```ts\nlet prices = [20, 30, 50]; // Đơn vị: nghìn đồng\nlet total = 0;\n\nfor (let i = 0; i < prices.length; i++) {\n  total = total + prices[i];\n}\n```',
        question: {
          prompt: 'Sau khi vòng lặp kết thúc, giá trị cuối cùng của biến `total` là bao nhiêu?',
          subPrompt: 'Tính 20 + 30 + 50:',
          correctAnswer: '100',
          acceptableAnswers: ['100', '100k', '100000'],
          hints: ['20 + 30 = 50', '50 + 50 = 100', 'Đáp án là 100'],
          explanation: 'Đúng chuẩn! Biến `total` tích lũy từng phần tử trong mảng qua mỗi vòng lặp để đạt 100.'
        }
      },
      {
        id: 'code-l-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'multipleChoice',
        title: 'Luyện tập có hướng dẫn: Hiểm họa Vòng lặp vô tận (Infinite Loop)',
        badge: 'Cảnh báo lỗi',
        content: 'Xem đoạn mã sau:\n\n```ts\nlet count = 1;\nwhile (count <= 5) {\n  console.log(count);\n  // Quên viết dòng: count = count + 1;\n}\n```',
        question: {
          prompt: 'Điều gì nghiêm trọng sẽ xảy ra khi chạy đoạn mã trên?',
          options: [
            'Trình duyệt bị treo cứng / đơ máy vì biến count mãi mãi bằng 1, vòng lặp chạy vô tận không có điểm dừng',
            'Chương trình sẽ tự động dừng sau 5 giây',
            'Máy tính tự động cộng count lên 5',
            'Không có chuyện gì xảy ra'
          ],
          correctAnswer: 'Trình duyệt bị treo cứng / đơ máy vì biến count mãi mãi bằng 1, vòng lặp chạy vô tận không có điểm dừng',
          hints: ['Biến count không được tăng lên', '1 <= 5 luôn đúng mãi mãi', 'Gây treo ứng dụng (Infinite loop)'],
          explanation: 'Chính xác! Luôn luôn đảm bảo biến điều kiện được cập nhật để vòng lặp có điểm kết thúc.'
        }
      },
      {
        id: 'code-l-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'matching',
        title: 'Thực hành độc lập: Chọn For hay While?',
        badge: 'Lựa chọn công cụ',
        content: 'Ghép tình huống với loại vòng lặp phù hợp nhất:',
        question: {
          prompt: 'Ghép bài toán thực tế với loại vòng lặp tối ưu:',
          pairs: [
            { left: 'In bảng cửu chương 5 từ 1 đến 10', right: 'Vòng lặp For (Biết rõ số lần lặp là 10 lần)' },
            { left: 'Chờ người dùng nhập đúng mật khẩu để mở khóa', right: 'Vòng lặp While (Lặp đến khi điều kiện nhập đúng được thỏa mãn)' },
            { left: 'Duyệt danh sách 50 sản phẩm để vẽ giao diện', right: 'Vòng lặp For (Lặp qua từng phần tử mảng)' },
            { left: 'Nhân vật game di chuyển khi người chơi còn giữ phím', right: 'Vòng lặp While (Lặp theo trạng thái giữ phím)' }
          ],
          correctAnswer: 'matched',
          hints: ['Biết trước số lần -> For', 'Lặp theo điều kiện dừng -> While'],
          explanation: 'Tuyệt vời! Chọn đúng loại vòng lặp giúp code ngắn gọn và dễ hiểu hơn rất nhiều.'
        }
      },
      {
        id: 'code-l-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Lệnh `break` ngắt vòng lặp khi tìm thấy kết quả',
        badge: 'Tối ưu hiệu năng',
        content: 'Khi tìm kiếm từ khóa "Toán học" trong danh bạ 100,000 bài viết: ngay khi tìm thấy bài viết đầu tiên khớp từ khóa, lập trình viên sử dụng từ khóa `break;`.',
        question: {
          prompt: 'Tác dụng của lệnh `break` ở đây là gì?',
          options: [
            'Thoát ngay lập tức khỏi vòng lặp, không cần quét lãng phí các bài viết còn lại phía sau',
            'Xóa hết danh bạ',
            'Tải lại trang web',
            'Lặp ngược lại từ cuối lên đầu'
          ],
          correctAnswer: 'Thoát ngay lập tức khỏi vòng lặp, không cần quét lãng phí các bài viết còn lại phía sau',
          hints: ['Dừng vòng lặp ngay khi xong việc', 'Tiết kiệm CPU và thời gian phản hồi'],
          explanation: 'Chính xác! Lệnh `break` là kỹ thuật tối ưu hóa thuật toán cơ bản và hiệu quả.'
        }
      },
      {
        id: 'code-l-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Vòng lặp For',
        badge: 'Củng cố',
        content: 'Hoàn thiện cú pháp tăng biến đếm trong vòng lặp:',
        question: {
          prompt: 'Điền cú pháp viết tắt:',
          blankSentence: 'Cú pháp `i++` trong vòng lặp for tương đương với phép gán `i = i + [[answer]]`.',
          optionsBank: ['1', '2', '0', 'i'],
          correctAnswer: '1',
          hints: ['Tăng lên 1 đơn vị', 'i++ nghĩa là i + 1', 'Từ cần điền là "1"', 'Đáp án là 1'],
          explanation: 'Rất chuẩn! `i++` là cách viết tắt phổ biến nhất để tăng biến đếm lên 1.'
        }
      },
      {
        id: 'code-l-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Làm chủ Vòng lặp & Tự động hóa',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ bài học Vòng lặp:\n• Nắm vững cơ chế lặp của `for` và `while`.\n• Biết cách duyệt danh sách, tính tổng dồn và lọc dữ liệu.\n• Phòng tránh triệt để lỗi vòng lặp vô tận và biết cách dùng `break` tối ưu hiệu năng.',
        visualType: 'code'
      }
    ]
  },

  // 5. BOOLEAN LOGIC (AND, OR, NOT)
  'code-logic': {
    lessonId: 'code-logic',
    subject: 'Lập trình',
    themeId: 'code-logic',
    title: 'Toán tử Logic (AND, OR, NOT) & Xác thực phức hợp',
    objective: 'Kết hợp nhiều điều kiện logic bằng `&&` (VÀ), `||` (HOẶC), `!` (PHỦ ĐỊNH) để xây dựng hệ thống xác thực 2FA và chính sách giảm giá',
    estimatedMinutes: 12,
    tags: ['Logic', 'AND', 'OR', 'NOT', 'Bảo mật 2FA', 'TypeScript'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Toán tử AND (`&&`): Trả về `true` CHỈ KHI TẤT CẢ các điều kiện con đều đúng.',
      'Toán tử OR (`||`): Trả về `true` khi CÓ ÍT NHẤT MỘT điều kiện con đúng.',
      'Toán tử NOT (`!`): Đảo ngược giá trị logic (từ `true` thành `false` và ngược lại).'
    ],
    activities: [
      {
        id: 'code-log-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Ba toán tử logic trụ cột của máy tính',
        badge: 'Khởi đầu',
        content: 'Trong thế giới thực, các quyết định thường phức tạp: "Bạn được vào phòng thi NẾU có thẻ sinh viên VÀ có mặt trước 8 giờ". Trong lập trình:\n• `&&` (AND - VÀ): Cả hai bên đều phải ĐÚNG.\n• `||` (OR - HOẶC): Chỉ cần một bên ĐÚNG là đủ.\n• `!` (NOT - PHỦ ĐỊNH): Lật ngược Đúng thành Sai, Sai thành Đúng.',
        contextSnippet: 'Chủ đề: Logic Boole trong lập trình',
        visualType: 'code'
      },
      {
        id: 'code-log-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'codeTrace',
        title: 'Truy vết mã nguồn: Xác thực hai bước (2-Factor Authentication)',
        badge: 'Code Trace',
        content: 'Hệ thống ngân hàng kiểm tra để cho phép chuyển tiền:',
        question: {
          prompt: 'Quan sát đoạn mã sau với `nhapDungMatKhau = true` và `nhapDungMaOTP = true`:',
          correctAnswer: 'Cho phép chuyển tiền thành công',
          hints: ['true && true cho kết quả là true', 'Khối if được thực thi', 'Chuyển tiền thành công'],
          explanation: 'Chính xác! Vì cả hai điều kiện đều là `true`, phép toán `&&` trả về `true`.',
          codeSnippet: `let nhapDungMatKhau = true;
let nhapDungMaOTP = true;

if (nhapDungMatKhau && nhapDungMaOTP) {
  console.log("Cho phép chuyển tiền thành công");
} else {
  console.log("Xác thực thất bại! Vui lòng kiểm tra lại.");
}`
        }
      },
      {
        id: 'code-log-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'multipleChoice',
        title: 'Ví dụ: Điều kiện giảm giá vé xem phim (Toán tử OR `||`)',
        badge: 'Toán tử HOẶC',
        content: 'Rạp chiếu phim giảm 50% vé cho người là Học sinh - Sinh viên HOẶC người cao tuổi (từ 60 tuổi trở lên):\n\n```ts\nlet isStudent = false; // Không phải sinh viên\nlet age = 65;          // 65 tuổi\n\nif (isStudent || age >= 60) {\n  console.log("Được giảm 50% giá vé!");\n}\n```',
        question: {
          prompt: 'Khách hàng 65 tuổi này có được giảm giá vé không?',
          options: [
            'Có, vì chỉ cần một trong hai điều kiện đúng (age >= 60 là true)',
            'Không, vì không phải là học sinh sinh viên',
            'Phải thỏa mãn cả hai mới được',
            'Báo lỗi code'
          ],
          correctAnswer: 'Có, vì chỉ cần một trong hai điều kiện đúng (age >= 60 là true)',
          hints: ['Toán tử || chỉ cần 1 điều kiện đúng', '65 >= 60 là đúng', 'Đáp án là Có được giảm giá'],
          explanation: 'Chính xác! Toán tử `||` chỉ cần một vế đúng là toàn bộ biểu thức trả về `true`.'
        }
      },
      {
        id: 'code-log-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'matching',
        title: 'Luyện tập có hướng dẫn: Bảng chân trị (Truth Table)',
        badge: 'Bảng chân trị',
        content: 'Ghép phép tính logic với kết quả boolean tương ứng:',
        question: {
          prompt: 'Ghép biểu thức logic với giá trị trả về:',
          pairs: [
            { left: 'true && false', right: 'false (Toán tử AND có 1 vế sai là sai)' },
            { left: 'true || false', right: 'true (Toán tử OR có 1 vế đúng là đúng)' },
            { left: '!true (NOT true)', right: 'false (Phủ định của đúng là sai)' },
            { left: '!false (NOT false)', right: 'true (Phủ định của sai là đúng)' }
          ],
          correctAnswer: 'matched',
          hints: ['AND cần cả 2 đúng', 'OR cần 1 đúng', 'NOT lật ngược giá trị'],
          explanation: 'Xuất sắc! Nắm vững bảng chân trị là nền tảng của mọi bài toán logic.'
        }
      },
      {
        id: 'code-log-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: Đánh giá biểu thức phức hợp',
        badge: 'Thử thách logic',
        content: 'Xét biểu thức: `!(5 > 10) && (8 === 8)`.\n• Bước 1: `5 > 10` là `false` -> `!(false)` thành `true`.\n• Bước 2: `8 === 8` là `true`.\n• Bước 3: `true && true`.',
        question: {
          prompt: 'Kết quả cuối cùng của biểu thức trên là gì?',
          options: ['true', 'false', 'undefined', 'null'],
          correctAnswer: 'true',
          hints: ['!(false) là true', 'true && true là true', 'Đáp án là true'],
          explanation: 'Rất tuyệt vời! Bạn đã phân tích biểu thức logic phức hợp từng bước một cách hoàn toàn chính xác.'
        }
      },
      {
        id: 'code-log-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Kiểm tra quyền quản trị (Admin RBAC)',
        badge: 'Bảo mật ứng dụng',
        content: 'Trong một hệ thống mạng doanh nghiệp: Người dùng chỉ được xóa bài viết NẾU họ là tác giả bài viết HOẶC có vai trò là "Admin" VÀ tài khoản không bị khóa (`!isBanned`).',
        question: {
          prompt: 'Đoạn mã điều kiện nào biểu diễn chính xác quy tắc nghiệp vụ trên?',
          options: [
            '(isAuthor || role === "Admin") && !isBanned',
            'isAuthor && role === "Admin" && isBanned',
            'isAuthor || role === "Admin" || isBanned',
            '!isAuthor && !isBanned'
          ],
          correctAnswer: '(isAuthor || role === "Admin") && !isBanned',
          hints: ['Nhóm (tác giả hoặc admin) bằng dấu ngoặc', 'Kết hợp với AND không bị khóa (!isBanned)'],
          explanation: 'Chính xác! Dấu ngoặc tròn `()` giúp gộp nhóm điều kiện quyền hạn trước khi kiểm tra trạng thái khóa tài khoản.'
        }
      },
      {
        id: 'code-log-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Ký hiệu toán tử',
        badge: 'Củng cố',
        content: 'Điền ký hiệu toán tử phủ định trong TypeScript/JavaScript:',
        question: {
          prompt: 'Điền ký hiệu:',
          blankSentence: 'Toán tử phủ định NOT trong lập trình được viết bằng ký hiệu dấu [[answer]].',
          optionsBank: ['chấm than (!)', 'hỏi chấm (?)', 'sao (*)', 'ngã (~)'],
          correctAnswer: 'chấm than (!)',
          hints: ['Exclamation mark', 'Dấu chấm than !', 'Từ cần điền là "chấm than (!)"', 'Đáp án là chấm than (!)'],
          explanation: 'Rất chuẩn! Dấu `!` đứng trước biểu thức boolean để đảo ngược giá trị.'
        }
      },
      {
        id: 'code-log-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Làm chủ Toán tử Logic',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ Toán tử Logic:\n• Sử dụng thuần thục AND (`&&`), OR (`||`), NOT (`!`).\n• Hiểu sâu bảng chân trị và kỹ thuật gom nhóm điều kiện bằng dấu ngoặc đơn `()`.\n• Ứng dụng xây dựng hệ thống bảo mật 2FA và phân quyền người dùng chuyên nghiệp.',
        visualType: 'code'
      }
    ]
  }
};
