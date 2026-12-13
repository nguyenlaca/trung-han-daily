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
    },
    {
      id: 'weather', group: 'more', icon: '🌤️', name: 'Thời tiết & Mùa', sub: '날씨',
      vocab: [
        { w: '날씨', p: 'nalssi', vi: 'thời tiết' },
        { w: '더워요', p: 'deowoyo', vi: 'nóng' },
        { w: '추워요', p: 'chuwoyo', vi: 'lạnh' },
        { w: '비가 와요', p: 'biga wayo', vi: 'trời mưa' },
        { w: '눈이 와요', p: 'nuni wayo', vi: 'tuyết rơi' },
        { w: '맑아요', p: 'malgayo', vi: 'trời quang, nắng đẹp' },
        { w: '바람', p: 'baram', vi: 'gió' },
        { w: '봄', p: 'bom', vi: 'mùa xuân' },
        { w: '여름', p: 'yeoreum', vi: 'mùa hè' },
        { w: '가을', p: 'gaeul', vi: 'mùa thu' },
        { w: '겨울', p: 'gyeoul', vi: 'mùa đông' },
        { w: '도', p: 'do', vi: 'độ' },
        { w: '우산', p: 'usan', vi: 'cái ô (dù)' },
        { w: '시원해요', p: 'siwonhaeyo', vi: 'mát mẻ' }
      ],
      phrases: [
        { w: '오늘 날씨가 어때요?', p: 'Oneul nalssiga eottaeyo?', vi: 'Hôm nay thời tiết thế nào?' },
        { w: '오늘은 너무 더워요.', p: 'Oneureun neomu deowoyo.', vi: 'Hôm nay nóng quá.' },
        { w: '내일 비가 와요?', p: 'Naeil biga wayo?', vi: 'Ngày mai có mưa không?' },
        { w: '밖에 비가 와요.', p: 'Bakke biga wayo.', vi: 'Ngoài trời đang mưa.' },
        { w: '우산을 가져가세요.', p: 'Usaneul gajyeogaseyo.', vi: 'Hãy mang ô theo nhé.' },
        { w: '저는 가을을 제일 좋아해요.', p: 'Jeoneun gaeureul jeil joahaeyo.', vi: 'Tôi thích mùa thu nhất.' }
      ],
      dialogue: [
        { s: '민수', w: '오늘 날씨가 어때요?', p: 'Oneul nalssiga eottaeyo?', vi: 'Hôm nay thời tiết thế nào?' },
        { s: '란', w: '정말 더워요. 삼십오 도예요!', p: 'Jeongmal deowoyo. Samsibo doyeyo!', vi: 'Nóng thật đấy. 35 độ!' },
        { s: '민수', w: '내일은요?', p: 'Naeireunyo?', vi: 'Còn ngày mai?' },
        { s: '란', w: '내일은 비가 올 거예요.', p: 'Naeireun biga ol geoyeyo.', vi: 'Ngày mai trời sẽ mưa.' },
        { s: '민수', w: '그럼 우산을 가져가세요.', p: 'Geureom usaneul gajyeogaseyo.', vi: 'Vậy nhớ mang ô theo nhé.' },
        { s: '란', w: '네, 고마워요!', p: 'Ne, gomawoyo!', vi: 'Vâng, cảm ơn anh!' }
      ],
      reading: {
        title: '한국의 날씨 – Thời tiết Hàn Quốc',
        text: [
          { w: '한국에는 사계절이 있어요.', p: 'Hangugeneun sagyejeori isseoyo.', vi: 'Hàn Quốc có bốn mùa.' },
          { w: '여름은 덥고 비가 많이 와요.', p: 'Yeoreumeun deopgo biga mani wayo.', vi: 'Mùa hè nóng và mưa nhiều.' },
          { w: '겨울은 아주 추워요. 눈도 와요.', p: 'Gyeoureun aju chuwoyo. Nundo wayo.', vi: 'Mùa đông rất lạnh. Còn có tuyết nữa.' },
          { w: '저는 가을을 제일 좋아해요. 날씨가 시원해요.', p: 'Jeoneun gaeureul jeil joahaeyo. Nalssiga siwonhaeyo.', vi: 'Tôi thích mùa thu nhất. Thời tiết mát mẻ.' }
        ],
        qs: [
          { q: 'Hàn Quốc có mấy mùa?', o: ['2 mùa', '3 mùa', '4 mùa'], a: 2 },
          { q: 'Mùa đông ở Hàn Quốc thế nào?', o: ['Rất lạnh, có tuyết', 'Mát mẻ', 'Nóng và mưa nhiều'], a: 0 }
        ]
      },
      grammar: [
        '<b>N이/가 어때요?</b> = N thế nào?: 날씨<b>가 어때요</b>?',
        '<b>-(으)ㄹ 거예요</b> = sẽ (dự đoán, dự định): 비가 <b>올 거예요</b> – Trời <b>sẽ</b> mưa.',
        '<b>제일</b> = nhất: <b>제일</b> 좋아해요 – thích <b>nhất</b>.',
        '<b>-고</b> nối hai tính chất = “và”: 덥<b>고</b> 비가 많이 와요 – nóng <b>và</b> mưa nhiều.'
      ]
    },
    {
      id: 'hobbies', group: 'more', icon: '🎨', name: 'Sở thích', sub: '취미',
      vocab: [
        { w: '취미', p: 'chwimi', vi: 'sở thích' },
        { w: '노래하다', p: 'noraehada', vi: 'hát' },
        { w: '춤추다', p: 'chumchuda', vi: 'nhảy, múa' },
        { w: '운동', p: 'undong', vi: 'thể thao, vận động' },
        { w: '달리기', p: 'dalligi', vi: 'chạy bộ' },
        { w: '수영', p: 'suyeong', vi: 'bơi lội' },
        { w: '축구', p: 'chukgu', vi: 'bóng đá' },
        { w: '듣다', p: 'deutda', vi: 'nghe' },
        { w: '음악', p: 'eumak', vi: 'âm nhạc' },
        { w: '책', p: 'chaek', vi: 'sách' },
        { w: '읽다', p: 'ikda', vi: 'đọc' },
        { w: '여행', p: 'yeohaeng', vi: 'du lịch' },
        { w: '같이', p: 'gachi', vi: 'cùng nhau' },
        { w: '자주', p: 'jaju', vi: 'thường xuyên' }
      ],
      phrases: [
        { w: '취미가 뭐예요?', p: 'Chwimiga mwoyeyo?', vi: 'Sở thích của bạn là gì?' },
        { w: '저는 음악 듣기를 좋아해요.', p: 'Jeoneun eumak deutgireul joahaeyo.', vi: 'Tôi thích nghe nhạc.' },
        { w: '수영할 수 있어요?', p: 'Suyeonghal su isseoyo?', vi: 'Bạn bơi được không?' },
        { w: '저는 춤을 못 춰요.', p: 'Jeoneun chumeul mot chwoyo.', vi: 'Tôi không biết nhảy.' },
        { w: '같이 운동해요!', p: 'Gachi undonghaeyo!', vi: 'Cùng tập thể thao nhé!' },
        { w: '주말에 자주 책을 읽어요.', p: 'Jumare jaju chaegeul ilgeoyo.', vi: 'Cuối tuần tôi thường đọc sách.' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 취미가 뭐예요?', p: 'Ran ssi, chwimiga mwoyeyo?', vi: 'Lan ơi, sở thích của bạn là gì?' },
        { s: '란', w: '노래하고 영화 보는 걸 좋아해요. 민수 씨는요?', p: 'Noraehago yeonghwa boneun geol joahaeyo. Minsu ssineunyo?', vi: 'Tôi thích hát và xem phim. Còn anh Minsu?' },
        { s: '민수', w: '저는 운동을 좋아해요. 매일 아침 달리기를 해요.', p: 'Jeoneun undongeul joahaeyo. Maeil achim dalligireul haeyo.', vi: 'Tôi thích thể thao. Sáng nào tôi cũng chạy bộ.' },
        { s: '란', w: '수영할 수 있어요?', p: 'Suyeonghal su isseoyo?', vi: 'Anh bơi được không?' },
        { s: '민수', w: '네! 토요일에 같이 수영하러 가요.', p: 'Ne! Toyoire gachi suyeonghareo gayo.', vi: 'Được chứ! Thứ Bảy cùng đi bơi nhé.' },
        { s: '란', w: '좋아요. 그런데 저는 수영을 잘 못해요.', p: 'Joayo. Geureonde jeoneun suyeongeul jal motaeyo.', vi: 'Được đó. Nhưng tôi bơi không giỏi.' }
      ],
      reading: {
        title: '제 취미 – Sở thích của tôi',
        text: [
          { w: '저는 취미가 많아요.', p: 'Jeoneun chwimiga manayo.', vi: 'Tôi có nhiều sở thích.' },
          { w: '음악을 듣고 책도 읽어요.', p: 'Eumageul deutgo chaekdo ilgeoyo.', vi: 'Tôi nghe nhạc và cũng đọc sách.' },
          { w: '주말에는 친구들하고 축구를 해요.', p: 'Jumareneun chingudeulhago chukgureul haeyo.', vi: 'Cuối tuần tôi đá bóng với các bạn.' },
          { w: '제일 좋아하는 취미는 여행이에요.', p: 'Jeil joahaneun chwimineun yeohaengieyo.', vi: 'Sở thích tôi yêu thích nhất là du lịch.' }
        ],
        qs: [
          { q: 'Cuối tuần người viết làm gì?', o: ['Đi bơi', 'Đá bóng với bạn', 'Đi hát'], a: 1 },
          { q: 'Sở thích yêu thích nhất là gì?', o: ['Du lịch', 'Đọc sách', 'Nghe nhạc'], a: 0 }
        ]
      },
      grammar: [
        '<b>-(으)ㄹ 수 있어요 / 없어요</b> = có thể / không thể: 수영<b>할 수 있어요</b>?',
        '<b>못 + động từ</b> = không làm được (do không có khả năng): 춤을 <b>못</b> 춰요.',
        '<b>-(으)러 가요</b> = đi (để) làm gì: 수영하<b>러 가요</b> – đi bơi.',
        '<b>도</b> = cũng, gắn sau danh từ: 책<b>도</b> 읽어요 – <b>cũng</b> đọc sách.'
      ]
    },
    {
      id: 'hotel', group: 'more', icon: '🏨', name: 'Ở khách sạn', sub: '호텔',
      vocab: [
        { w: '호텔', p: 'hotel', vi: 'khách sạn' },
        { w: '방', p: 'bang', vi: 'phòng' },
        { w: '예약', p: 'yeyak', vi: 'đặt trước' },
        { w: '여권', p: 'yeogwon', vi: 'hộ chiếu' },
        { w: '열쇠', p: 'yeolsoe', vi: 'chìa khóa' },
        { w: '박', p: 'bak', vi: 'đêm (lưu trú)' },
        { w: '싱글룸', p: 'singgeullum', vi: 'phòng đơn' },
        { w: '더블룸', p: 'deobeullum', vi: 'phòng đôi' },
        { w: '아침 식사', p: 'achim siksa', vi: 'bữa sáng' },
        { w: '층', p: 'cheung', vi: 'tầng' },
        { w: '에어컨', p: 'eeokeon', vi: 'điều hòa' },
        { w: '고장 났어요', p: 'gojang nasseoyo', vi: 'bị hỏng rồi' },
        { w: '체크아웃', p: 'chekeuaut', vi: 'trả phòng' },
        { w: '비밀번호', p: 'bimilbeonho', vi: 'mật khẩu' }
      ],
      phrases: [
        { w: '방을 예약했어요.', p: 'Bangeul yeyakaesseoyo.', vi: 'Tôi đã đặt phòng rồi.' },
        { w: '여권 좀 보여 주세요.', p: 'Yeogwon jom boyeo juseyo.', vi: 'Cho tôi xem hộ chiếu.' },
        { w: '아침 식사는 몇 시예요?', p: 'Achim siksaneun myeot siyeyo?', vi: 'Bữa sáng lúc mấy giờ?' },
        { w: '와이파이 비밀번호가 뭐예요?', p: 'Waipai bimilbeonhoga mwoyeyo?', vi: 'Mật khẩu WiFi là gì?' },
        { w: '에어컨이 고장 났어요.', p: 'Eeokeoni gojang nasseoyo.', vi: 'Điều hòa bị hỏng rồi.' },
        { w: '체크아웃할게요.', p: 'Chekeuautalgeyo.', vi: 'Tôi sẽ trả phòng.' }
      ],
      dialogue: [
        { s: '직원', w: '안녕하세요! 어서 오세요.', p: 'Annyeonghaseyo! Eoseo oseyo.', vi: 'Xin chào! Mời quý khách vào.' },
        { s: '란', w: '안녕하세요. 더블룸을 이 박 예약했어요.', p: 'Annyeonghaseyo. Deobeullumeul i bak yeyakaesseoyo.', vi: 'Xin chào. Tôi đã đặt phòng đôi hai đêm.' },
        { s: '직원', w: '여권 좀 보여 주세요.', p: 'Yeogwon jom boyeo juseyo.', vi: 'Cho tôi xem hộ chiếu ạ.' },
        { s: '란', w: '네, 여기 있어요.', p: 'Ne, yeogi isseoyo.', vi: 'Vâng, đây ạ.' },
        { s: '직원', w: '방은 팔 층이에요. 여기 열쇠요.', p: 'Bangeun pal cheungieyo. Yeogi yeolsoeyo.', vi: 'Phòng ở tầng 8. Chìa khóa đây ạ.' },
        { s: '란', w: '감사합니다. 아침 식사는 몇 시예요?', p: 'Gamsahamnida. Achim siksaneun myeot siyeyo?', vi: 'Cảm ơn. Bữa sáng lúc mấy giờ ạ?' },
        { s: '직원', w: '아침 일곱 시부터예요.', p: 'Achim ilgop sibuteoyeyo.', vi: 'Từ 7 giờ sáng ạ.' }
      ],
      reading: {
        title: '호텔에서 – Ở khách sạn',
        text: [
          { w: '저는 부산에서 삼 박 했어요.', p: 'Jeoneun busaneseo sam bak haesseoyo.', vi: 'Tôi đã ở Busan ba đêm.' },
          { w: '호텔은 크지 않지만 아주 깨끗했어요.', p: 'Hotereun keuji anjiman aju kkaekkeutaesseoyo.', vi: 'Khách sạn không lớn nhưng rất sạch sẽ.' },
          { w: '제 방은 십 층이었어요. 바다가 보였어요.', p: 'Je bangeun sip cheungieosseoyo. Badaga boyeosseoyo.', vi: 'Phòng tôi ở tầng 10. Nhìn thấy cả biển.' },
          { w: '아침 식사가 맛있어서 매일 많이 먹었어요.', p: 'Achim siksaga masisseoseo maeil mani meogeosseoyo.', vi: 'Bữa sáng ngon nên ngày nào tôi cũng ăn nhiều.' }
        ],
        qs: [
          { q: 'Người viết ở khách sạn mấy đêm?', o: ['2 đêm', '3 đêm', '10 đêm'], a: 1 },
          { q: 'Phòng ở tầng mấy?', o: ['Tầng 3', 'Tầng 8', 'Tầng 10'], a: 2 }
        ]
      },
      grammar: [
        'Thì quá khứ <b>-았/었어요</b>: 예약하다 → 예약<b>했어요</b> (đã đặt), 먹다 → 먹<b>었어요</b> (đã ăn).',
        'Tầng và số đêm dùng số <b>Hán Hàn</b>: 팔 <b>층</b> (tầng 8), 이 <b>박</b> (2 đêm). “2 đêm 3 ngày” = 이 박 삼 일.',
        '<b>여기 있어요</b> = “Đây ạ” – nói khi đưa đồ cho người khác.',
        '<b>N부터</b> = từ (thời điểm): 일곱 시<b>부터</b> – từ 7 giờ.'
      ]
    },
    {
      id: 'health', group: 'more', icon: '🏥', name: 'Đi khám bệnh & Khẩn cấp', sub: '병원',
      vocab: [
        { w: '병원', p: 'byeongwon', vi: 'bệnh viện' },
        { w: '약', p: 'yak', vi: 'thuốc' },
        { w: '약국', p: 'yakguk', vi: 'hiệu thuốc' },
        { w: '아파요', p: 'apayo', vi: 'đau; ốm' },
        { w: '머리', p: 'meori', vi: 'đầu' },
        { w: '배', p: 'bae', vi: 'bụng' },
        { w: '열', p: 'yeol', vi: 'sốt (nhiệt)' },
        { w: '감기', p: 'gamgi', vi: 'cảm cúm' },
        { w: '기침', p: 'gichim', vi: 'ho' },
        { w: '쉬다', p: 'swida', vi: 'nghỉ ngơi' },
        { w: '몸', p: 'mom', vi: 'cơ thể' },
        { w: '도와주세요', p: 'dowajuseyo', vi: 'giúp tôi với' },
        { w: '구급차', p: 'gugeupcha', vi: 'xe cấp cứu' },
        { w: '번', p: 'beon', vi: 'lần' }
      ],
      phrases: [
        { w: '몸이 안 좋아요.', p: 'Momi an joayo.', vi: 'Tôi thấy không khỏe.' },
        { w: '머리가 아파요.', p: 'Meoriga apayo.', vi: 'Tôi đau đầu.' },
        { w: '열이 나요.', p: 'Yeori nayo.', vi: 'Tôi bị sốt.' },
        { w: '근처에 약국이 있어요?', p: 'Geuncheoe yakgugi isseoyo?', vi: 'Gần đây có hiệu thuốc không?' },
        { w: '구급차를 불러 주세요!', p: 'Gugeupchareul bulleo juseyo!', vi: 'Gọi xe cấp cứu giúp tôi!' },
        { w: '하루에 세 번 드세요.', p: 'Harue se beon deuseyo.', vi: 'Ngày dùng ba lần.' }
      ],
      dialogue: [
        { s: '의사', w: '어디가 아파요?', p: 'Eodiga apayo?', vi: 'Bạn đau ở đâu?' },
        { s: '란', w: '머리가 아프고 배도 아파요.', p: 'Meoriga apeugo baedo apayo.', vi: 'Tôi đau đầu và đau cả bụng.' },
        { s: '의사', w: '열이 있어요?', p: 'Yeori isseoyo?', vi: 'Có sốt không?' },
        { s: '란', w: '네, 조금 있어요.', p: 'Ne, jogeum isseoyo.', vi: 'Có, hơi sốt một chút.' },
        { s: '의사', w: '감기예요. 이 약을 하루에 세 번 드세요.', p: 'Gamgiyeyo. I yageul harue se beon deuseyo.', vi: 'Bạn bị cảm. Uống thuốc này ngày ba lần.' },
        { s: '란', w: '감사합니다, 선생님.', p: 'Gamsahamnida, seonsaengnim.', vi: 'Cảm ơn bác sĩ.' },
        { s: '의사', w: '물을 많이 마시고 푹 쉬세요.', p: 'Mureul mani masigo puk swiseyo.', vi: 'Uống nhiều nước và nghỉ ngơi cho thật khỏe nhé.' }
      ],
      reading: {
        title: '감기에 걸렸어요 – Tôi bị cảm',
        text: [
          { w: '어제 감기에 걸렸어요. 머리가 많이 아팠어요.', p: 'Eoje gamgie geollyeosseoyo. Meoriga mani apasseoyo.', vi: 'Hôm qua tôi bị cảm. Đầu đau lắm.' },
          { w: '그래서 병원에 갔어요.', p: 'Geuraeseo byeongwone gasseoyo.', vi: 'Vì vậy tôi đã đi bệnh viện.' },
          { w: '의사 선생님이 물을 많이 마시고 푹 쉬라고 했어요.', p: 'Uisa seonsaengnimi mureul mani masigo puk swirago haesseoyo.', vi: 'Bác sĩ bảo tôi uống nhiều nước và nghỉ ngơi thật tốt.' },
          { w: '오늘은 몸이 많이 좋아졌어요.', p: 'Oneureun momi mani joajyeosseoyo.', vi: 'Hôm nay cơ thể đã khỏe lên nhiều.' }
        ],
        qs: [
          { q: 'Hôm qua người viết bị làm sao?', o: ['Bị cảm, đau đầu', 'Đau bụng', 'Bị ngã'], a: 0 },
          { q: 'Bác sĩ khuyên gì?', o: ['Uống nhiều cà phê', 'Uống nhiều nước, nghỉ ngơi', 'Đi chạy bộ'], a: 1 }
        ]
      },
      grammar: [
        '<b>Bộ phận + 이/가 아파요</b> = đau…: 머리<b>가 아파요</b> (đau đầu), 배<b>가 아파요</b> (đau bụng).',
        'Hỏi chỗ đau: <b>어디가 아파요?</b> – Đau ở đâu?',
        'Số lần: <b>하루에 세 번</b> = một ngày ba lần (đếm lần dùng số thuần Hàn + 번).',
        '📞 Số khẩn cấp ở Hàn Quốc: <b>119</b> cấp cứu & cứu hỏa, <b>112</b> cảnh sát.'
      ]
    },
    {
      id: 'work', group: 'more', icon: '💼', name: 'Công việc & Học tập', sub: '일과 공부',
      vocab: [
        { w: '직장', p: 'jikjang', vi: 'nơi làm việc' },
        { w: '학교', p: 'hakgyo', vi: 'trường học' },
        { w: '학생', p: 'haksaeng', vi: 'học sinh' },
        { w: '대학교', p: 'daehakgyo', vi: 'trường đại học' },
        { w: '수업', p: 'sueop', vi: 'giờ học, tiết học' },
        { w: '출근', p: 'chulgeun', vi: 'đi làm' },
        { w: '퇴근', p: 'toegeun', vi: 'tan làm' },
        { w: '회의', p: 'hoeui', vi: 'cuộc họp' },
        { w: '동료', p: 'dongnyo', vi: 'đồng nghiệp' },
        { w: '부장님', p: 'bujangnim', vi: 'trưởng phòng' },
        { w: '컴퓨터', p: 'keompyuteo', vi: 'máy tính' },
        { w: '핸드폰', p: 'haendeupon', vi: 'điện thoại di động' },
        { w: '월급', p: 'wolgeup', vi: 'lương tháng' },
        { w: '시험', p: 'siheom', vi: 'kỳ thi' }
      ],
      phrases: [
        { w: '어디에서 일해요?', p: 'Eodieseo ilhaeyo?', vi: 'Bạn làm việc ở đâu?' },
        { w: '저는 회사에 다녀요.', p: 'Jeoneun hoesae danyeoyo.', vi: 'Tôi đi làm ở công ty.' },
        { w: '저는 대학생이에요.', p: 'Jeoneun daehaksaengieyo.', vi: 'Tôi là sinh viên đại học.' },
        { w: '몇 시에 퇴근해요?', p: 'Myeot sie toegeunhaeyo?', vi: 'Mấy giờ bạn tan làm?' },
        { w: '내일 오전에 회의가 있어요.', p: 'Naeil ojeone hoeuiga isseoyo.', vi: 'Sáng mai có cuộc họp.' },
        { w: '동료들이 다 친절해요.', p: 'Dongnyodeuri da chinjeolhaeyo.', vi: 'Các đồng nghiệp đều thân thiện.' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨는 학생이에요?', p: 'Ran ssineun haksaengieyo?', vi: 'Lan là sinh viên à?' },
        { s: '란', w: '아니요, 베트남 회사에서 일해요.', p: 'Aniyo, beteunam hoesaeseo ilhaeyo.', vi: 'Không, tôi làm ở công ty Việt Nam.' },
        { s: '민수', w: '매일 몇 시에 퇴근해요?', p: 'Maeil myeot sie toegeunhaeyo?', vi: 'Hằng ngày mấy giờ bạn tan làm?' },
        { s: '란', w: '다섯 시 반에 퇴근해요. 민수 씨는요?', p: 'Daseot si bane toegeunhaeyo. Minsu ssineunyo?', vi: '5 rưỡi tôi tan làm. Còn anh Minsu?' },
        { s: '민수', w: '저는 대학생이에요. 경제를 공부해요.', p: 'Jeoneun daehaksaengieyo. Gyeongjereul gongbuhaeyo.', vi: 'Tôi là sinh viên. Tôi học kinh tế.' },
        { s: '란', w: '다음 달에 시험이 있어요?', p: 'Daeum dare siheomi isseoyo?', vi: 'Tháng sau anh có thi không?' },
        { s: '민수', w: '네, 그래서 요즘 바빠요.', p: 'Ne, geuraeseo yojeum bappayo.', vi: 'Có, vì vậy dạo này tôi bận.' }
      ],
      reading: {
        title: '제 일 – Công việc của tôi',
        text: [
          { w: '저는 하노이에 있는 회사에서 일해요.', p: 'Jeoneun hanoie inneun hoesaeseo ilhaeyo.', vi: 'Tôi làm việc ở một công ty tại Hà Nội.' },
          { w: '매일 여덟 시에 출근하고 다섯 시에 퇴근해요.', p: 'Maeil yeodeol sie chulgeunhago daseot sie toegeunhaeyo.', vi: 'Hằng ngày tôi đi làm lúc 8 giờ và tan làm lúc 5 giờ.' },
          { w: '부장님이 한국 사람이라서 한국어를 배워요.', p: 'Bujangnimi hanguk saramiraseo hangugeoreul baewoyo.', vi: 'Trưởng phòng là người Hàn nên tôi học tiếng Hàn.' },
          { w: '동료들이 다 열심히 일하고 친절해요.', p: 'Dongnyodeuri da yeolsimhi ilhago chinjeolhaeyo.', vi: 'Các đồng nghiệp đều làm việc chăm chỉ và thân thiện.' }
        ],
        qs: [
          { q: 'Vì sao người viết học tiếng Hàn?', o: ['Vì sắp đi du lịch', 'Vì trưởng phòng là người Hàn', 'Vì có bạn Hàn Quốc'], a: 1 },
          { q: 'Người viết tan làm lúc mấy giờ?', o: ['5 giờ', '5 rưỡi', '8 giờ'], a: 0 }
        ]
      },
      grammar: [
        '<b>N에서 일해요</b> = làm việc ở N: 회사<b>에서 일해요</b>.',
        '<b>N에 다녀요</b> = đi (làm/học) đều đặn ở N: 회사<b>에 다녀요</b>, 학교<b>에 다녀요</b>.',
        '<b>-(이)라서</b> = vì là…: 한국 사람<b>이라서</b> – vì là người Hàn.',
        '<b>그래서</b> = vì vậy; <b>다</b> = đều, tất cả: 동료들이 <b>다</b> 친절해요.'
      ]
    },
    {
      id: 'travel', group: 'more', icon: '🗺️', name: 'Du lịch & Tham quan', sub: '여행',
      vocab: [
        { w: '표', p: 'pyo', vi: 'vé' },
        { w: '입장료', p: 'ipjangnyo', vi: 'phí vào cửa' },
        { w: '기차', p: 'gicha', vi: 'tàu hỏa' },
        { w: '비행기', p: 'bihaenggi', vi: 'máy bay' },
        { w: '관광지', p: 'gwangwangji', vi: 'điểm tham quan' },
        { w: '사진', p: 'sajin', vi: 'ảnh' },
        { w: '찍다', p: 'jjikda', vi: 'chụp (ảnh)' },
        { w: '지도', p: 'jido', vi: 'bản đồ' },
        { w: '유명해요', p: 'yumyeonghaeyo', vi: 'nổi tiếng' },
        { w: '예뻐요', p: 'yeppeoyo', vi: 'đẹp' },
        { w: '재미있어요', p: 'jaemiisseoyo', vi: 'thú vị, vui' },
        { w: '타다', p: 'tada', vi: 'đi (xe), lên (xe)' },
        { w: '닫아요', p: 'dadayo', vi: 'đóng (cửa)' },
        { w: '시간', p: 'sigan', vi: 'thời gian; tiếng (đồng hồ)' }
      ],
      phrases: [
        { w: '입장료가 얼마예요?', p: 'Ipjangnyoga eolmayeyo?', vi: 'Phí vào cửa bao nhiêu?' },
        { w: '사진 찍어도 돼요?', p: 'Sajin jjigeodo dwaeyo?', vi: 'Chụp ảnh được không?' },
        { w: '사진 좀 찍어 주세요.', p: 'Sajin jom jjigeo juseyo.', vi: 'Chụp giúp tôi tấm ảnh.' },
        { w: '여기 몇 시에 문을 닫아요?', p: 'Yeogi myeot sie muneul dadayo?', vi: 'Ở đây mấy giờ đóng cửa?' },
        { w: '기차로 몇 시간 걸려요?', p: 'Gicharo myeot sigan geollyeoyo?', vi: 'Đi tàu hỏa mất mấy tiếng?' },
        { w: '경복궁이 정말 유명해요.', p: 'Gyeongbokgungi jeongmal yumyeonghaeyo.', vi: 'Cung Gyeongbok thật sự rất nổi tiếng.' }
      ],
      dialogue: [
        { s: '란', w: '안녕하세요, 입장료가 얼마예요?', p: 'Annyeonghaseyo, ipjangnyoga eolmayeyo?', vi: 'Xin chào, phí vào cửa bao nhiêu ạ?' },
        { s: '직원', w: '삼천 원이에요.', p: 'Samcheon wonieyo.', vi: '3.000 won ạ.' },
        { s: '란', w: '몇 시에 문을 닫아요?', p: 'Myeot sie muneul dadayo?', vi: 'Mấy giờ đóng cửa ạ?' },
        { s: '직원', w: '저녁 여섯 시에 닫아요.', p: 'Jeonyeok yeoseot sie dadayo.', vi: 'Đóng cửa lúc 6 giờ chiều.' },
        { s: '란', w: '안에서 사진 찍어도 돼요?', p: 'Aneseo sajin jjigeodo dwaeyo?', vi: 'Bên trong chụp ảnh được không ạ?' },
        { s: '직원', w: '네, 괜찮아요. 하지만 플래시는 안 돼요.', p: 'Ne, gwaenchanayo. Hajiman peullaesineun an dwaeyo.', vi: 'Được ạ. Nhưng không được dùng đèn flash.' }
      ],
      reading: {
        title: '서울 여행 – Du lịch Seoul',
        text: [
          { w: '작년에 서울로 여행을 갔어요.', p: 'Jangnyeone seoullo yeohaengeul gasseoyo.', vi: 'Năm ngoái tôi đã đi du lịch Seoul.' },
          { w: '하노이에서 비행기로 네 시간 반 걸렸어요.', p: 'Hanoieseo bihaenggiro ne sigan ban geollyeosseoyo.', vi: 'Đi máy bay từ Hà Nội mất 4 tiếng rưỡi.' },
          { w: '경복궁과 남산타워에 가서 사진을 많이 찍었어요.', p: 'Gyeongbokgunggwa Namsantawoe gaseo sajineul mani jjigeosseoyo.', vi: 'Tôi đến cung Gyeongbok và tháp Namsan, chụp rất nhiều ảnh.' },
          { w: '서울은 아주 예쁘고 재미있었어요.', p: 'Seoureun aju yeppeugo jaemiisseosseoyo.', vi: 'Seoul rất đẹp và thú vị.' }
        ],
        qs: [
          { q: 'Người viết đến Seoul bằng gì?', o: ['Tàu hỏa', 'Máy bay', 'Tàu thủy'], a: 1 },
          { q: 'Chuyến bay mất bao lâu?', o: ['3 tiếng', '4 tiếng rưỡi', '6 tiếng'], a: 1 }
        ]
      },
      grammar: [
        '<b>-아/어도 돼요?</b> = làm… được không? (xin phép): 사진 찍<b>어도 돼요</b>?',
        '<b>안 돼요</b> = không được: 플래시는 <b>안 돼요</b>.',
        '<b>N(으)로</b> = bằng (phương tiện): 비행기<b>로</b>, 기차<b>로</b>.',
        '<b>걸려요</b> = mất (thời gian): 네 시간 <b>걸려요</b> – mất 4 tiếng.'
      ]
    }
  ]
};
