/*
 * Nội dung TIẾNG HÀN. Muốn thêm chủ đề: copy một khối { ... } trong "topics" rồi sửa.
 * w  = chữ Hangul  |  p = phiên âm La-tinh (Romanization)  |  vi = nghĩa tiếng Việt
 * dialogue: s = người nói | reading.qs: a = vị trí đáp án đúng (bắt đầu từ 0)
 * grammar: ghi chú ngữ pháp ngắn (cho phép thẻ <b>)
 */
window.LANGS = window.LANGS || {};
window.LANGS.ko = {
  id: 'ko', name: 'Tiếng Hàn', native: '한국어', flag: '🇰🇷', tts: 'ko-KR', phon: 'Phiên âm',
  basics: { icon: '🔤', name: 'Bảng chữ Hangul', sub: '한글 · Bắt đầu từ đây' },
  topics: [
    {
      id: 'greetings', icon: '👋', name: 'Chào hỏi & Làm quen', sub: '인사',
      vocab: [
        { w: '안녕하세요', p: 'annyeonghaseyo', vi: 'xin chào' },
        { w: '감사합니다', p: 'gamsahamnida', vi: 'cảm ơn (trang trọng)' },
        { w: '고마워요', p: 'gomawoyo', vi: 'cảm ơn (thân mật, lịch sự)' },
        { w: '죄송합니다', p: 'joesonghamnida', vi: 'xin lỗi (trang trọng)' },
        { w: '괜찮아요', p: 'gwaenchanayo', vi: 'không sao' },
        { w: '안녕히 가세요', p: 'annyeonghi gaseyo', vi: 'tạm biệt (nói với người ra về)' },
        { w: '안녕히 계세요', p: 'annyeonghi gyeseyo', vi: 'tạm biệt (nói với người ở lại)' },
        { w: '저', p: 'jeo', vi: 'tôi (khiêm tốn)' },
        { w: '이름', p: 'ireum', vi: 'tên' },
        { w: '네', p: 'ne', vi: 'vâng, dạ' },
        { w: '아니요', p: 'aniyo', vi: 'không' },
        { w: '사람', p: 'saram', vi: 'người' },
        { w: '베트남', p: 'beteunam', vi: 'Việt Nam' },
        { w: '한국', p: 'hanguk', vi: 'Hàn Quốc' },
        { w: '반갑습니다', p: 'bangapseumnida', vi: 'rất vui được gặp' },
        { w: '친구', p: 'chingu', vi: 'bạn bè' }
      ],
      phrases: [
        { w: '안녕하세요!', p: 'Annyeonghaseyo!', vi: 'Xin chào!' },
        { w: '이름이 뭐예요?', p: 'Ireumi mwoyeyo?', vi: 'Bạn tên là gì?' },
        { w: '저는 란이에요.', p: 'Jeoneun Ran-ieyo.', vi: 'Tôi là Lan.' },
        { w: '저는 베트남 사람이에요.', p: 'Jeoneun beteunam saramieyo.', vi: 'Tôi là người Việt Nam.' },
        { w: '만나서 반갑습니다.', p: 'Mannaseo bangapseumnida.', vi: 'Rất vui được gặp bạn.' },
        { w: '잘 지냈어요?', p: 'Jal jinaesseoyo?', vi: 'Dạo này bạn khỏe không?' },
        { w: '또 만나요!', p: 'Tto mannayo!', vi: 'Hẹn gặp lại!' }
      ],
      dialogue: [
        { s: '민수', w: '안녕하세요! 저는 민수예요. 이름이 뭐예요?', p: 'Annyeonghaseyo! Jeoneun Minsu-yeyo. Ireumi mwoyeyo?', vi: 'Xin chào! Tôi là Minsu. Bạn tên là gì?' },
        { s: '란', w: '안녕하세요! 저는 란이에요.', p: 'Annyeonghaseyo! Jeoneun Ran-ieyo.', vi: 'Xin chào! Tôi là Lan.' },
        { s: '민수', w: '한국 사람이에요?', p: 'Hanguk saramieyo?', vi: 'Bạn là người Hàn Quốc à?' },
        { s: '란', w: '아니요, 베트남 사람이에요.', p: 'Aniyo, beteunam saramieyo.', vi: 'Không, tôi là người Việt Nam.' },
        { s: '민수', w: '만나서 반갑습니다!', p: 'Mannaseo bangapseumnida!', vi: 'Rất vui được gặp bạn!' },
        { s: '란', w: '저도 반갑습니다.', p: 'Jeodo bangapseumnida.', vi: 'Tôi cũng rất vui được gặp bạn.' }
      ],
      reading: {
        title: '제 친구 – Bạn của tôi',
        text: [
          { w: '저는 란이에요. 베트남 사람이에요.', p: 'Jeoneun Ran-ieyo. Beteunam saramieyo.', vi: 'Tôi là Lan. Tôi là người Việt Nam.' },
          { w: '제 친구는 민수예요.', p: 'Je chinguneun Minsu-yeyo.', vi: 'Bạn của tôi là Minsu.' },
          { w: '민수는 한국 사람이에요.', p: 'Minsuneun hanguk saramieyo.', vi: 'Minsu là người Hàn Quốc.' },
          { w: '우리는 매일 만나요.', p: 'Urineun maeil mannayo.', vi: 'Chúng tôi gặp nhau mỗi ngày.' }
        ],
        qs: [
          { q: 'Minsu là người nước nào?', o: ['Việt Nam', 'Trung Quốc', 'Hàn Quốc'], a: 2 },
          { q: 'Hai người gặp nhau khi nào?', o: ['Mỗi ngày', 'Cuối tuần', 'Chưa gặp bao giờ'], a: 0 }
        ]
      },
      grammar: [
        '<b>저는 + N + 이에요/예요</b> = Tôi là N. Tên/từ kết thúc bằng phụ âm dùng <b>이에요</b> (란<b>이에요</b>), kết thúc bằng nguyên âm dùng <b>예요</b> (민수<b>예요</b>).',
        '<b>은/는</b> đánh dấu chủ đề câu: 저<b>는</b> (tôi thì…), 민수<b>는</b>.',
        'Muốn hỏi, chỉ cần <b>lên giọng</b> ở cuối: 한국 사람이에요? ↗',
        'Tiếng Hàn có hai câu tạm biệt: người <b>đi</b> nghe 안녕히 <b>가</b>세요, người <b>ở lại</b> nghe 안녕히 <b>계</b>세요.'
      ]
    },
    {
      id: 'numbers', icon: '🔢', name: 'Số đếm & Tuổi', sub: '숫자',
      vocab: [
        { w: '하나', p: 'hana', vi: 'một (số thuần Hàn)' },
        { w: '둘', p: 'dul', vi: 'hai (số thuần Hàn)' },
        { w: '셋', p: 'set', vi: 'ba (số thuần Hàn)' },
        { w: '넷', p: 'net', vi: 'bốn (số thuần Hàn)' },
        { w: '다섯', p: 'daseot', vi: 'năm (số thuần Hàn)' },
        { w: '열', p: 'yeol', vi: 'mười (số thuần Hàn)' },
        { w: '일', p: 'il', vi: 'một (số Hán Hàn)' },
        { w: '이', p: 'i', vi: 'hai (số Hán Hàn)' },
        { w: '삼', p: 'sam', vi: 'ba (số Hán Hàn)' },
        { w: '사', p: 'sa', vi: 'bốn (số Hán Hàn)' },
        { w: '오', p: 'o', vi: 'năm (số Hán Hàn)' },
        { w: '십', p: 'sip', vi: 'mười (số Hán Hàn)' },
        { w: '백', p: 'baek', vi: 'trăm' },
        { w: '살', p: 'sal', vi: 'tuổi' },
        { w: '몇', p: 'myeot', vi: 'mấy' },
        { w: '개', p: 'gae', vi: 'cái (đơn vị đếm đồ vật)' }
      ],
      phrases: [
        { w: '몇 살이에요?', p: 'Myeot sarieyo?', vi: 'Bạn mấy tuổi?' },
        { w: '저는 스무 살이에요.', p: 'Jeoneun seumu sarieyo.', vi: 'Tôi 20 tuổi.' },
        { w: '전화번호가 뭐예요?', p: 'Jeonhwabeonhoga mwoyeyo?', vi: 'Số điện thoại của bạn là gì?' },
        { w: '두 개 주세요.', p: 'Du gae juseyo.', vi: 'Cho tôi hai cái.' },
        { w: '몇 명이에요?', p: 'Myeot myeongieyo?', vi: 'Mấy người ạ?' },
        { w: '세 명이에요.', p: 'Se myeongieyo.', vi: 'Ba người.' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 몇 살이에요?', p: 'Ran ssi, myeot sarieyo?', vi: 'Lan ơi, bạn mấy tuổi?' },
        { s: '란', w: '스무 살이에요. 민수 씨는요?', p: 'Seumu sarieyo. Minsu ssineunyo?', vi: 'Tôi 20 tuổi. Còn anh Minsu?' },
        { s: '민수', w: '저는 스물두 살이에요.', p: 'Jeoneun seumuldu sarieyo.', vi: 'Tôi 22 tuổi.' },
        { s: '란', w: '전화번호가 뭐예요?', p: 'Jeonhwabeonhoga mwoyeyo?', vi: 'Số điện thoại của anh là gì?' },
        { s: '민수', w: '공일공, 일이삼사, 오육칠팔이에요.', p: 'Gong-il-gong, il-i-sam-sa, o-yuk-chil-pal-ieyo.', vi: '010-1234-5678.' },
        { s: '란', w: '감사합니다!', p: 'Gamsahamnida!', vi: 'Cảm ơn!' }
      ],
      reading: {
        title: '제 친구들 – Những người bạn của tôi',
        text: [
          { w: '저는 스무 살이에요.', p: 'Jeoneun seumu sarieyo.', vi: 'Tôi 20 tuổi.' },
          { w: '한국 친구가 두 명 있어요.', p: 'Hanguk chinguga du myeong isseoyo.', vi: 'Tôi có hai người bạn Hàn Quốc.' },
          { w: '민수는 스물두 살이에요.', p: 'Minsuneun seumuldu sarieyo.', vi: 'Minsu 22 tuổi.' },
          { w: '지수는 열아홉 살이에요.', p: 'Jisuneun yeorahop sarieyo.', vi: 'Jisu 19 tuổi.' }
        ],
        qs: [
          { q: 'Minsu bao nhiêu tuổi?', o: ['19 tuổi', '20 tuổi', '22 tuổi'], a: 2 },
          { q: 'Người viết có mấy người bạn Hàn Quốc?', o: ['1', '2', '3'], a: 1 }
        ]
      },
      grammar: [
        'Tiếng Hàn có <b>2 hệ số</b>: số <b>thuần Hàn</b> (하나, 둘, 셋…) dùng để đếm đồ vật, người, tuổi, giờ; số <b>Hán Hàn</b> (일, 이, 삼…) dùng cho tiền, số điện thoại, ngày tháng, phút.',
        'Trước đơn vị đếm, số thuần Hàn bị rút gọn: 하나→<b>한</b>, 둘→<b>두</b>, 셋→<b>세</b>, 넷→<b>네</b>, 스물→<b>스무</b> (스무 살 = 20 tuổi).',
        'Đếm người dùng <b>명</b> (세 명 = 3 người), đồ vật dùng <b>개</b> (두 개 = 2 cái).',
        'Trong số điện thoại, số 0 đọc là <b>공 (gong)</b>.'
      ]
    },
    {
      id: 'family', icon: '👨‍👩‍👧', name: 'Gia đình', sub: '가족',
      vocab: [
        { w: '가족', p: 'gajok', vi: 'gia đình' },
        { w: '아버지', p: 'abeoji', vi: 'bố' },
        { w: '어머니', p: 'eomeoni', vi: 'mẹ' },
        { w: '형', p: 'hyeong', vi: 'anh trai (em trai gọi)' },
        { w: '오빠', p: 'oppa', vi: 'anh trai (em gái gọi)' },
        { w: '누나', p: 'nuna', vi: 'chị gái (em trai gọi)' },
        { w: '언니', p: 'eonni', vi: 'chị gái (em gái gọi)' },
        { w: '동생', p: 'dongsaeng', vi: 'em' },
        { w: '남동생', p: 'namdongsaeng', vi: 'em trai' },
        { w: '여동생', p: 'yeodongsaeng', vi: 'em gái' },
        { w: '있어요', p: 'isseoyo', vi: 'có' },
        { w: '없어요', p: 'eopseoyo', vi: 'không có' },
        { w: '명', p: 'myeong', vi: '(đơn vị đếm người)' },
        { w: '선생님', p: 'seonsaengnim', vi: 'giáo viên' },
        { w: '의사', p: 'uisa', vi: 'bác sĩ' },
        { w: '회사원', p: 'hoesawon', vi: 'nhân viên công ty' }
      ],
      phrases: [
        { w: '가족이 몇 명이에요?', p: 'Gajogi myeot myeongieyo?', vi: 'Gia đình bạn có mấy người?' },
        { w: '우리 가족은 네 명이에요.', p: 'Uri gajogeun ne myeongieyo.', vi: 'Gia đình tôi có bốn người.' },
        { w: '언니가 한 명 있어요.', p: 'Eonniga han myeong isseoyo.', vi: 'Tôi có một chị gái.' },
        { w: '동생이 없어요.', p: 'Dongsaengi eopseoyo.', vi: 'Tôi không có em.' },
        { w: '어머니는 선생님이에요.', p: 'Eomeonineun seonsaengnimieyo.', vi: 'Mẹ tôi là giáo viên.' },
        { w: '아버지는 회사원이에요.', p: 'Abeojineun hoesawonieyo.', vi: 'Bố tôi là nhân viên công ty.' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 가족이 몇 명이에요?', p: 'Ran ssi, gajogi myeot myeongieyo?', vi: 'Lan ơi, gia đình bạn có mấy người?' },
        { s: '란', w: '다섯 명이에요. 아버지, 어머니, 언니, 남동생, 그리고 저예요.', p: 'Daseot myeongieyo. Abeoji, eomeoni, eonni, namdongsaeng, geurigo jeoyeyo.', vi: 'Năm người. Bố, mẹ, chị gái, em trai và tôi.' },
        { s: '민수', w: '아버지는 무슨 일을 하세요?', p: 'Abeojineun museun ireul haseyo?', vi: 'Bố bạn làm nghề gì?' },
        { s: '란', w: '의사예요. 어머니는 선생님이에요.', p: 'Uisayeyo. Eomeonineun seonsaengnimieyo.', vi: 'Bố tôi là bác sĩ. Mẹ tôi là giáo viên.' },
        { s: '민수', w: '여동생도 있어요?', p: 'Yeodongsaengdo isseoyo?', vi: 'Bạn có cả em gái không?' },
        { s: '란', w: '아니요, 여동생은 없어요.', p: 'Aniyo, yeodongsaengeun eopseoyo.', vi: 'Không, tôi không có em gái.' }
      ],
      reading: {
        title: '우리 가족 – Gia đình tôi',
        text: [
          { w: '우리 가족은 네 명이에요.', p: 'Uri gajogeun ne myeongieyo.', vi: 'Gia đình tôi có bốn người.' },
          { w: '아버지는 의사예요. 어머니는 선생님이에요.', p: 'Abeojineun uisayeyo. Eomeonineun seonsaengnimieyo.', vi: 'Bố là bác sĩ. Mẹ là giáo viên.' },
          { w: '오빠가 한 명 있어요.', p: 'Oppaga han myeong isseoyo.', vi: 'Tôi có một anh trai.' },
          { w: '저는 우리 가족을 사랑해요.', p: 'Jeoneun uri gajogeul saranghaeyo.', vi: 'Tôi yêu gia đình tôi.' }
        ],
        qs: [
          { q: 'Mẹ làm nghề gì?', o: ['Bác sĩ', 'Giáo viên', 'Nhân viên công ty'], a: 1 },
          { q: 'Người viết có mấy anh trai?', o: ['Không có', '1', '2'], a: 1 }
        ]
      },
      grammar: [
        '<b>있어요</b> = có, <b>없어요</b> = không có: 언니가 <b>있어요</b> / 동생이 <b>없어요</b>.',
        '<b>이/가</b> đánh dấu chủ ngữ: 언니<b>가</b>, 동생<b>이</b> (sau phụ âm dùng 이, sau nguyên âm dùng 가).',
        'Người Hàn nói <b>우리</b> (chúng tôi) thay cho “của tôi”: <b>우리</b> 가족 = gia đình tôi.',
        'Cách gọi anh/chị phụ thuộc vào <b>giới tính người nói</b>: con gái gọi anh là 오빠, chị là 언니; con trai gọi anh là 형, chị là 누나.'
      ]
    },
    {
      id: 'time', icon: '🕒', name: 'Thời gian & Ngày tháng', sub: '시간',
      vocab: [
        { w: '오늘', p: 'oneul', vi: 'hôm nay' },
        { w: '내일', p: 'naeil', vi: 'ngày mai' },
        { w: '어제', p: 'eoje', vi: 'hôm qua' },
        { w: '지금', p: 'jigeum', vi: 'bây giờ' },
        { w: '시', p: 'si', vi: 'giờ' },
        { w: '분', p: 'bun', vi: 'phút' },
        { w: '반', p: 'ban', vi: 'rưỡi, một nửa' },
        { w: '요일', p: 'yoil', vi: 'thứ (trong tuần)' },
        { w: '월', p: 'wol', vi: 'tháng' },
        { w: '아침', p: 'achim', vi: 'buổi sáng' },
        { w: '점심', p: 'jeomsim', vi: 'buổi trưa' },
        { w: '저녁', p: 'jeonyeok', vi: 'buổi tối' },
        { w: '월요일', p: 'woryoil', vi: 'thứ Hai' },
        { w: '주말', p: 'jumal', vi: 'cuối tuần' }
      ],
      phrases: [
        { w: '지금 몇 시예요?', p: 'Jigeum myeot siyeyo?', vi: 'Bây giờ là mấy giờ?' },
        { w: '여덟 시 반이에요.', p: 'Yeodeol si banieyo.', vi: '8 giờ rưỡi.' },
        { w: '오늘 무슨 요일이에요?', p: 'Oneul museun yoirieyo?', vi: 'Hôm nay là thứ mấy?' },
        { w: '오늘은 월요일이에요.', p: 'Oneureun woryoirieyo.', vi: 'Hôm nay là thứ Hai.' },
        { w: '오늘 며칠이에요?', p: 'Oneul myeochirieyo?', vi: 'Hôm nay là ngày mấy?' },
        { w: '내일 봐요!', p: 'Naeil bwayo!', vi: 'Mai gặp nhé!' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 지금 몇 시예요?', p: 'Ran ssi, jigeum myeot siyeyo?', vi: 'Lan ơi, bây giờ mấy giờ?' },
        { s: '란', w: '아홉 시 십 분이에요.', p: 'Ahop si sip bunieyo.', vi: '9 giờ 10 phút.' },
        { s: '민수', w: '오늘 무슨 요일이에요?', p: 'Oneul museun yoirieyo?', vi: 'Hôm nay thứ mấy?' },
        { s: '란', w: '금요일이에요.', p: 'Geumyoirieyo.', vi: 'Thứ Sáu.' },
        { s: '민수', w: '내일 저녁에 영화 볼까요?', p: 'Naeil jeonyeoge yeonghwa bolkkayo?', vi: 'Tối mai mình đi xem phim nhé?' },
        { s: '란', w: '좋아요! 내일 봐요!', p: 'Joayo! Naeil bwayo!', vi: 'Được đó! Mai gặp nhé!' }
      ],
      reading: {
        title: '저의 하루 – Một ngày của tôi',
        text: [
          { w: '오늘은 오월 십일, 수요일이에요.', p: 'Oneureun owol sibil, suyoirieyo.', vi: 'Hôm nay là ngày 10 tháng 5, thứ Tư.' },
          { w: '저는 아침 일곱 시에 일어나요.', p: 'Jeoneun achim ilgop sie ireonayo.', vi: 'Tôi dậy lúc 7 giờ sáng.' },
          { w: '여덟 시에 학교에 가요.', p: 'Yeodeol sie hakgyoe gayo.', vi: 'Tôi đến trường lúc 8 giờ.' },
          { w: '저녁에 한국어를 공부해요.', p: 'Jeonyeoge hangugeoreul gongbuhaeyo.', vi: 'Buổi tối tôi học tiếng Hàn.' }
        ],
        qs: [
          { q: 'Hôm nay là thứ mấy?', o: ['Thứ Ba', 'Thứ Tư', 'Thứ Năm'], a: 1 },
          { q: 'Mấy giờ người viết đến trường?', o: ['7 giờ', '8 giờ', '10 giờ'], a: 1 }
        ]
      },
      grammar: [
        'Nói giờ: <b>giờ</b> dùng số thuần Hàn (한 시, 두 시, 여덟 시), <b>phút</b> dùng số Hán Hàn (십 분 = 10 phút).',
        'Các thứ: 월요일 (T2), 화요일 (T3), 수요일 (T4), 목요일 (T5), 금요일 (T6), 토요일 (T7), 일요일 (CN).',
        '<b>에</b> đặt sau thời gian = “vào lúc”: 일곱 시<b>에</b> 일어나요 – Dậy <b>lúc</b> 7 giờ.'
      ]
    },
    {
      id: 'food', icon: '🍜', name: 'Ăn uống & Gọi món', sub: '음식',
      vocab: [
        { w: '먹다', p: 'meokda', vi: 'ăn' },
        { w: '마시다', p: 'masida', vi: 'uống' },
        { w: '밥', p: 'bap', vi: 'cơm' },
        { w: '물', p: 'mul', vi: 'nước' },
        { w: '커피', p: 'keopi', vi: 'cà phê' },
        { w: '김치', p: 'gimchi', vi: 'kim chi' },
        { w: '라면', p: 'ramyeon', vi: 'mì gói' },
        { w: '비빔밥', p: 'bibimbap', vi: 'cơm trộn' },
        { w: '메뉴', p: 'menyu', vi: 'thực đơn' },
        { w: '맛있어요', p: 'masisseoyo', vi: 'ngon' },
        { w: '매워요', p: 'maewoyo', vi: 'cay' },
        { w: '주세요', p: 'juseyo', vi: 'cho tôi…, làm ơn…' },
        { w: '계산', p: 'gyesan', vi: 'tính tiền' },
        { w: '배고파요', p: 'baegopayo', vi: 'đói bụng' }
      ],
      phrases: [
        { w: '메뉴 주세요.', p: 'Menyu juseyo.', vi: 'Cho tôi thực đơn.' },
        { w: '비빔밥 하나 주세요.', p: 'Bibimbap hana juseyo.', vi: 'Cho tôi một phần cơm trộn.' },
        { w: '안 맵게 해 주세요.', p: 'An maepge hae juseyo.', vi: 'Làm không cay giúp tôi.' },
        { w: '정말 맛있어요!', p: 'Jeongmal masisseoyo!', vi: 'Ngon thật đấy!' },
        { w: '물 좀 주세요.', p: 'Mul jom juseyo.', vi: 'Cho tôi xin chút nước.' },
        { w: '계산해 주세요.', p: 'Gyesanhae juseyo.', vi: 'Tính tiền giúp tôi.' }
      ],
      dialogue: [
        { s: '직원', w: '어서 오세요! 뭐 드릴까요?', p: 'Eoseo oseyo! Mwo deurilkkayo?', vi: 'Xin mời vào! Quý khách dùng gì ạ?' },
        { s: '란', w: '비빔밥 하나 주세요.', p: 'Bibimbap hana juseyo.', vi: 'Cho tôi một phần cơm trộn.' },
        { s: '직원', w: '맵게 해 드릴까요?', p: 'Maepge hae deurilkkayo?', vi: 'Tôi làm cay cho quý khách nhé?' },
        { s: '란', w: '아니요, 안 맵게 해 주세요.', p: 'Aniyo, an maepge hae juseyo.', vi: 'Không, làm không cay giúp tôi.' },
        { s: '직원', w: '음료는요?', p: 'Eumnyoneunyo?', vi: 'Còn đồ uống thì sao ạ?' },
        { s: '란', w: '물 주세요.', p: 'Mul juseyo.', vi: 'Cho tôi nước lọc.' }
      ],
      reading: {
        title: '한국 음식 – Món ăn Hàn Quốc',
        text: [
          { w: '저는 한국 음식을 좋아해요.', p: 'Jeoneun hanguk eumsigeul joahaeyo.', vi: 'Tôi thích món ăn Hàn Quốc.' },
          { w: '아침에 커피를 마셔요.', p: 'Achime keopireul masyeoyo.', vi: 'Buổi sáng tôi uống cà phê.' },
          { w: '점심에 밥을 먹어요. 저녁에는 라면을 먹어요.', p: 'Jeomsime babeul meogeoyo. Jeonyeogeneun ramyeoneul meogeoyo.', vi: 'Buổi trưa tôi ăn cơm. Buổi tối tôi ăn mì.' },
          { w: '김치는 조금 매워요.', p: 'Gimchineun jogeum maewoyo.', vi: 'Kim chi hơi cay.' }
        ],
        qs: [
          { q: 'Buổi sáng người viết uống gì?', o: ['Nước', 'Cà phê', 'Trà'], a: 1 },
          { q: 'Buổi tối người viết ăn gì?', o: ['Mì', 'Cơm', 'Kim chi'], a: 0 }
        ]
      },
      grammar: [
        '<b>N + 주세요</b> = Cho tôi N: 물 <b>주세요</b> – Cho tôi nước.',
        '<b>을/를</b> đánh dấu tân ngữ: 밥<b>을</b> 먹어요 (ăn cơm), 커피<b>를</b> 마셔요 (uống cà phê).',
        '<b>안 + động từ</b> = không…: <b>안</b> 매워요 – không cay.',
        'Câu tiếng Hàn luôn để <b>động từ ở cuối</b>: 저는 / 밥을 / 먹어요 (Tôi / cơm / ăn).'
      ]
    },
    {
      id: 'shopping', icon: '🛍️', name: 'Mua sắm & Trả giá', sub: '쇼핑',
      vocab: [
        { w: '사다', p: 'sada', vi: 'mua' },
        { w: '팔다', p: 'palda', vi: 'bán' },
        { w: '돈', p: 'don', vi: 'tiền' },
        { w: '원', p: 'won', vi: 'won (tiền Hàn)' },
        { w: '얼마예요', p: 'eolmayeyo', vi: 'bao nhiêu tiền' },
        { w: '비싸요', p: 'bissayo', vi: 'đắt' },
        { w: '싸요', p: 'ssayo', vi: 'rẻ' },
        { w: '이거', p: 'igeo', vi: 'cái này' },
        { w: '저거', p: 'jeogeo', vi: 'cái kia' },
        { w: '옷', p: 'ot', vi: 'quần áo' },
        { w: '커요', p: 'keoyo', vi: 'to' },
        { w: '작아요', p: 'jagayo', vi: 'nhỏ' },
        { w: '만', p: 'man', vi: 'vạn (10.000)' },
        { w: '사장님', p: 'sajangnim', vi: 'ông/bà chủ' }
      ],
      phrases: [
        { w: '이거 얼마예요?', p: 'Igeo eolmayeyo?', vi: 'Cái này bao nhiêu tiền?' },
        { w: '너무 비싸요!', p: 'Neomu bissayo!', vi: 'Đắt quá!' },
        { w: '좀 깎아 주세요.', p: 'Jom kkakka juseyo.', vi: 'Bớt cho tôi chút đi.' },
        { w: '입어 봐도 돼요?', p: 'Ibeo bwado dwaeyo?', vi: 'Tôi mặc thử được không?' },
        { w: '더 큰 거 있어요?', p: 'Deo keun geo isseoyo?', vi: 'Có cái to hơn không?' },
        { w: '이거 주세요.', p: 'Igeo juseyo.', vi: 'Lấy cho tôi cái này.' }
      ],
      dialogue: [
        { s: '란', w: '사장님, 이 옷 얼마예요?', p: 'Sajangnim, i ot eolmayeyo?', vi: 'Chủ quán ơi, cái áo này bao nhiêu tiền?' },
        { s: '사장님', w: '삼만 원이에요.', p: 'Samman wonieyo.', vi: '30.000 won.' },
        { s: '란', w: '너무 비싸요. 좀 깎아 주세요.', p: 'Neomu bissayo. Jom kkakka juseyo.', vi: 'Đắt quá. Bớt cho tôi chút đi.' },
        { s: '사장님', w: '그럼 이만 오천 원 주세요.', p: 'Geureom iman ocheon won juseyo.', vi: 'Vậy đưa tôi 25.000 won.' },
        { s: '란', w: '이만 원 돼요?', p: 'Iman won dwaeyo?', vi: '20.000 won được không?' },
        { s: '사장님', w: '네, 좋아요.', p: 'Ne, joayo.', vi: 'Ừ, được.' }
      ],
      reading: {
        title: '시장에서 – Ở chợ',
        text: [
          { w: '오늘 시장에 갔어요.', p: 'Oneul sijange gasseoyo.', vi: 'Hôm nay tôi đã đi chợ.' },
          { w: '빨간 옷이 정말 예뻤어요.', p: 'Ppalgan osi jeongmal yeppeosseoyo.', vi: 'Có cái áo đỏ rất đẹp.' },
          { w: '삼만 원이었어요. 조금 비쌌어요.', p: 'Samman wonieosseoyo. Jogeum bissasseoyo.', vi: 'Giá 30.000 won. Hơi đắt.' },
          { w: '그래서 이만 원에 샀어요.', p: 'Geuraeseo iman wone sasseoyo.', vi: 'Vì vậy tôi đã mua với giá 20.000 won.' }
        ],
        qs: [
          { q: 'Chiếc áo màu gì?', o: ['Màu đỏ', 'Màu xanh', 'Màu trắng'], a: 0 },
          { q: 'Cuối cùng người viết mua với giá bao nhiêu?', o: ['30.000 won', '20.000 won', '25.000 won'], a: 1 }
        ]
      },
      grammar: [
        'Tiền Hàn đếm theo <b>vạn (만 = 10.000)</b>: 삼만 원 = 30.000 won, 이만 오천 원 = 25.000 won. Riêng 10.000 won chỉ nói <b>만 원</b>.',
        '<b>너무</b> = quá: <b>너무</b> 비싸요 – Đắt quá.',
        'Thêm <b>좀</b> (một chút) vào câu nhờ vả cho nhẹ nhàng, lịch sự hơn: <b>좀</b> 깎아 주세요.'
      ]
    },
    {
      id: 'directions', icon: '🧭', name: 'Hỏi đường & Đi lại', sub: '길 찾기',
      vocab: [
        { w: '어디', p: 'eodi', vi: 'ở đâu' },
        { w: '여기', p: 'yeogi', vi: 'ở đây' },
        { w: '거기', p: 'geogi', vi: 'ở đó' },
        { w: '왼쪽', p: 'oenjjok', vi: 'bên trái' },
        { w: '오른쪽', p: 'oreunjjok', vi: 'bên phải' },
        { w: '앞', p: 'ap', vi: 'phía trước' },
        { w: '쭉', p: 'jjuk', vi: 'thẳng (một mạch)' },
        { w: '멀어요', p: 'meoreoyo', vi: 'xa' },
        { w: '가까워요', p: 'gakkawoyo', vi: 'gần' },
        { w: '지하철역', p: 'jihacheollyeok', vi: 'ga tàu điện ngầm' },
        { w: '화장실', p: 'hwajangsil', vi: 'nhà vệ sinh' },
        { w: '택시', p: 'taeksi', vi: 'taxi' },
        { w: '공항', p: 'gonghang', vi: 'sân bay' },
        { w: '가다', p: 'gada', vi: 'đi' }
      ],
      phrases: [
        { w: '화장실이 어디예요?', p: 'Hwajangsiri eodiyeyo?', vi: 'Nhà vệ sinh ở đâu?' },
        { w: '지하철역이 멀어요?', p: 'Jihacheollyeogi meoreoyo?', vi: 'Ga tàu điện ngầm có xa không?' },
        { w: '쭉 가세요.', p: 'Jjuk gaseyo.', vi: 'Cứ đi thẳng.' },
        { w: '왼쪽으로 가세요.', p: 'Oenjjogeuro gaseyo.', vi: 'Đi sang bên trái.' },
        { w: '공항에 가 주세요.', p: 'Gonghange ga juseyo.', vi: 'Cho tôi đến sân bay.' },
        { w: '여기서 세워 주세요.', p: 'Yeogiseo sewo juseyo.', vi: 'Dừng ở đây giúp tôi.' }
      ],
      dialogue: [
        { s: '란', w: '저기요, 지하철역이 어디예요?', p: 'Jeogiyo, jihacheollyeogi eodiyeyo?', vi: 'Xin lỗi, ga tàu điện ngầm ở đâu ạ?' },
        { s: '행인', w: '쭉 가세요. 그리고 오른쪽으로 가세요.', p: 'Jjuk gaseyo. Geurigo oreunjjogeuro gaseyo.', vi: 'Cứ đi thẳng. Rồi rẽ sang phải.' },
        { s: '란', w: '멀어요?', p: 'Meoreoyo?', vi: 'Có xa không ạ?' },
        { s: '행인', w: '아니요, 걸어서 오 분이에요.', p: 'Aniyo, georeoseo o bunieyo.', vi: 'Không, đi bộ 5 phút.' },
        { s: '란', w: '감사합니다!', p: 'Gamsahamnida!', vi: 'Cảm ơn ạ!' },
        { s: '행인', w: '네, 안녕히 가세요.', p: 'Ne, annyeonghi gaseyo.', vi: 'Vâng, đi cẩn thận nhé.' }
      ],
      reading: {
        title: '회사에 가요 – Tôi đi làm',
        text: [
          { w: '저는 서울에 살아요.', p: 'Jeoneun seoure sarayo.', vi: 'Tôi sống ở Seoul.' },
          { w: '우리 집은 지하철역에서 가까워요. 걸어서 오 분이에요.', p: 'Uri jibeun jihacheollyeogeseo gakkawoyo. Georeoseo o bunieyo.', vi: 'Nhà tôi gần ga tàu điện ngầm. Đi bộ 5 phút.' },
          { w: '매일 지하철로 회사에 가요.', p: 'Maeil jihacheollo hoesae gayo.', vi: 'Hằng ngày tôi đi tàu điện ngầm đến công ty.' },
          { w: '주말에는 택시를 타요.', p: 'Jumareneun taeksireul tayo.', vi: 'Cuối tuần tôi đi taxi.' }
        ],
        qs: [
          { q: 'Từ nhà đến ga tàu đi bộ mất bao lâu?', o: ['5 phút', '15 phút', '50 phút'], a: 0 },
          { q: 'Cuối tuần người viết đi bằng gì?', o: ['Tàu điện ngầm', 'Taxi', 'Xe buýt'], a: 1 }
        ]
      },
      grammar: [
        '<b>N이/가 어디예요?</b> = N ở đâu?: 화장실<b>이 어디예요</b>?',
        '<b>저기요</b> = “Xin lỗi/Anh chị ơi” – câu gọi người lạ hoặc gọi nhân viên.',
        '<b>-(으)세요</b> = lời đề nghị lịch sự: 가<b>세요</b> (hãy đi), 쭉 가<b>세요</b>.',
        '<b>N에 가요</b> = đi đến N: 회사<b>에 가요</b>. <b>N(으)로</b> = bằng/về phía: 지하철<b>로</b>, 왼쪽<b>으로</b>.'
      ]
    },
    {
      id: 'daily', icon: '☀️', name: 'Sinh hoạt hằng ngày', sub: '일상생활',
      vocab: [
        { w: '일어나다', p: 'ireonada', vi: 'thức dậy' },
        { w: '자다', p: 'jada', vi: 'ngủ' },
        { w: '회사', p: 'hoesa', vi: 'công ty' },
        { w: '공부하다', p: 'gongbuhada', vi: 'học' },
        { w: '한국어', p: 'hangugeo', vi: 'tiếng Hàn' },
        { w: '보다', p: 'boda', vi: 'xem, nhìn' },
        { w: '영화', p: 'yeonghwa', vi: 'phim' },
        { w: '좋아하다', p: 'joahada', vi: 'thích' },
        { w: '매일', p: 'maeil', vi: 'mỗi ngày' },
        { w: '요리하다', p: 'yorihada', vi: 'nấu ăn' },
        { w: '피곤해요', p: 'pigonhaeyo', vi: 'mệt' },
        { w: '바빠요', p: 'bappayo', vi: 'bận' },
        { w: '집', p: 'jip', vi: 'nhà' },
        { w: '행복해요', p: 'haengbokhaeyo', vi: 'hạnh phúc' }
      ],
      phrases: [
        { w: '저는 매일 여섯 시에 일어나요.', p: 'Jeoneun maeil yeoseot sie ireonayo.', vi: 'Mỗi ngày tôi dậy lúc 6 giờ.' },
        { w: '바빠요?', p: 'Bappayo?', vi: 'Bạn có bận không?' },
        { w: '네, 너무 바빠요.', p: 'Ne, neomu bappayo.', vi: 'Vâng, bận lắm.' },
        { w: '저는 한국어 공부를 좋아해요.', p: 'Jeoneun hangugeo gongbureul joahaeyo.', vi: 'Tôi thích học tiếng Hàn.' },
        { w: '주말에 뭐 해요?', p: 'Jumare mwo haeyo?', vi: 'Cuối tuần bạn làm gì?' },
        { w: '밤 열한 시에 자요.', p: 'Bam yeolhan sie jayo.', vi: 'Tôi ngủ lúc 11 giờ đêm.' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 매일 몇 시에 일어나요?', p: 'Ran ssi, maeil myeot sie ireonayo?', vi: 'Lan ơi, mỗi ngày bạn dậy lúc mấy giờ?' },
        { s: '란', w: '여섯 시 반에 일어나요.', p: 'Yeoseot si bane ireonayo.', vi: 'Tôi dậy lúc 6 rưỡi.' },
        { s: '민수', w: '와, 일찍 일어나요! 바빠요?', p: 'Wa, iljjik ireonayo! Bappayo?', vi: 'Wow, dậy sớm thế! Bạn có bận không?' },
        { s: '란', w: '네, 낮에는 일하고 저녁에는 한국어를 공부해요.', p: 'Ne, najeneun ilhago jeonyeogeneun hangugeoreul gongbuhaeyo.', vi: 'Có, ban ngày đi làm, buổi tối học tiếng Hàn.' },
        { s: '민수', w: '주말에 뭐 해요?', p: 'Jumare mwo haeyo?', vi: 'Cuối tuần bạn làm gì?' },
        { s: '란', w: '집에서 영화를 보고 친구랑 커피를 마셔요.', p: 'Jibeseo yeonghwareul bogo chingurang keopireul masyeoyo.', vi: 'Tôi xem phim ở nhà và uống cà phê với bạn.' }
      ],
      reading: {
        title: '바쁜 하루 – Một ngày bận rộn',
        text: [
          { w: '저는 매일 아침 여섯 시에 일어나요.', p: 'Jeoneun maeil achim yeoseot sie ireonayo.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
          { w: '일곱 시 반에 회사에 가요.', p: 'Ilgop si bane hoesae gayo.', vi: '7 rưỡi tôi đi làm.' },
          { w: '저녁에 한국어를 공부하고 열한 시에 자요.', p: 'Jeonyeoge hangugeoreul gongbuhago yeolhan sie jayo.', vi: 'Buổi tối tôi học tiếng Hàn rồi 11 giờ đi ngủ.' },
          { w: '바쁘지만 행복해요.', p: 'Bappeujiman haengbokhaeyo.', vi: 'Tôi bận nhưng hạnh phúc.' }
        ],
        qs: [
          { q: 'Người viết đi làm lúc mấy giờ?', o: ['6 giờ', '7 rưỡi', '11 giờ'], a: 1 },
          { q: 'Buổi tối người viết làm gì?', o: ['Xem phim', 'Nấu ăn', 'Học tiếng Hàn'], a: 2 }
        ]
      },
      grammar: [
        'Đuôi câu lịch sự hằng ngày <b>-아요/-어요/-해요</b>: 가다 → 가<b>요</b>, 먹다 → 먹<b>어요</b>, 공부하다 → 공부<b>해요</b>.',
        '<b>-고</b> nối hai hành động = “và, rồi”: 영화를 보<b>고</b> 커피를 마셔요.',
        '<b>-지만</b> = nhưng: 바쁘<b>지만</b> 행복해요 – Bận <b>nhưng</b> hạnh phúc.',
        '<b>에서</b> = tại (nơi xảy ra hành động): 집<b>에서</b> 영화를 봐요 – Xem phim <b>ở</b> nhà.'
      ]
    }
  ]
};
