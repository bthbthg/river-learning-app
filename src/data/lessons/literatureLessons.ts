import { DeepLesson } from '../../types';

export const LITERATURE_LESSONS: Record<string, DeepLesson> = {
  // 1. CHARACTER MOTIVATION: LÃO HẠC
  'demo-literature': {
    lessonId: 'demo-literature',
    subject: 'Ngữ văn',
    themeId: 'lit-motivation',
    title: 'Động cơ & Tâm lý nhân vật: Nỗi đau và sự lựa chọn của Lão Hạc',
    objective: 'Bóc tách động cơ sâu xa đằng sau hành động bán chó Vàng và cái chết dữ dội của Lão Hạc trong kiệt tác của Nam Cao',
    estimatedMinutes: 12,
    tags: ['Nhân vật', 'Tâm lý', 'Nam Cao', 'Lão Hạc', 'Lòng tự trọng'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Động cơ nhân vật là nguyên nhân thúc đẩy hành vi bên ngoài bắt nguồn từ thế giới nội tâm.',
      'Hành động bán Cậu Vàng xuất phát từ sự bế tắc kinh tế cùng cực nhưng sâu xa hơn là vì tình thương con trai.',
      'Cái chết bằng bả chó là sự lựa chọn bi tráng để bảo toàn mảnh vườn cho con và giữ trọn nhân phẩm trong sạch.'
    ],
    activities: [
      {
        id: 'lit-m-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Trích đoạn văn bản: Nỗi đau đớn tột cùng khi bán Cậu Vàng',
        badge: 'Văn bản nguồn',
        content: '“...Mặt lão đột nhiên co rúm lại. Những vết nhăn xô lại với nhau, ép cho nước mắt chảy ra. Cái đầu lão ngoẹo về một bên và cái miệng móm mém của lão mếu máo như con nít. Lão hu hu khóc...\n- Khốn nạn... Ông giáo ơi!... Nó có biết gì đâu! Nó thấy tôi gọi thì chạy ngay về, vẫy đuôi mừng. Tôi cho nó ăn cơm. Con Vàng tưởng tôi cho nó ăn như mọi khi... Thế là thằng Mục với thằng Xiên bắt lấy nó... Tôi già bằng này tuổi đầu rồi mà còn đánh lừa một con chó!”',
        contextSnippet: 'Trích truyện ngắn "Lão Hạc" - Nam Cao (1943)',
        visualType: 'literature'
      },
      {
        id: 'lit-m-2',
        stage: 'learn',
        type: 'context',
        interactionType: 'multipleChoice',
        title: 'Bối cảnh xã hội & Tình thế ngặt nghèo của Lão Hạc',
        badge: 'Bối cảnh lịch sử',
        content: 'Xã hội nông thôn Việt Nam trước năm 1945 dưới ách thống trị thực dân nửa phong kiến: Đói kém hoành hành, thuế má đè nặng, thanh niên nghèo như con trai Lão Hạc phải bỏ đi đồn điền cao su vì không có tiền cưới vợ. Lão Hạc sau trận ốm thập tử nhất sinh thì mất hết sức lao động.',
        question: {
          prompt: 'Tình thế ngặt nghèo trực tiếp nào đã đẩy Lão Hạc đến quyết định phải bán con chó Vàng?',
          options: [
            'Lão hết tiền, không nuôi nổi bản thân và sợ tiêu lạm vào số tiền để dành cho con',
            'Lão không còn yêu quý con chó nữa',
            'Lão bị hàng xóm ép buộc phải bán',
            'Lão muốn lấy tiền để đi tìm con trai'
          ],
          correctAnswer: 'Lão hết tiền, không nuôi nổi bản thân và sợ tiêu lạm vào số tiền để dành cho con',
          hints: [
            'Nhớ lại sự tích cóp của Lão Hạc',
            'Lão nuôi chó Vàng tốn tiền gạo',
            'Tiền vườn và hoa lợi lão muốn giữ trọn vẹn cho con',
            'Đáp án là Lão hết tiền và sợ tiêu vào tiền của con'
          ],
          explanation: 'Chính xác! Lão Hạc thà nhịn đói chứ nhất quyết không chịu tiêu phạm vào mảnh vườn và số tiền dành dụm cho người con trai.'
        }
      },
      {
        id: 'lit-m-3',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Dẫn chứng nghệ thuật: Miêu tả ngoại hình bộc lộ nội tâm',
        badge: 'Phân tích chi tiết',
        content: 'Nam Cao miêu tả gương mặt Lão Hạc khi kể chuyện bán chó: “Mặt lão co rúm lại... những vết nhăn xô lại... miệng móm mém mếu máo như con nít... hu hu khóc”.',
        question: {
          prompt: 'Chi tiết ngoại hình trên thể hiện trạng thái cảm xúc gì sâu sắc nhất của Lão Hạc?',
          options: [
            'Cơn dằn vặt, ân hận tột cùng và nỗi đau đớn vì thấy mình là kẻ lừa dối',
            'Sự tức giận đối với người mua chó',
            'Nỗi sợ hãi cái chết đang cận kề',
            'Sự tiếc nuối số tiền bán chó quá rẻ'
          ],
          correctAnswer: 'Cơn dằn vặt, ân hận tột cùng và nỗi đau đớn vì thấy mình là kẻ lừa dối',
          hints: [
            'Lão đau đớn vì "đã đánh lừa một con chó"',
            'Nội tâm lão tan nát vì sự phản bội niềm tin',
            'Đáp án là Cơn dằn vặt, ân hận tột cùng'
          ],
          explanation: 'Rất sâu sắc! Tiếng khóc của Lão Hạc là tiếng khóc xé lòng của một tâm hồn thuần khiết, giàu lòng trắc ẩn bị hoàn cảnh bức bách.'
        }
      },
      {
        id: 'lit-m-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'ordering',
        title: 'Luyện tập có hướng dẫn: Chuỗi diễn biến tâm lý & hành động',
        badge: 'Bóc tách tâm lý',
        content: 'Hãy sắp xếp trình tự mạch suy nghĩ và quyết định của Lão Hạc dẫn tới cái kết:',
        question: {
          prompt: 'Sắp xếp diễn biến tâm lý Lão Hạc theo đúng trình tự câu chuyện:',
          items: [
            { id: 'lh-1', text: '1. Đau đớn dằn vặt sau khi bán Cậu Vàng cho đồ tể', correctOrder: 1 },
            { id: 'lh-2', text: '2. Sang nhà gửi gắm mảnh vườn và ba mươi đồng bạc cho Ông Giáo', correctOrder: 2 },
            { id: 'lh-3', text: '3. Từ chối mọi sự giúp đỡ của Ông Giáo, ăn củ khoai củ chuối cầm hơi', correctOrder: 3 },
            { id: 'lh-4', text: '4. Xin bả chó của Binh Tư để tự kết liễu đời mình trong đau đớn dữ dội', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Bán chó -> Gửi vườn cho Ông Giáo -> Từ chối giúp đỡ -> Ăn bả chó'],
          explanation: 'Chính xác! Từng bước đi của Lão Hạc được tính toán tỉ mỉ với một lòng tự trọng kiên định đến đau lòng.'
        }
      },
      {
        id: 'lit-m-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: Động cơ tự sát bằng bả chó',
        badge: 'Cảm thụ chiều sâu',
        content: 'Tại sao Lão Hạc lại chọn cái chết dữ dội, quằn quại bằng chính bả chó thay vì sống nhờ vào sự cưu mang của hàng xóm láng giềng?',
        question: {
          prompt: 'Ý nghĩa biểu tượng sâu xa nhất của cái chết Lão Hạc là gì?',
          options: [
            'Bảo toàn trọn vẹn gia sản cho con trai và giữ gìn nhân phẩm trong sạch, không làm phiền lụy ai',
            'Lão Hạc bị mất trí sau khi bán mất con chó',
            'Lão muốn trả thù xã hội bất công',
            'Lão không chịu được sự cô đơn khi về già'
          ],
          correctAnswer: 'Bảo toàn trọn vẹn gia sản cho con trai và giữ gìn nhân phẩm trong sạch, không làm phiền lụy ai',
          hints: [
            'Lão thà chết chứ không tiêu vào tiền vườn của con',
            'Lão chết để tự trừng phạt tội "đánh lừa con chó"',
            'Giữ gìn nhân phẩm của người nông dân nghèo lương thiện'
          ],
          explanation: 'Tuyệt vời! Cái chết của Lão Hạc vừa là đức hy sinh cao cả của người cha, vừa là minh chứng cho nhân phẩm trong sạch sáng ngời của người nông dân.'
        }
      },
      {
        id: 'lit-m-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'matching',
        title: 'Ứng dụng: Đối chiếu động cơ nhân vật Chí Phèo & Lão Hạc',
        badge: 'So sánh văn học',
        content: 'Cùng là người nông dân bần cùng hóa trong sáng tác của Nam Cao, nhưng lựa chọn của họ mang sắc thái đối lập:',
        question: {
          prompt: 'Ghép nhân vật với hành động và động cơ cốt lõi tương ứng:',
          pairs: [
            { left: 'Lão Hạc', right: 'Chủ động chọn cái chết để bảo vệ nhân phẩm và tình phụ tử' },
            { left: 'Chí Phèo', right: 'Đòi lại lương tri "Ai cho tao lương thiện?" bằng cái chết bi thảm' },
            { left: 'Bá Kiến', right: 'Dùng thủ đoạn nham hiểm "dùng đầu bò trị đầu bò" để cai trị' },
            { left: 'Thị Nở', right: 'Bát cháo hành đánh thức phần người bị vùi lấp' }
          ],
          correctAnswer: 'matched',
          hints: ['Lão Hạc chết bảo vệ nhân phẩm', 'Chí Phèo đòi làm người lương thiện', 'Bá Kiến là kẻ bóc lột', 'Thị Nở trao tình thương'],
          explanation: 'Chính xác! Nam Cao luôn đào sâu vào bi kịch nhân phẩm và khát vọng làm người của những số phận cùng khổ.'
        }
      },
      {
        id: 'lit-m-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng & Khắc sâu nhận định',
        badge: 'Củng cố',
        content: 'Hoàn thiện nhận định về ngòi bút nhân đạo của Nam Cao:',
        question: {
          prompt: 'Điền từ còn thiếu vào nhận định:',
          blankSentence: 'Đằng sau bức tranh hiện thực nghiệt ngã, Nam Cao luôn phát hiện và nâng niu [[answer]] cao đẹp của người nông dân nghèo.',
          optionsBank: ['nhân phẩm', 'sự giàu có', 'tài năng', 'tham vọng'],
          correctAnswer: 'nhân phẩm',
          hints: ['Đó là lòng tự trọng, lương tri, tình thương', 'Từ cần điền là "nhân phẩm"', 'Đáp án là nhân phẩm'],
          explanation: 'Rất chuẩn! Chủ nghĩa nhân đạo của Nam Cao thể hiện sâu sắc ở niềm tin bất diệt vào nhân phẩm con người.'
        }
      },
      {
        id: 'lit-m-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững phân tích Động cơ nhân vật',
        badge: 'Hoàn thành',
        content: 'Bạn đã hoàn thành xuất sắc bài học:\n• Nắm vững kỹ năng bóc tách động cơ từ hoàn cảnh, hành vi và chi tiết ngoại hình.\n• Thấu cảm sâu sắc nỗi đau và vẻ đẹp đức hy sinh của nhân vật Lão Hạc.\n• Tự tin phân tích chiều sâu tâm lý nhân vật trong các tác phẩm văn học hiện thực.',
        visualType: 'literature'
      }
    ]
  },

  // 2. THEME: LẶNG LẼ SA PA
  'lit-theme': {
    lessonId: 'lit-theme',
    subject: 'Ngữ văn',
    themeId: 'lit-theme',
    title: 'Chủ đề & Tư tưởng: Vẻ đẹp của những cống hiến thầm lặng trong Lặng lẽ Sa Pa',
    objective: 'Khám phá chủ đề ngợi ca những con người lao động vô danh đang âm thầm cống hiến tuổi trẻ cho Tổ quốc',
    estimatedMinutes: 12,
    tags: ['Chủ đề', 'Tư tưởng', 'Nguyễn Thành Long', 'Lặng lẽ Sa Pa', 'Cống hiến'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Chủ đề là vấn đề trung tâm, thông điệp tư tưởng cốt lõi mà nhà văn muốn gửi gắm qua tác phẩm.',
      'Sa Pa không chỉ có cảnh sắc thơ mộng mà dưới cái "lặng lẽ" ấy là nhịp sống lao động sôi nổi, đầy trách nhiệm.',
      'Anh thanh niên 26 tuổi trên đỉnh Yên Sơn 2600m là biểu tượng cho lý tưởng sống đẹp và lòng yêu nghề say đắm.'
    ],
    activities: [
      {
        id: 'lit-th-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Văn bản nguồn: Lời tâm sự của anh thanh niên về công việc',
        badge: 'Trích đoạn',
        content: '“...Hồi chưa vào nghề, những đêm bầu trời đen kịt, nhìn kĩ mới thấy một ngôi sao xa, cháu cũng nghĩ ngay ngôi sao kia lẻ loi một mình. Bây giờ làm nghề này chúng cháu là một đôi... Vả khi ta làm việc, ta với công việc là đôi, sao gọi là một mình được? Huống chi việc của cháu gắn liền với việc của bao anh em, đồng chí dưới kia. Công việc của cháu gian khổ thế đấy, chứ cất nó đi, cháu buồn đến chết mất.”',
        contextSnippet: 'Trích truyện ngắn "Lặng lẽ Sa Pa" - Nguyễn Thành Long (1970)',
        visualType: 'literature'
      },
      {
        id: 'lit-th-2',
        stage: 'learn',
        type: 'context',
        interactionType: 'multipleChoice',
        title: 'Bối cảnh ra đời & Nhan đề giàu sức gợi',
        badge: 'Ý nghĩa nhan đề',
        content: 'Truyện ngắn ra đời năm 1970, trong giai đoạn miền Bắc vừa hăng say xây dựng chủ nghĩa xã hội vừa chi viện cho tiền tuyến miền Nam.',
        question: {
          prompt: 'Biện pháp nghệ thuật đảo ngữ trong nhan đề "Lặng lẽ Sa Pa" làm nổi bật tư tưởng gì?',
          options: [
            'Dưới vẻ đẹp tĩnh lặng, êm ả của thiên nhiên Sa Pa là sự cống hiến sôi nổi, âm thầm của những con người lao động',
            'Sa Pa là một vùng đất hoang vu, hẻo lánh không ai muốn đến',
            'Nhấn mạnh nỗi buồn tẻ, cô độc của vùng núi tuyết',
            'Miêu tả một chuyến đi du lịch nghỉ dưỡng bình yên'
          ],
          correctAnswer: 'Dưới vẻ đẹp tĩnh lặng, êm ả của thiên nhiên Sa Pa là sự cống hiến sôi nổi, âm thầm của những con người lao động',
          hints: ['Từ "Lặng lẽ" được đảo lên đầu', 'Đối lập giữa cái tĩnh lặng của phong cảnh và sự sôi nổi của lòng người', 'Tôn vinh sự cống hiến thầm lặng'],
          explanation: 'Chính xác! Nhan đề chất chứa tư tưởng ngợi ca những con người "lặng lẽ" sống đẹp và cống hiến cho đất nước.'
        }
      },
      {
        id: 'lit-th-3',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Quan niệm sống và niềm vui lao động',
        badge: 'Tư tưởng tác phẩm',
        content: 'Anh thanh niên một mình sống trên đỉnh núi Yên Sơn cao 2,600 mét, quanh năm suốt tháng làm việc đo gió, đo mưa, đo nắng lúc nửa đêm 1 giờ sáng trong cái rét căm căm.',
        question: {
          prompt: 'Điều gì đã giúp anh thanh niên chiến thắng nỗi cô đơn và sự khắc nghiệt của thời tiết?',
          options: [
            'Lòng yêu nghề say mê, ý thức rõ ý nghĩa công việc và tinh thần trách nhiệm với tập thể',
            'Mức lương rất cao do cơ quan chi trả',
            'Anh không thích tiếp xúc với xã hội bên ngoài',
            'Anh bắt buộc phải làm theo mệnh lệnh'
          ],
          correctAnswer: 'Lòng yêu nghề say mê, ý thức rõ ý nghĩa công việc và tinh thần trách nhiệm với tập thể',
          hints: ['Anh xem công việc là bạn: "Ta với công việc là đôi"', 'Anh biết bản báo thời tiết của mình giúp bắn rơi máy bay địch', 'Lòng yêu nước và say mê khoa học'],
          explanation: 'Rất đúng! Quan niệm sống đúng đắn và tình yêu công việc đã biến nỗi gian khổ thành niềm tự hào lớn lao.'
        }
      },
      {
        id: 'lit-th-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'matching',
        title: 'Luyện tập có hướng dẫn: Vẻ đẹp của những nhân vật trong truyện',
        badge: 'Hệ thống nhân vật',
        content: 'Không chỉ có anh thanh niên, bức tranh Sa Pa còn lung linh bởi nhiều nhân vật đáng quý khác:',
        question: {
          prompt: 'Ghép nhân vật với biểu hiện của lối sống đẹp trong tác phẩm:',
          pairs: [
            { left: 'Anh thanh niên', right: 'Cởi mở, hiếu khách, yêu sách, khiêm tốn từ chối vẽ mình' },
            { left: 'Ông họa sĩ già', right: 'Xúc động, khát khao ghi lại khoảnh khắc cao đẹp bằng hội họa' },
            { left: 'Cô kỹ sư nông nghiệp', right: 'Dũng cảm rời Hà Nội lên Tây Bắc cống hiến tuổi xuân' },
            { left: 'Bác lái xe', right: 'Chiếc cầu nối ấm áp thân tình giữa Sa Pa và đồng bằng' }
          ],
          correctAnswer: 'matched',
          hints: ['Anh thanh niên hiếu khách', 'Họa sĩ muốn sáng tạo nghệ thuật', 'Cô kỹ sư trẻ đầy nhiệt huyết', 'Bác lái xe gắn kết mọi người'],
          explanation: 'Tuyệt vời! Mỗi nhân vật là một nét vẽ tô điểm cho bức tranh chủ đề cống hiến của tác phẩm.'
        }
      },
      {
        id: 'lit-th-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: Đánh giá tư tưởng tác phẩm',
        badge: 'Đúc kết tư tưởng',
        content: 'Khi ông họa sĩ muốn vẽ chân dung anh thanh niên, anh đã nhiệt tình giới thiệu ông giáo sư vẽ bản đồ sét và bác kỹ sư nghiên cứu củ su hào ở Sa Pa.',
        question: {
          prompt: 'Chi tiết anh thanh niên từ chối để được vẽ nói lên phẩm chất gì tiêu biểu nhất?',
          options: [
            'Đức tính khiêm tốn chân thành và lòng trân trọng những người cống hiến xung quanh mình',
            'Anh sợ hình ảnh của mình không đẹp trên tranh',
            'Anh không tin vào tài năng của ông họa sĩ',
            'Anh quá bận rộn không có thời gian ngồi làm mẫu'
          ],
          correctAnswer: 'Đức tính khiêm tốn chân thành và lòng trân trọng những người cống hiến xung quanh mình',
          hints: ['Anh thấy công việc của mình còn nhỏ bé so với người khác', 'Tâm hồn trong sáng, khiêm nhường'],
          explanation: 'Chính xác! Lòng khiêm tốn càng làm cho vẻ đẹp tâm hồn của anh thanh niên thêm ngời sáng.'
        }
      },
      {
        id: 'lit-th-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Liên hệ chủ đề với bài thơ "Đồng Chí" (Chính Hữu)',
        badge: 'Mở rộng chủ đề',
        content: 'Nếu "Lặng lẽ Sa Pa" ca ngợi vẻ đẹp người lao động thầm lặng, thì bài thơ "Đồng Chí" ngợi ca vẻ đẹp bình dị của người lính nông dân trong kháng chiến.',
        question: {
          prompt: 'Điểm tương đồng về vẻ đẹp con người Việt Nam giữa hai tác phẩm là gì?',
          options: [
            'Tinh thần vượt lên mọi gian khổ, sống giản dị và tha thiết yêu quê hương, đất nước',
            'Cùng miêu tả cảnh đẹp thiên nhiên Sa Pa',
            'Đều kể về cuộc sống của các nhà khoa học',
            'Cùng nói về nỗi cô đơn của tuổi trẻ'
          ],
          correctAnswer: 'Tinh thần vượt lên mọi gian khổ, sống giản dị và tha thiết yêu quê hương, đất nước',
          hints: ['Người lính "áo anh rách vai", anh thanh niên "ở một mình trên đỉnh núi"', 'Cả hai đều có lý tưởng sống cao đẹp'],
          explanation: 'Xuất sắc! Đó chính là phẩm chất cao đẹp của con người Việt Nam trong mọi giai đoạn lịch sử.'
        }
      },
      {
        id: 'lit-th-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Khái niệm Chủ đề',
        badge: 'Củng cố',
        content: 'Hoàn thiện định nghĩa về Chủ đề tác phẩm văn học:',
        question: {
          prompt: 'Điền từ chính xác:',
          blankSentence: 'Chủ đề là vấn đề bản chất của đời sống được nhà văn nhận thức, lựa chọn và thể hiện qua toàn bộ [[answer]] của tác phẩm.',
          optionsBank: ['hình tượng nghệ thuật', 'bản nháp', 'từ điển', 'chú thích'],
          correctAnswer: 'hình tượng nghệ thuật',
          hints: ['Chủ đề toát lên từ hình tượng nhân vật, cốt truyện', 'Từ cần điền là "hình tượng nghệ thuật"', 'Đáp án là hình tượng nghệ thuật'],
          explanation: 'Rất chuẩn! Chủ đề được truyền tải sống động qua hệ thống hình tượng nghệ thuật.'
        }
      },
      {
        id: 'lit-th-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Làm chủ phân tích Chủ đề & Tư tưởng',
        badge: 'Hoàn thành',
        content: 'Bạn đã hoàn thành bài học Chủ đề:\n• Thấu hiểu sâu sắc thông điệp ngợi ca cống hiến trong Lặng lẽ Sa Pa.\n• Nắm vững phương pháp phân tích chủ đề qua nhan đề, nhân vật và chi tiết nghệ thuật.\n• Biết cách liên hệ, so sánh chủ đề giữa các tác phẩm văn học cách mạng.',
        visualType: 'literature'
      }
    ]
  },

  // 3. CONTEXT: TẮT ĐÈN & VỢ NHẶT
  'lit-tatden': {
    lessonId: 'lit-tatden',
    subject: 'Ngữ văn',
    themeId: 'lit-context',
    title: 'Bối cảnh lịch sử & Văn hóa: Cơn bão sưu thuế ngột ngạt trong Tắt Đèn',
    objective: 'Phân tích sức ép tàn bạo của chính sách sưu thuế thực dân và phản kháng của chị Dậu qua trích đoạn "Tức nước vỡ bờ"',
    estimatedMinutes: 12,
    tags: ['Bối cảnh', 'Hiện thực', 'Ngô Tất Tố', 'Tắt Đèn', 'Chị Dậu'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Bối cảnh lịch sử là cái nôi hình thành nên số phận nhân vật và tính chân thực của tác phẩm hiện thực.',
      'Thuế thân vô nhân đạo (bắt đóng thuế cho cả người chết) là ngọn nguồn bi kịch gia đình chị Dậu.',
      'Quy luật hiện thực: "Có áp bức tất có đấu tranh" - sự vùng lên của chị Dậu là tất yếu khi bị dồn đến bước đường cùng.'
    ],
    activities: [
      {
        id: 'lit-c-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Văn bản nguồn: Màn đối đầu nảy lửa trong "Tức nước vỡ bờ"',
        badge: 'Trích đoạn',
        content: '“...Cai lệ tát vào mặt chị một cái đánh bốp, rồi hắn cứ nhảy vào cạnh anh Dậu.\nChị Dậu nghiến hai hàm răng:\n- Mày trói ngay chồng bà đi, bà cho mày xem!\nRồi ngoắt một cái, chị nắm lấy cổ áo hắn, ấn dúi ra cửa. Sức lẻo khoẻo của anh chàng nghiện chạy không kịp với sức xô đẩy của người đàn bà lực điền, hắn ngã chỏng quẻo trên mặt đất, miệng vẫn nhảm nhảm thét trói vợ chồng kẻ thiếu thuế...”',
        contextSnippet: 'Trích tiểu thuyết "Tắt Đèn" - Ngô Tất Tố (1939)',
        visualType: 'literature'
      },
      {
        id: 'lit-c-2',
        stage: 'learn',
        type: 'context',
        interactionType: 'multipleChoice',
        title: 'Bối cảnh: Sự tàn bạo của mùa sưu thuế phong kiến',
        badge: 'Hiện thực lịch sử',
        content: 'Trong xã hội thực dân nửa phong kiến đầu thế kỷ 20, chính quyền tay sai áp đặt thứ thuế thân vô lý lên từng đầu đàn ông từ 18 đến 60 tuổi. Thậm chí người em trai anh Dậu là chú Hợi đã chết từ năm ngoái cũng bị bắt nộp sưu!',
        question: {
          prompt: 'Vì sao gia đình chị Dậu bán hết chó, khoai và đứa con gái đầu lòng (cái Tí) mà vẫn chưa thoát nạn sưu thuế?',
          options: [
            'Vì bọn hào lý làng Đông Xá ép anh Dậu phải đóng thêm cả một suất sưu cho người em trai đã chết',
            'Vì chị Dậu bị trộm mất tiền bán con',
            'Vì số tiền bán cái Tí quá ít không đủ đóng 1 suất sưu',
            'Vì anh Dậu tiêu hết tiền vào việc chữa bệnh'
          ],
          correctAnswer: 'Vì bọn hào lý làng Đông Xá ép anh Dậu phải đóng thêm cả một suất sưu cho người em trai đã chết',
          hints: ['Suất sưu của người đã chết (chú Hợi)', 'Sự phi lý và tàn bạo cùng cực của chế độ thực dân', 'Đáp án là đóng thêm suất sưu người chết'],
          explanation: 'Chính xác! Đóng sưu cho người đã khuất là chi tiết hiện thực tố cáo sự tàn bạo vô nhân tính của chính quyền đương thời.'
        }
      },
      {
        id: 'lit-c-3',
        stage: 'learn',
        type: 'concept',
        interactionType: 'ordering',
        title: 'Sự thay đổi ngôn ngữ xưng hô: Mức độ phản kháng tăng dần',
        badge: 'Nghệ thuật ngôn từ',
        content: 'Quan sát sự biến chuyển trong thái độ và lời nói của chị Dậu trước tên Cai lệ hung hãn:',
        question: {
          prompt: 'Sắp xếp đúng trình tự biến chuyển ngôn ngữ xưng hô của chị Dậu:',
          items: [
            { id: 'cd-1', text: '1. Nhẫn nhịn van xin: "Cháu van ông, nhà cháu vừa mới tỉnh..." (xưng cháu - gọi ông)', correctOrder: 1 },
            { id: 'cd-2', text: '2. Đấu lý ngang hàng: "Chồng tôi đau ốm, ông không được phép hành hạ!" (xưng tôi - gọi ông)', correctOrder: 2 },
            { id: 'cd-3', text: '3. Phẫn nộ vùng lên: "Mày trói ngay chồng bà đi, bà cho mày xem!" (xưng bà - gọi mày)', correctOrder: 3 }
          ],
          correctAnswer: 'ordered',
          hints: ['Từ van xin (cháu - ông) đến ngang hàng (tôi - ông) đến đè bẹp đối thủ (bà - mày)'],
          explanation: 'Rất chính xác! Ngôn ngữ phản ánh sự chuyển hóa tâm lý từ chịu đựng sang phản kháng quật cường khi bị dồn đến đường cùng.'
        }
      },
      {
        id: 'lit-c-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'multipleChoice',
        title: 'Luyện tập có hướng dẫn: Quy luật "Tức nước vỡ bờ"',
        badge: 'Ý nghĩa triết lý',
        content: 'Hành động quật ngã tên Cai lệ và Người nhà lý trưởng của chị Dậu minh chứng cho chân lý đời sống nào?',
        question: {
          prompt: 'Tư tưởng nổi bật toát lên từ màn phản kháng của chị Dậu là gì?',
          options: [
            'Con người lương thiện khi bị áp bức bóc lột đến tận cùng sẽ dũng cảm đứng lên tự vệ và đấu tranh',
            'Chị Dậu muốn chứng minh mình có sức khỏe hơn người',
            'Chị Dậu hành động bộc phát thiếu suy nghĩ',
            'Xã hội phong kiến luôn dễ dàng bị đánh bại'
          ],
          correctAnswer: 'Con người lương thiện khi bị áp bức bóc lột đến tận cùng sẽ dũng cảm đứng lên tự vệ và đấu tranh',
          hints: ['Nhan đề đoạn trích là "Tức nước vỡ bờ"', 'Quy luật có áp bức có đấu tranh'],
          explanation: 'Chính xác! Ngô Tất Tố đã dự báo được sức mạnh phản kháng tiềm tàng của giai cấp nông dân nghèo.'
        }
      },
      {
        id: 'lit-c-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'matching',
        title: 'Thực hành độc lập: So sánh bối cảnh Tắt Đèn và Vợ Nhặt',
        badge: 'So sánh lịch sử',
        content: 'Hai tác phẩm khắc họa hai bối cảnh lịch sử bi tráng của dân tộc:',
        question: {
          prompt: 'Ghép tác phẩm với bối cảnh xã hội đặc trưng tương ứng:',
          pairs: [
            { left: 'Tắt Đèn (Ngô Tất Tố)', right: 'Mùa sưu thuế ngột ngạt làng quê Bắc Bộ những năm 1930' },
            { left: 'Vợ Nhặt (Kim Lân)', right: 'Nạn đói khủng khiếp năm Ất Dậu 1945 cướp đi hơn 2 triệu sinh mạng' },
            { left: 'Chí Phèo (Nam Cao)', right: 'Nông thôn bị bần cùng hóa, tha hóa nhân hình nhân tính' },
            { left: 'Lão Hạc (Nam Cao)', right: 'Người già neo đơn bất lực trước nghèo đói và bế tắc thời cuộc' }
          ],
          correctAnswer: 'matched',
          hints: ['Tắt Đèn là mùa sưu', 'Vợ Nhặt là nạn đói 1945', 'Chí Phèo là tha hóa', 'Lão Hạc là neo đơn nghèo túng'],
          explanation: 'Xuất sắc! Hiểu rõ bối cảnh lịch sử giúp ta thấu suốt giá trị hiện thực và nhân đạo của tác phẩm.'
        }
      },
      {
        id: 'lit-c-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Hình ảnh cái kết "Tối đen như cái tiền đồ của chị"',
        badge: 'Biểu tượng nghệ thuật',
        content: 'Kết thúc tiểu thuyết Tắt Đèn, chị Dậu vùng chạy ra ngoài trời đêm giữa lúc “trời tối đen như mực và như cái tiền đồ của chị”.',
        question: {
          prompt: 'Chi tiết kết thúc này thể hiện điều gì về số phận người nông dân lúc bấy giờ?',
          options: [
            'Bế tắc, chưa tìm thấy con đường giải phóng giai cấp khi chưa có ánh sáng cách mạng soi đường',
            'Chị Dậu sẽ tìm được một công việc tốt hơn ở thành phố',
            'Tác giả muốn kết thúc câu chuyện để người đọc tự suy đoán',
            'Khẳng định người nông dân luôn cam chịu số phận'
          ],
          correctAnswer: 'Bế tắc, chưa tìm thấy con đường giải phóng giai cấp khi chưa có ánh sáng cách mạng soi đường',
          hints: ['Hình tượng "trời tối đen như cái tiền đồ"', 'Họ có tinh thần phản kháng nhưng còn mang tính tự phát, bế tắc'],
          explanation: 'Chính xác! Đó là giới hạn lịch sử của văn học hiện thực phê phán 1930-1945 trước khi cách mạng bùng nổ.'
        }
      },
      {
        id: 'lit-c-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Vai trò của Bối cảnh',
        badge: 'Củng cố',
        content: 'Điền từ còn thiếu vào nhận định văn học:',
        question: {
          prompt: 'Hoàn thiện nhận định:',
          blankSentence: 'Bối cảnh lịch sử - xã hội là cơ sở hiện thực quy định tính cách, số phận và [[answer]] của nhân vật trong tác phẩm.',
          optionsBank: ['hành động', 'ngoại hình ngẫu nhiên', 'tên gọi', 'quần áo'],
          correctAnswer: 'hành động',
          hints: ['Hoàn cảnh tạo nên hành vi và lựa chọn của nhân vật', 'Từ cần điền là "hành động"', 'Đáp án là hành động'],
          explanation: 'Rất chuẩn! Hoàn cảnh điển hình tạo nên tính cách và hành động điển hình.'
        }
      },
      {
        id: 'lit-c-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Nắm vững phân tích Bối cảnh lịch sử',
        badge: 'Hoàn thành',
        content: 'Bạn đã hoàn thành bài học:\n• Hiểu sâu sắc bối cảnh sưu thuế phong kiến tàn bạo trong Tắt Đèn.\n• Phân tích sự chuyển biến tâm lý và ngôn từ của chị Dậu.\n• Nhận thức được mối liên hệ hữu cơ giữa hoàn cảnh lịch sử và số phận con người.',
        visualType: 'literature'
      }
    ]
  },

  // 4. NARRATIVE PERSPECTIVE: CHIẾC THUYỀN NGOÀI XA
  'lit-thuyen': {
    lessonId: 'lit-thuyen',
    subject: 'Ngữ văn',
    themeId: 'lit-perspective',
    title: 'Ngôi kể & Điểm nhìn nghệ thuật trong Chiếc Thuyền Ngoài Xa',
    objective: 'Bóc tách khoảng cách giữa cái đẹp lãng mạn từ xa và hiện thực trần trụi cận cảnh qua điểm nhìn của nghệ sĩ Phùng',
    estimatedMinutes: 12,
    tags: ['Ngôi kể', 'Điểm nhìn', 'Nguyễn Minh Châu', 'Chiếc Thuyền Ngoài Xa', 'Nghệ thuật'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Điểm nhìn nghệ thuật là vị trí, góc độ mà người kể chuyện quan sát, cảm nhận và tái hiện hiện thực.',
      'Hai phát hiện của nghệ sĩ Phùng: Bức tranh thiên nhiên toàn bích từ xa đối lập với cảnh bạo lực gia đình trần trụi khi thuyền cập bờ.',
      'Bài học nghệ thuật: Người nghệ sĩ không thể nhìn đời đơn giản, xuôi chiều mà phải đào sâu vào số phận con người.'
    ],
    activities: [
      {
        id: 'lit-nv-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Văn bản nguồn: Phát hiện thứ nhất - Bức tranh toàn bích từ xa',
        badge: 'Phát hiện 1',
        content: '“Mũi thuyền in một nét mơ hồ lòe nhòe vào bầu sương mù màu trắng sữa có pha đôi chút màu hồng hồng do ánh mặt trời chiếu vào. Vài bóng người lớn lẫn trẻ con ngồi im phăng phắc như tượng... Toàn bộ khung cảnh từ đường nét đến ánh sáng đều hài hòa và đẹp, một vẻ đẹp thực đơn giản và toàn bích khiến đứng trước nó tôi trở nên bối rối, trong trái tim như có cái gì bóp thắt vào...”',
        contextSnippet: 'Trích truyện ngắn "Chiếc Thuyền Ngoài Xa" - Nguyễn Minh Châu (1983)',
        visualType: 'literature'
      },
      {
        id: 'lit-nv-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Phát hiện thứ hai: Hiện thực trần trụi khi thuyền cập bờ',
        badge: 'Điểm nhìn thay đổi',
        content: 'Khi chiếc thuyền tiến vào gần bờ, từ điểm nhìn cận cảnh, nghệ sĩ Phùng bàng hoàng chứng kiến cảnh tượng người chồng vũ phu rút thắt lưng da quật tới tấp vào lưng người đàn bà hàng chài, đứa con trai (thằng Phác) lao vào giật thắt lưng đánh lại cha để bảo vệ mẹ.',
        question: {
          prompt: 'Sự tương phản gay gắt giữa hai phát hiện của Phùng mang ý nghĩa gì?',
          options: [
            'Khoảng cách giữa vẻ đẹp lãng mạn thuần túy của nghệ thuật và hiện thực cuộc sống đầy nghịch lý, khổ đau',
            'Phùng chụp ảnh chưa đủ khéo léo',
            'Cảnh biển buổi sáng không còn đẹp nữa',
            'Nhiếp ảnh gia muốn bỏ nghề'
          ],
          correctAnswer: 'Khoảng cách giữa vẻ đẹp lãng mạn thuần túy của nghệ thuật và hiện thực cuộc sống đầy nghịch lý, khổ đau',
          hints: ['Từ xa thì tuyệt mỹ ("toàn bích")', 'Lại gần thì bi kịch ("nghịch lý")', 'Nghệ thuật cần gắn liền với cuộc đời'],
          explanation: 'Rất sâu sắc! Nghệ thuật nếu chỉ nhìn từ xa sẽ dễ rơi vào ảo tưởng, phải nhìn gần mới thấu rõ nỗi đau con người.'
        }
      },
      {
        id: 'lit-nv-3',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Lời giãi bày của người đàn bà ở tòa án huyện',
        badge: 'Chiều sâu nhân vật',
        content: 'Tại tòa án huyện, Chánh án Đẩu và Phùng khuyên người đàn bà ly hôn để thoát khỏi đòn roi. Nhưng người đàn bà van xin: “Con lạy quý tòa... quý tòa bắt tội con cũng được, phạt tù con cũng được, đừng bắt con bỏ nó...”.',
        question: {
          prompt: 'Lý do cốt lõi nào khiến người đàn bà hàng chài kiên quyết không bỏ người chồng vũ phu?',
          options: [
            'Trên chiếc thuyền giữa biển khơi cần có người đàn ông chèo chống lúc phong ba và nuôi đàn con đông đúc',
            'Bà sợ bị dân làng chê cười',
            'Bà vẫn còn yêu người chồng rất nhiều',
            'Bà không có nơi nào khác để đi'
          ],
          correctAnswer: 'Trên chiếc thuyền giữa biển khơi cần có người đàn ông chèo chống lúc phong ba và nuôi đàn con đông đúc',
          hints: ['Chiếc thuyền giữa biển cần bàn tay đàn ông kéo lưới, chống chọi bão gió', 'Tình thương con vô bờ bến của người mẹ'],
          explanation: 'Chính xác! Đằng sau sự cam chịu là tình mẫu tử bao la và sự am hiểu sâu sắc quy luật sinh tồn trên biển.'
        }
      },
      {
        id: 'lit-nv-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'matching',
        title: 'Luyện tập có hướng dẫn: Sự vỡ lẽ của các nhân vật',
        badge: 'Chuyển hóa nhận thức',
        content: 'Câu chuyện tại tòa án đã làm thay đổi điểm nhìn và nhận thức của Phùng và Đẩu:',
        question: {
          prompt: 'Ghép nhân vật với sự vỡ lẽ trong nhận thức:',
          pairs: [
            { left: 'Chánh án Đẩu', right: 'Hiểu rằng lòng tốt và luật pháp sách vở chưa đủ nếu không gắn với thực tế' },
            { left: 'Nhiếp ảnh gia Phùng', right: 'Thấu hiểu rằng nghệ thuật đích thực phải đào sâu vào thân phận con người' },
            { left: 'Người đàn bà hàng chài', right: 'Thấu trải lẽ đời, chắt chiu những niềm vui nhỏ nhoi vì đàn con' },
            { left: 'Bức ảnh được chọn', right: 'Mỗi khi ngắm kĩ vẫn hiện lên màu hồng ánh sương và người đàn bà lam lũ' }
          ],
          correctAnswer: 'matched',
          hints: ['Đẩu vỡ lẽ về luật pháp sách vở', 'Phùng vỡ lẽ về nghệ thuật gắn với đời', 'Bức ảnh luôn ẩn hiện hình bóng người mẹ'],
          explanation: 'Tuyệt vời! Cả hai người lính bước ra từ chiến tranh đã học được bài học sâu sắc về cuộc chiến mưu sinh thời bình.'
        }
      },
      {
        id: 'lit-nv-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: Điểm nhìn trần thuật ngôi thứ nhất (Nhân vật Phùng)',
        badge: 'Nghệ thuật trần thuật',
        content: 'Tác giả lựa chọn kể câu chuyện qua ngôi thứ nhất (“tôi” - nghệ sĩ Phùng), một người vừa là nhân chứng vừa trực tiếp trải nghiệm sự việc.',
        question: {
          prompt: 'Tác dụng nghệ thuật nổi bật nhất của ngôi kể thứ nhất trong tác phẩm là gì?',
          options: [
            'Tạo tính chân thực, khách quan và cho phép bộc lộ quá trình tự nhận thức, chiêm nghiệm sâu sắc của người kể',
            'Giúp tác giả không cần sáng tạo thêm các nhân vật phụ',
            'Làm cho câu chuyện trở nên hài hước, vui tươi',
            'Rút ngắn dung lượng của tác phẩm'
          ],
          correctAnswer: 'Tạo tính chân thực, khách quan và cho phép bộc lộ quá trình tự nhận thức, chiêm nghiệm sâu sắc của người kể',
          hints: ['Ngôi "tôi" đem lại sự chân thực và chiều sâu chiêm nghiệm'],
          explanation: 'Chính xác! Ngôi kể thứ nhất giúp hành trình tự nhận thức của Phùng trở thành thông điệp chung cho tất cả người đọc.'
        }
      },
      {
        id: 'lit-nv-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'multipleChoice',
        title: 'Ứng dụng: Hình ảnh ám ảnh ở cuối tác phẩm',
        badge: 'Chi tiết nghệ thuật',
        content: 'Mỗi lần nhìn vào bức ảnh đen trắng được treo ở các gia đình sành nghệ thuật, Phùng luôn thấy: “người đàn bà bước ra khỏi tấm ảnh, lưng áo ướt đẫm mồ hôi, bước những bước chậm rãi trên bãi cát...”.',
        question: {
          prompt: 'Hình ảnh này nhắc nhở người nghệ sĩ điều gì trong sáng tạo?',
          options: [
            'Không được quên đi những mảnh đời nhọc nhằn, khuất lấp đằng sau vẻ đẹp bề ngoài của tác phẩm',
            'Nên chụp ảnh màu thay vì chụp ảnh đen trắng',
            'Cần phải chụp thêm nhiều bức ảnh về gia đình hàng chài',
            'Người đàn bà đang đòi tiền nhuận ảnh'
          ],
          correctAnswer: 'Không được quên đi những mảnh đời nhọc nhằn, khuất lấp đằng sau vẻ đẹp bề ngoài của tác phẩm',
          hints: ['Hình bóng người đàn bà lam lũ luôn nhắc nhở về hiện thực đời sống'],
          explanation: 'Rất thấm thía! Đó là thiên chức cao cả của văn chương nghệ thuật: vì con người và hướng về con người.'
        }
      },
      {
        id: 'lit-nv-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Điểm nhìn nghệ thuật',
        badge: 'Củng cố',
        content: 'Hoàn thiện khái niệm về điểm nhìn nghệ thuật:',
        question: {
          prompt: 'Điền từ chính xác:',
          blankSentence: 'Sự thay đổi điểm nhìn từ xa đến [[answer]] đã giúp nghệ sĩ Phùng nhận ra sự phức tạp đa diện của cuộc đời.',
          optionsBank: ['gần (cận cảnh)', 'trên cao', 'trong bóng tối', 'sau lưng'],
          correctAnswer: 'gần (cận cảnh)',
          hints: ['Từ chiếc thuyền ngoài xa đến khi thuyền cập bến gần bờ', 'Từ cần điền là "gần (cận cảnh)"', 'Đáp án là gần (cận cảnh)'],
          explanation: 'Rất chuẩn! Thay đổi cự ly quan sát từ xa vào gần đã mở ra những phát hiện chấn động.'
        }
      },
      {
        id: 'lit-nv-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Làm chủ Điểm nhìn nghệ thuật',
        badge: 'Hoàn thành',
        content: 'Bạn đã làm chủ bài học Điểm nhìn:\n• Nắm vững mối tương phản giữa phát hiện lãng mạn từ xa và hiện thực cận cảnh.\n• Hiểu thấu tấm lòng người mẹ và bài học về cách nhìn đời đa chiều, không đơn giản.\n• Nhận diện tác dụng sâu sắc của ngôi kể thứ nhất trong tác phẩm tự sự.',
        visualType: 'literature'
      }
    ]
  },

  // 5. EVIDENCE & INTERPRETATION: XE KHÔNG KÍNH
  'lit-evidence': {
    lessonId: 'lit-evidence',
    subject: 'Ngữ văn',
    themeId: 'lit-evidence',
    title: 'Dẫn chứng & Phân tích văn bản: Bài thơ về tiểu đội xe không kính',
    objective: 'Rèn luyện kỹ năng trích dẫn thơ, phân tích từ ngữ hình tượng và làm sáng tỏ tinh thần lạc quan của người lính lái xe Trường Sơn',
    estimatedMinutes: 12,
    tags: ['Dẫn chứng', 'Phân tích', 'Phạm Tiến Duật', 'Xe không kính', 'Trường Sơn'],
    stages: ['learn', 'practice', 'apply', 'review'],
    takeaways: [
      'Dẫn chứng thơ phải được trích chính xác nguyên văn và đặt trong mối liên hệ với từ ngữ, hình ảnh đặc sắc.',
      'Hình ảnh những chiếc xe không kính trần trụi phản ánh sự khốc liệt của chiến tranh bom đạn.',
      'Tư thế hiên ngang "Ung dung buồng lái ta ngồi / Nhìn đất, nhìn trời, nhìn thẳng" và trái tim yêu nước là cội nguồn sức mạnh.'
    ],
    activities: [
      {
        id: 'lit-e-1',
        stage: 'learn',
        type: 'intro',
        interactionType: 'reading',
        title: 'Văn bản nguồn: Những khổ thơ đậm chất hiện thực và chất lính',
        badge: 'Trích đoạn thơ',
        content: '“Không có kính không phải vì xe không có kính\nBom giật, bom rung kính vỡ đi rồi\nUng dung buồng lái ta ngồi,\nNhìn đất, nhìn trời, nhìn thẳng.\n...\nKhông có kính, rồi xe không có đèn,\nKhông có mui xe, thùng xe có xước,\nXe vẫn chạy vì miền Nam phía trước:\nChỉ cần trong xe có một trái tim.”',
        contextSnippet: 'Trích "Bài thơ về tiểu đội xe không kính" - Phạm Tiến Duật (1969)',
        visualType: 'literature'
      },
      {
        id: 'lit-e-2',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Phân tích dẫn chứng: Giọng điệu ngang tàng & Từ phủ định',
        badge: 'Nghệ thuật ngôn từ',
        content: 'Câu mở đầu: “Không có kính không phải vì xe không có kính / Bom giật, bom rung kính vỡ đi rồi”. Phạm Tiến Duật sử dụng điệp từ phủ định “không có” kết hợp với cách giải thích đậm chất khẩu ngữ của người lính.',
        question: {
          prompt: 'Cách mở đầu bài thơ bằng lời giải thích tự nhiên như văn xuôi mang lại hiệu quả nghệ thuật gì?',
          options: [
            'Tạo giọng điệu ngang tàng, trẻ trung, biến cái bất thường của chiến tranh thành sự bình thản, chấp nhận thử thách',
            'Chứng minh tác giả không biết gieo vần thơ cổ điển',
            'Nhấn mạnh sự thiếu thốn vật chất của quân đội',
            'Miêu tả sự hoảng sợ trước bom đạn giặc Mỹ'
          ],
          correctAnswer: 'Tạo giọng điệu ngang tàng, trẻ trung, biến cái bất thường của chiến tranh thành sự bình thản, chấp nhận thử thách',
          hints: ['Giọng thơ hóm hỉnh, tếu táo của người lính trẻ', 'Thái độ bình thản trước gian nguy'],
          explanation: 'Chính xác! Chất văn xuôi và khẩu ngữ đã thổi luồng sinh khí mới mẻ, hiện đại vào thơ ca kháng chiến chống Mỹ.'
        }
      },
      {
        id: 'lit-e-3',
        stage: 'learn',
        type: 'concept',
        interactionType: 'multipleChoice',
        title: 'Phân tích hình ảnh: Tư thế "Ung dung buồng lái ta ngồi"',
        badge: 'Tư thế người lính',
        content: 'Hình ảnh người lính: “Ung dung buồng lái ta ngồi / Nhìn đất, nhìn trời, nhìn thẳng”. Đảo ngữ từ “Ung dung” lên đầu câu kết hợp với điệp từ “nhìn”.',
        question: {
          prompt: 'Cái "nhìn thẳng" của người chiến sĩ lái xe thể hiện điều gì sâu sắc nhất?',
          options: [
            'Cái nhìn dũng cảm, kiên định, không hề né tránh hiểm nguy trước mưa bom bão đạn',
            'Tập trung quan sát ổ gà trên đường',
            'Nhìn ngắm phong cảnh núi rừng Trường Sơn',
            'Tìm kiếm đồng đội đang đi phía trước'
          ],
          correctAnswer: 'Cái nhìn dũng cảm, kiên định, không hề né tránh hiểm nguy trước mưa bom bão đạn',
          hints: ['Nhìn thẳng vào con đường, vào mục tiêu giải phóng miền Nam', 'Tư thế hiên ngang làm chủ hoàn cảnh'],
          explanation: 'Rất chuẩn! Cái "nhìn thẳng" thể hiện bản lĩnh kiên cường, tư thế ung dung làm chủ con đường Trường Sơn.'
        }
      },
      {
        id: 'lit-e-4',
        stage: 'practice',
        type: 'guidedPractice',
        interactionType: 'ordering',
        title: 'Luyện tập có hướng dẫn: Cấu trúc một đoạn văn phân tích dẫn chứng',
        badge: 'Kỹ năng làm văn',
        content: 'Hãy sắp xếp các bước lập luận chuẩn mực khi phân tích một câu thơ dẫn chứng:',
        question: {
          prompt: 'Sắp xếp quy trình phân tích dẫn chứng thơ:',
          items: [
            { id: 'ev-1', text: '1. Nêu luận điểm chính (Ví dụ: Tinh thần lạc quan vượt lên gian khổ)', correctOrder: 1 },
            { id: 'ev-2', text: '2. Trích dẫn câu thơ chính xác nguyên văn (Đặt trong dấu ngoặc kép hoặc xuống dòng)', correctOrder: 2 },
            { id: 'ev-3', text: '3. Khai thác từ ngữ, biện pháp tu từ độc đáo (Ví dụ: Đảo ngữ "ung dung", điệp từ "nhìn")', correctOrder: 3 },
            { id: 'ev-4', text: '4. Khái quát ý nghĩa tư tưởng và cảm xúc của nhân vật trữ tình', correctOrder: 4 }
          ],
          correctAnswer: 'ordered',
          hints: ['Luận điểm -> Dẫn chứng thơ -> Phân tích nghệ thuật -> Ý nghĩa tư tưởng'],
          explanation: 'Xuất sắc! Đây là công thức vàng giúp bài văn nghị luận sắc bén và giàu sức thuyết phục.'
        }
      },
      {
        id: 'lit-e-5',
        stage: 'practice',
        type: 'independentPractice',
        interactionType: 'multipleChoice',
        title: 'Thực hành độc lập: Phân tích hình ảnh "Trái tim trong xe"',
        badge: 'Hình ảnh hoán dụ',
        content: 'Khổ cuối: “Không có kính, rồi xe không có đèn / Không có mui xe, thùng xe có xước / Xe vẫn chạy vì miền Nam phía trước / Chỉ cần trong xe có một trái tim.”',
        question: {
          prompt: 'Biện pháp hoán dụ "trái tim trong xe" mang ý nghĩa biểu tượng gì?',
          options: [
            'Lòng yêu nước nồng nàn, ý chí quyết tâm giải phóng miền Nam thống nhất đất nước của người chiến sĩ',
            'Động cơ xe chạy bằng năng lượng sinh học',
            'Trái tim ấm áp tình đồng chí đồng đội',
            'Sự bảo vệ của thần may mắn'
          ],
          correctAnswer: 'Lòng yêu nước nồng nàn, ý chí quyết tâm giải phóng miền Nam thống nhất đất nước của người chiến sĩ',
          hints: ['Trái tim là người lính lái xe, là lòng yêu nước', 'Chiếc xe thiếu thốn mọi phụ tùng nhưng có trái tim cầm lái'],
          explanation: 'Chính xác! Trái tim người lính là động cơ vĩ đại nhất, chiến thắng mọi vũ khí bom đạn bạo tàn của kẻ thù.'
        }
      },
      {
        id: 'lit-e-6',
        stage: 'apply',
        type: 'application',
        interactionType: 'matching',
        title: 'Ứng dụng: Đối chiếu với bài thơ "Đoàn thuyền đánh cá" (Huy Cận)',
        badge: 'So sánh thi phẩm',
        content: 'Cả hai bài thơ đều khắc họa hình ảnh con người làm chủ không gian và phương tiện:',
        question: {
          prompt: 'Ghép hình ảnh thơ với ý nghĩa biểu tượng tương ứng:',
          pairs: [
            { left: 'Xe không kính (Phạm Tiến Duật)', right: 'Chất hiện thực khốc liệt và tư thế hiên ngang nơi tuyến lửa' },
            { left: 'Thuyền đánh cá (Huy Cận)', right: 'Cảm hứng lãng mạn vũ trụ: "Thuyền ta lái gió với buồm trăng"' },
            { left: 'Tiếng cười "Ha ha" (Xe không kính)', right: 'Sự lạc quan, hóm hỉnh xua tan bụi đường và bom đạn' },
            { left: 'Câu hát căng buồm (Đoàn thuyền đánh cá)', right: 'Niềm vui lao động xây dựng cuộc sống mới của người dân biển' }
          ],
          correctAnswer: 'matched',
          hints: ['Xe không kính là tuyến lửa Trường Sơn', 'Đoàn thuyền đánh cá là biển khơi lãng mạn'],
          explanation: 'Tuyệt vời! Hai tác phẩm là hai khúc ca hào hùng của con người Việt Nam thời đại đánh Mỹ.'
        }
      },
      {
        id: 'lit-e-7',
        stage: 'review',
        type: 'recall',
        interactionType: 'fillBlank',
        title: 'Hồi tưởng: Kỹ năng dẫn chứng',
        badge: 'Củng cố',
        content: 'Hoàn thiện nguyên tắc phân tích văn bản:',
        question: {
          prompt: 'Điền từ chính xác:',
          blankSentence: 'Khi làm văn nghị luận, dẫn chứng phải luôn đi liền với [[answer]] từ ngữ nghệ thuật để làm sáng tỏ luận điểm.',
          optionsBank: ['phân tích & bình luận', 'chép lại nhiều lần', 'bỏ qua', 'suy đoán vô căn cứ'],
          correctAnswer: 'phân tích & bình luận',
          hints: ['Dẫn chứng không thể đứng một mình mà cần được mổ xẻ, bình luận', 'Từ cần điền là "phân tích & bình luận"', 'Đáp án là phân tích & bình luận'],
          explanation: 'Rất chuẩn! Dẫn chứng kết hợp phân tích sâu sắc mới tạo nên sức thuyết phục cho bài văn.'
        }
      },
      {
        id: 'lit-e-8',
        stage: 'review',
        type: 'recap',
        interactionType: 'reading',
        title: 'Tổng kết: Làm chủ Kỹ năng Dẫn chứng & Phân tích',
        badge: 'Hoàn thành',
        content: 'Bạn đã hoàn thành xuất sắc bài học:\n• Nắm vững kỹ năng trích dẫn và khai thác từ ngữ, hình ảnh thơ.\n• Thấu cảm tinh thần lạc quan, quả cảm của người lính lái xe Trường Sơn.\n• Tự tin áp dụng cấu trúc 4 bước phân tích dẫn chứng vào các bài viết nghị luận văn học.',
        visualType: 'literature'
      }
    ]
  }
};
