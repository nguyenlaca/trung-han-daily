/*
 * Nội dung TIẾNG TRUNG. Muốn thêm chủ đề: copy một khối { ... } trong "topics" rồi sửa.
 * w  = chữ Hán (trong "phrases" hãy cách các TỪ bằng dấu cách để làm bài sắp xếp câu; khi hiển thị dấu cách tự bị bỏ)
 * p  = pinyin  |  vi = nghĩa tiếng Việt
 * dialogue: s = người nói | reading.qs: a = vị trí đáp án đúng (bắt đầu từ 0)
 * grammar: ghi chú ngữ pháp ngắn (cho phép thẻ <b>)
 */
window.LANGS = window.LANGS || {};
window.LANGS.zh = {
  id: 'zh', name: 'Tiếng Trung', native: '中文', flag: '🇨🇳', tts: 'zh-CN', phon: 'Pinyin',
  basics: { icon: '🎵', name: 'Pinyin & 4 thanh điệu', sub: '拼音 · Bắt đầu từ đây' },
  topics: [
    {
      id: 'greetings', icon: '👋', name: 'Chào hỏi & Làm quen', sub: '问候',
      vocab: [
        { w: '你好', p: 'nǐ hǎo', vi: 'xin chào' },
        { w: '您好', p: 'nín hǎo', vi: 'xin chào (lịch sự)' },
        { w: '谢谢', p: 'xièxie', vi: 'cảm ơn' },
        { w: '不客气', p: 'bú kèqi', vi: 'không có gì' },
        { w: '对不起', p: 'duìbuqǐ', vi: 'xin lỗi' },
        { w: '没关系', p: 'méi guānxi', vi: 'không sao' },
        { w: '再见', p: 'zàijiàn', vi: 'tạm biệt' },
        { w: '我', p: 'wǒ', vi: 'tôi' },
        { w: '你', p: 'nǐ', vi: 'bạn' },
        { w: '是', p: 'shì', vi: 'là' },
        { w: '叫', p: 'jiào', vi: 'tên là, gọi là' },
        { w: '名字', p: 'míngzi', vi: 'tên' },
        { w: '认识', p: 'rènshi', vi: 'quen biết' },
        { w: '高兴', p: 'gāoxìng', vi: 'vui' },
        { w: '越南人', p: 'Yuènán rén', vi: 'người Việt Nam' },
        { w: '中国人', p: 'Zhōngguó rén', vi: 'người Trung Quốc' }
      ],
      phrases: [
        { w: '你 好 吗？', p: 'Nǐ hǎo ma?', vi: 'Bạn khỏe không?' },
        { w: '我 很 好，谢谢。', p: 'Wǒ hěn hǎo, xièxie.', vi: 'Tôi rất khỏe, cảm ơn.' },
        { w: '你 叫 什么 名字？', p: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?' },
        { w: '我 叫 小兰。', p: 'Wǒ jiào Xiǎo Lán.', vi: 'Tôi tên là Tiểu Lan.' },
        { w: '我 是 越南人。', p: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.' },
        { w: '认识 你 很 高兴。', p: 'Rènshi nǐ hěn gāoxìng.', vi: 'Rất vui được làm quen với bạn.' },
        { w: '明天 见！', p: 'Míngtiān jiàn!', vi: 'Hẹn gặp ngày mai!' }
      ],
      dialogue: [
        { s: '王明', w: '你好！我叫王明。你叫什么名字？', p: 'Nǐ hǎo! Wǒ jiào Wáng Míng. Nǐ jiào shénme míngzi?', vi: 'Xin chào! Tôi tên là Vương Minh. Bạn tên là gì?' },
        { s: '小兰', w: '你好！我叫小兰。', p: 'Nǐ hǎo! Wǒ jiào Xiǎo Lán.', vi: 'Xin chào! Tôi tên là Tiểu Lan.' },
        { s: '王明', w: '你是中国人吗？', p: 'Nǐ shì Zhōngguó rén ma?', vi: 'Bạn là người Trung Quốc à?' },
        { s: '小兰', w: '不是，我是越南人。', p: 'Bú shì, wǒ shì Yuènán rén.', vi: 'Không phải, tôi là người Việt Nam.' },
        { s: '王明', w: '认识你很高兴！', p: 'Rènshi nǐ hěn gāoxìng!', vi: 'Rất vui được làm quen với bạn!' },
        { s: '小兰', w: '我也很高兴。再见！', p: 'Wǒ yě hěn gāoxìng. Zàijiàn!', vi: 'Tôi cũng rất vui. Tạm biệt!' }
      ],
      reading: {
        title: '我的朋友 – Bạn của tôi',
        text: [
          { w: '我叫小兰，我是越南人。', p: 'Wǒ jiào Xiǎo Lán, wǒ shì Yuènán rén.', vi: 'Tôi tên là Tiểu Lan, tôi là người Việt Nam.' },
          { w: '我的朋友叫王明。', p: 'Wǒ de péngyou jiào Wáng Míng.', vi: 'Bạn của tôi tên là Vương Minh.' },
          { w: '他是中国人。', p: 'Tā shì Zhōngguó rén.', vi: 'Anh ấy là người Trung Quốc.' },
          { w: '认识他，我很高兴。', p: 'Rènshi tā, wǒ hěn gāoxìng.', vi: 'Quen được anh ấy, tôi rất vui.' }
        ],
        qs: [
          { q: 'Vương Minh là người nước nào?', o: ['Việt Nam', 'Trung Quốc', 'Hàn Quốc'], a: 1 },
          { q: 'Người viết bài này tên là gì?', o: ['Vương Minh', 'Tiểu Lý', 'Tiểu Lan'], a: 2 }
        ]
      },
      grammar: [
        '<b>是 (shì) = là</b>: 我<b>是</b>越南人 – Tôi <b>là</b> người Việt Nam.',
        '<b>吗 (ma)</b> đặt cuối câu → thành câu hỏi có/không: 你好<b>吗</b>？ – Bạn khỏe <b>không</b>?',
        '<b>很 (hěn)</b> thường đứng trước tính từ: 我<b>很</b>好 – Tôi (rất) khỏe. Tiếng Trung không nói “我是好”.',
        'Câu phủ định với 是 dùng <b>不是 (bú shì)</b>: 我<b>不是</b>中国人.'
      ]
    },
    {
      id: 'numbers', icon: '🔢', name: 'Số đếm & Tuổi', sub: '数字',
      vocab: [
        { w: '一', p: 'yī', vi: 'một (1)' },
        { w: '二', p: 'èr', vi: 'hai (2)' },
        { w: '三', p: 'sān', vi: 'ba (3)' },
        { w: '四', p: 'sì', vi: 'bốn (4)' },
        { w: '五', p: 'wǔ', vi: 'năm (5)' },
        { w: '六', p: 'liù', vi: 'sáu (6)' },
        { w: '七', p: 'qī', vi: 'bảy (7)' },
        { w: '八', p: 'bā', vi: 'tám (8)' },
        { w: '九', p: 'jiǔ', vi: 'chín (9)' },
        { w: '十', p: 'shí', vi: 'mười (10)' },
        { w: '百', p: 'bǎi', vi: 'trăm' },
        { w: '两', p: 'liǎng', vi: 'hai (đi với lượng từ)' },
        { w: '岁', p: 'suì', vi: 'tuổi' },
        { w: '多少', p: 'duōshao', vi: 'bao nhiêu' },
        { w: '几', p: 'jǐ', vi: 'mấy' },
        { w: '个', p: 'gè', vi: 'cái, chiếc (lượng từ chung)' }
      ],
      phrases: [
        { w: '你 多 大？', p: 'Nǐ duō dà?', vi: 'Bạn bao nhiêu tuổi?' },
        { w: '我 今年 二十 岁。', p: 'Wǒ jīnnián èrshí suì.', vi: 'Năm nay tôi 20 tuổi.' },
        { w: '你 的 电话 号码 是 多少？', p: 'Nǐ de diànhuà hàomǎ shì duōshao?', vi: 'Số điện thoại của bạn là bao nhiêu?' },
        { w: '我 要 两 个。', p: 'Wǒ yào liǎng gè.', vi: 'Tôi muốn hai cái.' },
        { w: '这里 有 几 个 人？', p: 'Zhèlǐ yǒu jǐ gè rén?', vi: 'Ở đây có mấy người?' },
        { w: '有 十 个 人。', p: 'Yǒu shí gè rén.', vi: 'Có mười người.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你多大？', p: 'Xiǎo Lán, nǐ duō dà?', vi: 'Tiểu Lan, bạn bao nhiêu tuổi?' },
        { s: '小兰', w: '我今年二十岁。你呢？', p: 'Wǒ jīnnián èrshí suì. Nǐ ne?', vi: 'Năm nay tôi 20 tuổi. Còn bạn?' },
        { s: '王明', w: '我二十二岁。', p: 'Wǒ èrshí\'èr suì.', vi: 'Tôi 22 tuổi.' },
        { s: '小兰', w: '你的电话号码是多少？', p: 'Nǐ de diànhuà hàomǎ shì duōshao?', vi: 'Số điện thoại của bạn là bao nhiêu?' },
        { s: '王明', w: '九八七，六五四，三二八。', p: 'Jiǔ bā qī, liù wǔ sì, sān èr bā.', vi: '987-654-328.' },
        { s: '小兰', w: '谢谢！', p: 'Xièxie!', vi: 'Cảm ơn!' }
      ],
      reading: {
        title: '我的朋友们 – Những người bạn của tôi',
        text: [
          { w: '我今年二十岁。', p: 'Wǒ jīnnián èrshí suì.', vi: 'Năm nay tôi 20 tuổi.' },
          { w: '我有两个中国朋友。', p: 'Wǒ yǒu liǎng gè Zhōngguó péngyou.', vi: 'Tôi có hai người bạn Trung Quốc.' },
          { w: '王明二十二岁，小李十九岁。', p: 'Wáng Míng èrshí\'èr suì, Xiǎo Lǐ shíjiǔ suì.', vi: 'Vương Minh 22 tuổi, Tiểu Lý 19 tuổi.' },
          { w: '我们是好朋友。', p: 'Wǒmen shì hǎo péngyou.', vi: 'Chúng tôi là bạn tốt.' }
        ],
        qs: [
          { q: 'Vương Minh bao nhiêu tuổi?', o: ['19 tuổi', '20 tuổi', '22 tuổi'], a: 2 },
          { q: 'Người viết có mấy người bạn Trung Quốc?', o: ['1', '2', '3'], a: 1 }
        ]
      },
      grammar: [
        'Số từ 11–99 ghép rất dễ: 十一 = 10+1 = <b>11</b>; 二十 = 2×10 = <b>20</b>; 二十五 = <b>25</b>; 九十九 = <b>99</b>.',
        '<b>二 (èr)</b> dùng khi đếm số; <b>两 (liǎng)</b> dùng trước lượng từ: <b>两</b>个人 (hai người), không nói 二个人.',
        'Giữa số và danh từ phải có <b>lượng từ</b>: 三<b>个</b>人 (ba người), 一<b>杯</b>茶 (một cốc trà).',
        'Hỏi số nhỏ (dưới 10) dùng <b>几</b>; hỏi số lớn/không biết dùng <b>多少</b>.'
      ]
    },
    {
      id: 'family', icon: '👨‍👩‍👧', name: 'Gia đình', sub: '家庭',
      vocab: [
        { w: '爸爸', p: 'bàba', vi: 'bố' },
        { w: '妈妈', p: 'māma', vi: 'mẹ' },
        { w: '哥哥', p: 'gēge', vi: 'anh trai' },
        { w: '姐姐', p: 'jiějie', vi: 'chị gái' },
        { w: '弟弟', p: 'dìdi', vi: 'em trai' },
        { w: '妹妹', p: 'mèimei', vi: 'em gái' },
        { w: '家', p: 'jiā', vi: 'nhà, gia đình' },
        { w: '有', p: 'yǒu', vi: 'có' },
        { w: '没有', p: 'méiyǒu', vi: 'không có' },
        { w: '口', p: 'kǒu', vi: '(lượng từ đếm người trong nhà)' },
        { w: '他', p: 'tā', vi: 'anh ấy, ông ấy' },
        { w: '她', p: 'tā', vi: 'cô ấy, bà ấy' },
        { w: '和', p: 'hé', vi: 'và' },
        { w: '工作', p: 'gōngzuò', vi: 'công việc; làm việc' },
        { w: '老师', p: 'lǎoshī', vi: 'giáo viên' },
        { w: '医生', p: 'yīshēng', vi: 'bác sĩ' }
      ],
      phrases: [
        { w: '你 家 有 几 口 人？', p: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' },
        { w: '我 家 有 四 口 人。', p: 'Wǒ jiā yǒu sì kǒu rén.', vi: 'Nhà tôi có bốn người.' },
        { w: '我 没有 妹妹。', p: 'Wǒ méiyǒu mèimei.', vi: 'Tôi không có em gái.' },
        { w: '我 妈妈 是 老师。', p: 'Wǒ māma shì lǎoshī.', vi: 'Mẹ tôi là giáo viên.' },
        { w: '你 爸爸 做 什么 工作？', p: 'Nǐ bàba zuò shénme gōngzuò?', vi: 'Bố bạn làm nghề gì?' },
        { w: '我 爱 我 的 家。', p: 'Wǒ ài wǒ de jiā.', vi: 'Tôi yêu gia đình tôi.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你家有几口人？', p: 'Xiǎo Lán, nǐ jiā yǒu jǐ kǒu rén?', vi: 'Tiểu Lan, nhà bạn có mấy người?' },
        { s: '小兰', w: '我家有五口人：爸爸、妈妈、姐姐、弟弟和我。', p: 'Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, jiějie, dìdi hé wǒ.', vi: 'Nhà tôi có năm người: bố, mẹ, chị gái, em trai và tôi.' },
        { s: '王明', w: '你爸爸做什么工作？', p: 'Nǐ bàba zuò shénme gōngzuò?', vi: 'Bố bạn làm nghề gì?' },
        { s: '小兰', w: '他是医生。我妈妈是老师。', p: 'Tā shì yīshēng. Wǒ māma shì lǎoshī.', vi: 'Bố tôi là bác sĩ. Mẹ tôi là giáo viên.' },
        { s: '王明', w: '你有妹妹吗？', p: 'Nǐ yǒu mèimei ma?', vi: 'Bạn có em gái không?' },
        { s: '小兰', w: '没有，我没有妹妹。', p: 'Méiyǒu, wǒ méiyǒu mèimei.', vi: 'Không, tôi không có em gái.' }
      ],
      reading: {
        title: '我的家 – Gia đình tôi',
        text: [
          { w: '我家有四口人。', p: 'Wǒ jiā yǒu sì kǒu rén.', vi: 'Nhà tôi có bốn người.' },
          { w: '爸爸是医生，妈妈是老师。', p: 'Bàba shì yīshēng, māma shì lǎoshī.', vi: 'Bố là bác sĩ, mẹ là giáo viên.' },
          { w: '我有一个哥哥，他二十五岁。', p: 'Wǒ yǒu yí gè gēge, tā èrshíwǔ suì.', vi: 'Tôi có một anh trai, anh ấy 25 tuổi.' },
          { w: '我很爱我的家。', p: 'Wǒ hěn ài wǒ de jiā.', vi: 'Tôi rất yêu gia đình tôi.' }
        ],
        qs: [
          { q: 'Mẹ làm nghề gì?', o: ['Bác sĩ', 'Giáo viên', 'Nhân viên'], a: 1 },
          { q: 'Anh trai bao nhiêu tuổi?', o: ['20 tuổi', '25 tuổi', '52 tuổi'], a: 1 }
        ]
      },
      grammar: [
        '<b>的 (de)</b> = “của”, nhưng đặt <b>trước</b> danh từ: 我<b>的</b>家 = nhà <b>của</b> tôi (ngược với tiếng Việt).',
        'Với người thân, có thể bỏ 的: 我妈妈 (mẹ tôi), 你爸爸 (bố bạn).',
        'Phủ định của 有 là <b>没有</b> (méiyǒu), không bao giờ nói “不有”.',
        '他 (anh ấy) và 她 (cô ấy) đọc giống nhau: <b>tā</b>.'
      ]
    },
    {
      id: 'time', icon: '🕒', name: 'Thời gian & Ngày tháng', sub: '时间',
      vocab: [
        { w: '今天', p: 'jīntiān', vi: 'hôm nay' },
        { w: '明天', p: 'míngtiān', vi: 'ngày mai' },
        { w: '昨天', p: 'zuótiān', vi: 'hôm qua' },
        { w: '现在', p: 'xiànzài', vi: 'bây giờ' },
        { w: '点', p: 'diǎn', vi: 'giờ' },
        { w: '分', p: 'fēn', vi: 'phút' },
        { w: '半', p: 'bàn', vi: 'rưỡi, một nửa' },
        { w: '星期', p: 'xīngqī', vi: 'tuần; thứ' },
        { w: '月', p: 'yuè', vi: 'tháng' },
        { w: '号', p: 'hào', vi: 'ngày (trong tháng)' },
        { w: '早上', p: 'zǎoshang', vi: 'buổi sáng' },
        { w: '中午', p: 'zhōngwǔ', vi: 'buổi trưa' },
        { w: '晚上', p: 'wǎnshang', vi: 'buổi tối' },
        { w: '星期天', p: 'xīngqītiān', vi: 'Chủ nhật' }
      ],
      phrases: [
        { w: '现在 几 点？', p: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ là mấy giờ?' },
        { w: '现在 八 点 半。', p: 'Xiànzài bā diǎn bàn.', vi: 'Bây giờ là 8 giờ rưỡi.' },
        { w: '今天 星期 几？', p: 'Jīntiān xīngqī jǐ?', vi: 'Hôm nay là thứ mấy?' },
        { w: '今天 星期一。', p: 'Jīntiān xīngqīyī.', vi: 'Hôm nay là thứ Hai.' },
        { w: '今天 几 月 几 号？', p: 'Jīntiān jǐ yuè jǐ hào?', vi: 'Hôm nay là ngày mấy tháng mấy?' },
        { w: '明天 晚上 见。', p: 'Míngtiān wǎnshang jiàn.', vi: 'Tối mai gặp nhé.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，现在几点？', p: 'Xiǎo Lán, xiànzài jǐ diǎn?', vi: 'Tiểu Lan, bây giờ mấy giờ?' },
        { s: '小兰', w: '现在九点十分。', p: 'Xiànzài jiǔ diǎn shí fēn.', vi: 'Bây giờ là 9 giờ 10 phút.' },
        { s: '王明', w: '今天星期几？', p: 'Jīntiān xīngqī jǐ?', vi: 'Hôm nay thứ mấy?' },
        { s: '小兰', w: '今天星期五。', p: 'Jīntiān xīngqīwǔ.', vi: 'Hôm nay thứ Sáu.' },
        { s: '王明', w: '明天晚上我们去看电影，好吗？', p: 'Míngtiān wǎnshang wǒmen qù kàn diànyǐng, hǎo ma?', vi: 'Tối mai chúng mình đi xem phim nhé, được không?' },
        { s: '小兰', w: '好啊！明天见！', p: 'Hǎo a! Míngtiān jiàn!', vi: 'Được đó! Mai gặp nhé!' }
      ],
      reading: {
        title: '我的一天 – Một ngày của tôi',
        text: [
          { w: '今天是五月十号，星期三。', p: 'Jīntiān shì wǔ yuè shí hào, xīngqīsān.', vi: 'Hôm nay là ngày 10 tháng 5, thứ Tư.' },
          { w: '我早上七点起床。', p: 'Wǒ zǎoshang qī diǎn qǐchuáng.', vi: 'Buổi sáng tôi dậy lúc 7 giờ.' },
          { w: '八点我去学校。', p: 'Bā diǎn wǒ qù xuéxiào.', vi: '8 giờ tôi đến trường.' },
          { w: '晚上我学习汉语。', p: 'Wǎnshang wǒ xuéxí Hànyǔ.', vi: 'Buổi tối tôi học tiếng Trung.' }
        ],
        qs: [
          { q: 'Hôm nay là thứ mấy?', o: ['Thứ Ba', 'Thứ Tư', 'Thứ Năm'], a: 1 },
          { q: 'Mấy giờ người viết đến trường?', o: ['7 giờ', '8 giờ', '10 giờ'], a: 1 }
        ]
      },
      grammar: [
        'Thứ trong tuần = <b>星期 + số</b>: 星期一 (thứ Hai), 星期二 (thứ Ba)… 星期六 (thứ Bảy), 星期天 (Chủ nhật).',
        'Ngày tháng viết từ <b>lớn → nhỏ</b>: 五月十号 = tháng 5 ngày 10 (ngược với tiếng Việt).',
        'Thời gian đứng <b>trước</b> động từ: 我<b>八点</b>去学校 – Tôi đi học <b>lúc 8 giờ</b>.'
      ]
    },
    {
      id: 'food', icon: '🍜', name: 'Ăn uống & Gọi món', sub: '吃饭',
      vocab: [
        { w: '吃', p: 'chī', vi: 'ăn' },
        { w: '喝', p: 'hē', vi: 'uống' },
        { w: '米饭', p: 'mǐfàn', vi: 'cơm' },
        { w: '面条', p: 'miàntiáo', vi: 'mì' },
        { w: '水', p: 'shuǐ', vi: 'nước' },
        { w: '茶', p: 'chá', vi: 'trà' },
        { w: '咖啡', p: 'kāfēi', vi: 'cà phê' },
        { w: '好吃', p: 'hǎochī', vi: 'ngon' },
        { w: '辣', p: 'là', vi: 'cay' },
        { w: '菜单', p: 'càidān', vi: 'thực đơn' },
        { w: '服务员', p: 'fúwùyuán', vi: 'nhân viên phục vụ' },
        { w: '要', p: 'yào', vi: 'muốn, cần' },
        { w: '买单', p: 'mǎidān', vi: 'tính tiền' },
        { w: '喜欢', p: 'xǐhuan', vi: 'thích' }
      ],
      phrases: [
        { w: '请 给 我 菜单。', p: 'Qǐng gěi wǒ càidān.', vi: 'Làm ơn cho tôi thực đơn.' },
        { w: '我 要 一 碗 面条。', p: 'Wǒ yào yì wǎn miàntiáo.', vi: 'Tôi muốn một bát mì.' },
        { w: '我 不 吃 辣 的。', p: 'Wǒ bù chī là de.', vi: 'Tôi không ăn cay.' },
        { w: '这个 很 好吃！', p: 'Zhège hěn hǎochī!', vi: 'Món này rất ngon!' },
        { w: '来 一 杯 茶。', p: 'Lái yì bēi chá.', vi: 'Cho một cốc trà.' },
        { w: '服务员，买单！', p: 'Fúwùyuán, mǎidān!', vi: 'Phục vụ ơi, tính tiền!' }
      ],
      dialogue: [
        { s: '服务员', w: '你好！你想吃什么？', p: 'Nǐ hǎo! Nǐ xiǎng chī shénme?', vi: 'Xin chào! Bạn muốn ăn gì?' },
        { s: '小兰', w: '我要一碗牛肉面。', p: 'Wǒ yào yì wǎn niúròu miàn.', vi: 'Tôi muốn một bát mì bò.' },
        { s: '服务员', w: '要辣的吗？', p: 'Yào là de ma?', vi: 'Có muốn cay không?' },
        { s: '小兰', w: '不要辣的，谢谢。', p: 'Bú yào là de, xièxie.', vi: 'Không cay, cảm ơn.' },
        { s: '服务员', w: '喝什么？', p: 'Hē shénme?', vi: 'Uống gì ạ?' },
        { s: '小兰', w: '来一杯茶。', p: 'Lái yì bēi chá.', vi: 'Cho một cốc trà.' }
      ],
      reading: {
        title: '我喜欢中国菜 – Tôi thích món Trung Quốc',
        text: [
          { w: '我很喜欢吃中国菜。', p: 'Wǒ hěn xǐhuan chī Zhōngguó cài.', vi: 'Tôi rất thích ăn món Trung Quốc.' },
          { w: '我每天早上喝咖啡。', p: 'Wǒ měitiān zǎoshang hē kāfēi.', vi: 'Sáng nào tôi cũng uống cà phê.' },
          { w: '中午我吃米饭，晚上吃面条。', p: 'Zhōngwǔ wǒ chī mǐfàn, wǎnshang chī miàntiáo.', vi: 'Buổi trưa tôi ăn cơm, buổi tối ăn mì.' },
          { w: '我不吃辣的。', p: 'Wǒ bù chī là de.', vi: 'Tôi không ăn cay.' }
        ],
        qs: [
          { q: 'Buổi sáng người viết uống gì?', o: ['Trà', 'Nước', 'Cà phê'], a: 2 },
          { q: 'Buổi tối người viết ăn gì?', o: ['Mì', 'Cơm', 'Không ăn'], a: 0 }
        ]
      },
      grammar: [
        '<b>不 (bù)</b> đứng trước động từ để phủ định: 我<b>不</b>吃 – Tôi <b>không</b> ăn.',
        '不 đổi thành <b>bú</b> khi đứng trước thanh 4: 不要 (bú yào), 不是 (bú shì).',
        'Lượng từ đồ ăn: 一<b>碗</b>面 (một <b>bát</b> mì), 一<b>杯</b>茶 (một <b>cốc</b> trà).',
        '<b>来 (lái)</b> + món = “cho tôi…” – cách gọi món rất tự nhiên ở quán.'
      ]
    },
    {
      id: 'shopping', icon: '🛍️', name: 'Mua sắm & Trả giá', sub: '买东西',
      vocab: [
        { w: '买', p: 'mǎi', vi: 'mua' },
        { w: '卖', p: 'mài', vi: 'bán' },
        { w: '钱', p: 'qián', vi: 'tiền' },
        { w: '块', p: 'kuài', vi: 'đồng (tệ)' },
        { w: '多少钱', p: 'duōshao qián', vi: 'bao nhiêu tiền' },
        { w: '贵', p: 'guì', vi: 'đắt' },
        { w: '便宜', p: 'piányi', vi: 'rẻ' },
        { w: '这个', p: 'zhège', vi: 'cái này' },
        { w: '那个', p: 'nàge', vi: 'cái kia' },
        { w: '衣服', p: 'yīfu', vi: 'quần áo' },
        { w: '大', p: 'dà', vi: 'to, lớn' },
        { w: '小', p: 'xiǎo', vi: 'nhỏ' },
        { w: '可以', p: 'kěyǐ', vi: 'có thể, được' },
        { w: '老板', p: 'lǎobǎn', vi: 'ông/bà chủ' }
      ],
      phrases: [
        { w: '这个 多少 钱？', p: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?' },
        { w: '太 贵 了！', p: 'Tài guì le!', vi: 'Đắt quá!' },
        { w: '便宜 一点儿 吧。', p: 'Piányi yìdiǎnr ba.', vi: 'Rẻ một chút đi.' },
        { w: '我 可以 试试 吗？', p: 'Wǒ kěyǐ shìshi ma?', vi: 'Tôi thử được không?' },
        { w: '有 大 一点儿 的 吗？', p: 'Yǒu dà yìdiǎnr de ma?', vi: 'Có cái to hơn một chút không?' },
        { w: '我 买 这个。', p: 'Wǒ mǎi zhège.', vi: 'Tôi mua cái này.' }
      ],
      dialogue: [
        { s: '小兰', w: '老板，这件衣服多少钱？', p: 'Lǎobǎn, zhè jiàn yīfu duōshao qián?', vi: 'Chủ quán ơi, cái áo này bao nhiêu tiền?' },
        { s: '老板', w: '一百五十块。', p: 'Yìbǎi wǔshí kuài.', vi: '150 tệ.' },
        { s: '小兰', w: '太贵了！便宜一点儿吧。', p: 'Tài guì le! Piányi yìdiǎnr ba.', vi: 'Đắt quá! Rẻ chút đi.' },
        { s: '老板', w: '一百二十块，怎么样？', p: 'Yìbǎi èrshí kuài, zěnmeyàng?', vi: '120 tệ, thế nào?' },
        { s: '小兰', w: '一百块，可以吗？', p: 'Yìbǎi kuài, kěyǐ ma?', vi: '100 tệ được không?' },
        { s: '老板', w: '好吧，一百块。', p: 'Hǎo ba, yìbǎi kuài.', vi: 'Thôi được, 100 tệ.' }
      ],
      reading: {
        title: '买衣服 – Mua quần áo',
        text: [
          { w: '今天我去商店买衣服。', p: 'Jīntiān wǒ qù shāngdiàn mǎi yīfu.', vi: 'Hôm nay tôi đến cửa hàng mua quần áo.' },
          { w: '我看了一件红色的衣服，很漂亮。', p: 'Wǒ kàn le yí jiàn hóngsè de yīfu, hěn piàoliang.', vi: 'Tôi xem một chiếc áo màu đỏ, rất đẹp.' },
          { w: '老板说一百块，有点儿贵。', p: 'Lǎobǎn shuō yìbǎi kuài, yǒudiǎnr guì.', vi: 'Chủ quán nói 100 tệ, hơi đắt.' },
          { w: '最后我八十块买了。', p: 'Zuìhòu wǒ bāshí kuài mǎi le.', vi: 'Cuối cùng tôi mua với giá 80 tệ.' }
        ],
        qs: [
          { q: 'Chiếc áo màu gì?', o: ['Màu đỏ', 'Màu xanh', 'Màu trắng'], a: 0 },
          { q: 'Cuối cùng người viết mua với giá bao nhiêu?', o: ['100 tệ', '18 tệ', '80 tệ'], a: 2 }
        ]
      },
      grammar: [
        '<b>太 … 了</b> = “… quá”: <b>太</b>贵<b>了</b>! – Đắt <b>quá</b>!',
        '<b>一点儿</b> đặt sau tính từ = “hơn một chút”: 便宜<b>一点儿</b> – rẻ hơn chút.',
        'Khi nói chuyện, người Trung Quốc gọi tiền 元 (yuán) là <b>块 (kuài)</b>.'
      ]
    },
    {
      id: 'directions', icon: '🧭', name: 'Hỏi đường & Đi lại', sub: '问路',
      vocab: [
        { w: '去', p: 'qù', vi: 'đi (đến)' },
        { w: '在', p: 'zài', vi: 'ở, tại' },
        { w: '哪儿', p: 'nǎr', vi: 'ở đâu' },
        { w: '这儿', p: 'zhèr', vi: 'ở đây' },
        { w: '左', p: 'zuǒ', vi: 'trái' },
        { w: '右', p: 'yòu', vi: 'phải' },
        { w: '前', p: 'qián', vi: 'phía trước' },
        { w: '走', p: 'zǒu', vi: 'đi bộ, đi' },
        { w: '远', p: 'yuǎn', vi: 'xa' },
        { w: '近', p: 'jìn', vi: 'gần' },
        { w: '地铁站', p: 'dìtiězhàn', vi: 'ga tàu điện ngầm' },
        { w: '洗手间', p: 'xǐshǒujiān', vi: 'nhà vệ sinh' },
        { w: '出租车', p: 'chūzūchē', vi: 'taxi' },
        { w: '机场', p: 'jīchǎng', vi: 'sân bay' }
      ],
      phrases: [
        { w: '洗手间 在 哪儿？', p: 'Xǐshǒujiān zài nǎr?', vi: 'Nhà vệ sinh ở đâu?' },
        { w: '地铁站 远 吗？', p: 'Dìtiězhàn yuǎn ma?', vi: 'Ga tàu điện ngầm có xa không?' },
        { w: '一直 往 前 走。', p: 'Yìzhí wǎng qián zǒu.', vi: 'Cứ đi thẳng về phía trước.' },
        { w: '往 左 拐。', p: 'Wǎng zuǒ guǎi.', vi: 'Rẽ trái.' },
        { w: '我 要 去 机场。', p: 'Wǒ yào qù jīchǎng.', vi: 'Tôi muốn đi sân bay.' },
        { w: '请 停 在 这儿。', p: 'Qǐng tíng zài zhèr.', vi: 'Làm ơn dừng ở đây.' }
      ],
      dialogue: [
        { s: '小兰', w: '请问，地铁站在哪儿？', p: 'Qǐngwèn, dìtiězhàn zài nǎr?', vi: 'Xin hỏi, ga tàu điện ngầm ở đâu ạ?' },
        { s: '路人', w: '一直往前走，然后往右拐。', p: 'Yìzhí wǎng qián zǒu, ránhòu wǎng yòu guǎi.', vi: 'Cứ đi thẳng, sau đó rẽ phải.' },
        { s: '小兰', w: '远吗？', p: 'Yuǎn ma?', vi: 'Có xa không ạ?' },
        { s: '路人', w: '不远，走五分钟就到了。', p: 'Bù yuǎn, zǒu wǔ fēnzhōng jiù dào le.', vi: 'Không xa, đi bộ 5 phút là tới.' },
        { s: '小兰', w: '谢谢你！', p: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' },
        { s: '路人', w: '不客气！', p: 'Bú kèqi!', vi: 'Không có gì!' }
      ],
      reading: {
        title: '我怎么去公司 – Tôi đi làm thế nào',
        text: [
          { w: '我住在北京。', p: 'Wǒ zhù zài Běijīng.', vi: 'Tôi sống ở Bắc Kinh.' },
          { w: '我家离地铁站很近，走路五分钟。', p: 'Wǒ jiā lí dìtiězhàn hěn jìn, zǒulù wǔ fēnzhōng.', vi: 'Nhà tôi rất gần ga tàu điện ngầm, đi bộ 5 phút.' },
          { w: '我每天坐地铁去公司。', p: 'Wǒ měitiān zuò dìtiě qù gōngsī.', vi: 'Hằng ngày tôi đi tàu điện ngầm đến công ty.' },
          { w: '周末我坐出租车去朋友家。', p: 'Zhōumò wǒ zuò chūzūchē qù péngyou jiā.', vi: 'Cuối tuần tôi đi taxi đến nhà bạn.' }
        ],
        qs: [
          { q: 'Từ nhà đến ga tàu đi bộ mất bao lâu?', o: ['5 phút', '15 phút', '50 phút'], a: 0 },
          { q: 'Cuối tuần người viết đi bằng gì?', o: ['Tàu điện ngầm', 'Taxi', 'Xe buýt'], a: 1 }
        ]
      },
      grammar: [
        '<b>A 在 B</b> = A ở B: 洗手间<b>在</b>哪儿？ – Nhà vệ sinh <b>ở</b> đâu?',
        'Mở đầu bằng <b>请问 (qǐngwèn)</b> = “Xin hỏi…” để hỏi người lạ cho lịch sự.',
        '<b>坐 (zuò) + phương tiện</b> = đi bằng…: 坐地铁 (đi tàu điện), 坐出租车 (đi taxi).'
      ]
    },
    {
      id: 'daily', icon: '☀️', name: 'Sinh hoạt hằng ngày', sub: '日常生活',
      vocab: [
        { w: '起床', p: 'qǐchuáng', vi: 'thức dậy' },
        { w: '睡觉', p: 'shuìjiào', vi: 'đi ngủ' },
        { w: '上班', p: 'shàngbān', vi: 'đi làm' },
        { w: '学习', p: 'xuéxí', vi: 'học' },
        { w: '汉语', p: 'Hànyǔ', vi: 'tiếng Trung' },
        { w: '看', p: 'kàn', vi: 'xem, nhìn' },
        { w: '电视', p: 'diànshì', vi: 'tivi' },
        { w: '每天', p: 'měitiān', vi: 'mỗi ngày' },
        { w: '做饭', p: 'zuòfàn', vi: 'nấu cơm' },
        { w: '累', p: 'lèi', vi: 'mệt' },
        { w: '忙', p: 'máng', vi: 'bận' },
        { w: '周末', p: 'zhōumò', vi: 'cuối tuần' },
        { w: '朋友', p: 'péngyou', vi: 'bạn bè' },
        { w: '开心', p: 'kāixīn', vi: 'vui vẻ' }
      ],
      phrases: [
        { w: '我 每天 六 点 起床。', p: 'Wǒ měitiān liù diǎn qǐchuáng.', vi: 'Mỗi ngày tôi dậy lúc 6 giờ.' },
        { w: '你 忙 吗？', p: 'Nǐ máng ma?', vi: 'Bạn có bận không?' },
        { w: '我 很 忙。', p: 'Wǒ hěn máng.', vi: 'Tôi rất bận.' },
        { w: '我 喜欢 学习 汉语。', p: 'Wǒ xǐhuan xuéxí Hànyǔ.', vi: 'Tôi thích học tiếng Trung.' },
        { w: '周末 你 做 什么？', p: 'Zhōumò nǐ zuò shénme?', vi: 'Cuối tuần bạn làm gì?' },
        { w: '我 晚上 十一 点 睡觉。', p: 'Wǒ wǎnshang shíyī diǎn shuìjiào.', vi: 'Buổi tối tôi đi ngủ lúc 11 giờ.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你每天几点起床？', p: 'Xiǎo Lán, nǐ měitiān jǐ diǎn qǐchuáng?', vi: 'Tiểu Lan, mỗi ngày bạn dậy lúc mấy giờ?' },
        { s: '小兰', w: '我六点半起床。', p: 'Wǒ liù diǎn bàn qǐchuáng.', vi: 'Tôi dậy lúc 6 rưỡi.' },
        { s: '王明', w: '这么早！你忙吗？', p: 'Zhème zǎo! Nǐ máng ma?', vi: 'Sớm thế! Bạn có bận không?' },
        { s: '小兰', w: '很忙。白天上班，晚上学习汉语。', p: 'Hěn máng. Báitiān shàngbān, wǎnshang xuéxí Hànyǔ.', vi: 'Rất bận. Ban ngày đi làm, buổi tối học tiếng Trung.' },
        { s: '王明', w: '周末你做什么？', p: 'Zhōumò nǐ zuò shénme?', vi: 'Cuối tuần bạn làm gì?' },
        { s: '小兰', w: '我在家看电视，和朋友喝咖啡。', p: 'Wǒ zài jiā kàn diànshì, hé péngyou hē kāfēi.', vi: 'Tôi ở nhà xem tivi, đi uống cà phê với bạn.' }
      ],
      reading: {
        title: '我很忙 – Tôi rất bận',
        text: [
          { w: '我每天早上六点起床。', p: 'Wǒ měitiān zǎoshang liù diǎn qǐchuáng.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
          { w: '七点半我去上班。', p: 'Qī diǎn bàn wǒ qù shàngbān.', vi: '7 rưỡi tôi đi làm.' },
          { w: '晚上我学习汉语，十一点睡觉。', p: 'Wǎnshang wǒ xuéxí Hànyǔ, shíyī diǎn shuìjiào.', vi: 'Buổi tối tôi học tiếng Trung, 11 giờ đi ngủ.' },
          { w: '我很忙，可是很开心。', p: 'Wǒ hěn máng, kěshì hěn kāixīn.', vi: 'Tôi rất bận, nhưng rất vui.' }
        ],
        qs: [
          { q: 'Người viết đi làm lúc mấy giờ?', o: ['6 giờ', '7 rưỡi', '11 giờ'], a: 1 },
          { q: 'Buổi tối người viết làm gì?', o: ['Xem tivi', 'Nấu cơm', 'Học tiếng Trung'], a: 2 }
        ]
      },
      grammar: [
        'Trật tự câu cơ bản: <b>Chủ ngữ + Thời gian + Động từ + Tân ngữ</b>: 我 / 每天 / 学习 / 汉语.',
        '<b>在 + nơi chốn + động từ</b>: 我<b>在家</b>看电视 – Tôi xem tivi <b>ở nhà</b>.',
        '<b>可是 (kěshì)</b> = nhưng: 我很忙，<b>可是</b>很开心.'
      ]
    },
    {
      id: 'weather', group: 'more', icon: '🌤️', name: 'Thời tiết & Mùa', sub: '天气',
      vocab: [
        { w: '天气', p: 'tiānqì', vi: 'thời tiết' },
        { w: '热', p: 'rè', vi: 'nóng' },
        { w: '冷', p: 'lěng', vi: 'lạnh' },
        { w: '下雨', p: 'xià yǔ', vi: 'mưa' },
        { w: '下雪', p: 'xià xuě', vi: 'tuyết rơi' },
        { w: '晴天', p: 'qíngtiān', vi: 'trời nắng' },
        { w: '风', p: 'fēng', vi: 'gió' },
        { w: '春天', p: 'chūntiān', vi: 'mùa xuân' },
        { w: '夏天', p: 'xiàtiān', vi: 'mùa hè' },
        { w: '秋天', p: 'qiūtiān', vi: 'mùa thu' },
        { w: '冬天', p: 'dōngtiān', vi: 'mùa đông' },
        { w: '度', p: 'dù', vi: 'độ' },
        { w: '伞', p: 'sǎn', vi: 'cái ô (dù)' },
        { w: '舒服', p: 'shūfu', vi: 'dễ chịu, thoải mái' }
      ],
      phrases: [
        { w: '今天 天气 怎么样？', p: 'Jīntiān tiānqì zěnmeyàng?', vi: 'Hôm nay thời tiết thế nào?' },
        { w: '今天 很 热。', p: 'Jīntiān hěn rè.', vi: 'Hôm nay rất nóng.' },
        { w: '明天 会 下雨 吗？', p: 'Míngtiān huì xià yǔ ma?', vi: 'Ngày mai có mưa không?' },
        { w: '外面 下雨 了。', p: 'Wàimiàn xià yǔ le.', vi: 'Ngoài trời mưa rồi.' },
        { w: '带 伞 吧。', p: 'Dài sǎn ba.', vi: 'Mang ô theo đi.' },
        { w: '我 最 喜欢 秋天。', p: 'Wǒ zuì xǐhuan qiūtiān.', vi: 'Tôi thích mùa thu nhất.' }
      ],
      dialogue: [
        { s: '王明', w: '今天天气怎么样？', p: 'Jīntiān tiānqì zěnmeyàng?', vi: 'Hôm nay thời tiết thế nào?' },
        { s: '小兰', w: '很热，三十五度！', p: 'Hěn rè, sānshíwǔ dù!', vi: 'Nóng lắm, 35 độ!' },
        { s: '王明', w: '明天呢？', p: 'Míngtiān ne?', vi: 'Còn ngày mai?' },
        { s: '小兰', w: '明天会下雨。', p: 'Míngtiān huì xià yǔ.', vi: 'Ngày mai sẽ mưa.' },
        { s: '王明', w: '那你要带伞。', p: 'Nà nǐ yào dài sǎn.', vi: 'Vậy bạn phải mang ô nhé.' },
        { s: '小兰', w: '好的，谢谢！', p: 'Hǎo de, xièxie!', vi: 'Được, cảm ơn!' }
      ],
      reading: {
        title: '河内的天气 – Thời tiết Hà Nội',
        text: [
          { w: '河内有四个季节。', p: 'Hénèi yǒu sì gè jìjié.', vi: 'Hà Nội có bốn mùa.' },
          { w: '夏天很热，常常下雨。', p: 'Xiàtiān hěn rè, chángcháng xià yǔ.', vi: 'Mùa hè rất nóng, thường hay mưa.' },
          { w: '冬天有点儿冷，可是不下雪。', p: 'Dōngtiān yǒudiǎnr lěng, kěshì bú xià xuě.', vi: 'Mùa đông hơi lạnh nhưng không có tuyết.' },
          { w: '我最喜欢秋天，天气很舒服。', p: 'Wǒ zuì xǐhuan qiūtiān, tiānqì hěn shūfu.', vi: 'Tôi thích mùa thu nhất, thời tiết rất dễ chịu.' }
        ],
        qs: [
          { q: 'Hà Nội có mấy mùa?', o: ['2 mùa', '3 mùa', '4 mùa'], a: 2 },
          { q: 'Mùa đông ở Hà Nội thế nào?', o: ['Hơi lạnh, không có tuyết', 'Rất lạnh, có tuyết', 'Rất nóng'], a: 0 }
        ]
      },
      grammar: [
        '<b>怎么样 (zěnmeyàng)</b> = thế nào?: 天气<b>怎么样</b>？ – Thời tiết <b>thế nào</b>?',
        '<b>会 + động từ</b> = sẽ (dự đoán): 明天<b>会</b>下雨 – Mai <b>sẽ</b> mưa.',
        '<b>了 (le)</b> cuối câu báo một sự thay đổi: 下雨<b>了</b> – (Bắt đầu) mưa <b>rồi</b>.',
        '<b>最 (zuì)</b> = nhất, đặt trước động từ/tính từ: 我<b>最</b>喜欢秋天.'
      ]
    },
    {
      id: 'hobbies', group: 'more', icon: '🎨', name: 'Sở thích', sub: '爱好',
      vocab: [
        { w: '爱好', p: 'àihào', vi: 'sở thích' },
        { w: '唱歌', p: 'chànggē', vi: 'hát' },
        { w: '跳舞', p: 'tiàowǔ', vi: 'nhảy, múa' },
        { w: '运动', p: 'yùndòng', vi: 'thể thao, vận động' },
        { w: '跑步', p: 'pǎobù', vi: 'chạy bộ' },
        { w: '游泳', p: 'yóuyǒng', vi: 'bơi' },
        { w: '踢足球', p: 'tī zúqiú', vi: 'đá bóng' },
        { w: '听', p: 'tīng', vi: 'nghe' },
        { w: '音乐', p: 'yīnyuè', vi: 'âm nhạc' },
        { w: '电影', p: 'diànyǐng', vi: 'phim' },
        { w: '书', p: 'shū', vi: 'sách' },
        { w: '旅游', p: 'lǚyóu', vi: 'du lịch' },
        { w: '会', p: 'huì', vi: 'biết (làm gì)' },
        { w: '一起', p: 'yìqǐ', vi: 'cùng nhau' }
      ],
      phrases: [
        { w: '你 的 爱好 是 什么？', p: 'Nǐ de àihào shì shénme?', vi: 'Sở thích của bạn là gì?' },
        { w: '我 喜欢 听 音乐。', p: 'Wǒ xǐhuan tīng yīnyuè.', vi: 'Tôi thích nghe nhạc.' },
        { w: '你 会 游泳 吗？', p: 'Nǐ huì yóuyǒng ma?', vi: 'Bạn biết bơi không?' },
        { w: '我 不 会 跳舞。', p: 'Wǒ bú huì tiàowǔ.', vi: 'Tôi không biết nhảy.' },
        { w: '我们 一起 去 跑步 吧！', p: 'Wǒmen yìqǐ qù pǎobù ba!', vi: 'Chúng mình cùng đi chạy bộ nhé!' },
        { w: '周末 我 常常 看 书。', p: 'Zhōumò wǒ chángcháng kàn shū.', vi: 'Cuối tuần tôi thường đọc sách.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你的爱好是什么？', p: 'Xiǎo Lán, nǐ de àihào shì shénme?', vi: 'Tiểu Lan, sở thích của bạn là gì?' },
        { s: '小兰', w: '我喜欢唱歌和看电影。你呢？', p: 'Wǒ xǐhuan chànggē hé kàn diànyǐng. Nǐ ne?', vi: 'Tôi thích hát và xem phim. Còn bạn?' },
        { s: '王明', w: '我喜欢运动，每天早上跑步。', p: 'Wǒ xǐhuan yùndòng, měitiān zǎoshang pǎobù.', vi: 'Tôi thích thể thao, sáng nào cũng chạy bộ.' },
        { s: '小兰', w: '你会游泳吗？', p: 'Nǐ huì yóuyǒng ma?', vi: 'Bạn biết bơi không?' },
        { s: '王明', w: '会！星期六我们一起去游泳吧。', p: 'Huì! Xīngqīliù wǒmen yìqǐ qù yóuyǒng ba.', vi: 'Biết chứ! Thứ Bảy chúng mình cùng đi bơi nhé.' },
        { s: '小兰', w: '好啊，可是我游得不好。', p: 'Hǎo a, kěshì wǒ yóu de bù hǎo.', vi: 'Được đó, nhưng tôi bơi không giỏi.' }
      ],
      reading: {
        title: '我的爱好 – Sở thích của tôi',
        text: [
          { w: '我有很多爱好。', p: 'Wǒ yǒu hěn duō àihào.', vi: 'Tôi có rất nhiều sở thích.' },
          { w: '我喜欢听音乐，也喜欢看书。', p: 'Wǒ xǐhuan tīng yīnyuè, yě xǐhuan kàn shū.', vi: 'Tôi thích nghe nhạc, cũng thích đọc sách.' },
          { w: '周末我常常和朋友去踢足球。', p: 'Zhōumò wǒ chángcháng hé péngyou qù tī zúqiú.', vi: 'Cuối tuần tôi thường đi đá bóng với bạn.' },
          { w: '我最大的爱好是旅游。', p: 'Wǒ zuì dà de àihào shì lǚyóu.', vi: 'Sở thích lớn nhất của tôi là du lịch.' }
        ],
        qs: [
          { q: 'Cuối tuần người viết thường làm gì?', o: ['Đi bơi', 'Đá bóng với bạn', 'Đi hát'], a: 1 },
          { q: 'Sở thích lớn nhất của người viết là gì?', o: ['Du lịch', 'Đọc sách', 'Nghe nhạc'], a: 0 }
        ]
      },
      grammar: [
        '<b>会 (huì) + động từ</b> = biết làm (kỹ năng phải học): 我<b>会</b>游泳 – Tôi <b>biết</b> bơi. Phủ định: <b>不会</b>.',
        '<b>也 (yě)</b> = cũng, luôn đứng <b>trước động từ</b>: 我<b>也</b>喜欢看书.',
        '<b>… 吧 (ba)</b> cuối câu = rủ rê, đề nghị: 我们一起去<b>吧</b>！ – Mình cùng đi <b>nhé</b>!',
        '<b>Động từ + 得 + đánh giá</b>: 游<b>得</b>不好 – bơi không giỏi; 唱<b>得</b>很好 – hát rất hay.'
      ]
    },
    {
      id: 'hotel', group: 'trip', icon: '🏨', name: 'Ở khách sạn', sub: '酒店',
      vocab: [
        { w: '酒店', p: 'jiǔdiàn', vi: 'khách sạn' },
        { w: '房间', p: 'fángjiān', vi: 'phòng' },
        { w: '预订', p: 'yùdìng', vi: 'đặt trước' },
        { w: '护照', p: 'hùzhào', vi: 'hộ chiếu' },
        { w: '钥匙', p: 'yàoshi', vi: 'chìa khóa' },
        { w: '住', p: 'zhù', vi: 'ở, trọ' },
        { w: '单人间', p: 'dānrénjiān', vi: 'phòng đơn' },
        { w: '双人间', p: 'shuāngrénjiān', vi: 'phòng đôi' },
        { w: '早餐', p: 'zǎocān', vi: 'bữa sáng' },
        { w: '楼', p: 'lóu', vi: 'tầng; tòa nhà' },
        { w: '空调', p: 'kōngtiáo', vi: 'điều hòa' },
        { w: '坏', p: 'huài', vi: 'hỏng' },
        { w: '退房', p: 'tuìfáng', vi: 'trả phòng' },
        { w: '密码', p: 'mìmǎ', vi: 'mật khẩu' }
      ],
      phrases: [
        { w: '我 预订 了 一 个 房间。', p: 'Wǒ yùdìng le yí gè fángjiān.', vi: 'Tôi đã đặt một phòng.' },
        { w: '请 给 我 看看 您 的 护照。', p: 'Qǐng gěi wǒ kànkan nín de hùzhào.', vi: 'Xin cho tôi xem hộ chiếu của quý khách.' },
        { w: '早餐 几 点 开始？', p: 'Zǎocān jǐ diǎn kāishǐ?', vi: 'Bữa sáng mấy giờ bắt đầu?' },
        { w: 'WiFi 密码 是 多少？', p: 'WiFi mìmǎ shì duōshao?', vi: 'Mật khẩu WiFi là gì?' },
        { w: '房间 的 空调 坏 了。', p: 'Fángjiān de kōngtiáo huài le.', vi: 'Điều hòa trong phòng hỏng rồi.' },
        { w: '我 要 退房。', p: 'Wǒ yào tuìfáng.', vi: 'Tôi muốn trả phòng.' }
      ],
      dialogue: [
        { s: '前台', w: '您好！欢迎光临。', p: 'Nín hǎo! Huānyíng guānglín.', vi: 'Xin chào! Hoan nghênh quý khách.' },
        { s: '小兰', w: '你好，我预订了一个双人间，住两晚。', p: 'Nǐ hǎo, wǒ yùdìng le yí gè shuāngrénjiān, zhù liǎng wǎn.', vi: 'Chào bạn, tôi đã đặt một phòng đôi, ở hai đêm.' },
        { s: '前台', w: '请给我看看您的护照。', p: 'Qǐng gěi wǒ kànkan nín de hùzhào.', vi: 'Xin cho tôi xem hộ chiếu của quý khách.' },
        { s: '小兰', w: '好的，给你。', p: 'Hǎo de, gěi nǐ.', vi: 'Vâng, đây ạ.' },
        { s: '前台', w: '您的房间在八楼，这是钥匙。', p: 'Nín de fángjiān zài bā lóu, zhè shì yàoshi.', vi: 'Phòng của quý khách ở tầng 8, đây là chìa khóa.' },
        { s: '小兰', w: '谢谢！早餐几点开始？', p: 'Xièxie! Zǎocān jǐ diǎn kāishǐ?', vi: 'Cảm ơn! Bữa sáng mấy giờ bắt đầu?' },
        { s: '前台', w: '早上七点。', p: 'Zǎoshang qī diǎn.', vi: '7 giờ sáng ạ.' }
      ],
      reading: {
        title: '在酒店 – Ở khách sạn',
        text: [
          { w: '我在上海住了三晚。', p: 'Wǒ zài Shànghǎi zhù le sān wǎn.', vi: 'Tôi đã ở Thượng Hải ba đêm.' },
          { w: '酒店不大，可是很干净。', p: 'Jiǔdiàn bú dà, kěshì hěn gānjìng.', vi: 'Khách sạn không lớn nhưng rất sạch sẽ.' },
          { w: '我的房间在十楼，很安静。', p: 'Wǒ de fángjiān zài shí lóu, hěn ānjìng.', vi: 'Phòng của tôi ở tầng 10, rất yên tĩnh.' },
          { w: '早餐很好吃，我每天都吃很多。', p: 'Zǎocān hěn hǎochī, wǒ měitiān dōu chī hěn duō.', vi: 'Bữa sáng rất ngon, ngày nào tôi cũng ăn rất nhiều.' }
        ],
        qs: [
          { q: 'Người viết ở khách sạn mấy đêm?', o: ['2 đêm', '3 đêm', '10 đêm'], a: 1 },
          { q: 'Phòng ở tầng mấy?', o: ['Tầng 3', 'Tầng 8', 'Tầng 10'], a: 2 }
        ]
      },
      grammar: [
        '<b>Động từ + 了</b> = hành động đã xong: 我预订<b>了</b>一个房间 – Tôi <b>đã</b> đặt một phòng.',
        '<b>在 + số + 楼</b> = ở tầng…: 房间<b>在八楼</b> – Phòng ở tầng 8.',
        'Lặp động từ cho nhẹ nhàng: <b>看看</b> = xem qua một chút, <b>试试</b> = thử chút.',
        '<b>给你 (gěi nǐ)</b> = “Đây (gửi bạn)” – nói khi đưa đồ cho ai đó.'
      ]
    },
    {
      id: 'health', group: 'more', icon: '🏥', name: 'Đi khám bệnh & Khẩn cấp', sub: '看病',
      vocab: [
        { w: '医院', p: 'yīyuàn', vi: 'bệnh viện' },
        { w: '药', p: 'yào', vi: 'thuốc' },
        { w: '药店', p: 'yàodiàn', vi: 'hiệu thuốc' },
        { w: '疼', p: 'téng', vi: 'đau' },
        { w: '头', p: 'tóu', vi: 'đầu' },
        { w: '肚子', p: 'dùzi', vi: 'bụng' },
        { w: '发烧', p: 'fāshāo', vi: 'sốt' },
        { w: '感冒', p: 'gǎnmào', vi: 'cảm cúm' },
        { w: '不舒服', p: 'bù shūfu', vi: 'khó chịu, không khỏe' },
        { w: '休息', p: 'xiūxi', vi: 'nghỉ ngơi' },
        { w: '身体', p: 'shēntǐ', vi: 'cơ thể, sức khỏe' },
        { w: '帮助', p: 'bāngzhù', vi: 'giúp đỡ' },
        { w: '救命', p: 'jiùmìng', vi: 'cứu với!' },
        { w: '次', p: 'cì', vi: 'lần' }
      ],
      phrases: [
        { w: '我 不 舒服。', p: 'Wǒ bù shūfu.', vi: 'Tôi thấy không khỏe.' },
        { w: '我 头 疼。', p: 'Wǒ tóu téng.', vi: 'Tôi đau đầu.' },
        { w: '我 发烧 了。', p: 'Wǒ fāshāo le.', vi: 'Tôi bị sốt rồi.' },
        { w: '附近 有 药店 吗？', p: 'Fùjìn yǒu yàodiàn ma?', vi: 'Gần đây có hiệu thuốc không?' },
        { w: '请 帮 我 叫 救护车！', p: 'Qǐng bāng wǒ jiào jiùhùchē!', vi: 'Làm ơn gọi xe cấp cứu giúp tôi!' },
        { w: '一 天 吃 三 次。', p: 'Yì tiān chī sān cì.', vi: 'Ngày uống ba lần.' }
      ],
      dialogue: [
        { s: '医生', w: '你哪儿不舒服？', p: 'Nǐ nǎr bù shūfu?', vi: 'Bạn khó chịu ở đâu?' },
        { s: '小兰', w: '我头疼，肚子也疼。', p: 'Wǒ tóu téng, dùzi yě téng.', vi: 'Tôi đau đầu, bụng cũng đau.' },
        { s: '医生', w: '发烧吗？', p: 'Fāshāo ma?', vi: 'Có sốt không?' },
        { s: '小兰', w: '有一点儿发烧。', p: 'Yǒu yìdiǎnr fāshāo.', vi: 'Hơi sốt một chút.' },
        { s: '医生', w: '你感冒了。吃这个药，一天三次。', p: 'Nǐ gǎnmào le. Chī zhège yào, yì tiān sān cì.', vi: 'Bạn bị cảm rồi. Uống thuốc này, ngày ba lần.' },
        { s: '小兰', w: '谢谢医生！', p: 'Xièxie yīshēng!', vi: 'Cảm ơn bác sĩ!' },
        { s: '医生', w: '多喝水，好好休息。', p: 'Duō hē shuǐ, hǎohǎo xiūxi.', vi: 'Uống nhiều nước, nghỉ ngơi cho tốt nhé.' }
      ],
      reading: {
        title: '我感冒了 – Tôi bị cảm',
        text: [
          { w: '昨天我感冒了，头很疼。', p: 'Zuótiān wǒ gǎnmào le, tóu hěn téng.', vi: 'Hôm qua tôi bị cảm, đầu rất đau.' },
          { w: '我去医院看医生。', p: 'Wǒ qù yīyuàn kàn yīshēng.', vi: 'Tôi đến bệnh viện khám bác sĩ.' },
          { w: '医生说我要多喝水，多休息。', p: 'Yīshēng shuō wǒ yào duō hē shuǐ, duō xiūxi.', vi: 'Bác sĩ nói tôi phải uống nhiều nước, nghỉ ngơi nhiều.' },
          { w: '今天我的身体好多了。', p: 'Jīntiān wǒ de shēntǐ hǎo duō le.', vi: 'Hôm nay sức khỏe tôi đã tốt hơn nhiều.' }
        ],
        qs: [
          { q: 'Hôm qua người viết bị làm sao?', o: ['Bị cảm, đau đầu', 'Đau bụng', 'Bị ngã'], a: 0 },
          { q: 'Bác sĩ khuyên gì?', o: ['Uống nhiều cà phê', 'Uống nhiều nước, nghỉ ngơi', 'Đi chạy bộ'], a: 1 }
        ]
      },
      grammar: [
        '<b>Bộ phận + 疼</b> = đau…: 头<b>疼</b> (đau đầu), 肚子<b>疼</b> (đau bụng).',
        '<b>多 + động từ</b> = làm nhiều hơn: <b>多</b>喝水 (uống nhiều nước), <b>多</b>休息.',
        'Số lần: <b>一天三次</b> = một ngày ba lần (số + 次 đứng sau động từ hoặc cuối câu).',
        '📞 Số khẩn cấp ở Trung Quốc: <b>120</b> cấp cứu, <b>110</b> cảnh sát, <b>119</b> cứu hỏa.'
      ]
    },
    {
      id: 'work', group: 'more', icon: '💼', name: 'Công việc & Học tập', sub: '工作和学习',
      vocab: [
        { w: '公司', p: 'gōngsī', vi: 'công ty' },
        { w: '学校', p: 'xuéxiào', vi: 'trường học' },
        { w: '学生', p: 'xuésheng', vi: 'học sinh, sinh viên' },
        { w: '大学', p: 'dàxué', vi: 'đại học' },
        { w: '上课', p: 'shàngkè', vi: 'lên lớp, vào học' },
        { w: '下班', p: 'xiàbān', vi: 'tan làm' },
        { w: '会议', p: 'huìyì', vi: 'cuộc họp' },
        { w: '同事', p: 'tóngshì', vi: 'đồng nghiệp' },
        { w: '经理', p: 'jīnglǐ', vi: 'giám đốc, quản lý' },
        { w: '电脑', p: 'diànnǎo', vi: 'máy tính' },
        { w: '手机', p: 'shǒujī', vi: 'điện thoại di động' },
        { w: '工资', p: 'gōngzī', vi: 'tiền lương' },
        { w: '考试', p: 'kǎoshì', vi: 'thi, kỳ thi' },
        { w: '认真', p: 'rènzhēn', vi: 'chăm chỉ, nghiêm túc' }
      ],
      phrases: [
        { w: '你 在 哪儿 工作？', p: 'Nǐ zài nǎr gōngzuò?', vi: 'Bạn làm việc ở đâu?' },
        { w: '我 在 一 家 公司 工作。', p: 'Wǒ zài yì jiā gōngsī gōngzuò.', vi: 'Tôi làm việc ở một công ty.' },
        { w: '我 是 大学生。', p: 'Wǒ shì dàxuéshēng.', vi: 'Tôi là sinh viên đại học.' },
        { w: '你 几 点 下班？', p: 'Nǐ jǐ diǎn xiàbān?', vi: 'Mấy giờ bạn tan làm?' },
        { w: '明天 上午 有 会议。', p: 'Míngtiān shàngwǔ yǒu huìyì.', vi: 'Sáng mai có cuộc họp.' },
        { w: '我 的 同事 都 很 好。', p: 'Wǒ de tóngshì dōu hěn hǎo.', vi: 'Đồng nghiệp của tôi đều rất tốt.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你是学生吗？', p: 'Xiǎo Lán, nǐ shì xuésheng ma?', vi: 'Tiểu Lan, bạn là sinh viên à?' },
        { s: '小兰', w: '不是，我在一家越南公司工作。', p: 'Bú shì, wǒ zài yì jiā Yuènán gōngsī gōngzuò.', vi: 'Không, tôi làm ở một công ty Việt Nam.' },
        { s: '王明', w: '你每天几点下班？', p: 'Nǐ měitiān jǐ diǎn xiàbān?', vi: 'Hằng ngày mấy giờ bạn tan làm?' },
        { s: '小兰', w: '五点半下班。你呢？', p: 'Wǔ diǎn bàn xiàbān. Nǐ ne?', vi: '5 rưỡi tan làm. Còn bạn?' },
        { s: '王明', w: '我是大学生，学习经济。', p: 'Wǒ shì dàxuéshēng, xuéxí jīngjì.', vi: 'Tôi là sinh viên, học kinh tế.' },
        { s: '小兰', w: '下个月你有考试吗？', p: 'Xià gè yuè nǐ yǒu kǎoshì ma?', vi: 'Tháng sau bạn có thi không?' },
        { s: '王明', w: '有，所以我很忙。', p: 'Yǒu, suǒyǐ wǒ hěn máng.', vi: 'Có, vì vậy tôi rất bận.' }
      ],
      reading: {
        title: '我的工作 – Công việc của tôi',
        text: [
          { w: '我在河内一家公司工作。', p: 'Wǒ zài Hénèi yì jiā gōngsī gōngzuò.', vi: 'Tôi làm việc ở một công ty tại Hà Nội.' },
          { w: '我每天八点上班，五点下班。', p: 'Wǒ měitiān bā diǎn shàngbān, wǔ diǎn xiàbān.', vi: 'Hằng ngày tôi đi làm lúc 8 giờ, tan làm lúc 5 giờ.' },
          { w: '我的经理是中国人，所以我学习汉语。', p: 'Wǒ de jīnglǐ shì Zhōngguó rén, suǒyǐ wǒ xuéxí Hànyǔ.', vi: 'Quản lý của tôi là người Trung Quốc, vì vậy tôi học tiếng Trung.' },
          { w: '同事们都很认真，也很友好。', p: 'Tóngshìmen dōu hěn rènzhēn, yě hěn yǒuhǎo.', vi: 'Các đồng nghiệp đều rất chăm chỉ, cũng rất thân thiện.' }
        ],
        qs: [
          { q: 'Vì sao người viết học tiếng Trung?', o: ['Vì sắp đi du lịch', 'Vì quản lý là người Trung Quốc', 'Vì có bạn Trung Quốc'], a: 1 },
          { q: 'Người viết tan làm lúc mấy giờ?', o: ['5 giờ', '5 rưỡi', '8 giờ'], a: 0 }
        ]
      },
      grammar: [
        '<b>在 + nơi chốn + 工作</b> = làm việc ở…: 我<b>在</b>公司<b>工作</b>.',
        '<b>家 (jiā)</b> là lượng từ cho công ty, cửa hàng: 一<b>家</b>公司 – một công ty.',
        '<b>都 (dōu)</b> = đều, đứng trước động từ/tính từ: 同事<b>都</b>很好.',
        '<b>所以 (suǒyǐ)</b> = vì vậy, nên: 我有考试，<b>所以</b>很忙.'
      ]
    },
    {
      id: 'travel', group: 'trip', icon: '🗺️', name: 'Du lịch & Tham quan', sub: '旅游',
      vocab: [
        { w: '门票', p: 'ménpiào', vi: 'vé vào cửa' },
        { w: '票', p: 'piào', vi: 'vé' },
        { w: '火车', p: 'huǒchē', vi: 'tàu hỏa' },
        { w: '飞机', p: 'fēijī', vi: 'máy bay' },
        { w: '景点', p: 'jǐngdiǎn', vi: 'điểm tham quan' },
        { w: '拍照', p: 'pāizhào', vi: 'chụp ảnh' },
        { w: '地图', p: 'dìtú', vi: 'bản đồ' },
        { w: '有名', p: 'yǒumíng', vi: 'nổi tiếng' },
        { w: '漂亮', p: 'piàoliang', vi: 'đẹp' },
        { w: '好玩', p: 'hǎowán', vi: 'vui, thú vị' },
        { w: '坐', p: 'zuò', vi: 'ngồi; đi (xe, tàu…)' },
        { w: '开门', p: 'kāimén', vi: 'mở cửa' },
        { w: '关门', p: 'guānmén', vi: 'đóng cửa' },
        { w: '小时', p: 'xiǎoshí', vi: 'tiếng (giờ đồng hồ)' }
      ],
      phrases: [
        { w: '一 张 门票 多少 钱？', p: 'Yì zhāng ménpiào duōshao qián?', vi: 'Một vé vào cửa bao nhiêu tiền?' },
        { w: '可以 拍照 吗？', p: 'Kěyǐ pāizhào ma?', vi: 'Có được chụp ảnh không?' },
        { w: '请 帮 我 拍 一 张 照片。', p: 'Qǐng bāng wǒ pāi yì zhāng zhàopiàn.', vi: 'Làm ơn chụp giúp tôi một tấm ảnh.' },
        { w: '这里 几 点 关门？', p: 'Zhèlǐ jǐ diǎn guānmén?', vi: 'Ở đây mấy giờ đóng cửa?' },
        { w: '坐 火车 要 几 个 小时？', p: 'Zuò huǒchē yào jǐ gè xiǎoshí?', vi: 'Đi tàu hỏa mất mấy tiếng?' },
        { w: '长城 很 有名。', p: 'Chángchéng hěn yǒumíng.', vi: 'Vạn Lý Trường Thành rất nổi tiếng.' }
      ],
      dialogue: [
        { s: '小兰', w: '你好，一张门票多少钱？', p: 'Nǐ hǎo, yì zhāng ménpiào duōshao qián?', vi: 'Chào bạn, một vé vào cửa bao nhiêu tiền?' },
        { s: '工作人员', w: '四十块。', p: 'Sìshí kuài.', vi: '40 tệ.' },
        { s: '小兰', w: '这里几点关门？', p: 'Zhèlǐ jǐ diǎn guānmén?', vi: 'Ở đây mấy giờ đóng cửa?' },
        { s: '工作人员', w: '下午五点。', p: 'Xiàwǔ wǔ diǎn.', vi: '5 giờ chiều.' },
        { s: '小兰', w: '里面可以拍照吗？', p: 'Lǐmiàn kěyǐ pāizhào ma?', vi: 'Bên trong có được chụp ảnh không?' },
        { s: '工作人员', w: '可以，可是不能用闪光灯。', p: 'Kěyǐ, kěshì bù néng yòng shǎnguāngdēng.', vi: 'Được, nhưng không được dùng đèn flash.' }
      ],
      reading: {
        title: '去北京旅游 – Du lịch Bắc Kinh',
        text: [
          { w: '去年我去北京旅游了。', p: 'Qùnián wǒ qù Běijīng lǚyóu le.', vi: 'Năm ngoái tôi đã đi du lịch Bắc Kinh.' },
          { w: '我从河内坐飞机去，三个小时就到了。', p: 'Wǒ cóng Hénèi zuò fēijī qù, sān gè xiǎoshí jiù dào le.', vi: 'Tôi đi máy bay từ Hà Nội, ba tiếng là đến nơi.' },
          { w: '我去了长城和故宫，拍了很多照片。', p: 'Wǒ qù le Chángchéng hé Gùgōng, pāi le hěn duō zhàopiàn.', vi: 'Tôi đã đi Vạn Lý Trường Thành và Cố Cung, chụp rất nhiều ảnh.' },
          { w: '北京很漂亮，也很好玩。', p: 'Běijīng hěn piàoliang, yě hěn hǎowán.', vi: 'Bắc Kinh rất đẹp, cũng rất thú vị.' }
        ],
        qs: [
          { q: 'Người viết đến Bắc Kinh bằng gì?', o: ['Tàu hỏa', 'Máy bay', 'Xe khách'], a: 1 },
          { q: 'Chuyến đi mất bao lâu?', o: ['3 tiếng', '5 tiếng', '1 ngày'], a: 0 }
        ]
      },
      grammar: [
        '<b>张 (zhāng)</b> là lượng từ cho vật mỏng, phẳng: 一<b>张</b>门票 (một vé), 一<b>张</b>照片 (một tấm ảnh).',
        '<b>可以</b> = được phép; <b>不能</b> = không được: <b>可以</b>拍照，<b>不能</b>用闪光灯.',
        '<b>从 A 去 B</b> = từ A đi B: <b>从</b>河内<b>去</b>北京.',
        '<b>就 (jiù)</b> nhấn mạnh “sớm, nhanh”: 三个小时<b>就</b>到了 – ba tiếng <b>là</b> đến rồi.'
      ]
    },
    {
      id: 'airport', group: 'trip', icon: '✈️', name: 'Ở sân bay', sub: '在机场',
      vocab: [
        { w: '航班', p: 'hángbān', vi: 'chuyến bay' },
        { w: '登机牌', p: 'dēngjīpái', vi: 'thẻ lên máy bay' },
        { w: '行李', p: 'xíngli', vi: 'hành lý' },
        { w: '托运', p: 'tuōyùn', vi: 'ký gửi (hành lý)' },
        { w: '安检', p: 'ānjiǎn', vi: 'kiểm tra an ninh' },
        { w: '登机口', p: 'dēngjīkǒu', vi: 'cửa lên máy bay' },
        { w: '起飞', p: 'qǐfēi', vi: 'cất cánh' },
        { w: '到达', p: 'dàodá', vi: 'đến nơi' },
        { w: '晚点', p: 'wǎndiǎn', vi: 'trễ giờ, delay' },
        { w: '座位', p: 'zuòwèi', vi: 'chỗ ngồi' },
        { w: '靠窗', p: 'kào chuāng', vi: 'cạnh cửa sổ' },
        { w: '过道', p: 'guòdào', vi: 'lối đi' },
        { w: '公斤', p: 'gōngjīn', vi: 'ki-lô-gam' },
        { w: '海关', p: 'hǎiguān', vi: 'hải quan' }
      ],
      phrases: [
        { w: '我 要 办 登机 手续。', p: 'Wǒ yào bàn dēngjī shǒuxù.', vi: 'Tôi muốn làm thủ tục lên máy bay.' },
        { w: '我 有 一 件 行李 要 托运。', p: 'Wǒ yǒu yí jiàn xíngli yào tuōyùn.', vi: 'Tôi có một kiện hành lý cần ký gửi.' },
        { w: '我 想 要 靠窗 的 座位。', p: 'Wǒ xiǎng yào kào chuāng de zuòwèi.', vi: 'Tôi muốn chỗ ngồi cạnh cửa sổ.' },
        { w: '登机口 在 哪儿？', p: 'Dēngjīkǒu zài nǎr?', vi: 'Cửa lên máy bay ở đâu?' },
        { w: '航班 晚点 了 吗？', p: 'Hángbān wǎndiǎn le ma?', vi: 'Chuyến bay bị trễ à?' },
        { w: '几 点 开始 登机？', p: 'Jǐ diǎn kāishǐ dēngjī?', vi: 'Mấy giờ bắt đầu lên máy bay?' }
      ],
      dialogue: [
        { s: '工作人员', w: '您好，请给我您的护照。', p: 'Nín hǎo, qǐng gěi wǒ nín de hùzhào.', vi: 'Xin chào, cho tôi xin hộ chiếu của quý khách.' },
        { s: '小兰', w: '给你。我去上海。', p: 'Gěi nǐ. Wǒ qù Shànghǎi.', vi: 'Đây ạ. Tôi đi Thượng Hải.' },
        { s: '工作人员', w: '您有行李要托运吗？', p: 'Nín yǒu xíngli yào tuōyùn ma?', vi: 'Quý khách có hành lý cần ký gửi không?' },
        { s: '小兰', w: '有一件，二十公斤。', p: 'Yǒu yí jiàn, èrshí gōngjīn.', vi: 'Có một kiện, 20 cân.' },
        { s: '工作人员', w: '您要靠窗还是靠过道的座位？', p: 'Nín yào kào chuāng háishi kào guòdào de zuòwèi?', vi: 'Quý khách muốn ghế cạnh cửa sổ hay cạnh lối đi?' },
        { s: '小兰', w: '靠窗的，谢谢。', p: 'Kào chuāng de, xièxie.', vi: 'Cạnh cửa sổ, cảm ơn.' },
        { s: '工作人员', w: '这是您的登机牌。登机口是十二号，九点半开始登机。', p: 'Zhè shì nín de dēngjīpái. Dēngjīkǒu shì shí\'èr hào, jiǔ diǎn bàn kāishǐ dēngjī.', vi: 'Đây là thẻ lên máy bay. Cửa số 12, 9 rưỡi bắt đầu lên máy bay.' }
      ],
      reading: {
        title: '第一次坐飞机 – Lần đầu đi máy bay',
        text: [
          { w: '上个月我第一次坐飞机。', p: 'Shàng gè yuè wǒ dì yī cì zuò fēijī.', vi: 'Tháng trước tôi đi máy bay lần đầu tiên.' },
          { w: '我早上六点到机场，先托运行李，然后过安检。', p: 'Wǒ zǎoshang liù diǎn dào jīchǎng, xiān tuōyùn xíngli, ránhòu guò ānjiǎn.', vi: '6 giờ sáng tôi đến sân bay, trước tiên ký gửi hành lý, sau đó qua kiểm tra an ninh.' },
          { w: '可是航班晚点了一个小时。', p: 'Kěshì hángbān wǎndiǎn le yí gè xiǎoshí.', vi: 'Nhưng chuyến bay bị trễ một tiếng.' },
          { w: '我坐在靠窗的座位，看到了很美的云。', p: 'Wǒ zuò zài kào chuāng de zuòwèi, kàndào le hěn měi de yún.', vi: 'Tôi ngồi ghế cạnh cửa sổ, nhìn thấy những đám mây rất đẹp.' }
        ],
        qs: [
          { q: 'Chuyến bay bị trễ bao lâu?', o: ['30 phút', '1 tiếng', '2 tiếng'], a: 1 },
          { q: 'Người viết ngồi ghế nào?', o: ['Cạnh cửa sổ', 'Cạnh lối đi', 'Ở giữa'], a: 0 }
        ]
      },
      grammar: [
        '<b>A 还是 B？</b> = A hay B? (câu hỏi lựa chọn): 靠窗<b>还是</b>靠过道？',
        '<b>先 … 然后 …</b> = trước tiên … sau đó …: <b>先</b>托运行李，<b>然后</b>过安检.',
        '<b>第一次</b> = lần đầu tiên: 我<b>第一次</b>坐飞机.',
        '<b>件 (jiàn)</b> là lượng từ cho hành lý, quần áo: 一<b>件</b>行李 – một kiện hành lý.'
      ]
    },
    {
      id: 'transport', group: 'trip', icon: '🚇', name: 'Xe buýt, tàu điện & Mua vé', sub: '公共交通',
      vocab: [
        { w: '公交车', p: 'gōngjiāochē', vi: 'xe buýt' },
        { w: '地铁', p: 'dìtiě', vi: 'tàu điện ngầm' },
        { w: '高铁', p: 'gāotiě', vi: 'tàu cao tốc' },
        { w: '火车站', p: 'huǒchēzhàn', vi: 'ga tàu hỏa' },
        { w: '车站', p: 'chēzhàn', vi: 'bến xe, trạm xe' },
        { w: '买票', p: 'mǎi piào', vi: 'mua vé' },
        { w: '单程', p: 'dānchéng', vi: 'một chiều' },
        { w: '往返', p: 'wǎngfǎn', vi: 'khứ hồi' },
        { w: '换车', p: 'huàn chē', vi: 'đổi xe, chuyển tuyến' },
        { w: '上车', p: 'shàng chē', vi: 'lên xe' },
        { w: '下车', p: 'xià chē', vi: 'xuống xe' },
        { w: '号线', p: 'hào xiàn', vi: 'tuyến số…' },
        { w: '下一站', p: 'xià yí zhàn', vi: 'trạm/ga tiếp theo' },
        { w: '方便', p: 'fāngbiàn', vi: 'tiện lợi' }
      ],
      phrases: [
        { w: '去 机场 坐 几 路 公交车？', p: 'Qù jīchǎng zuò jǐ lù gōngjiāochē?', vi: 'Đi sân bay thì đi xe buýt số mấy?' },
        { w: '我 要 一 张 去 上海 的 票。', p: 'Wǒ yào yì zhāng qù Shànghǎi de piào.', vi: 'Tôi muốn một vé đi Thượng Hải.' },
        { w: '要 单程 还是 往返？', p: 'Yào dānchéng háishi wǎngfǎn?', vi: 'Một chiều hay khứ hồi?' },
        { w: '在 哪儿 换车？', p: 'Zài nǎr huàn chē?', vi: 'Đổi xe ở đâu?' },
        { w: '下 一 站 是 哪儿？', p: 'Xià yí zhàn shì nǎr?', vi: 'Trạm tiếp theo là đâu?' },
        { w: '到 了 请 告诉 我。', p: 'Dào le qǐng gàosu wǒ.', vi: 'Đến nơi xin báo cho tôi.' }
      ],
      dialogue: [
        { s: '小兰', w: '你好，我要一张去上海的高铁票。', p: 'Nǐ hǎo, wǒ yào yì zhāng qù Shànghǎi de gāotiě piào.', vi: 'Chào bạn, tôi muốn một vé tàu cao tốc đi Thượng Hải.' },
        { s: '售票员', w: '今天的还是明天的？', p: 'Jīntiān de háishi míngtiān de?', vi: 'Vé hôm nay hay ngày mai?' },
        { s: '小兰', w: '明天上午的。', p: 'Míngtiān shàngwǔ de.', vi: 'Sáng mai.' },
        { s: '售票员', w: '单程还是往返？', p: 'Dānchéng háishi wǎngfǎn?', vi: 'Một chiều hay khứ hồi?' },
        { s: '小兰', w: '单程。多少钱？', p: 'Dānchéng. Duōshao qián?', vi: 'Một chiều. Bao nhiêu tiền?' },
        { s: '售票员', w: '五百五十三块。', p: 'Wǔbǎi wǔshísān kuài.', vi: '553 tệ.' },
        { s: '小兰', w: '可以用手机付吗？', p: 'Kěyǐ yòng shǒujī fù ma?', vi: 'Trả bằng điện thoại được không?' },
        { s: '售票员', w: '可以。', p: 'Kěyǐ.', vi: 'Được.' }
      ],
      reading: {
        title: '坐地铁 – Đi tàu điện ngầm',
        text: [
          { w: '北京的地铁很方便。', p: 'Běijīng de dìtiě hěn fāngbiàn.', vi: 'Tàu điện ngầm ở Bắc Kinh rất tiện lợi.' },
          { w: '我每天坐一号线去公司，在国贸站换十号线。', p: 'Wǒ měitiān zuò yī hào xiàn qù gōngsī, zài Guómào zhàn huàn shí hào xiàn.', vi: 'Hằng ngày tôi đi tuyến 1 đến công ty, đổi sang tuyến 10 ở ga Quốc Mậu.' },
          { w: '地铁票不贵，三四块钱。', p: 'Dìtiě piào bú guì, sān sì kuài qián.', vi: 'Vé tàu điện không đắt, khoảng ba bốn tệ.' },
          { w: '早上人很多，所以我常常没有座位。', p: 'Zǎoshang rén hěn duō, suǒyǐ wǒ chángcháng méiyǒu zuòwèi.', vi: 'Buổi sáng rất đông người, vì vậy tôi thường không có chỗ ngồi.' }
        ],
        qs: [
          { q: 'Người viết đổi tuyến ở ga nào?', o: ['Ga Quốc Mậu', 'Ga Bắc Kinh', 'Ga sân bay'], a: 0 },
          { q: 'Vì sao người viết thường không có chỗ ngồi?', o: ['Vì tàu nhỏ', 'Vì buổi sáng đông người', 'Vì vé đắt'], a: 1 }
        ]
      },
      grammar: [
        'Hỏi xe buýt số mấy: <b>几路</b>公交车？ → 一<b>路</b> (tuyến 1), 十五<b>路</b> (tuyến 15). Tàu điện dùng <b>号线</b>: 一<b>号线</b>.',
        '<b>… 的</b> thay cho danh từ đã biết: 明天上午<b>的</b> = (vé) sáng mai.',
        '<b>用 + công cụ + động từ</b> = dùng… để…: <b>用</b>手机付 – trả bằng điện thoại.',
        'Ở Trung Quốc, đi tàu hỏa / tàu cao tốc phải có <b>hộ chiếu</b> khi mua vé và qua cổng.'
      ]
    },
    {
      id: 'taxi', group: 'trip', icon: '🚕', name: 'Đi taxi & Gọi xe', sub: '打车',
      vocab: [
        { w: '打车', p: 'dǎchē', vi: 'bắt taxi, gọi xe' },
        { w: '司机', p: 'sījī', vi: 'tài xế' },
        { w: '师傅', p: 'shīfu', vi: 'bác tài (cách gọi lịch sự)' },
        { w: '地址', p: 'dìzhǐ', vi: 'địa chỉ' },
        { w: '堵车', p: 'dǔchē', vi: 'tắc đường' },
        { w: '快', p: 'kuài', vi: 'nhanh' },
        { w: '慢', p: 'màn', vi: 'chậm' },
        { w: '停', p: 'tíng', vi: 'dừng' },
        { w: '拐', p: 'guǎi', vi: 'rẽ' },
        { w: '路口', p: 'lùkǒu', vi: 'ngã tư, giao lộ' },
        { w: '到', p: 'dào', vi: 'đến' },
        { w: '发票', p: 'fāpiào', vi: 'hóa đơn' },
        { w: '微信', p: 'Wēixìn', vi: 'WeChat' },
        { w: '支付宝', p: 'Zhīfùbǎo', vi: 'Alipay' }
      ],
      phrases: [
        { w: '师傅，去 这个 地址。', p: 'Shīfu, qù zhège dìzhǐ.', vi: 'Bác tài, cho tôi đến địa chỉ này.' },
        { w: '去 火车站 要 多 长 时间？', p: 'Qù huǒchēzhàn yào duō cháng shíjiān?', vi: 'Đến ga tàu mất bao lâu?' },
        { w: '请 开 慢 一点儿。', p: 'Qǐng kāi màn yìdiǎnr.', vi: 'Làm ơn lái chậm một chút.' },
        { w: '前面 路口 停 一下。', p: 'Qiánmiàn lùkǒu tíng yíxià.', vi: 'Dừng ở ngã tư phía trước nhé.' },
        { w: '可以 用 微信 付 吗？', p: 'Kěyǐ yòng Wēixìn fù ma?', vi: 'Trả bằng WeChat được không?' },
        { w: '请 给 我 发票。', p: 'Qǐng gěi wǒ fāpiào.', vi: 'Làm ơn cho tôi hóa đơn.' }
      ],
      dialogue: [
        { s: '小兰', w: '师傅，去火车站。', p: 'Shīfu, qù huǒchēzhàn.', vi: 'Bác tài, cho tôi đến ga tàu.' },
        { s: '司机', w: '好的。你赶火车吗？', p: 'Hǎo de. Nǐ gǎn huǒchē ma?', vi: 'Được. Cô đang vội bắt tàu à?' },
        { s: '小兰', w: '对，十点的火车。要多长时间？', p: 'Duì, shí diǎn de huǒchē. Yào duō cháng shíjiān?', vi: 'Vâng, tàu 10 giờ. Mất bao lâu ạ?' },
        { s: '司机', w: '现在堵车，大概三十分钟。', p: 'Xiànzài dǔchē, dàgài sānshí fēnzhōng.', vi: 'Giờ đang tắc đường, khoảng 30 phút.' },
        { s: '小兰', w: '到了。多少钱？', p: 'Dào le. Duōshao qián?', vi: 'Đến rồi. Bao nhiêu tiền ạ?' },
        { s: '司机', w: '四十二块。', p: 'Sìshí\'èr kuài.', vi: '42 tệ.' },
        { s: '小兰', w: '可以用支付宝吗？', p: 'Kěyǐ yòng Zhīfùbǎo ma?', vi: 'Trả bằng Alipay được không?' },
        { s: '司机', w: '可以，扫这个码。', p: 'Kěyǐ, sǎo zhège mǎ.', vi: 'Được, quét mã này nhé.' }
      ],
      reading: {
        title: '在中国打车 – Gọi xe ở Trung Quốc',
        text: [
          { w: '在中国，很多人用手机打车。', p: 'Zài Zhōngguó, hěn duō rén yòng shǒujī dǎchē.', vi: 'Ở Trung Quốc, nhiều người gọi xe bằng điện thoại.' },
          { w: '上车以后，司机会问你手机号的后四位。', p: 'Shàng chē yǐhòu, sījī huì wèn nǐ shǒujī hào de hòu sì wèi.', vi: 'Sau khi lên xe, tài xế sẽ hỏi bốn số cuối điện thoại của bạn.' },
          { w: '下车的时候，可以用微信或者支付宝付钱。', p: 'Xià chē de shíhou, kěyǐ yòng Wēixìn huòzhě Zhīfùbǎo fù qián.', vi: 'Khi xuống xe, có thể trả tiền bằng WeChat hoặc Alipay.' },
          { w: '叫司机的时候，可以说“师傅”。', p: 'Jiào sījī de shíhou, kěyǐ shuō “shīfu”.', vi: 'Khi gọi tài xế, có thể nói “shīfu” (bác tài).' }
        ],
        qs: [
          { q: 'Sau khi lên xe, tài xế thường hỏi gì?', o: ['Tên của bạn', 'Bốn số cuối điện thoại', 'Số hộ chiếu'], a: 1 },
          { q: 'Gọi tài xế lịch sự thế nào?', o: ['师傅 (shīfu)', '老师 (lǎoshī)', '老板 (lǎobǎn)'], a: 0 }
        ]
      },
      grammar: [
        '<b>师傅 (shīfu)</b> = cách gọi lịch sự với tài xế, thợ sửa chữa, đầu bếp…',
        '<b>多长时间</b> = mất bao lâu: 要<b>多长时间</b>？',
        '<b>Động từ + 一下</b> = làm một chút (nghe nhẹ nhàng, lịch sự): 停<b>一下</b>.',
        '<b>… 以后</b> = sau khi…; <b>… 的时候</b> = khi…; <b>或者</b> = hoặc.'
      ]
    },
    {
      id: 'money', group: 'trip', icon: '💱', name: 'Đổi tiền & Thanh toán', sub: '换钱和付钱',
      vocab: [
        { w: '换钱', p: 'huànqián', vi: 'đổi tiền' },
        { w: '银行', p: 'yínháng', vi: 'ngân hàng' },
        { w: '人民币', p: 'rénmínbì', vi: 'nhân dân tệ' },
        { w: '越南盾', p: 'Yuènán dùn', vi: 'đồng Việt Nam' },
        { w: '美元', p: 'měiyuán', vi: 'đô la Mỹ' },
        { w: '汇率', p: 'huìlǜ', vi: 'tỷ giá' },
        { w: '现金', p: 'xiànjīn', vi: 'tiền mặt' },
        { w: '刷卡', p: 'shuākǎ', vi: 'quẹt thẻ' },
        { w: '扫码', p: 'sǎomǎ', vi: 'quét mã' },
        { w: '付钱', p: 'fù qián', vi: 'trả tiền' },
        { w: '找钱', p: 'zhǎoqián', vi: 'trả lại tiền thừa' },
        { w: '取钱', p: 'qǔqián', vi: 'rút tiền' },
        { w: '取款机', p: 'qǔkuǎnjī', vi: 'máy ATM' },
        { w: '元', p: 'yuán', vi: 'tệ (đơn vị tiền)' }
      ],
      phrases: [
        { w: '哪儿 可以 换钱？', p: 'Nǎr kěyǐ huànqián?', vi: 'Có thể đổi tiền ở đâu?' },
        { w: '今天 的 汇率 是 多少？', p: 'Jīntiān de huìlǜ shì duōshao?', vi: 'Tỷ giá hôm nay là bao nhiêu?' },
        { w: '我 想 换 五百 美元。', p: 'Wǒ xiǎng huàn wǔbǎi měiyuán.', vi: 'Tôi muốn đổi 500 đô la.' },
        { w: '可以 刷卡 吗？', p: 'Kěyǐ shuākǎ ma?', vi: 'Quẹt thẻ được không?' },
        { w: '附近 有 取款机 吗？', p: 'Fùjìn yǒu qǔkuǎnjī ma?', vi: 'Gần đây có máy ATM không?' },
        { w: '你 找 错 钱 了。', p: 'Nǐ zhǎo cuò qián le.', vi: 'Bạn trả lại tiền thừa nhầm rồi.' }
      ],
      dialogue: [
        { s: '小兰', w: '你好，我想换钱。', p: 'Nǐ hǎo, wǒ xiǎng huànqián.', vi: 'Chào bạn, tôi muốn đổi tiền.' },
        { s: '职员', w: '您换什么钱？', p: 'Nín huàn shénme qián?', vi: 'Quý khách đổi tiền gì ạ?' },
        { s: '小兰', w: '我想把美元换成人民币。今天的汇率是多少？', p: 'Wǒ xiǎng bǎ měiyuán huànchéng rénmínbì. Jīntiān de huìlǜ shì duōshao?', vi: 'Tôi muốn đổi đô la sang nhân dân tệ. Tỷ giá hôm nay bao nhiêu?' },
        { s: '职员', w: '一美元换七块一。', p: 'Yì měiyuán huàn qī kuài yī.', vi: '1 đô đổi được 7,1 tệ.' },
        { s: '小兰', w: '我换三百美元。', p: 'Wǒ huàn sānbǎi měiyuán.', vi: 'Tôi đổi 300 đô.' },
        { s: '职员', w: '好的，请给我您的护照。这是两千一百三十块。', p: 'Hǎo de, qǐng gěi wǒ nín de hùzhào. Zhè shì liǎngqiān yìbǎi sānshí kuài.', vi: 'Vâng, cho tôi xin hộ chiếu. Đây là 2.130 tệ.' }
      ],
      reading: {
        title: '在中国付钱 – Trả tiền ở Trung Quốc',
        text: [
          { w: '在中国，很多人不用现金。', p: 'Zài Zhōngguó, hěn duō rén bú yòng xiànjīn.', vi: 'Ở Trung Quốc, nhiều người không dùng tiền mặt.' },
          { w: '买东西的时候，他们用手机扫码付钱。', p: 'Mǎi dōngxi de shíhou, tāmen yòng shǒujī sǎomǎ fù qián.', vi: 'Khi mua đồ, họ dùng điện thoại quét mã để trả tiền.' },
          { w: '外国游客也可以用支付宝，可以绑定外国的银行卡。', p: 'Wàiguó yóukè yě kěyǐ yòng Zhīfùbǎo, kěyǐ bǎngdìng wàiguó de yínhángkǎ.', vi: 'Khách du lịch nước ngoài cũng có thể dùng Alipay, liên kết được thẻ ngân hàng nước ngoài.' },
          { w: '可是最好也带一点儿现金。', p: 'Kěshì zuìhǎo yě dài yìdiǎnr xiànjīn.', vi: 'Nhưng tốt nhất cũng nên mang theo một ít tiền mặt.' }
        ],
        qs: [
          { q: 'Người Trung Quốc thường trả tiền bằng cách nào?', o: ['Tiền mặt', 'Quét mã bằng điện thoại', 'Séc'], a: 1 },
          { q: 'Bài đọc khuyên khách du lịch điều gì?', o: ['Không cần mang tiền mặt', 'Nên mang theo một ít tiền mặt', 'Chỉ dùng thẻ'], a: 1 }
        ]
      },
      grammar: [
        '<b>把 A 换成 B</b> = đổi A thành B: <b>把</b>美元<b>换成</b>人民币.',
        'Nói số tiền lẻ: 七<b>块</b>一 = 7,1 tệ; 三<b>块</b>五 = 3,5 tệ.',
        '<b>最好</b> = tốt nhất là…: <b>最好</b>带一点儿现金.',
        'Tỷ giá trong bài chỉ là ví dụ – hãy xem tỷ giá thật trước khi đổi tiền.'
      ]
    },
    {
      id: 'trouble', group: 'trip', icon: '🆘', name: 'Gặp sự cố khi du lịch', sub: '遇到麻烦',
      vocab: [
        { w: '丢', p: 'diū', vi: 'mất, đánh rơi' },
        { w: '钱包', p: 'qiánbāo', vi: 'ví tiền' },
        { w: '包', p: 'bāo', vi: 'túi, cặp' },
        { w: '找', p: 'zhǎo', vi: 'tìm' },
        { w: '迷路', p: 'mílù', vi: 'lạc đường' },
        { w: '警察', p: 'jǐngchá', vi: 'cảnh sát' },
        { w: '派出所', p: 'pàichūsuǒ', vi: 'đồn công an' },
        { w: '大使馆', p: 'dàshǐguǎn', vi: 'đại sứ quán' },
        { w: '小偷', p: 'xiǎotōu', vi: 'kẻ trộm' },
        { w: '着急', p: 'zháojí', vi: 'lo lắng, sốt ruột' },
        { w: '帮忙', p: 'bāngmáng', vi: 'giúp đỡ' },
        { w: '电话', p: 'diànhuà', vi: 'điện thoại' },
        { w: '号码', p: 'hàomǎ', vi: 'số (điện thoại…)' },
        { w: '小心', p: 'xiǎoxīn', vi: 'cẩn thận' }
      ],
      phrases: [
        { w: '我 的 钱包 丢 了。', p: 'Wǒ de qiánbāo diū le.', vi: 'Tôi bị mất ví rồi.' },
        { w: '我 迷路 了。', p: 'Wǒ mílù le.', vi: 'Tôi bị lạc đường rồi.' },
        { w: '你 能 帮 我 一下 吗？', p: 'Nǐ néng bāng wǒ yíxià ma?', vi: 'Bạn có thể giúp tôi một chút không?' },
        { w: '派出所 在 哪儿？', p: 'Pàichūsuǒ zài nǎr?', vi: 'Đồn công an ở đâu?' },
        { w: '我 听 不 懂。', p: 'Wǒ tīng bu dǒng.', vi: 'Tôi nghe không hiểu.' },
        { w: '请 说 慢 一点儿。', p: 'Qǐng shuō màn yìdiǎnr.', vi: 'Làm ơn nói chậm một chút.' }
      ],
      dialogue: [
        { s: '小兰', w: '警察先生，我的包丢了！', p: 'Jǐngchá xiānsheng, wǒ de bāo diū le!', vi: 'Anh cảnh sát ơi, tôi bị mất túi rồi!' },
        { s: '警察', w: '别着急。在哪儿丢的？', p: 'Bié zháojí. Zài nǎr diū de?', vi: 'Đừng lo. Mất ở đâu?' },
        { s: '小兰', w: '在地铁上。', p: 'Zài dìtiě shang.', vi: 'Trên tàu điện ngầm.' },
        { s: '警察', w: '包里有什么？', p: 'Bāo li yǒu shénme?', vi: 'Trong túi có gì?' },
        { s: '小兰', w: '有钱包、手机和护照。', p: 'Yǒu qiánbāo, shǒujī hé hùzhào.', vi: 'Có ví, điện thoại và hộ chiếu.' },
        { s: '警察', w: '请写一下你的名字和电话号码。我们帮你找。', p: 'Qǐng xiě yíxià nǐ de míngzi hé diànhuà hàomǎ. Wǒmen bāng nǐ zhǎo.', vi: 'Hãy viết tên và số điện thoại của cô. Chúng tôi sẽ giúp tìm.' },
        { s: '小兰', w: '谢谢您！', p: 'Xièxie nín!', vi: 'Cảm ơn anh!' }
      ],
      reading: {
        title: '我迷路了 – Tôi bị lạc',
        text: [
          { w: '昨天晚上我一个人去逛街，迷路了。', p: 'Zuótiān wǎnshang wǒ yí gè rén qù guàngjiē, mílù le.', vi: 'Tối qua tôi đi dạo phố một mình và bị lạc.' },
          { w: '我的手机也没电了。', p: 'Wǒ de shǒujī yě méi diàn le.', vi: 'Điện thoại của tôi cũng hết pin.' },
          { w: '我很着急，就问了一个警察。', p: 'Wǒ hěn zháojí, jiù wèn le yí gè jǐngchá.', vi: 'Tôi rất lo, nên đã hỏi một anh cảnh sát.' },
          { w: '他很热情，把我送回了酒店。', p: 'Tā hěn rèqíng, bǎ wǒ sòng huí le jiǔdiàn.', vi: 'Anh ấy rất nhiệt tình, đưa tôi về tận khách sạn.' }
        ],
        qs: [
          { q: 'Điện thoại của người viết làm sao?', o: ['Bị mất', 'Hết pin', 'Bị hỏng'], a: 1 },
          { q: 'Ai đã giúp người viết?', o: ['Tài xế taxi', 'Một người bạn', 'Một anh cảnh sát'], a: 2 }
        ]
      },
      grammar: [
        '<b>别 + động từ</b> = đừng…: <b>别</b>着急 – Đừng lo.',
        '<b>听不懂</b> = nghe không hiểu; <b>听得懂</b> = nghe hiểu được (bổ ngữ khả năng).',
        '<b>能 … 吗？</b> = có thể … không?: 你<b>能</b>帮我一下<b>吗</b>？',
        '🆘 Mất hộ chiếu: báo công an (<b>110</b>) để lấy giấy xác nhận, rồi liên hệ <b>Đại sứ quán / Tổng lãnh sự quán Việt Nam</b> để làm giấy tờ về nước.'
      ]
    },
    {
      id: 'cafe', group: 'more', icon: '☕', name: 'Quán cà phê & Trà sữa', sub: '在咖啡店',
      vocab: [
        { w: '咖啡', p: 'kāfēi', vi: 'cà phê' },
        { w: '奶茶', p: 'nǎichá', vi: 'trà sữa' },
        { w: '茶', p: 'chá', vi: 'trà' },
        { w: '冰', p: 'bīng', vi: 'đá, lạnh' },
        { w: '热', p: 'rè', vi: 'nóng' },
        { w: '糖', p: 'táng', vi: 'đường' },
        { w: '杯', p: 'bēi', vi: 'cốc, ly (lượng từ)' },
        { w: '大杯', p: 'dà bēi', vi: 'cỡ lớn' },
        { w: '中杯', p: 'zhōng bēi', vi: 'cỡ vừa' },
        { w: '带走', p: 'dàizǒu', vi: 'mang đi' },
        { w: '店', p: 'diàn', vi: 'cửa hàng, quán' },
        { w: '要', p: 'yào', vi: 'muốn, lấy (khi gọi món)' },
        { w: '甜', p: 'tián', vi: 'ngọt' },
        { w: '少', p: 'shǎo', vi: 'ít' }
      ],
      phrases: [
        { w: '我 要 一 杯 咖啡。', p: 'Wǒ yào yì bēi kāfēi.', vi: 'Cho tôi một cốc cà phê.' },
        { w: '要 冰 的 还是 热 的？', p: 'Yào bīng de háishi rè de?', vi: 'Lấy lạnh hay nóng?' },
        { w: '少 糖，少 冰。', p: 'Shǎo táng, shǎo bīng.', vi: 'Ít đường, ít đá.' },
        { w: '在 这儿 喝 还是 带走？', p: 'Zài zhèr hē háishi dàizǒu?', vi: 'Uống ở đây hay mang đi?' },
        { w: '带走，谢谢。', p: 'Dàizǒu, xièxie.', vi: 'Mang đi, cảm ơn.' },
        { w: '可以 扫码 付 吗？', p: 'Kěyǐ sǎomǎ fù ma?', vi: 'Quét mã thanh toán được không?' }
      ],
      dialogue: [
        { s: '店员', w: '你好，请问要喝什么？', p: 'Nǐ hǎo, qǐngwèn yào hē shénme?', vi: 'Xin chào, bạn muốn uống gì?' },
        { s: '小兰', w: '我要一杯奶茶，大杯的。', p: 'Wǒ yào yì bēi nǎichá, dà bēi de.', vi: 'Cho tôi một ly trà sữa, cỡ lớn.' },
        { s: '店员', w: '要冰的还是热的？', p: 'Yào bīng de háishi rè de?', vi: 'Lấy lạnh hay nóng ạ?' },
        { s: '小兰', w: '冰的，少糖。', p: 'Bīng de, shǎo táng.', vi: 'Lạnh, ít đường.' },
        { s: '店员', w: '在这儿喝还是带走？', p: 'Zài zhèr hē háishi dàizǒu?', vi: 'Uống ở đây hay mang đi ạ?' },
        { s: '小兰', w: '带走。可以扫码付吗？', p: 'Dàizǒu. Kěyǐ sǎomǎ fù ma?', vi: 'Mang đi. Quét mã trả tiền được không?' },
        { s: '店员', w: '可以，一共十八块。', p: 'Kěyǐ, yígòng shíbā kuài.', vi: 'Được ạ, tổng cộng 18 tệ.' }
      ],
      reading: {
        title: '我喜欢喝奶茶 – Tôi thích uống trà sữa',
        text: [
          { w: '我很喜欢喝奶茶。', p: 'Wǒ hěn xǐhuan hē nǎichá.', vi: 'Tôi rất thích uống trà sữa.' },
          { w: '学校旁边有一家奶茶店。', p: 'Xuéxiào pángbiān yǒu yì jiā nǎichá diàn.', vi: 'Bên cạnh trường có một quán trà sữa.' },
          { w: '我每次都要大杯的，少糖少冰。', p: 'Wǒ měi cì dōu yào dà bēi de, shǎo táng shǎo bīng.', vi: 'Lần nào tôi cũng lấy cỡ lớn, ít đường ít đá.' },
          { w: '我的朋友不喜欢甜的，他喜欢喝咖啡。', p: 'Wǒ de péngyou bù xǐhuan tián de, tā xǐhuan hē kāfēi.', vi: 'Bạn tôi không thích đồ ngọt, cậu ấy thích uống cà phê.' }
        ],
        qs: [
          { q: 'Quán trà sữa ở đâu?', o: ['Bên cạnh trường', 'Bên cạnh nhà', 'Trong siêu thị'], a: 0 },
          { q: 'Bạn của người viết thích uống gì?', o: ['Trà sữa', 'Cà phê', 'Trà'], a: 1 }
        ]
      },
      grammar: [
        '<b>A 还是 B?</b> = A hay B? (câu hỏi lựa chọn): 冰的<b>还是</b>热的? – Lạnh <b>hay</b> nóng?',
        '<b>Số + 杯 + đồ uống</b>: 一<b>杯</b>咖啡 – một cốc cà phê. Đứng trước thanh 1, 2, 3, 一 đọc là <b>yì</b> (一杯 yì bēi); trước thanh 4 đọc là <b>yí</b> (一个 yí ge).',
        '<b>的</b> thay cho danh từ đã biết: 冰<b>的</b> = loại lạnh, 大杯<b>的</b> = loại cỡ lớn.',
        '<b>一共</b> = tổng cộng: <b>一共</b>十八块 – tổng cộng 18 tệ.'
      ]
    },
    {
      id: 'clothes', group: 'more', icon: '👕', name: 'Quần áo & Màu sắc', sub: '衣服和颜色',
      vocab: [
        { w: '颜色', p: 'yánsè', vi: 'màu sắc' },
        { w: '红色', p: 'hóngsè', vi: 'màu đỏ' },
        { w: '白色', p: 'báisè', vi: 'màu trắng' },
        { w: '黑色', p: 'hēisè', vi: 'màu đen' },
        { w: '蓝色', p: 'lánsè', vi: 'màu xanh dương' },
        { w: '绿色', p: 'lǜsè', vi: 'màu xanh lá' },
        { w: '黄色', p: 'huángsè', vi: 'màu vàng' },
        { w: '裤子', p: 'kùzi', vi: 'quần' },
        { w: '裙子', p: 'qúnzi', vi: 'váy' },
        { w: '鞋', p: 'xié', vi: 'giày' },
        { w: '帽子', p: 'màozi', vi: 'mũ' },
        { w: '穿', p: 'chuān', vi: 'mặc, đi (giày)' },
        { w: '试', p: 'shì', vi: 'thử' },
        { w: '合适', p: 'héshì', vi: 'vừa, hợp' },
        { w: '漂亮', p: 'piàoliang', vi: 'đẹp' }
      ],
      phrases: [
        { w: '你 喜欢 什么 颜色？', p: 'Nǐ xǐhuan shénme yánsè?', vi: 'Bạn thích màu gì?' },
        { w: '我 喜欢 蓝色。', p: 'Wǒ xǐhuan lánsè.', vi: 'Tôi thích màu xanh dương.' },
        { w: '有 黑色 的 吗？', p: 'Yǒu hēisè de ma?', vi: 'Có màu đen không?' },
        { w: '我 可以 试 一下 吗？', p: 'Wǒ kěyǐ shì yíxià ma?', vi: 'Tôi thử một chút được không?' },
        { w: '试衣间 在 哪儿？', p: 'Shìyījiān zài nǎr?', vi: 'Phòng thử đồ ở đâu?' },
        { w: '这 条 裤子 有点儿 小。', p: 'Zhè tiáo kùzi yǒudiǎnr xiǎo.', vi: 'Cái quần này hơi nhỏ.' },
        { w: '你 穿 多 大 号？', p: 'Nǐ chuān duō dà hào?', vi: 'Bạn mặc cỡ bao nhiêu?' }
      ],
      dialogue: [
        { s: '店员', w: '欢迎光临！你想买什么？', p: 'Huānyíng guānglín! Nǐ xiǎng mǎi shénme?', vi: 'Chào mừng quý khách! Bạn muốn mua gì?' },
        { s: '小兰', w: '我想买一条裤子。', p: 'Wǒ xiǎng mǎi yì tiáo kùzi.', vi: 'Tôi muốn mua một cái quần.' },
        { s: '店员', w: '你穿多大号？', p: 'Nǐ chuān duō dà hào?', vi: 'Bạn mặc cỡ bao nhiêu?' },
        { s: '小兰', w: '中号。有黑色的吗？', p: 'Zhōng hào. Yǒu hēisè de ma?', vi: 'Cỡ vừa. Có màu đen không?' },
        { s: '店员', w: '有，你试一下吧。试衣间在那边。', p: 'Yǒu, nǐ shì yíxià ba. Shìyījiān zài nàbiān.', vi: 'Có, bạn thử đi. Phòng thử ở đằng kia.' },
        { s: '小兰', w: '很合适！我买这条。', p: 'Hěn héshì! Wǒ mǎi zhè tiáo.', vi: 'Rất vừa! Tôi mua cái này.' }
      ],
      reading: {
        title: '我的衣服 – Quần áo của tôi',
        text: [
          { w: '我喜欢穿白色和蓝色的衣服。', p: 'Wǒ xǐhuan chuān báisè hé lánsè de yīfu.', vi: 'Tôi thích mặc quần áo màu trắng và xanh dương.' },
          { w: '我妹妹喜欢红色，她有很多红色的裙子。', p: 'Wǒ mèimei xǐhuan hóngsè, tā yǒu hěn duō hóngsè de qúnzi.', vi: 'Em gái tôi thích màu đỏ, nó có rất nhiều váy đỏ.' },
          { w: '昨天我买了一双黑色的鞋。', p: 'Zuótiān wǒ mǎi le yì shuāng hēisè de xié.', vi: 'Hôm qua tôi mua một đôi giày màu đen.' },
          { w: '这双鞋很合适，也不贵。', p: 'Zhè shuāng xié hěn héshì, yě bú guì.', vi: 'Đôi giày này rất vừa, cũng không đắt.' }
        ],
        qs: [
          { q: 'Em gái người viết thích màu gì?', o: ['Màu trắng', 'Màu đỏ', 'Màu đen'], a: 1 },
          { q: 'Hôm qua người viết mua gì?', o: ['Một chiếc váy', 'Một cái mũ', 'Một đôi giày'], a: 2 }
        ]
      },
      grammar: [
        'Màu sắc = <b>tên màu + 色</b>: 红<b>色</b>, 白<b>色</b>, 黑<b>色</b>. Đi với danh từ cần <b>的</b>: 红色<b>的</b>衣服 – áo màu đỏ.',
        'Lượng từ: <b>件</b> cho áo (一件衣服), <b>条</b> cho quần, váy (一条裤子), <b>双</b> cho đôi (一双鞋).',
        '<b>Động từ + 一下</b> = làm thử một chút, nghe nhẹ nhàng: 试<b>一下</b> – thử chút.',
        '<b>有点儿 + tính từ</b> = hơi … (thường là ý chưa hài lòng): <b>有点儿</b>小 – hơi nhỏ.'
      ]
    },
    {
      id: 'home', group: 'more', icon: '🏠', name: 'Nhà cửa & Thuê nhà', sub: '租房',
      vocab: [
        { w: '房子', p: 'fángzi', vi: 'nhà, căn nhà' },
        { w: '租', p: 'zū', vi: 'thuê' },
        { w: '房间', p: 'fángjiān', vi: 'phòng' },
        { w: '客厅', p: 'kètīng', vi: 'phòng khách' },
        { w: '卧室', p: 'wòshì', vi: 'phòng ngủ' },
        { w: '厨房', p: 'chúfáng', vi: 'nhà bếp' },
        { w: '卫生间', p: 'wèishēngjiān', vi: 'nhà vệ sinh' },
        { w: '房租', p: 'fángzū', vi: 'tiền thuê nhà' },
        { w: '押金', p: 'yājīn', vi: 'tiền đặt cọc' },
        { w: '楼', p: 'lóu', vi: 'tầng; tòa nhà' },
        { w: '电梯', p: 'diàntī', vi: 'thang máy' },
        { w: '空调', p: 'kōngtiáo', vi: 'điều hòa' },
        { w: '洗衣机', p: 'xǐyījī', vi: 'máy giặt' },
        { w: '安静', p: 'ānjìng', vi: 'yên tĩnh' },
        { w: '附近', p: 'fùjìn', vi: 'gần đây, xung quanh' }
      ],
      phrases: [
        { w: '我 想 租 一 个 房间。', p: 'Wǒ xiǎng zū yí ge fángjiān.', vi: 'Tôi muốn thuê một phòng.' },
        { w: '房租 一 个 月 多少 钱？', p: 'Fángzū yí ge yuè duōshao qián?', vi: 'Tiền thuê một tháng bao nhiêu?' },
        { w: '押金 是 多少？', p: 'Yājīn shì duōshao?', vi: 'Tiền cọc là bao nhiêu?' },
        { w: '有 空调 和 洗衣机 吗？', p: 'Yǒu kōngtiáo hé xǐyījī ma?', vi: 'Có điều hòa và máy giặt không?' },
        { w: '附近 有 地铁站 吗？', p: 'Fùjìn yǒu dìtiě zhàn ma?', vi: 'Gần đây có ga tàu điện ngầm không?' },
        { w: '我 可以 看看 房间 吗？', p: 'Wǒ kěyǐ kànkan fángjiān ma?', vi: 'Tôi xem phòng được không?' }
      ],
      dialogue: [
        { s: '小兰', w: '你好，我想租一个房间。', p: 'Nǐ hǎo, wǒ xiǎng zū yí ge fángjiān.', vi: 'Xin chào, tôi muốn thuê một phòng.' },
        { s: '房东', w: '这个房间怎么样？在五楼，有电梯。', p: 'Zhège fángjiān zěnmeyàng? Zài wǔ lóu, yǒu diàntī.', vi: 'Phòng này thế nào? Ở tầng 5, có thang máy.' },
        { s: '小兰', w: '很干净，也很安静。房租一个月多少钱？', p: 'Hěn gānjìng, yě hěn ānjìng. Fángzū yí ge yuè duōshao qián?', vi: 'Rất sạch, cũng rất yên tĩnh. Tiền thuê một tháng bao nhiêu?' },
        { s: '房东', w: '两千块一个月，押金一个月。', p: 'Liǎngqiān kuài yí ge yuè, yājīn yí ge yuè.', vi: '2000 tệ một tháng, cọc một tháng.' },
        { s: '小兰', w: '有空调和洗衣机吗？', p: 'Yǒu kōngtiáo hé xǐyījī ma?', vi: 'Có điều hòa và máy giặt không?' },
        { s: '房东', w: '都有。附近还有超市和地铁站。', p: 'Dōu yǒu. Fùjìn hái yǒu chāoshì hé dìtiě zhàn.', vi: 'Đều có. Gần đây còn có siêu thị và ga tàu điện.' }
      ],
      reading: {
        title: '我的新家 – Nhà mới của tôi',
        text: [
          { w: '我在北京租了一个房子。', p: 'Wǒ zài Běijīng zū le yí ge fángzi.', vi: 'Tôi thuê một căn nhà ở Bắc Kinh.' },
          { w: '房子不大，有一个卧室、一个客厅、一个厨房和一个卫生间。', p: 'Fángzi bú dà, yǒu yí ge wòshì, yí ge kètīng, yí ge chúfáng hé yí ge wèishēngjiān.', vi: 'Nhà không lớn, có một phòng ngủ, một phòng khách, một bếp và một nhà vệ sinh.' },
          { w: '房租一个月三千块，有点儿贵。', p: 'Fángzū yí ge yuè sānqiān kuài, yǒudiǎnr guì.', vi: 'Tiền thuê 3000 tệ một tháng, hơi đắt.' },
          { w: '可是附近很安静，去公司也很方便。', p: 'Kěshì fùjìn hěn ānjìng, qù gōngsī yě hěn fāngbiàn.', vi: 'Nhưng xung quanh rất yên tĩnh, đi làm cũng rất tiện.' }
        ],
        qs: [
          { q: 'Nhà có mấy phòng ngủ?', o: ['Một', 'Hai', 'Ba'], a: 0 },
          { q: 'Tiền thuê một tháng bao nhiêu?', o: ['2000 tệ', '3000 tệ', '300 tệ'], a: 1 }
        ]
      },
      grammar: [
        '<b>Khoảng thời gian + 多少钱?</b>: 一个月多少钱? – một tháng bao nhiêu tiền?',
        '<b>都</b> = đều, tất cả: <b>都</b>有 – đều có.',
        '<b>Lặp động từ</b> = làm thử, làm một chút: 看<b>看</b> – xem thử, 试<b>试</b> – thử xem.',
        'Liệt kê: dùng dấu <b>、</b> giữa các mục và <b>和</b> trước mục cuối: 卧室、客厅<b>和</b>厨房.'
      ]
    },
    {
      id: 'phone', group: 'social', icon: '📱', name: 'Điện thoại & Internet', sub: '手机和网络',
      vocab: [
        { w: '手机', p: 'shǒujī', vi: 'điện thoại di động' },
        { w: '电话', p: 'diànhuà', vi: 'điện thoại, cuộc gọi' },
        { w: '打电话', p: 'dǎ diànhuà', vi: 'gọi điện' },
        { w: '号码', p: 'hàomǎ', vi: 'số (điện thoại…)' },
        { w: '网', p: 'wǎng', vi: 'mạng' },
        { w: '密码', p: 'mìmǎ', vi: 'mật khẩu' },
        { w: '充电', p: 'chōngdiàn', vi: 'sạc pin' },
        { w: '充电器', p: 'chōngdiànqì', vi: 'cục sạc' },
        { w: '没电', p: 'méi diàn', vi: 'hết pin' },
        { w: '微信', p: 'Wēixìn', vi: 'WeChat' },
        { w: '发', p: 'fā', vi: 'gửi' },
        { w: '照片', p: 'zhàopiàn', vi: 'ảnh' },
        { w: '下载', p: 'xiàzài', vi: 'tải về' },
        { w: '信号', p: 'xìnhào', vi: 'sóng, tín hiệu' }
      ],
      phrases: [
        { w: '你 的 电话 号码 是 多少？', p: 'Nǐ de diànhuà hàomǎ shì duōshao?', vi: 'Số điện thoại của bạn là bao nhiêu?' },
        { w: 'WiFi 密码 是 多少？', p: 'WiFi mìmǎ shì duōshao?', vi: 'Mật khẩu WiFi là gì?' },
        { w: '我 的 手机 没电 了。', p: 'Wǒ de shǒujī méi diàn le.', vi: 'Điện thoại tôi hết pin rồi.' },
        { w: '这儿 可以 充电 吗？', p: 'Zhèr kěyǐ chōngdiàn ma?', vi: 'Ở đây sạc pin được không?' },
        { w: '我 加 你 微信 吧。', p: 'Wǒ jiā nǐ Wēixìn ba.', vi: 'Mình kết bạn WeChat nhé.' },
        { w: '这里 没有 信号。', p: 'Zhèlǐ méiyǒu xìnhào.', vi: 'Ở đây không có sóng.' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你的电话号码是多少？', p: 'Xiǎo Lán, nǐ de diànhuà hàomǎ shì duōshao?', vi: 'Tiểu Lan, số điện thoại của bạn là bao nhiêu?' },
        { s: '小兰', w: '我没有中国的手机号，我们加微信吧。', p: 'Wǒ méiyǒu Zhōngguó de shǒujī hào, wǒmen jiā Wēixìn ba.', vi: 'Mình chưa có số Trung Quốc, mình kết bạn WeChat nhé.' },
        { s: '王明', w: '好啊，我扫你吧。', p: 'Hǎo a, wǒ sǎo nǐ ba.', vi: 'Được, để mình quét mã của bạn.' },
        { s: '小兰', w: '哎呀，我的手机快没电了！', p: 'Āiyā, wǒ de shǒujī kuài méi diàn le!', vi: 'Ôi, điện thoại mình sắp hết pin rồi!' },
        { s: '王明', w: '我有充电器，给你。', p: 'Wǒ yǒu chōngdiànqì, gěi nǐ.', vi: 'Mình có cục sạc, đưa bạn này.' },
        { s: '小兰', w: '太好了，谢谢！', p: 'Tài hǎo le, xièxie!', vi: 'Tốt quá, cảm ơn nhé!' }
      ],
      reading: {
        title: '手机 – Điện thoại',
        text: [
          { w: '现在大家都有手机。', p: 'Xiànzài dàjiā dōu yǒu shǒujī.', vi: 'Bây giờ ai cũng có điện thoại.' },
          { w: '在中国，很多人用微信聊天，也用手机付钱。', p: 'Zài Zhōngguó, hěn duō rén yòng Wēixìn liáotiān, yě yòng shǒujī fù qián.', vi: 'Ở Trung Quốc, nhiều người dùng WeChat để trò chuyện, cũng dùng điện thoại để trả tiền.' },
          { w: '我每天用手机看新闻、听音乐。', p: 'Wǒ měitiān yòng shǒujī kàn xīnwén, tīng yīnyuè.', vi: 'Hằng ngày tôi dùng điện thoại xem tin tức, nghe nhạc.' },
          { w: '出门的时候，我一定带充电器。', p: 'Chūmén de shíhou, wǒ yídìng dài chōngdiànqì.', vi: 'Khi ra ngoài, tôi nhất định mang theo cục sạc.' }
        ],
        qs: [
          { q: 'Ở Trung Quốc nhiều người dùng gì để trò chuyện?', o: ['WeChat', 'Email', 'Thư tay'], a: 0 },
          { q: 'Khi ra ngoài người viết luôn mang gì?', o: ['Ô', 'Cục sạc', 'Máy ảnh'], a: 1 }
        ]
      },
      grammar: [
        '<b>快 … 了</b> = sắp … rồi: <b>快</b>没电<b>了</b> – sắp hết pin rồi.',
        '<b>用 + đồ vật + động từ</b> = dùng cái gì để làm gì: <b>用</b>手机付钱 – dùng điện thoại trả tiền.',
        'Đọc số điện thoại: đọc từng số, số 1 đọc là <b>幺 (yāo)</b>: 138 = yāo sān bā.',
        '<b>…的时候</b> = khi …: 出门<b>的时候</b> – khi ra ngoài.'
      ]
    },
    {
      id: 'friends', group: 'social', icon: '🤝', name: 'Kết bạn & Hẹn gặp', sub: '交朋友',
      vocab: [
        { w: '朋友', p: 'péngyou', vi: 'bạn bè' },
        { w: '认识', p: 'rènshi', vi: 'quen biết' },
        { w: '高兴', p: 'gāoxìng', vi: 'vui' },
        { w: '一起', p: 'yìqǐ', vi: 'cùng nhau' },
        { w: '有空', p: 'yǒu kòng', vi: 'rảnh' },
        { w: '见面', p: 'jiànmiàn', vi: 'gặp mặt' },
        { w: '周末', p: 'zhōumò', vi: 'cuối tuần' },
        { w: '电影', p: 'diànyǐng', vi: 'phim' },
        { w: '晚上', p: 'wǎnshang', vi: 'buổi tối' },
        { w: '请客', p: 'qǐngkè', vi: 'mời (trả tiền)' },
        { w: '等', p: 'děng', vi: 'đợi' },
        { w: '迟到', p: 'chídào', vi: 'đến muộn' },
        { w: '聊天', p: 'liáotiān', vi: 'trò chuyện' },
        { w: '约', p: 'yuē', vi: 'hẹn' }
      ],
      phrases: [
        { w: '认识 你 很 高兴！', p: 'Rènshi nǐ hěn gāoxìng!', vi: 'Rất vui được quen bạn!' },
        { w: '你 周末 有空 吗？', p: 'Nǐ zhōumò yǒu kòng ma?', vi: 'Cuối tuần bạn rảnh không?' },
        { w: '我们 一起 去 看 电影 吧！', p: 'Wǒmen yìqǐ qù kàn diànyǐng ba!', vi: 'Chúng ta cùng đi xem phim nhé!' },
        { w: '几 点 见面？', p: 'Jǐ diǎn jiànmiàn?', vi: 'Mấy giờ gặp nhau?' },
        { w: '不好意思，我 迟到 了。', p: 'Bù hǎoyìsi, wǒ chídào le.', vi: 'Xin lỗi, tôi đến muộn.' },
        { w: '今天 我 请客！', p: 'Jīntiān wǒ qǐngkè!', vi: 'Hôm nay tôi mời!' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你周末有空吗？', p: 'Xiǎo Lán, nǐ zhōumò yǒu kòng ma?', vi: 'Tiểu Lan, cuối tuần bạn rảnh không?' },
        { s: '小兰', w: '星期六有空。怎么了？', p: 'Xīngqīliù yǒu kòng. Zěnme le?', vi: 'Thứ Bảy mình rảnh. Sao thế?' },
        { s: '王明', w: '我们一起去看电影吧！', p: 'Wǒmen yìqǐ qù kàn diànyǐng ba!', vi: 'Mình cùng đi xem phim nhé!' },
        { s: '小兰', w: '好啊！几点见面？', p: 'Hǎo a! Jǐ diǎn jiànmiàn?', vi: 'Được đó! Mấy giờ gặp?' },
        { s: '王明', w: '晚上七点，在电影院门口见。', p: 'Wǎnshang qī diǎn, zài diànyǐngyuàn ménkǒu jiàn.', vi: '7 giờ tối, gặp ở cổng rạp chiếu phim.' },
        { s: '小兰', w: '好，不见不散！', p: 'Hǎo, bú jiàn bú sàn!', vi: 'Được, không gặp không về!' }
      ],
      reading: {
        title: '我的新朋友 – Người bạn mới của tôi',
        text: [
          { w: '上个月我认识了一个新朋友。', p: 'Shàng ge yuè wǒ rènshi le yí ge xīn péngyou.', vi: 'Tháng trước tôi quen một người bạn mới.' },
          { w: '她叫小美，是上海人。', p: 'Tā jiào Xiǎoměi, shì Shànghǎi rén.', vi: 'Cô ấy tên Tiểu Mỹ, là người Thượng Hải.' },
          { w: '我们常常一起喝咖啡、聊天。', p: 'Wǒmen chángcháng yìqǐ hē kāfēi, liáotiān.', vi: 'Chúng tôi thường cùng uống cà phê, trò chuyện.' },
          { w: '她教我说汉语，我教她说越南语。', p: 'Tā jiāo wǒ shuō Hànyǔ, wǒ jiāo tā shuō Yuènányǔ.', vi: 'Cô ấy dạy tôi nói tiếng Trung, tôi dạy cô ấy nói tiếng Việt.' }
        ],
        qs: [
          { q: 'Người bạn mới là người ở đâu?', o: ['Bắc Kinh', 'Thượng Hải', 'Quảng Châu'], a: 1 },
          { q: 'Người viết dạy bạn mới cái gì?', o: ['Tiếng Anh', 'Tiếng Việt', 'Nấu ăn'], a: 1 }
        ]
      },
      grammar: [
        '<b>…吧</b> cuối câu = rủ rê, đề nghị: 一起去看电影<b>吧</b>! – Cùng đi xem phim <b>nhé</b>!',
        '<b>一起 + động từ</b> = cùng làm: <b>一起</b>喝咖啡 – cùng uống cà phê.',
        '<b>在 + nơi chốn + 见</b> = gặp ở đâu: <b>在</b>门口<b>见</b>. Câu quen thuộc: <b>不见不散</b> – không gặp không về.',
        '<b>了</b> sau động từ = việc đã xảy ra: 我迟到<b>了</b>, 认识<b>了</b>一个朋友.'
      ]
    },
    {
      id: 'feelings', group: 'social', icon: '😊', name: 'Cảm xúc & Tâm trạng', sub: '心情',
      vocab: [
        { w: '开心', p: 'kāixīn', vi: 'vui vẻ' },
        { w: '难过', p: 'nánguò', vi: 'buồn' },
        { w: '累', p: 'lèi', vi: 'mệt' },
        { w: '生气', p: 'shēngqì', vi: 'tức giận' },
        { w: '紧张', p: 'jǐnzhāng', vi: 'căng thẳng, hồi hộp' },
        { w: '害怕', p: 'hàipà', vi: 'sợ' },
        { w: '饿', p: 'è', vi: 'đói' },
        { w: '无聊', p: 'wúliáo', vi: 'chán' },
        { w: '着急', p: 'zháojí', vi: 'sốt ruột, cuống' },
        { w: '担心', p: 'dānxīn', vi: 'lo lắng' },
        { w: '心情', p: 'xīnqíng', vi: 'tâm trạng' },
        { w: '好玩', p: 'hǎowán', vi: 'vui, thú vị' },
        { w: '热情', p: 'rèqíng', vi: 'nhiệt tình' },
        { w: '可爱', p: 'kě’ài', vi: 'đáng yêu' }
      ],
      phrases: [
        { w: '你 怎么 了？', p: 'Nǐ zěnme le?', vi: 'Bạn sao thế?' },
        { w: '我 今天 很 开心！', p: 'Wǒ jīntiān hěn kāixīn!', vi: 'Hôm nay tôi rất vui!' },
        { w: '我 有点儿 累。', p: 'Wǒ yǒudiǎnr lèi.', vi: 'Tôi hơi mệt.' },
        { w: '别 担心！', p: 'Bié dānxīn!', vi: 'Đừng lo!' },
        { w: '别 生气 了。', p: 'Bié shēngqì le.', vi: 'Đừng giận nữa.' },
        { w: '太 好玩 了！', p: 'Tài hǎowán le!', vi: 'Vui quá!' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，你怎么了？心情不好吗？', p: 'Xiǎo Lán, nǐ zěnme le? Xīnqíng bù hǎo ma?', vi: 'Tiểu Lan, bạn sao thế? Tâm trạng không tốt à?' },
        { s: '小兰', w: '明天有考试，我很紧张。', p: 'Míngtiān yǒu kǎoshì, wǒ hěn jǐnzhāng.', vi: 'Mai có bài thi, mình căng thẳng lắm.' },
        { s: '王明', w: '别担心！你学得很好。', p: 'Bié dānxīn! Nǐ xué de hěn hǎo.', vi: 'Đừng lo! Bạn học giỏi lắm mà.' },
        { s: '小兰', w: '可是我还有很多没复习。', p: 'Kěshì wǒ hái yǒu hěn duō méi fùxí.', vi: 'Nhưng mình còn nhiều phần chưa ôn.' },
        { s: '王明', w: '先吃饭吧，吃饱了再复习。', p: 'Xiān chīfàn ba, chī bǎo le zài fùxí.', vi: 'Ăn cơm trước đã, ăn no rồi hãy ôn.' },
        { s: '小兰', w: '好的，谢谢你，我现在开心多了！', p: 'Hǎo de, xièxie nǐ, wǒ xiànzài kāixīn duō le!', vi: 'Ừ, cảm ơn bạn, giờ mình vui hơn nhiều rồi!' }
      ],
      reading: {
        title: '我的一天 – Một ngày của tôi',
        text: [
          { w: '今天早上我很开心，因为天气很好。', p: 'Jīntiān zǎoshang wǒ hěn kāixīn, yīnwèi tiānqì hěn hǎo.', vi: 'Sáng nay tôi rất vui vì thời tiết đẹp.' },
          { w: '可是中午我的钱包丢了，我很着急。', p: 'Kěshì zhōngwǔ wǒ de qiánbāo diū le, wǒ hěn zháojí.', vi: 'Nhưng buổi trưa tôi mất ví, tôi rất sốt ruột.' },
          { w: '下午一个热情的人帮我找到了钱包。', p: 'Xiàwǔ yí ge rèqíng de rén bāng wǒ zhǎodào le qiánbāo.', vi: 'Buổi chiều một người nhiệt tình đã giúp tôi tìm lại ví.' },
          { w: '晚上我很累，可是心情很好。', p: 'Wǎnshang wǒ hěn lèi, kěshì xīnqíng hěn hǎo.', vi: 'Buổi tối tôi rất mệt nhưng tâm trạng rất tốt.' }
        ],
        qs: [
          { q: 'Vì sao buổi sáng người viết vui?', o: ['Vì được quà', 'Vì thời tiết đẹp', 'Vì được nghỉ'], a: 1 },
          { q: 'Buổi trưa đã xảy ra chuyện gì?', o: ['Mất ví', 'Mất điện thoại', 'Bị ốm'], a: 0 }
        ]
      },
      grammar: [
        '<b>你怎么了?</b> = Bạn sao thế? – hỏi khi thấy ai đó có vẻ không ổn.',
        '<b>别 + động từ</b> = đừng …: <b>别</b>担心 – đừng lo; <b>别</b>生气<b>了</b> – đừng giận nữa.',
        '<b>因为 …</b> = vì …: 我很开心，<b>因为</b>天气很好 – tôi rất vui vì trời đẹp.',
        '<b>Tính từ + 多了</b> = … hơn nhiều rồi: 开心<b>多了</b> – vui hơn nhiều.'
      ]
    },
    {
      id: 'class', group: 'more', icon: '🏫', name: 'Lớp học tiếng', sub: '在课堂上',
      vocab: [
        { w: '老师', p: 'lǎoshī', vi: 'giáo viên' },
        { w: '学生', p: 'xuésheng', vi: 'học sinh' },
        { w: '同学', p: 'tóngxué', vi: 'bạn học' },
        { w: '上课', p: 'shàngkè', vi: 'vào học' },
        { w: '下课', p: 'xiàkè', vi: 'tan học' },
        { w: '问题', p: 'wèntí', vi: 'câu hỏi; vấn đề' },
        { w: '回答', p: 'huídá', vi: 'trả lời' },
        { w: '意思', p: 'yìsi', vi: 'nghĩa, ý nghĩa' },
        { w: '懂', p: 'dǒng', vi: 'hiểu' },
        { w: '再', p: 'zài', vi: 'lại, lần nữa' },
        { w: '慢', p: 'màn', vi: 'chậm' },
        { w: '汉字', p: 'Hànzì', vi: 'chữ Hán' },
        { w: '作业', p: 'zuòyè', vi: 'bài tập về nhà' },
        { w: '考试', p: 'kǎoshì', vi: 'thi, bài thi' }
      ],
      phrases: [
        { w: '老师，我 有 一 个 问题。', p: 'Lǎoshī, wǒ yǒu yí ge wèntí.', vi: 'Thưa thầy/cô, em có một câu hỏi.' },
        { w: '这 个 字 是 什么 意思？', p: 'Zhège zì shì shénme yìsi?', vi: 'Chữ này nghĩa là gì?' },
        { w: '请 再 说 一 遍。', p: 'Qǐng zài shuō yí biàn.', vi: 'Xin nói lại một lần nữa.' },
        { w: '请 说 慢 一点儿。', p: 'Qǐng shuō màn yìdiǎnr.', vi: 'Xin nói chậm một chút.' },
        { w: '我 听 不 懂。', p: 'Wǒ tīng bu dǒng.', vi: 'Tôi nghe không hiểu.' },
        { w: '用 汉语 怎么 说？', p: 'Yòng Hànyǔ zěnme shuō?', vi: 'Nói bằng tiếng Trung thế nào?' }
      ],
      dialogue: [
        { s: '老师', w: '同学们好！现在上课。', p: 'Tóngxuémen hǎo! Xiànzài shàngkè.', vi: 'Chào các em! Bây giờ vào học.' },
        { s: '小兰', w: '老师，我有一个问题。', p: 'Lǎoshī, wǒ yǒu yí ge wèntí.', vi: 'Thưa cô, em có một câu hỏi.' },
        { s: '老师', w: '请说。', p: 'Qǐng shuō.', vi: 'Em nói đi.' },
        { s: '小兰', w: '这个字是什么意思？', p: 'Zhège zì shì shénme yìsi?', vi: 'Chữ này nghĩa là gì ạ?' },
        { s: '老师', w: '这个字是“冷”，意思是天气不热。', p: 'Zhège zì shì “lěng”, yìsi shì tiānqì bú rè.', vi: 'Chữ này là “lěng”, nghĩa là trời không nóng – lạnh.' },
        { s: '小兰', w: '我懂了，谢谢老师！', p: 'Wǒ dǒng le, xièxie lǎoshī!', vi: 'Em hiểu rồi, cảm ơn cô!' },
        { s: '老师', w: '不客气。今天的作业是写汉字。', p: 'Bú kèqi. Jīntiān de zuòyè shì xiě Hànzì.', vi: 'Không có gì. Bài tập hôm nay là viết chữ Hán.' }
      ],
      reading: {
        title: '我的汉语课 – Lớp tiếng Trung của tôi',
        text: [
          { w: '我每个星期上三次汉语课。', p: 'Wǒ měi ge xīngqī shàng sān cì Hànyǔ kè.', vi: 'Mỗi tuần tôi học 3 buổi tiếng Trung.' },
          { w: '我们的老师很热情，她说得很慢。', p: 'Wǒmen de lǎoshī hěn rèqíng, tā shuō de hěn màn.', vi: 'Cô giáo chúng tôi rất nhiệt tình, cô nói rất chậm.' },
          { w: '我觉得汉字很难，可是很有意思。', p: 'Wǒ juéde Hànzì hěn nán, kěshì hěn yǒu yìsi.', vi: 'Tôi thấy chữ Hán khó nhưng rất thú vị.' },
          { w: '下个月有考试，我要好好复习。', p: 'Xià ge yuè yǒu kǎoshì, wǒ yào hǎohāo fùxí.', vi: 'Tháng sau có bài thi, tôi phải ôn tập thật tốt.' }
        ],
        qs: [
          { q: 'Mỗi tuần người viết học mấy buổi?', o: ['Hai buổi', 'Ba buổi', 'Năm buổi'], a: 1 },
          { q: 'Người viết thấy chữ Hán thế nào?', o: ['Dễ và vui', 'Khó nhưng thú vị', 'Khó và chán'], a: 1 }
        ]
      },
      grammar: [
        '<b>Động từ + 不懂 / 懂了</b>: 听<b>不懂</b> – nghe không hiểu; 看<b>懂了</b> – đọc hiểu rồi.',
        '<b>请 + động từ</b> = xin mời / làm ơn …: <b>请</b>再说一遍 – xin nói lại một lần.',
        '<b>用 + ngôn ngữ + 怎么说?</b> = nói bằng … thế nào?: <b>用</b>汉语<b>怎么说</b>?',
        '<b>觉得</b> = cảm thấy, thấy rằng: 我<b>觉得</b>汉字很难 – tôi thấy chữ Hán khó.'
      ]
    },
    {
      id: 'body', group: 'more', icon: '🧍', name: 'Cơ thể & Ngoại hình', sub: '身体',
      vocab: [
        { w: '身体', p: 'shēntǐ', vi: 'cơ thể; sức khỏe' },
        { w: '头', p: 'tóu', vi: 'đầu' },
        { w: '头发', p: 'tóufa', vi: 'tóc' },
        { w: '眼睛', p: 'yǎnjing', vi: 'mắt' },
        { w: '耳朵', p: 'ěrduo', vi: 'tai' },
        { w: '鼻子', p: 'bízi', vi: 'mũi' },
        { w: '嘴', p: 'zuǐ', vi: 'miệng' },
        { w: '手', p: 'shǒu', vi: 'tay' },
        { w: '脚', p: 'jiǎo', vi: 'bàn chân' },
        { w: '腿', p: 'tuǐ', vi: 'chân (cẳng chân)' },
        { w: '高', p: 'gāo', vi: 'cao' },
        { w: '矮', p: 'ǎi', vi: 'thấp' },
        { w: '胖', p: 'pàng', vi: 'béo' },
        { w: '瘦', p: 'shòu', vi: 'gầy' },
        { w: '长', p: 'cháng', vi: 'dài' }
      ],
      phrases: [
        { w: '他 个子 很 高。', p: 'Tā gèzi hěn gāo.', vi: 'Anh ấy dáng người rất cao.' },
        { w: '她 的 眼睛 很 大。', p: 'Tā de yǎnjing hěn dà.', vi: 'Mắt cô ấy rất to.' },
        { w: '你 的 头发 真 漂亮！', p: 'Nǐ de tóufa zhēn piàoliang!', vi: 'Tóc bạn đẹp thật!' },
        { w: '我 的 腿 很 疼。', p: 'Wǒ de tuǐ hěn téng.', vi: 'Chân tôi đau lắm.' },
        { w: '你 最近 瘦 了！', p: 'Nǐ zuìjìn shòu le!', vi: 'Dạo này bạn gầy đi rồi!' },
        { w: '多 运动，身体 好。', p: 'Duō yùndòng, shēntǐ hǎo.', vi: 'Vận động nhiều thì khỏe.' }
      ],
      dialogue: [
        { s: '小兰', w: '你的新同事长什么样？', p: 'Nǐ de xīn tóngshì zhǎng shénme yàng?', vi: 'Đồng nghiệp mới của bạn trông thế nào?' },
        { s: '王明', w: '他个子很高，有点儿瘦。', p: 'Tā gèzi hěn gāo, yǒudiǎnr shòu.', vi: 'Anh ấy cao, hơi gầy.' },
        { s: '小兰', w: '头发长吗？', p: 'Tóufa cháng ma?', vi: 'Tóc dài không?' },
        { s: '王明', w: '不长，他是短头发，眼睛很大。', p: 'Bù cháng, tā shì duǎn tóufa, yǎnjing hěn dà.', vi: 'Không dài, anh ấy tóc ngắn, mắt rất to.' },
        { s: '小兰', w: '是不是那个穿蓝衣服的人？', p: 'Shì bu shì nàge chuān lán yīfu de rén?', vi: 'Có phải người mặc áo xanh kia không?' },
        { s: '王明', w: '对，就是他！', p: 'Duì, jiù shì tā!', vi: 'Đúng, chính là anh ấy!' }
      ],
      reading: {
        title: '我的爸爸 – Bố tôi',
        text: [
          { w: '我爸爸今年五十岁。', p: 'Wǒ bàba jīnnián wǔshí suì.', vi: 'Bố tôi năm nay 50 tuổi.' },
          { w: '他个子不高，有点儿胖。', p: 'Tā gèzi bù gāo, yǒudiǎnr pàng.', vi: 'Bố không cao, hơi béo.' },
          { w: '他每天早上去跑步，身体很好。', p: 'Tā měitiān zǎoshang qù pǎobù, shēntǐ hěn hǎo.', vi: 'Sáng nào bố cũng đi chạy bộ, sức khỏe rất tốt.' },
          { w: '他的眼睛跟我的一样，都很大。', p: 'Tā de yǎnjing gēn wǒ de yíyàng, dōu hěn dà.', vi: 'Mắt bố giống mắt tôi, đều rất to.' }
        ],
        qs: [
          { q: 'Bố người viết bao nhiêu tuổi?', o: ['40 tuổi', '50 tuổi', '60 tuổi'], a: 1 },
          { q: 'Mỗi sáng bố làm gì?', o: ['Đi bơi', 'Chạy bộ', 'Đọc báo'], a: 1 }
        ]
      },
      grammar: [
        '<b>长什么样?</b> (zhǎng shénme yàng) = trông thế nào? – hỏi về ngoại hình.',
        'Tả người: <b>个子 + 高 / 矮</b> (dáng cao / thấp), <b>头发 + 长 / 短</b> (tóc dài / ngắn).',
        '<b>Tính từ + 了</b> = đã trở nên …: 瘦<b>了</b> – gầy đi rồi, 胖<b>了</b> – béo lên rồi.',
        '<b>A 跟 B 一样</b> = A giống B: 他的眼睛<b>跟</b>我的<b>一样</b>.'
      ]
    },
    {
      id: 'market', group: 'more', icon: '🍎', name: 'Chợ & Trái cây', sub: '买水果',
      vocab: [
        { w: '水果', p: 'shuǐguǒ', vi: 'hoa quả' },
        { w: '苹果', p: 'píngguǒ', vi: 'táo' },
        { w: '香蕉', p: 'xiāngjiāo', vi: 'chuối' },
        { w: '西瓜', p: 'xīguā', vi: 'dưa hấu' },
        { w: '葡萄', p: 'pútao', vi: 'nho' },
        { w: '橙子', p: 'chéngzi', vi: 'cam' },
        { w: '菜', p: 'cài', vi: 'rau; món ăn' },
        { w: '鸡蛋', p: 'jīdàn', vi: 'trứng gà' },
        { w: '斤', p: 'jīn', vi: 'cân (= 500g)' },
        { w: '新鲜', p: 'xīnxiān', vi: 'tươi' },
        { w: '超市', p: 'chāoshì', vi: 'siêu thị' },
        { w: '市场', p: 'shìchǎng', vi: 'chợ' },
        { w: '一共', p: 'yígòng', vi: 'tổng cộng' },
        { w: '找', p: 'zhǎo', vi: 'trả lại (tiền thừa); tìm' }
      ],
      phrases: [
        { w: '苹果 怎么 卖？', p: 'Píngguǒ zěnme mài?', vi: 'Táo bán thế nào?' },
        { w: '一 斤 多少 钱？', p: 'Yì jīn duōshao qián?', vi: 'Một cân bao nhiêu tiền?' },
        { w: '我 要 两 斤 香蕉。', p: 'Wǒ yào liǎng jīn xiāngjiāo.', vi: 'Tôi lấy hai cân chuối.' },
        { w: '这些 葡萄 新鲜 吗？', p: 'Zhèxiē pútao xīnxiān ma?', vi: 'Chỗ nho này tươi không?' },
        { w: '一共 多少 钱？', p: 'Yígòng duōshao qián?', vi: 'Tổng cộng bao nhiêu tiền?' },
        { w: '找 你 五 块。', p: 'Zhǎo nǐ wǔ kuài.', vi: 'Trả lại bạn 5 tệ.' }
      ],
      dialogue: [
        { s: '小兰', w: '老板，苹果怎么卖？', p: 'Lǎobǎn, píngguǒ zěnme mài?', vi: 'Chủ quán ơi, táo bán thế nào?' },
        { s: '老板', w: '八块一斤，很新鲜！', p: 'Bā kuài yì jīn, hěn xīnxiān!', vi: '8 tệ một cân, tươi lắm!' },
        { s: '小兰', w: '我要两斤。西瓜呢？', p: 'Wǒ yào liǎng jīn. Xīguā ne?', vi: 'Tôi lấy hai cân. Còn dưa hấu?' },
        { s: '老板', w: '这个大的十二块。', p: 'Zhège dà de shí’èr kuài.', vi: 'Quả to này 12 tệ.' },
        { s: '小兰', w: '好，也要这个。一共多少钱？', p: 'Hǎo, yě yào zhège. Yígòng duōshao qián?', vi: 'Được, lấy cả quả này. Tổng cộng bao nhiêu?' },
        { s: '老板', w: '一共二十八块。', p: 'Yígòng èrshíbā kuài.', vi: 'Tổng cộng 28 tệ.' }
      ],
      reading: {
        title: '去市场 – Đi chợ',
        text: [
          { w: '周末我常常跟妈妈去市场买菜。', p: 'Zhōumò wǒ chángcháng gēn māma qù shìchǎng mǎi cài.', vi: 'Cuối tuần tôi thường cùng mẹ đi chợ mua thức ăn.' },
          { w: '市场的水果和菜都很新鲜，也比超市便宜。', p: 'Shìchǎng de shuǐguǒ hé cài dōu hěn xīnxiān, yě bǐ chāoshì piányi.', vi: 'Rau quả ở chợ đều rất tươi, lại rẻ hơn siêu thị.' },
          { w: '妈妈喜欢买葡萄，我喜欢吃西瓜。', p: 'Māma xǐhuan mǎi pútao, wǒ xǐhuan chī xīguā.', vi: 'Mẹ thích mua nho, tôi thích ăn dưa hấu.' },
          { w: '今天我们买了三斤苹果和十个鸡蛋。', p: 'Jīntiān wǒmen mǎi le sān jīn píngguǒ hé shí ge jīdàn.', vi: 'Hôm nay chúng tôi mua 3 cân táo và 10 quả trứng.' }
        ],
        qs: [
          { q: 'Vì sao hai mẹ con đi chợ?', o: ['Tươi và rẻ hơn siêu thị', 'Vì gần nhà', 'Vì có nhiều đồ ăn vặt'], a: 0 },
          { q: 'Hôm nay họ mua gì?', o: ['3 cân táo và 10 quả trứng', '2 cân nho', 'Một quả dưa hấu'], a: 0 }
        ]
      },
      grammar: [
        '<b>… 怎么卖?</b> = … bán thế nào? – cách hỏi giá quen thuộc ở chợ.',
        '<b>Giá + 一斤</b>: 八块<b>一斤</b> – 8 tệ một cân. Ở Trung Quốc <b>1 斤 = 500g</b>, 1 公斤 (gōngjīn) = 1kg.',
        '<b>A 比 B + tính từ</b> = A … hơn B: 市场<b>比</b>超市便宜 – chợ rẻ hơn siêu thị.',
        '<b>这些 / 那些</b> = những … này / những … kia: <b>这些</b>葡萄.'
      ]
    },
    {
      id: 'festival', group: 'social', icon: '🧧', name: 'Lễ Tết & Chúc mừng', sub: '节日',
      vocab: [
        { w: '节日', p: 'jiérì', vi: 'ngày lễ' },
        { w: '春节', p: 'Chūnjié', vi: 'Tết Nguyên đán' },
        { w: '中秋节', p: 'Zhōngqiūjié', vi: 'Tết Trung thu' },
        { w: '生日', p: 'shēngrì', vi: 'sinh nhật' },
        { w: '快乐', p: 'kuàilè', vi: 'vui vẻ' },
        { w: '新年', p: 'xīnnián', vi: 'năm mới' },
        { w: '礼物', p: 'lǐwù', vi: 'quà' },
        { w: '红包', p: 'hóngbāo', vi: 'bao lì xì' },
        { w: '月饼', p: 'yuèbing', vi: 'bánh trung thu' },
        { w: '饺子', p: 'jiǎozi', vi: 'sủi cảo' },
        { w: '祝', p: 'zhù', vi: 'chúc' },
        { w: '送', p: 'sòng', vi: 'tặng' },
        { w: '家人', p: 'jiārén', vi: 'người nhà' },
        { w: '放假', p: 'fàngjià', vi: 'được nghỉ' }
      ],
      phrases: [
        { w: '新年 快乐！', p: 'Xīnnián kuàilè!', vi: 'Chúc mừng năm mới!' },
        { w: '生日 快乐！', p: 'Shēngrì kuàilè!', vi: 'Chúc mừng sinh nhật!' },
        { w: '祝 你 身体 健康！', p: 'Zhù nǐ shēntǐ jiànkāng!', vi: 'Chúc bạn mạnh khỏe!' },
        { w: '恭喜 发财！', p: 'Gōngxǐ fācái!', vi: 'Chúc phát tài!' },
        { w: '这 是 送 给 你 的 礼物。', p: 'Zhè shì sòng gěi nǐ de lǐwù.', vi: 'Đây là quà tặng bạn.' },
        { w: '春节 放 几 天 假？', p: 'Chūnjié fàng jǐ tiān jià?', vi: 'Tết được nghỉ mấy ngày?' }
      ],
      dialogue: [
        { s: '王明', w: '小兰，春节你回越南吗？', p: 'Xiǎo Lán, Chūnjié nǐ huí Yuènán ma?', vi: 'Tiểu Lan, Tết bạn có về Việt Nam không?' },
        { s: '小兰', w: '回！越南也过春节。', p: 'Huí! Yuènán yě guò Chūnjié.', vi: 'Có! Việt Nam cũng ăn Tết.' },
        { s: '王明', w: '你们春节吃什么？', p: 'Nǐmen Chūnjié chī shénme?', vi: 'Tết các bạn ăn gì?' },
        { s: '小兰', w: '我们吃粽子。你们呢？', p: 'Wǒmen chī zòngzi. Nǐmen ne?', vi: 'Bọn mình ăn bánh chưng. Còn các bạn?' },
        { s: '王明', w: '我们吃饺子，还给孩子红包。', p: 'Wǒmen chī jiǎozi, hái gěi háizi hóngbāo.', vi: 'Bọn mình ăn sủi cảo, còn lì xì cho trẻ con.' },
        { s: '小兰', w: '越南也有红包！新年快乐！', p: 'Yuènán yě yǒu hóngbāo! Xīnnián kuàilè!', vi: 'Việt Nam cũng lì xì! Chúc mừng năm mới!' }
      ],
      reading: {
        title: '中秋节 – Tết Trung thu',
        text: [
          { w: '中秋节是农历八月十五。', p: 'Zhōngqiūjié shì nónglì bā yuè shíwǔ.', vi: 'Tết Trung thu là ngày 15 tháng 8 âm lịch.' },
          { w: '这天晚上的月亮又大又圆。', p: 'Zhè tiān wǎnshang de yuèliang yòu dà yòu yuán.', vi: 'Tối hôm đó trăng vừa to vừa tròn.' },
          { w: '家人在一起吃月饼、看月亮。', p: 'Jiārén zài yìqǐ chī yuèbing, kàn yuèliang.', vi: 'Cả nhà quây quần ăn bánh trung thu, ngắm trăng.' },
          { w: '越南的孩子们还喜欢玩灯笼。', p: 'Yuènán de háizimen hái xǐhuan wán dēnglong.', vi: 'Trẻ em Việt Nam còn thích chơi đèn lồng.' }
        ],
        qs: [
          { q: 'Tết Trung thu là ngày nào?', o: ['15/8 âm lịch', '1/1 âm lịch', '15/1 âm lịch'], a: 0 },
          { q: 'Cả nhà cùng nhau làm gì?', o: ['Ăn sủi cảo', 'Ăn bánh trung thu, ngắm trăng', 'Đi du lịch'], a: 1 }
        ]
      },
      grammar: [
        '<b>… 快乐!</b> = Chúc … vui vẻ: 新年<b>快乐</b>!, 生日<b>快乐</b>!',
        '<b>祝 + người + lời chúc</b>: <b>祝</b>你身体健康! – Chúc bạn mạnh khỏe!',
        '<b>又 A 又 B</b> = vừa A vừa B: 月亮<b>又</b>大<b>又</b>圆 – trăng vừa to vừa tròn.',
        '<b>送给 + người</b> = tặng cho ai: 这是<b>送给</b>你的礼物.'
      ]
    }
  ]
};
