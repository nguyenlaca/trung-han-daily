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
    }
  ]
};
