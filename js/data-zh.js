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
      id: 'hotel', group: 'more', icon: '🏨', name: 'Ở khách sạn', sub: '酒店',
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
      id: 'travel', group: 'more', icon: '🗺️', name: 'Du lịch & Tham quan', sub: '旅游',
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
    }
  ]
};
