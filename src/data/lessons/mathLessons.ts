import { DeepLesson } from '../../types';

export const MATH_LESSONS: Record<string, DeepLesson> = {
  // 1. MATH: PERCENTAGES
  'demo-math': {
    lessonId: 'demo-math',
    subject: 'Toán',
    themeId: 'math-percent',
    title: 'Phần trăm trong đời sống đô thị & nông thôn',
    objective: 'Tính số tiền chiết khấu thực tế và giá thanh toán bằng mẹo nhẩm 10% + 5% trong các tình huống thực tế',
    estimatedMinutes: 12,
    tags: ['Thực tế', 'Nhẩm nhanh', 'Chiết khấu', 'Cuốc xe', 'Nông sản'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Phần trăm (%) là tỷ lệ trên 100. 15% nghĩa là bớt 15đ trên mỗi 100đ.',
      'Mẹo nhẩm 15%: Lấy 10% (bỏ 1 số 0 hoặc dời dấu phẩy), lấy một nửa để ra 5%, rồi cộng lại.',
      'Số tiền thực trả = Giá gốc - Tiền giảm (hoặc Giá gốc × (100% - %giảm)).'
    ],
    prerequisiteTip: 'Nhớ lại: 10% của bất kỳ số tròn chục nào chỉ là bỏ đi chữ số 0 ở cuối (10% của 80,000 là 8,000).',
    activities: [
      {
        id: 'math-p-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Bản chất của phần trăm (%)',
        badge: 'Khởi động',
        content: 'Phần trăm (%) biểu thị một phần trên 100 đơn vị. Khi một cuốc xe công nghệ hoặc một đơn hàng trà sữa có mã giảm 15%, điều đó có nghĩa là cứ mỗi 100,000đ giá trị gốc, bạn được giảm đúng 15,000đ và chỉ cần thanh toán 85,000đ.',
        contextSnippet: 'Bối cảnh: Đô thị - Cuốc xe công nghệ & mua sắm',
        visualType: 'math',
        visualData: { percent: 15, base: 100000, discount: 15000, final: 85000 }
      },
      {
        id: 'math-p-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'visualMath',
        title: 'Quy tắc nhẩm 10% + 5% không cần máy tính',
        badge: 'Phương pháp cốt lõi',
        content: 'Để tính nhẩm 15% của một hóa đơn 80,000đ một cách tự nhiên trong đầu:\n• Bước 1: Tính 10% bằng cách bỏ bớt 1 chữ số 0 -> 8,000đ.\n• Bước 2: Tính 5% bằng đúng một nửa của 10% -> 4,000đ.\n• Bước 3: Tổng tiền giảm 15% = 8,000đ + 4,000đ = 12,000đ.\n• Bước 4: Tiền thực trả = 80,000đ - 12,000đ = 68,000đ.',
        question: {
          prompt: 'Quan sát 4 bước nhẩm nhanh 15% của 80,000đ:',
          correctAnswer: '68000',
          hints: ['10% là 8,000đ', '5% là 4,000đ', 'Tổng giảm 12,000đ', '80,000 - 12,000 = 68,000đ'],
          explanation: 'Chính xác! 10% + 5% là phương pháp nhẩm vàng trong đời sống.',
          visualSteps: [
            { label: 'Bước 1 (10%)', formula: '80,000 ÷ 10 = 8,000đ', explanation: 'Bỏ 1 số 0 để tìm 10%' },
            { label: 'Bước 2 (5%)', formula: '8,000 ÷ 2 = 4,000đ', explanation: '5% bằng một nửa của 10%' },
            { label: 'Bước 3 (Tổng giảm)', formula: '8,000 + 4,000 = 12,000đ', explanation: 'Cộng 10% và 5%' },
            { label: 'Bước 4 (Thực trả)', formula: '80,000 - 12,000 = 68,000đ', explanation: 'Giá gốc trừ tiền giảm' }
          ]
        },
        alternativeRepresentations: {
          chunk: {
            title: '4 bước phân tách',
            steps: [
              '1. Bỏ 1 số 0 ở cuối để có 10%',
              '2. Chia đôi số vừa tìm để có 5%',
              '3. Cộng hai số lại để có số tiền giảm 15%',
              '4. Lấy giá gốc trừ số tiền giảm'
            ]
          },
          example: {
            title: 'Ví dụ hóa đơn ăn uống',
            realWorldStory: 'Đi ăn bún chả hết 120k, quán giảm 10%: chỉ cần bỏ 1 số 0 là biết ngay được giảm 12k, trả 108k.',
            takeaway: 'Nhẩm 10% trước là chìa khóa cho mọi bài toán phần trăm.'
          }
        }
      },
      {
        id: 'math-p-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'multipleChoice',
        title: 'Ví dụ minh họa: Tỷ lệ thanh toán trực tiếp',
        badge: 'Góc nhìn bổ trợ',
        content: 'Một cuốc xe công nghệ từ trung tâm về nhà có giá cước gốc là 60,000đ và đang được áp dụng voucher giảm 20%.',
        question: {
          prompt: 'Khi được giảm giá 20%, bạn phải thanh toán bao nhiêu phần trăm (%) so với giá trị ban đầu?',
          options: ['80%', '20%', '85%', '70%'],
          correctAnswer: '80%',
          hints: ['Tổng thể luôn là 100%', 'Bớt đi 20% tức là lấy 100% - 20%', '100 - 20 = 80%', 'Đáp án là 80%'],
          explanation: 'Chính xác! 100% - 20% = 80%. Bạn chỉ cần thanh toán 80% của 60,000đ (tức 48,000đ).'
        }
      },
      {
        id: 'math-p-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'numeric',
        title: 'Luyện tập có hướng dẫn: Giảm giá trà sữa',
        badge: 'Tính toán nhẩm',
        content: 'Bạn gọi 2 ly trà sữa cho mình và bạn cùng phòng với tổng hóa đơn là 90,000đ. Quán có mã giảm giá 10%.',
        question: {
          prompt: 'Số tiền giảm giá (10%) của hóa đơn 90,000đ là bao nhiêu đồng?',
          subPrompt: 'Mẹo: Bỏ bớt 1 chữ số 0 ở cuối số 90,000.',
          correctAnswer: '9000',
          acceptableAnswers: ['9000', '9.000', '9000đ', '9,000'],
          hints: ['Lấy 90,000 chia cho 10', 'Bỏ 1 chữ số 0 ở tận cùng', '90000 -> 9000', 'Đáp án là 9000'],
          explanation: 'Xuất sắc! 10% của 90,000đ là 9,000đ. Số tiền bạn cần thanh toán là 81,000đ.'
        }
      },
      {
        id: 'math-p-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'numeric',
        title: 'Thực hành độc lập: Cuốc xe công nghệ trời mưa',
        badge: 'Thử thách',
        content: 'Chuyến xe Grab/Be của bạn hết 120,000đ. Bạn nhập mã khuyến mãi giảm 15% (nhẩm: 10% là 12,000đ, 5% là 6,000đ -> tổng giảm 18,000đ).',
        question: {
          prompt: 'Sau khi giảm 15%, số tiền thực tế bạn cần trả cho tài xế là bao nhiêu đồng?',
          subPrompt: 'Nhập số tiền thực trả (120,000 - 18,000):',
          correctAnswer: '102000',
          acceptableAnswers: ['102000', '102.000', '102,000', '102000đ'],
          hints: ['Tiền giảm = 12,000 + 6,000 = 18,000đ', 'Thực trả = 120,000 - 18,000', '120 - 18 = 102', 'Đáp án là 102000'],
          explanation: 'Đúng chuẩn! 120,000đ - 18,000đ = 102,000đ.'
        }
      },
      {
        id: 'math-p-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng thực tế: Chiết khấu vựa hải sản ven biển',
        badge: 'Thực tế miền biển',
        content: 'Một hợp tác xã ngư dân đánh bắt được 500kg cá thu. Thương lái cam kết mua toàn bộ với giá gốc 100,000đ/kg. Nếu thanh toán ngay bằng tiền mặt trong ngày, ngư dân chiết khấu bớt 5% tổng giá trị.',
        question: {
          prompt: 'Tổng giá trị ban đầu là 50 triệu đồng (50,000,000đ). Số tiền chiết khấu 5% là bao nhiêu?',
          options: ['2,500,000đ (2.5 triệu)', '5,000,000đ (5 triệu)', '1,500,000đ (1.5 triệu)', '500,000đ (0.5 triệu)'],
          correctAnswer: '2,500,000đ (2.5 triệu)',
          hints: ['10% của 50 triệu là 5 triệu', '5% là một nửa của 10%', 'Một nửa của 5 triệu là 2.5 triệu', 'Đáp án là 2,500,000đ'],
          explanation: 'Chính xác! 10% là 5,000,000đ, nên 5% là 2,500,000đ. Ngư dân nhận thực tế 47,500,000đ.'
        }
      },
      {
        id: 'math-p-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng & Khắc sâu quy tắc',
        badge: 'Củng cố',
        content: 'Hãy điền từ/số thích hợp để hoàn thiện nguyên lý tính nhẩm phần trăm:',
        question: {
          prompt: 'Hoàn thiện quy tắc nhẩm phần trăm:',
          blankSentence: 'Để tìm 10% của một số tiền tròn chục, ta chỉ việc [[answer]] một chữ số 0 ở cuối.',
          optionsBank: ['bỏ bớt', 'thêm vào', 'nhân đôi', 'chia tư'],
          correctAnswer: 'bỏ bớt',
          hints: ['Nhìn lại quy tắc: 80,000 -> 8,000', 'Ta loại bỏ 1 chữ số 0', 'Từ cần điền là "bỏ bớt"', 'Đáp án là bỏ bớt'],
          explanation: 'Rất chính xác! Bỏ bớt 1 chữ số 0 là phản xạ nhẩm 10% nhanh nhất.'
        }
      },
      {
        id: 'math-p-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết bài học Phần trăm',
        badge: 'Hoàn thành',
        content: 'Chúc mừng bạn! Bạn đã nắm vững:\n1. Bản chất phần trăm là tỷ lệ trên 100.\n2. Kỹ thuật bóc tách 15% = 10% + 5% để tính nhẩm không cần máy tính.\n3. Ứng dụng tự tin vào hóa đơn mua sắm, gọi xe công nghệ và kinh tế nông - ngư nghiệp.',
        visualType: 'math'
      }
    ]
  },

  // 2. MATH: FRACTIONS
  'math-fractions': {
    lessonId: 'math-fractions',
    subject: 'Toán',
    themeId: 'math-fractions',
    title: 'Phân số & Chia phần trong thực tế',
    objective: 'Hiểu bản chất tử số/mẫu số, so sánh và chia phần công bằng trong đời sống nông thôn và đời thường',
    estimatedMinutes: 12,
    tags: ['Phân số', 'Chia phần', 'Nông nghiệp', 'Thực tế'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Phân số a/b: Mẫu số (b) là tổng số phần bằng nhau được chia, Tử số (a) là số phần ta đang xét.',
      'Khi các phần có cùng mẫu số, tử số càng lớn thì giá trị càng lớn.',
      'Rút gọn phân số giúp nhìn rõ tỷ lệ thực chất mà không bị rối bởi những con số lớn.'
    ],
    activities: [
      {
        id: 'math-f-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Phân số trong đời sống',
        badge: 'Ý niệm cơ bản',
        content: 'Một thửa ruộng hoặc một mẻ cá được chia thành các phần bằng nhau. Phân số gồm hai thành phần:\n• Mẫu số (ở dưới): Cho biết tổng thể được chia làm bao nhiêu phần đều nhau.\n• Tử số (ở trên): Cho biết ta đang lấy hoặc sở hữu bao nhiêu phần trong số đó.',
        contextSnippet: 'Bối cảnh: Nông thôn & Miền biển',
        visualType: 'math'
      },
      {
        id: 'math-f-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Ý nghĩa của tử số và mẫu số',
        badge: 'Khái niệm cốt lõi',
        content: 'Một mảnh vườn rau rộng 600m² được chia đều thành 6 luống bằng nhau. Bác nông dân dành 2 luống để trồng rau thơm và 4 luống trồng cải bắp.',
        question: {
          prompt: 'Phân số biểu thị phần diện tích trồng rau thơm trên cả mảnh vườn là gì?',
          options: ['2/6 (tức 1/3)', '4/6 (tức 2/3)', '2/4', '1/6'],
          correctAnswer: '2/6 (tức 1/3)',
          hints: ['Tổng số phần là 6 (mẫu số)', 'Số phần trồng rau thơm là 2 (tử số)', 'Phân số là 2/6, rút gọn chia cả tử và mẫu cho 2 thành 1/3', 'Đáp án là 2/6 (tức 1/3)'],
          explanation: 'Đúng rồi! 2 luống trên tổng số 6 luống là phân số 2/6 = 1/3 diện tích vườn.'
        }
      },
      {
        id: 'math-f-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'matching',
        title: 'Ghép nối phân số và ý nghĩa thực tế',
        badge: 'Trực quan',
        content: 'Nối các phân số quen thuộc với mô tả đời sống tương ứng:',
        question: {
          prompt: 'Ghép cặp phân số bên trái với tình huống thực tế bên phải:',
          pairs: [
            { left: '1/2 (Một nửa)', right: 'Chia đôi ổ bánh mì cho hai người' },
            { left: '1/4 (Một phần tư)', right: '15 phút trong một giờ đồng hồ (60 phút)' },
            { left: '3/4 (Ba phần tư)', right: '45 phút của một tiết học' },
            { left: '1/10 (Một phần mười)', right: '10% giá trị một món hàng' }
          ],
          correctAnswer: 'matched',
          hints: ['1/2 là chia đôi', '1/4 của 60 phút là 15 phút', '3/4 của 60 phút là 45 phút', '1/10 chính là 10%'],
          explanation: 'Chính xác! Phân số xuất hiện ở khắp nơi quanh ta.'
        }
      },
      {
        id: 'math-f-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'numeric',
        title: 'Luyện tập có hướng dẫn: Chia sản lượng lúa',
        badge: 'Tính toán thực tế',
        content: 'Vụ lúa hè thu vừa thu hoạch được 1,200kg thóc. Gia đình giữ lại 1/4 số thóc để ăn quanh năm, phần còn lại 3/4 đem bán cho thương lái.',
        question: {
          prompt: 'Số kg thóc gia đình giữ lại ăn (1/4 của 1,200kg) là bao nhiêu kg?',
          subPrompt: 'Mẹo: Lấy 1,200 chia cho 4:',
          correctAnswer: '300',
          acceptableAnswers: ['300', '300kg'],
          hints: ['Lấy 1,200 chia cho 4', '12 chia 4 bằng 3', 'Thêm hai chữ số 0 -> 300', 'Đáp án là 300'],
          explanation: 'Chính xác! 1,200 ÷ 4 = 300kg thóc giữ lại, 900kg đem bán.'
        }
      },
      {
        id: 'math-f-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: So sánh hai phần chia',
        badge: 'Tư duy logic',
        content: 'Hai thửa ruộng hình chữ nhật có cùng diện tích. Thửa A đã cấy được 3/5 diện tích. Thửa B đã cấy được 2/3 diện tích. (Quy đồng: 3/5 = 9/15, 2/3 = 10/15).',
        question: {
          prompt: 'Thửa ruộng nào đã hoàn thành cấy được phần diện tích nhiều hơn?',
          options: ['Thửa B (đã cấy 10/15)', 'Thửa A (đã cấy 9/15)', 'Hai thửa bằng nhau', 'Không so sánh được'],
          correctAnswer: 'Thửa B (đã cấy 10/15)',
          hints: ['Quy đồng mẫu số chung là 15', '3/5 = 9/15', '2/3 = 10/15', '10/15 > 9/15 nên Thửa B cấy nhiều hơn'],
          explanation: 'Xuất sắc! Sau khi quy đồng về cùng mẫu số 15, 10/15 lớn hơn 9/15 nên thửa B cấy được nhiều hơn.'
        }
      },
      {
        id: 'math-f-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'numeric',
        title: 'Ứng dụng: Chia phần đánh bắt trên thuyền cá',
        badge: 'Miền biển',
        content: 'Sau chuyến ra khơi 5 ngày, thuyền câu cá ngừ thu được 80 triệu đồng tiền lãi sau khi trừ tiền dầu. Theo thỏa thuận, chủ tàu nhận 3/8 tiền lãi (để bảo trì tàu), 5/8 còn lại chia đều cho 5 bạn thuyền.',
        question: {
          prompt: 'Tổng số tiền lãi dành cho 5 bạn thuyền (5/8 của 80 triệu) là bao nhiêu triệu đồng?',
          subPrompt: 'Mẹo: 80 triệu chia 8 = 10 triệu mỗi phần, nhân với 5 phần:',
          correctAnswer: '50',
          acceptableAnswers: ['50', '50 triệu', '50000000'],
          hints: ['1 phần (1/8) là 80 ÷ 8 = 10 triệu', '5 phần (5/8) là 10 × 5 = 50 triệu', 'Đáp án là 50 triệu'],
          explanation: 'Chính xác! 5 bạn chài nhận tổng cộng 50 triệu (mỗi người 10 triệu), chủ tàu nhận 30 triệu.'
        }
      },
      {
        id: 'math-f-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng & Khắc sâu',
        badge: 'Củng cố',
        content: 'Hãy điền từ thích hợp vào chỗ trống:',
        question: {
          prompt: 'Hoàn thiện khái niệm phân số:',
          blankSentence: 'Trong một phân số, [[answer]] cho biết tổng số phần bằng nhau mà một đơn vị được chia ra.',
          optionsBank: ['mẫu số', 'tử số', 'dấu gạch ngang', 'phần bù'],
          correctAnswer: 'mẫu số',
          hints: ['Số nằm ở dưới', 'Đại diện cho mẫu chia tổng thể', 'Từ cần điền là mẫu số', 'Đáp án là mẫu số'],
          explanation: 'Rất chuẩn! Mẫu số ở dưới chỉ tổng số phần chia đều.'
        }
      },
      {
        id: 'math-f-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững phân số',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ phân số:\n• Hiểu rõ ý nghĩa tử số (phần lấy) và mẫu số (tổng phần chia).\n• Kỹ năng quy đồng mẫu số để so sánh các phần chia.\n• Ứng dụng thực tế phân chia nông sản và sản lượng tàu cá.',
        visualType: 'math'
      }
    ]
  },

  // 3. MATH: RATIOS
  'math-ratios': {
    lessonId: 'math-ratios',
    subject: 'Toán',
    themeId: 'math-ratios',
    title: 'Tỉ lệ thức & Quy tắc tam xuất trong nông nghiệp & đời sống',
    objective: 'Vận dụng tỷ lệ pha trộn phân bón NPK, công thức đồ uống và nhân tỷ lệ theo quy tắc tam xuất',
    estimatedMinutes: 12,
    tags: ['Tỉ lệ', 'Tam xuất', 'Pha chế', 'Cà phê', 'Phân bón'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Tỷ lệ A : B biểu thị sự tương quan số lượng giữa hai thành phần.',
      'Quy tắc tam xuất (nhân chéo chia thẳng): Biết 3 đại lượng, dễ dàng tìm đại lượng thứ 4.',
      'Giữ nguyên tỷ lệ giúp hương vị đồ uống hoặc dinh dưỡng phân bón luôn chuẩn xác dù quy mô lớn hay nhỏ.'
    ],
    activities: [
      {
        id: 'math-r-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Tỉ lệ trong thực tế',
        badge: 'Mở đầu',
        content: 'Khi pha một ấm trà ngon hay bón phân cho vườn cà phê, tỷ lệ các thành phần quyết định chất lượng. Ví dụ tỷ lệ cà phê : nước là 1 : 4 nghĩa là cứ 1 gam bột cà phê cần dùng 4 gam nước sôi.',
        contextSnippet: 'Bối cảnh: Nông nghiệp Lâm Đồng & Pha chế',
        visualType: 'math'
      },
      {
        id: 'math-r-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Tỷ lệ phối trộn phân bón N-P-K cho cây trồng',
        badge: 'Quy tắc khoa học',
        content: 'Để bón cho cây tiêu và cà phê vào mùa rụng quả non, khuyến nông khuyên dùng phân bón có tỷ lệ Đạm (N) : Lân (P) : Kali (K) là 16 : 8 : 16 (tức tỷ lệ rút gọn 2 : 1 : 2).',
        question: {
          prompt: 'Trong công thức trên, lượng Kali (K) gấp mấy lần lượng Lân (P)?',
          options: ['Gấp 2 lần (16 so với 8)', 'Gấp 4 lần', 'Bằng nhau', 'Gấp 3 lần'],
          correctAnswer: 'Gấp 2 lần (16 so với 8)',
          hints: ['Lượng Kali là 16 phần', 'Lượng Lân là 8 phần', '16 ÷ 8 = 2', 'Đáp án là Gấp 2 lần'],
          explanation: 'Chính xác! 16 phần Kali so với 8 phần Lân là tỷ lệ 2 : 1, tức Kali gấp 2 lần Lân.'
        }
      },
      {
        id: 'math-r-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'visualMath',
        title: 'Quy tắc tam xuất: Nhân chéo chia thẳng',
        badge: 'Công cụ toán học',
        content: 'Quy tắc tam xuất là phương pháp tìm giá trị chưa biết khi biết 3 giá trị cùng tỷ lệ:\n• 1 ly trà đào cần 30ml siro đào.\n• 4 ly trà đào cần bao nhiêu ml siro đào?\n-> Phép tính: (4 × 30) ÷ 1 = 120ml.',
        question: {
          prompt: 'Nhìn mô hình nhân chéo chia thẳng:',
          correctAnswer: '120',
          hints: ['1 ly -> 30ml', '4 ly -> 4 × 30 = 120ml', 'Đáp án là 120'],
          explanation: 'Đúng rồi! Nhân chéo (4 × 30) rồi chia cho 1 cho kết quả 120ml.',
          visualSteps: [
            { label: 'Bước 1', formula: '1 ly = 30ml siro', explanation: 'Tỷ lệ chuẩn ban đầu' },
            { label: 'Bước 2', formula: '4 ly = X ml siro', explanation: 'Lập phương trình tam xuất' },
            { label: 'Bước 3', formula: 'X = (4 × 30) ÷ 1 = 120ml', explanation: 'Nhân chéo chia thẳng' }
          ]
        }
      },
      {
        id: 'math-r-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'numeric',
        title: 'Luyện tập có hướng dẫn: Pha chế cà phê sữa',
        badge: 'Tính toán nhanh',
        content: 'Để pha 1 ly cà phê sữa đá Sài Gòn thơm béo chuẩn vị, barista sử dụng tỷ lệ 40ml nước cốt cà phê và 20ml sữa đặc (tỷ lệ 2 : 1). Nếu bạn muốn pha một bình lớn 5 ly cho cả nhà.',
        question: {
          prompt: 'Bạn cần bao nhiêu ml sữa đặc cho cả 5 ly?',
          subPrompt: 'Mỗi ly cần 20ml sữa. Tính cho 5 ly (20 × 5):',
          correctAnswer: '100',
          acceptableAnswers: ['100', '100ml'],
          hints: ['1 ly cần 20ml', '5 ly cần 20 × 5', '20 × 5 = 100', 'Đáp án là 100'],
          explanation: 'Chính xác! 20ml × 5 = 100ml sữa đặc.'
        }
      },
      {
        id: 'math-r-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'numeric',
        title: 'Thực hành độc lập: Tỷ lệ phân bón hòa nước tưới nhỏ giọt',
        badge: 'Nông nghiệp Tây Nguyên',
        content: 'Để tưới dinh dưỡng cho vườn sầu riêng, kỹ sư pha 2kg phân bón vi lượng vào thùng chứa 500 lít nước. Hôm nay vườn cần tưới 1,500 lít nước.',
        question: {
          prompt: 'Bạn cần hòa tan bao nhiêu kg phân bón vào 1,500 lít nước để giữ đúng tỷ lệ dinh dưỡng?',
          subPrompt: 'Mẹo: 1,500 lít gấp 3 lần 500 lít. Lấy 2kg × 3:',
          correctAnswer: '6',
          acceptableAnswers: ['6', '6kg'],
          hints: ['1,500 ÷ 500 = 3 lần', 'Lượng phân bón cũng tăng 3 lần: 2kg × 3 = 6kg', 'Đáp án là 6'],
          explanation: 'Xuất sắc! Lượng nước tăng gấp 3 lần thì lượng phân bón cũng phải tăng 3 lần (6kg).'
        }
      },
      {
        id: 'math-r-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Tỷ lệ phối trộn hạt cà phê Robusta & Arabica',
        badge: 'Đặc sản Buôn Ma Thuột',
        content: 'Một xưởng rang cà phê đóng gói mẻ phối trộn 100kg theo tỷ lệ 7 phần Robusta (đậm đà, nhiều caffeine) và 3 phần Arabica (thơm dịu, chua thanh) - tức tỷ lệ 7 : 3.',
        question: {
          prompt: 'Khối lượng hạt Arabica cần dùng trong mẻ 100kg này là bao nhiêu kg?',
          options: ['30kg Arabica (70kg Robusta)', '40kg Arabica', '50kg Arabica', '20kg Arabica'],
          correctAnswer: '30kg Arabica (70kg Robusta)',
          hints: ['Tổng số phần là 7 + 3 = 10 phần', '100kg chia 10 phần = 10kg mỗi phần', 'Arabica có 3 phần: 10kg × 3 = 30kg', 'Đáp án là 30kg'],
          explanation: 'Đúng chuẩn! 3/10 của 100kg là 30kg hạt Arabica và 70kg hạt Robusta.'
        }
      },
      {
        id: 'math-r-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Quy tắc tỷ lệ',
        badge: 'Củng cố',
        content: 'Hoàn thiện nhận định quan trọng về tỷ lệ:',
        question: {
          prompt: 'Điền từ thích hợp:',
          blankSentence: 'Khi tăng dung tích pha chế lên gấp N lần, ta phải nhân [[answer]] các thành phần với đúng số N đó để không bị nhạt hay đổi vị.',
          optionsBank: ['tất cả', 'một nửa', 'thành phần chính', 'thành phần phụ'],
          correctAnswer: 'tất cả',
          hints: ['Để giữ nguyên vị trí cân bằng', 'Phải nhân đồng loạt mọi thành phần', 'Từ cần điền là "tất cả"', 'Đáp án là tất cả'],
          explanation: 'Chính xác! Giữ nguyên tỷ lệ đòi hỏi nhân/chia đồng đều tất cả thành phần.'
        }
      },
      {
        id: 'math-r-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Làm chủ Tỉ lệ thức',
        badge: 'Hoàn thành',
        content: 'Bạn đã nắm vững:\n1. Bản chất tỷ lệ A : B và cách rút gọn.\n2. Vận dụng quy tắc tam xuất (nhân chéo chia thẳng).\n3. Ứng dụng trong pha chế đồ uống, nông nghiệp tưới tiêu và phối trộn cà phê.',
        visualType: 'math'
      }
    ]
  },

  // 4. MATH: SIMPLE EQUATIONS
  'math-equations': {
    lessonId: 'math-equations',
    subject: 'Toán',
    themeId: 'math-equations',
    title: 'Phương trình đơn giản & Cân bằng chi phí vận tải nông sản',
    objective: 'Hiểu bản chất phương trình như chiếc cân thăng bằng, tìm ẩn số X trong bài toán cước xe và hòa vốn tàu cá',
    estimatedMinutes: 12,
    tags: ['Phương trình', 'Vận tải', 'Ẩn số', 'Ngân sách', 'Tàu cá'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Phương trình là một chiếc cân: hai vế trái và phải luôn giữ trạng thái thăng bằng.',
      'Muốn tìm ẩn số X: Chuyển vế đổi dấu (+ thành -, × thành ÷) để đưa X về một vế độc lập.',
      'Ứng dụng phương trình giúp lập kế hoạch tài chính, tính điểm hòa vốn và cước phí chính xác.'
    ],
    activities: [
      {
        id: 'math-eq-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Chiếc cân thăng bằng',
        badge: 'Hình tượng',
        content: 'Một phương trình toán học thực chất là một chiếc cân thăng bằng. Dấu "=" khẳng định giá trị ở vế trái bằng vế phải. Khi bạn thêm, bớt, nhân hay chia một số ở vế này, bạn cũng phải làm đúng như vậy ở vế kia để chiếc cân không bị lệch.',
        contextSnippet: 'Bối cảnh: Vận chuyển nông sản & Quản lý ngân sách',
        visualType: 'math'
      },
      {
        id: 'math-eq-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'ordering',
        title: 'Quy tắc chuyển vế đổi dấu tìm ẩn số X',
        badge: 'Phương pháp cốt lõi',
        content: 'Xét bài toán: Bạn thuê một xe tải chở sầu riêng. Cước xe gồm phí mở cửa cố định 50,000đ cộng thêm 15,000đ cho mỗi km (quãng đường X km). Tổng hóa đơn là 200,000đ. Ta có phương trình: 15,000 × X + 50,000 = 200,000.',
        question: {
          prompt: 'Sắp xếp đúng thứ tự các bước tìm quãng đường X (km):',
          items: [
            { id: 'eq-s1', text: '1. Phương trình ban đầu: 15,000 × X + 50,000 = 200,000', correctOrder: 1 },
            { id: 'eq-s2', text: '2. Chuyển phí cố định sang vế phải: 15,000 × X = 200,000 - 50,000 = 150,000', correctOrder: 2 },
            { id: 'eq-s3', text: '3. Chia hai vế cho 15,000: X = 150,000 ÷ 15,000', correctOrder: 3 },
            { id: 'eq-s4', text: '4. Kết luận: Quãng đường xe chạy là X = 10 km', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Bước 1 là phương trình gốc', 'Bước 2 trừ đi 50,000', 'Bước 3 chia cho 15,000', 'Bước 4 ra X = 10'],
          explanation: 'Chính xác! Chuyển vế đổi dấu là chìa khóa giải mọi phương trình bậc nhất.'
        }
      },
      {
        id: 'math-eq-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'multipleChoice',
        title: 'Ví dụ: Cân bằng ngân sách mua nông cụ',
        badge: 'Minh họa',
        content: 'Bác nông dân cầm 500,000đ đi chợ huyện. Bác mua 1 chiếc cuốc giá 140,000đ và 3 chiếc kéo cắt cành cùng loại có giá X đồng/chiếc. Vừa vặn hết số tiền mang theo: 3X + 140,000 = 500,000.',
        question: {
          prompt: 'Giá tiền X của mỗi chiếc kéo cắt cành là bao nhiêu?',
          options: ['120,000đ', '150,000đ', '100,000đ', '180,000đ'],
          correctAnswer: '120,000đ',
          hints: ['3X = 500,000 - 140,000 = 360,000đ', 'X = 360,000 ÷ 3', '36 ÷ 3 = 12', 'Đáp án là 120,000đ'],
          explanation: 'Đúng rồi! 3X = 360,000đ -> X = 120,000đ mỗi chiếc kéo.'
        }
      },
      {
        id: 'math-eq-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'numeric',
        title: 'Luyện tập có hướng dẫn: Tìm ẩn số X đơn giản',
        badge: 'Tính toán',
        content: 'Giải phương trình: 4 × X - 20 = 60. Hãy chuyển -20 sang vế phải thành +20.',
        question: {
          prompt: 'Giá trị của X là bao nhiêu?',
          subPrompt: '4X = 60 + 20 = 80. Tính X = 80 ÷ 4:',
          correctAnswer: '20',
          acceptableAnswers: ['20'],
          hints: ['4X = 80', 'X = 80 ÷ 4', 'X = 20', 'Đáp án là 20'],
          explanation: 'Chính xác! 4 × 20 - 20 = 80 - 20 = 60.'
        }
      },
      {
        id: 'math-eq-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'numeric',
        title: 'Thực hành độc lập: Cước vận chuyển thanh long',
        badge: 'Thực tế',
        content: 'Một xe ba gác chở thanh long tính cước theo công thức: Tổng tiền = 30,000đ (phí bốc xếp) + 8,000đ × (số km). Người gửi trả tổng cộng 110,000đ.',
        question: {
          prompt: 'Quãng đường xe đã vận chuyển là bao nhiêu km?',
          subPrompt: 'Lấy (110,000 - 30,000) ÷ 8,000:',
          correctAnswer: '10',
          acceptableAnswers: ['10', '10km'],
          hints: ['Tiền cước theo km = 110,000 - 30,000 = 80,000đ', 'Số km = 80,000 ÷ 8,000 = 10km', 'Đáp án là 10'],
          explanation: 'Rất tốt! 80,000 ÷ 8,000 = 10 km.'
        }
      },
      {
        id: 'math-eq-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Tính điểm hòa vốn tiền dầu tàu đánh cá',
        badge: 'Kinh tế biển',
        content: 'Một chuyến tàu câu cá thu ra khơi tốn 12 triệu đồng tiền dầu và đá ướp lạnh. Giá bán cá thu tại bến là 150,000đ/kg. Hỏi tàu cần đánh bắt được tối thiểu bao nhiêu kg cá thu (X) để vừa đủ hòa vốn chi phí (150,000 × X = 12,000,000)?',
        question: {
          prompt: 'Số kg cá thu tối thiểu để hòa vốn là:',
          options: ['80 kg cá', '100 kg cá', '60 kg cá', '120 kg cá'],
          correctAnswer: '80 kg cá',
          hints: ['X = 12,000,000 ÷ 150,000', '120 ÷ 1.5 = 80', 'Đáp án là 80 kg'],
          explanation: 'Chính xác! 80kg × 150,000đ = 12,000,000đ. Đánh bắt từ kg thứ 81 trở đi là có lãi.'
        }
      },
      {
        id: 'math-eq-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Nguyên lý chuyển vế',
        badge: 'Củng cố',
        content: 'Điền từ thích hợp vào phát biểu sau:',
        question: {
          prompt: 'Hoàn thiện quy tắc giải phương trình:',
          blankSentence: 'Khi chuyển một số hạng từ vế này sang vế kia của phương trình, ta bắt buộc phải [[answer]] dấu của số hạng đó.',
          optionsBank: ['đổi', 'giữ nguyên', 'nhân đôi', 'xóa bỏ'],
          correctAnswer: 'đổi',
          hints: ['Cộng chuyển thành trừ, trừ chuyển thành cộng', 'Từ cần điền là "đổi"', 'Đáp án là đổi'],
          explanation: 'Rất chính xác! Chuyển vế phải đổi dấu là quy tắc vàng.'
        }
      },
      {
        id: 'math-eq-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững Phương trình',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ bài toán phương trình:\n• Tư duy phương trình như chiếc cân luôn thăng bằng.\n• Thành thạo quy tắc chuyển vế đổi dấu.\n• Ứng dụng giải quyết bài toán cước phí vận chuyển và điểm hòa vốn tàu biển.',
        visualType: 'math'
      }
    ]
  },

  // 5. MATH: GEOMETRY
  'math-geometry': {
    lessonId: 'math-geometry',
    subject: 'Toán',
    themeId: 'math-geometry',
    title: 'Hình học & Diện tích không gian trong kiến trúc & nông nghiệp',
    objective: 'Tính diện tích căn hộ, số hộp gạch lát nền và diện tích thửa đất đồi ruộng bậc thang hình thang',
    estimatedMinutes: 12,
    tags: ['Hình học', 'Diện tích', 'Căn hộ', 'Gạch lát', 'Đất đồi'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Diện tích hình chữ nhật: S = Dài × Rộng. Diện tích hình thang: S = (Đáy lớn + Đáy bé) × Chiều cao ÷ 2.',
      'Khi tính số gạch lát nền: Lấy tổng diện tích sàn chia cho diện tích 1 viên gạch (hoặc 1 hộp gạch) và cộng 5-10% dự phòng cắt góc.',
      'Hình học giúp ta dự toán vật tư chính xác, tránh lãng phí tiền bạc.'
    ],
    activities: [
      {
        id: 'math-g-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Khái niệm: Đo lường diện tích không gian',
        badge: 'Khởi đầu',
        content: 'Dù bạn đang sửa sang một căn phòng ngủ 15m² hay đo đạc một mảnh đất đồi trồng cà phê, việc tính đúng diện tích là bước đầu tiên để biết cần mua bao nhiêu vật tư gạch, sơn hay cây giống.',
        contextSnippet: 'Bối cảnh: Chung cư đô thị & Đất đồi nương rẫy',
        visualType: 'math'
      },
      {
        id: 'math-g-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'visualMath',
        title: 'Công thức diện tích sàn căn hộ chữ nhật',
        badge: 'Công thức cơ bản',
        content: 'Một phòng khách chung cư có chiều dài 6m và chiều rộng 4m. Diện tích sàn S = Chiều dài × Chiều rộng = 6m × 4m = 24m².',
        question: {
          prompt: 'Quan sát công thức diện tích hình chữ nhật:',
          correctAnswer: '24',
          hints: ['Dài × Rộng', '6 × 4 = 24', 'Đáp án là 24'],
          explanation: 'Chính xác! Diện tích sàn phòng khách là 24 mét vuông.',
          visualSteps: [
            { label: 'Chiều dài', formula: 'Dài = 6 mét', explanation: 'Kích thước cạnh dài' },
            { label: 'Chiều rộng', formula: 'Rộng = 4 mét', explanation: 'Kích thước cạnh ngắn' },
            { label: 'Diện tích S', formula: 'S = 6 × 4 = 24 m²', explanation: 'Tích của chiều dài và chiều rộng' }
          ]
        }
      },
      {
        id: 'math-g-3',
        stage: 'learn',
        type: 'example',
        interactionType: 'multipleChoice',
        title: 'Ví dụ: Tính số hộp gạch lát sàn',
        badge: 'Ứng dụng xây dựng',
        content: 'Bạn cần lát sàn phòng khách 24m² bằng loại gạch men 60cm × 60cm. Cửa hàng đóng gói mỗi hộp gạch lát được đúng 1.44m² sàn.',
        question: {
          prompt: 'Số hộp gạch cần mua để lát đủ 24m² (chưa tính dự phòng) là bao nhiêu hộp?',
          options: ['Khoảng 17 hộp (24 ÷ 1.44 ≈ 16.67)', '12 hộp', '24 hộp', '10 hộp'],
          correctAnswer: 'Khoảng 17 hộp (24 ÷ 1.44 ≈ 16.67)',
          hints: ['Lấy 24 chia cho 1.44', '24 ÷ 1.44 = 16.666...', 'Làm tròn lên để đủ gạch lát là 17 hộp', 'Đáp án là 17 hộp'],
          explanation: 'Chính xác! 24 ÷ 1.44 = 16.67 hộp, trong thực tế ta mua 17 hộp (thậm chí 18 hộp phòng gạch cắt góc bị vỡ).'
        }
      },
      {
        id: 'math-g-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'numeric',
        title: 'Luyện tập có hướng dẫn: Diện tích phòng ngủ',
        badge: 'Tính diện tích',
        content: 'Phòng ngủ nhỏ có chiều dài 4 mét và chiều rộng 3.5 mét.',
        question: {
          prompt: 'Diện tích phòng ngủ này là bao nhiêu mét vuông (m²)?',
          subPrompt: 'Tính 4 × 3.5:',
          correctAnswer: '14',
          acceptableAnswers: ['14', '14m2', '14m²'],
          hints: ['4 × 3 = 12', '4 × 0.5 = 2', '12 + 2 = 14', 'Đáp án là 14'],
          explanation: 'Tuyệt vời! 4m × 3.5m = 14 mét vuông.'
        }
      },
      {
        id: 'math-g-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: Diện tích thửa ruộng hình thang',
        badge: 'Đất đồi nông nghiệp',
        content: 'Một mảnh ruộng bậc thang ở vùng cao có dạng hình thang: Đáy lớn dài 30m, đáy bé dài 20m, chiều cao giữa hai bờ là 15m. Công thức diện tích hình thang: S = (Đáy lớn + Đáy bé) × Chiều cao ÷ 2.',
        question: {
          prompt: 'Diện tích của mảnh ruộng hình thang này là bao nhiêu m²?',
          options: ['375 m²', '450 m²', '300 m²', '750 m²'],
          correctAnswer: '375 m²',
          hints: ['Tổng hai đáy = 30 + 20 = 50m', 'Nhân với chiều cao: 50 × 15 = 750', 'Chia đôi: 750 ÷ 2 = 375 m²', 'Đáp án là 375 m²'],
          explanation: 'Xuất sắc! S = (30 + 20) × 15 ÷ 2 = 375 mét vuông.'
        }
      },
      {
        id: 'math-g-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'numeric',
        title: 'Ứng dụng: Thể tích lồng bè nuôi cá biển',
        badge: 'Nuôi trồng thủy sản',
        content: 'Một hộ ngư dân đóng lồng bè nuôi cá bớp dạng hình hộp chữ nhật có chiều dài 6m, chiều rộng 5m và độ sâu lưới chìm trong nước biển là 3m. Thể tích nước nuôi cá V = Dài × Rộng × Sâu.',
        question: {
          prompt: 'Thể tích nước trong lồng bè này là bao nhiêu mét khối (m³)?',
          subPrompt: 'Tính 6 × 5 × 3:',
          correctAnswer: '90',
          acceptableAnswers: ['90', '90m3', '90m³'],
          hints: ['6 × 5 = 30', '30 × 3 = 90', 'Đáp án là 90'],
          explanation: 'Chính xác! 6 × 5 × 3 = 90 mét khối nước biển, đủ không gian nuôi thả 500-700 con cá bớp.'
        }
      },
      {
        id: 'math-g-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Công thức hình học',
        badge: 'Củng cố',
        content: 'Điền từ còn thiếu vào công thức diện tích:',
        question: {
          prompt: 'Hoàn thiện công thức diện tích hình chữ nhật:',
          blankSentence: 'Diện tích hình chữ nhật được tính bằng cách lấy chiều dài [[answer]] với chiều rộng (cùng đơn vị đo).',
          optionsBank: ['nhân', 'cộng', 'chia', 'trừ'],
          correctAnswer: 'nhân',
          hints: ['S = Dài × Rộng', 'Phép toán là nhân', 'Từ cần điền là "nhân"', 'Đáp án là nhân'],
          explanation: 'Rất chuẩn! S = Dài × Rộng.'
        }
      },
      {
        id: 'math-g-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững Hình học & Diện tích',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ kiến thức hình học ứng dụng:\n• Tính diện tích hình chữ nhật và hình thang thành thạo.\n• Dự toán số lượng gạch ốp lát và vật liệu xây dựng thực tế.\n• Tính toán diện tích ruộng đất và thể tích lồng bè nuôi trồng thủy sản.',
        visualType: 'math'
      }
    ]
  }
};
