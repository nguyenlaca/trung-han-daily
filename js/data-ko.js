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
      id: 'hotel', group: 'trip', icon: '🏨', name: 'Ở khách sạn', sub: '호텔',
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
      id: 'travel', group: 'trip', icon: '🗺️', name: 'Du lịch & Tham quan', sub: '여행',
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
    },
    {
      id: 'airport', group: 'trip', icon: '✈️', name: 'Ở sân bay', sub: '공항에서',
      vocab: [
        { w: '항공편', p: 'hanggongpyeon', vi: 'chuyến bay' },
        { w: '탑승권', p: 'tapseunggwon', vi: 'thẻ lên máy bay' },
        { w: '짐', p: 'jim', vi: 'hành lý' },
        { w: '부치다', p: 'buchida', vi: 'ký gửi, gửi' },
        { w: '보안 검색', p: 'boan geomsaek', vi: 'kiểm tra an ninh' },
        { w: '탑승구', p: 'tapseunggu', vi: 'cửa lên máy bay' },
        { w: '출발', p: 'chulbal', vi: 'khởi hành' },
        { w: '도착', p: 'dochak', vi: 'đến nơi' },
        { w: '지연', p: 'jiyeon', vi: 'trễ, hoãn' },
        { w: '좌석', p: 'jwaseok', vi: 'chỗ ngồi' },
        { w: '창가', p: 'changga', vi: 'cạnh cửa sổ' },
        { w: '통로', p: 'tongno', vi: 'lối đi' },
        { w: '킬로', p: 'killo', vi: 'ki-lô-gam' },
        { w: '입국 심사', p: 'ipguk simsa', vi: 'kiểm tra nhập cảnh' }
      ],
      phrases: [
        { w: '체크인 어디에서 해요?', p: 'Chekeuin eodieseo haeyo?', vi: 'Làm thủ tục check-in ở đâu?' },
        { w: '부칠 짐이 하나 있어요.', p: 'Buchil jimi hana isseoyo.', vi: 'Tôi có một kiện hành lý cần ký gửi.' },
        { w: '창가 자리로 주세요.', p: 'Changga jariro juseyo.', vi: 'Cho tôi chỗ cạnh cửa sổ.' },
        { w: '탑승구가 어디예요?', p: 'Tapseungguga eodiyeyo?', vi: 'Cửa lên máy bay ở đâu?' },
        { w: '비행기가 지연됐어요?', p: 'Bihaenggiga jiyeondwaesseoyo?', vi: 'Máy bay bị trễ à?' },
        { w: '몇 시부터 탑승해요?', p: 'Myeot sibuteo tapseunghaeyo?', vi: 'Mấy giờ bắt đầu lên máy bay?' }
      ],
      dialogue: [
        { s: '직원', w: '안녕하세요. 여권 좀 보여 주세요.', p: 'Annyeonghaseyo. Yeogwon jom boyeo juseyo.', vi: 'Xin chào. Cho tôi xem hộ chiếu ạ.' },
        { s: '란', w: '여기 있어요. 서울에 가요.', p: 'Yeogi isseoyo. Seoure gayo.', vi: 'Đây ạ. Tôi đi Seoul.' },
        { s: '직원', w: '부칠 짐이 있어요?', p: 'Buchil jimi isseoyo?', vi: 'Quý khách có hành lý ký gửi không?' },
        { s: '란', w: '네, 하나 있어요. 이십 킬로예요.', p: 'Ne, hana isseoyo. Isip killoyeyo.', vi: 'Có, một kiện. 20 cân.' },
        { s: '직원', w: '창가 자리하고 통로 자리 중에 어디가 좋으세요?', p: 'Changga jarihago tongno jari junge eodiga joeuseyo?', vi: 'Quý khách thích ghế cạnh cửa sổ hay cạnh lối đi?' },
        { s: '란', w: '창가 자리로 주세요.', p: 'Changga jariro juseyo.', vi: 'Cho tôi ghế cạnh cửa sổ.' },
        { s: '직원', w: '여기 탑승권이에요. 탑승구는 십이 번이고, 아홉 시 반부터 탑승해요.', p: 'Yeogi tapseunggwonieyo. Tapseungguneun sibi beonigo, ahop si banbuteo tapseunghaeyo.', vi: 'Thẻ lên máy bay đây ạ. Cửa số 12, lên máy bay từ 9 rưỡi.' }
      ],
      reading: {
        title: '처음 비행기를 탔어요 – Lần đầu đi máy bay',
        text: [
          { w: '지난달에 처음 비행기를 탔어요.', p: 'Jinandare cheoeum bihaenggireul tasseoyo.', vi: 'Tháng trước tôi đi máy bay lần đầu.' },
          { w: '아침 여섯 시에 공항에 도착해서 짐을 부치고 보안 검색을 받았어요.', p: 'Achim yeoseot sie gonghange dochakaeseo jimeul buchigo boan geomsaegeul badasseoyo.', vi: '6 giờ sáng tôi đến sân bay, gửi hành lý rồi qua kiểm tra an ninh.' },
          { w: '그런데 비행기가 한 시간 지연됐어요.', p: 'Geureonde bihaenggiga han sigan jiyeondwaesseoyo.', vi: 'Nhưng máy bay bị trễ một tiếng.' },
          { w: '창가 자리에 앉아서 예쁜 구름을 봤어요.', p: 'Changga jarie anjaseo yeppeun gureumeul bwasseoyo.', vi: 'Tôi ngồi ghế cạnh cửa sổ và ngắm những đám mây đẹp.' }
        ],
        qs: [
          { q: 'Máy bay bị trễ bao lâu?', o: ['30 phút', '1 tiếng', '2 tiếng'], a: 1 },
          { q: 'Người viết ngồi ghế nào?', o: ['Cạnh cửa sổ', 'Cạnh lối đi', 'Ở giữa'], a: 0 }
        ]
      },
      grammar: [
        '<b>A하고 B 중에</b> = trong A và B: 창가 자리<b>하고</b> 통로 자리 <b>중에</b> 어디가 좋으세요?',
        '<b>N(으)로 주세요</b> = cho tôi (lựa chọn) N: 창가 자리<b>로 주세요</b>.',
        '<b>-아/어서</b> nối hai hành động theo trình tự: 도착<b>해서</b> 짐을 부쳤어요 – đến <b>rồi</b> gửi hành lý.',
        '<b>처음</b> = lần đầu: <b>처음</b> 비행기를 탔어요.'
      ]
    },
    {
      id: 'transport', group: 'trip', icon: '🚇', name: 'Xe buýt, tàu điện & Mua vé', sub: '대중교통',
      vocab: [
        { w: '버스', p: 'beoseu', vi: 'xe buýt' },
        { w: '지하철', p: 'jihacheol', vi: 'tàu điện ngầm' },
        { w: '기차역', p: 'gichayeok', vi: 'ga tàu hỏa' },
        { w: '정류장', p: 'jeongnyujang', vi: 'trạm xe buýt' },
        { w: '편도', p: 'pyeondo', vi: 'một chiều' },
        { w: '왕복', p: 'wangbok', vi: 'khứ hồi' },
        { w: '갈아타다', p: 'garatada', vi: 'chuyển tuyến, đổi xe' },
        { w: '내리다', p: 'naerida', vi: 'xuống (xe)' },
        { w: '교통카드', p: 'gyotongkadeu', vi: 'thẻ giao thông' },
        { w: '호선', p: 'hoseon', vi: 'tuyến (tàu điện) số…' },
        { w: '역', p: 'yeok', vi: 'ga' },
        { w: '다음 역', p: 'daeum yeok', vi: 'ga tiếp theo' },
        { w: '장', p: 'jang', vi: 'tờ, tấm (đếm vé, giấy)' },
        { w: '편리해요', p: 'pyeollihaeyo', vi: 'tiện lợi' }
      ],
      phrases: [
        { w: '공항 가는 버스가 몇 번이에요?', p: 'Gonghang ganeun beoseuga myeot beonieyo?', vi: 'Xe buýt đi sân bay là số mấy?' },
        { w: '부산 가는 표 한 장 주세요.', p: 'Busan ganeun pyo han jang juseyo.', vi: 'Cho tôi một vé đi Busan.' },
        { w: '편도예요, 왕복이에요?', p: 'Pyeondoyeyo, wangbogieyo?', vi: 'Một chiều hay khứ hồi ạ?' },
        { w: '어디에서 갈아타요?', p: 'Eodieseo garatayo?', vi: 'Chuyển tuyến ở đâu?' },
        { w: '다음 역은 어디예요?', p: 'Daeum yeogeun eodiyeyo?', vi: 'Ga tiếp theo là ga nào?' },
        { w: '도착하면 알려 주세요.', p: 'Dochakamyeon allyeo juseyo.', vi: 'Đến nơi thì báo giúp tôi.' }
      ],
      dialogue: [
        { s: '란', w: '안녕하세요. 부산 가는 KTX 표 한 장 주세요.', p: 'Annyeonghaseyo. Busan ganeun KTX pyo han jang juseyo.', vi: 'Xin chào. Cho tôi một vé tàu KTX đi Busan.' },
        { s: '직원', w: '오늘 표요, 내일 표요?', p: 'Oneul pyoyo, naeil pyoyo?', vi: 'Vé hôm nay hay ngày mai ạ?' },
        { s: '란', w: '내일 오전 표요.', p: 'Naeil ojeon pyoyo.', vi: 'Vé sáng mai ạ.' },
        { s: '직원', w: '편도예요, 왕복이에요?', p: 'Pyeondoyeyo, wangbogieyo?', vi: 'Một chiều hay khứ hồi ạ?' },
        { s: '란', w: '편도요. 얼마예요?', p: 'Pyeondoyo. Eolmayeyo?', vi: 'Một chiều. Bao nhiêu tiền ạ?' },
        { s: '직원', w: '오만 구천팔백 원이에요.', p: 'Oman gucheonpalbaek wonieyo.', vi: '59.800 won ạ.' },
        { s: '란', w: '카드로 계산할게요.', p: 'Kadeuro gyesanhalgeyo.', vi: 'Tôi trả bằng thẻ.' }
      ],
      reading: {
        title: '지하철 타기 – Đi tàu điện ngầm',
        text: [
          { w: '서울 지하철은 아주 편리해요.', p: 'Seoul jihacheoreun aju pyeollihaeyo.', vi: 'Tàu điện ngầm Seoul rất tiện lợi.' },
          { w: '저는 매일 이호선을 타고 회사에 가요.', p: 'Jeoneun maeil ihoseoneul tago hoesae gayo.', vi: 'Hằng ngày tôi đi tuyến 2 đến công ty.' },
          { w: '시청역에서 일호선으로 갈아타요.', p: 'Sicheongyeogeseo ilhoseoneuro garatayo.', vi: 'Tôi chuyển sang tuyến 1 ở ga Tòa thị chính (Sicheong).' },
          { w: '교통카드가 있으면 아주 편해요.', p: 'Gyotongkadeuga isseumyeon aju pyeonhaeyo.', vi: 'Nếu có thẻ giao thông thì rất tiện.' }
        ],
        qs: [
          { q: 'Người viết chuyển tuyến ở ga nào?', o: ['Ga Seoul', 'Ga Sicheong (Tòa thị chính)', 'Ga sân bay'], a: 1 },
          { q: 'Hằng ngày người viết đi tuyến số mấy?', o: ['Tuyến 1', 'Tuyến 2', 'Tuyến 10'], a: 1 }
        ]
      },
      grammar: [
        '<b>V-는 + N</b> (định ngữ): 공항 <b>가는</b> 버스 = xe buýt <b>đi</b> sân bay; 부산 <b>가는</b> 표 = vé đi Busan.',
        'Đếm vé dùng <b>장</b>: 표 한 <b>장</b> (1 vé), 두 <b>장</b> (2 vé).',
        '<b>-(으)면</b> = nếu, khi: 도착하<b>면</b> 알려 주세요 – <b>Khi</b> đến thì báo tôi.',
        'Tuyến tàu điện = số Hán Hàn + <b>호선</b>: 일호선 (tuyến 1), 이호선 (tuyến 2).'
      ]
    },
    {
      id: 'taxi', group: 'trip', icon: '🚕', name: 'Đi taxi & Gọi xe', sub: '택시 타기',
      vocab: [
        { w: '기사님', p: 'gisanim', vi: 'bác tài (cách gọi lịch sự)' },
        { w: '주소', p: 'juso', vi: 'địa chỉ' },
        { w: '막히다', p: 'makida', vi: 'tắc (đường)' },
        { w: '빨리', p: 'ppalli', vi: 'nhanh' },
        { w: '천천히', p: 'cheoncheonhi', vi: 'chậm rãi, từ từ' },
        { w: '세우다', p: 'seuda', vi: 'dừng (xe)' },
        { w: '사거리', p: 'sageori', vi: 'ngã tư' },
        { w: '얼마나', p: 'eolmana', vi: 'bao lâu, bao nhiêu' },
        { w: '영수증', p: 'yeongsujeung', vi: 'hóa đơn' },
        { w: '현금', p: 'hyeongeum', vi: 'tiền mặt' },
        { w: '카드', p: 'kadeu', vi: 'thẻ' },
        { w: '트렁크', p: 'teureongkeu', vi: 'cốp xe' },
        { w: '앱', p: 'aep', vi: 'ứng dụng (app)' },
        { w: '부르다', p: 'bureuda', vi: 'gọi' }
      ],
      phrases: [
        { w: '기사님, 이 주소로 가 주세요.', p: 'Gisanim, i jusoro ga juseyo.', vi: 'Bác tài, cho tôi đến địa chỉ này.' },
        { w: '기차역까지 얼마나 걸려요?', p: 'Gichayeokkkaji eolmana geollyeoyo?', vi: 'Đến ga tàu mất bao lâu?' },
        { w: '천천히 가 주세요.', p: 'Cheoncheonhi ga juseyo.', vi: 'Làm ơn đi chậm thôi.' },
        { w: '다음 사거리에서 세워 주세요.', p: 'Daeum sageorieseo sewo juseyo.', vi: 'Dừng ở ngã tư tới giúp tôi.' },
        { w: '카드로 해도 돼요?', p: 'Kadeuro haedo dwaeyo?', vi: 'Trả bằng thẻ được không?' },
        { w: '영수증 주세요.', p: 'Yeongsujeung juseyo.', vi: 'Cho tôi hóa đơn.' }
      ],
      dialogue: [
        { s: '란', w: '기사님, 서울역으로 가 주세요.', p: 'Gisanim, seoullyeogeuro ga juseyo.', vi: 'Bác tài, cho tôi đến ga Seoul.' },
        { s: '기사님', w: '네. 기차 시간이 급해요?', p: 'Ne. Gicha sigani geuphaeyo?', vi: 'Vâng. Cô đang gấp giờ tàu à?' },
        { s: '란', w: '네, 열 시 기차예요. 얼마나 걸려요?', p: 'Ne, yeol si gichayeyo. Eolmana geollyeoyo?', vi: 'Vâng, tàu 10 giờ. Mất bao lâu ạ?' },
        { s: '기사님', w: '지금 길이 막혀서 삼십 분쯤 걸려요.', p: 'Jigeum giri makyeoseo samsip bunjjeum geollyeoyo.', vi: 'Giờ đường đang tắc nên mất khoảng 30 phút.' },
        { s: '란', w: '다 왔어요? 얼마예요?', p: 'Da wasseoyo? Eolmayeyo?', vi: 'Đến rồi ạ? Bao nhiêu tiền ạ?' },
        { s: '기사님', w: '만 이천 원이에요.', p: 'Man icheon wonieyo.', vi: '12.000 won.' },
        { s: '란', w: '카드로 해도 돼요?', p: 'Kadeuro haedo dwaeyo?', vi: 'Trả bằng thẻ được không ạ?' },
        { s: '기사님', w: '네, 여기 대 주세요.', p: 'Ne, yeogi dae juseyo.', vi: 'Được, chạm thẻ vào đây nhé.' }
      ],
      reading: {
        title: '한국에서 택시 타기 – Đi taxi ở Hàn Quốc',
        text: [
          { w: '한국에서는 많은 사람들이 앱으로 택시를 불러요.', p: 'Hangugeseoneun maneun saramdeuri aebeuro taeksireul bulleoyo.', vi: 'Ở Hàn Quốc, nhiều người gọi taxi bằng ứng dụng.' },
          { w: '카카오 택시가 제일 유명해요.', p: 'Kakao taeksiga jeil yumyeonghaeyo.', vi: 'Kakao Taxi nổi tiếng nhất.' },
          { w: '택시에서는 카드나 현금으로 낼 수 있어요.', p: 'Taeksieseoneun kadeuna hyeongeumeuro nael su isseoyo.', vi: 'Trên taxi có thể trả bằng thẻ hoặc tiền mặt.' },
          { w: '운전기사를 부를 때는 “기사님”이라고 해요.', p: 'Unjeongisareul bureul ttaeneun “gisanim”irago haeyo.', vi: 'Khi gọi tài xế thì nói “gisanim” (bác tài).' }
        ],
        qs: [
          { q: 'Ứng dụng gọi taxi nổi tiếng nhất là gì?', o: ['Grab', 'Kakao Taxi', 'Uber'], a: 1 },
          { q: 'Gọi tài xế lịch sự thế nào?', o: ['기사님 (gisanim)', '선생님 (seonsaengnim)', '사장님 (sajangnim)'], a: 0 }
        ]
      },
      grammar: [
        '<b>N까지 얼마나 걸려요?</b> = Đến N mất bao lâu?',
        '<b>-아/어서</b> chỉ lý do = vì… nên: 길이 막<b>혀서</b> – vì đường tắc (nên)…',
        '<b>쯤</b> = khoảng: 삼십 분<b>쯤</b> – khoảng 30 phút.',
        '<b>-(으)ㄹ 때</b> = khi: 부를 <b>때</b>; <b>N(이)나</b> = hoặc: 카드<b>나</b> 현금.'
      ]
    },
    {
      id: 'money', group: 'trip', icon: '💱', name: 'Đổi tiền & Thanh toán', sub: '환전과 계산',
      vocab: [
        { w: '환전', p: 'hwanjeon', vi: 'đổi tiền' },
        { w: '환전소', p: 'hwanjeonso', vi: 'quầy đổi tiền' },
        { w: '은행', p: 'eunhaeng', vi: 'ngân hàng' },
        { w: '달러', p: 'dalleo', vi: 'đô la' },
        { w: '환율', p: 'hwannyul', vi: 'tỷ giá' },
        { w: '지폐', p: 'jipye', vi: 'tiền giấy' },
        { w: '동전', p: 'dongjeon', vi: 'tiền xu' },
        { w: '잔돈', p: 'jandon', vi: 'tiền lẻ' },
        { w: '거스름돈', p: 'geoseureumdon', vi: 'tiền thối lại' },
        { w: '현금인출기', p: 'hyeongeuminchulgi', vi: 'máy ATM' },
        { w: '수수료', p: 'susuryo', vi: 'phí (dịch vụ)' },
        { w: '결제', p: 'gyeolje', vi: 'thanh toán' },
        { w: '바꾸다', p: 'bakkuda', vi: 'đổi' },
        { w: '쓰다', p: 'sseuda', vi: 'dùng, tiêu (tiền)' }
      ],
      phrases: [
        { w: '환전소가 어디에 있어요?', p: 'Hwanjeonsoga eodie isseoyo?', vi: 'Quầy đổi tiền ở đâu?' },
        { w: '오늘 환율이 얼마예요?', p: 'Oneul hwannyuri eolmayeyo?', vi: 'Tỷ giá hôm nay là bao nhiêu?' },
        { w: '백 달러를 원으로 바꿔 주세요.', p: 'Baek dalleoreul woneuro bakkwo juseyo.', vi: 'Đổi giúp tôi 100 đô sang won.' },
        { w: '카드로 결제할 수 있어요?', p: 'Kadeuro gyeoljehal su isseoyo?', vi: 'Thanh toán bằng thẻ được không?' },
        { w: '근처에 현금인출기가 있어요?', p: 'Geuncheoe hyeongeuminchulgiga isseoyo?', vi: 'Gần đây có máy ATM không?' },
        { w: '거스름돈이 틀렸어요.', p: 'Geoseureumdoni teullyeosseoyo.', vi: 'Tiền thối lại bị sai rồi.' }
      ],
      dialogue: [
        { s: '란', w: '안녕하세요, 환전하고 싶어요.', p: 'Annyeonghaseyo, hwanjeonhago sipeoyo.', vi: 'Xin chào, tôi muốn đổi tiền.' },
        { s: '직원', w: '어떤 돈을 바꾸실 거예요?', p: 'Eotteon doneul bakkusil geoyeyo?', vi: 'Quý khách muốn đổi tiền gì ạ?' },
        { s: '란', w: '달러를 원으로 바꿔 주세요. 오늘 환율이 얼마예요?', p: 'Dalleoreul woneuro bakkwo juseyo. Oneul hwannyuri eolmayeyo?', vi: 'Đổi đô la sang won giúp tôi. Tỷ giá hôm nay bao nhiêu ạ?' },
        { s: '직원', w: '일 달러에 천삼백오십 원이에요.', p: 'Il dalleoe cheonsambaegosip wonieyo.', vi: '1 đô được 1.350 won ạ.' },
        { s: '란', w: '삼백 달러 바꿔 주세요.', p: 'Sambaek dalleo bakkwo juseyo.', vi: 'Đổi cho tôi 300 đô.' },
        { s: '직원', w: '여권 좀 보여 주세요. 여기 사십만 오천 원이에요.', p: 'Yeogwon jom boyeo juseyo. Yeogi sasimman ocheon wonieyo.', vi: 'Cho tôi xem hộ chiếu ạ. Đây là 405.000 won.' }
      ],
      reading: {
        title: '한국에서 돈 내기 – Trả tiền ở Hàn Quốc',
        text: [
          { w: '한국에서는 카드를 아주 많이 써요.', p: 'Hangugeseoneun kadeureul aju mani sseoyo.', vi: 'Ở Hàn Quốc người ta dùng thẻ rất nhiều.' },
          { w: '작은 가게에서도 카드로 결제할 수 있어요.', p: 'Jageun gageeseodo kadeuro gyeoljehal su isseoyo.', vi: 'Ngay cả ở cửa hàng nhỏ cũng thanh toán bằng thẻ được.' },
          { w: '명동에는 환전소가 많고 환율도 좋아요.', p: 'Myeongdongeneun hwanjeonsoga manko hwannyuldo joayo.', vi: 'Ở Myeongdong có nhiều quầy đổi tiền và tỷ giá cũng tốt.' },
          { w: '그래도 시장에서 쓸 현금을 조금 준비하세요.', p: 'Geuraedo sijangeseo sseul hyeongeumeul jogeum junbihaseyo.', vi: 'Dù vậy, hãy chuẩn bị một ít tiền mặt để tiêu ở chợ.' }
        ],
        qs: [
          { q: 'Ở Hàn Quốc người ta thường trả tiền bằng gì?', o: ['Thẻ', 'Tiền xu', 'Séc'], a: 0 },
          { q: 'Đổi tiền ở đâu thì tỷ giá tốt?', o: ['Sân bay', 'Myeongdong', 'Khách sạn'], a: 1 }
        ]
      },
      grammar: [
        '<b>A을/를 B(으)로 바꿔 주세요</b> = đổi A sang B giúp tôi: 달러<b>를</b> 원<b>으로 바꿔 주세요</b>.',
        '<b>-고 싶어요</b> = muốn…: 환전하<b>고 싶어요</b> – Tôi muốn đổi tiền.',
        '<b>N에</b> = mỗi / trên: 일 달러<b>에</b> 천삼백오십 원 – 1 đô ăn 1.350 won.',
        'Tỷ giá trong bài chỉ là ví dụ – hãy xem tỷ giá thật trước khi đổi tiền.'
      ]
    },
    {
      id: 'trouble', group: 'trip', icon: '🆘', name: 'Gặp sự cố khi du lịch', sub: '여행 중 문제',
      vocab: [
        { w: '잃어버리다', p: 'ireobeorida', vi: 'làm mất' },
        { w: '지갑', p: 'jigap', vi: 'ví tiền' },
        { w: '가방', p: 'gabang', vi: 'túi, cặp' },
        { w: '찾다', p: 'chatda', vi: 'tìm' },
        { w: '길을 잃다', p: 'gireul ilta', vi: 'lạc đường' },
        { w: '경찰', p: 'gyeongchal', vi: 'cảnh sát' },
        { w: '경찰서', p: 'gyeongchalseo', vi: 'đồn cảnh sát' },
        { w: '대사관', p: 'daesagwan', vi: 'đại sứ quán' },
        { w: '도둑', p: 'doduk', vi: 'kẻ trộm' },
        { w: '걱정하다', p: 'geokjeonghada', vi: 'lo lắng' },
        { w: '도와주다', p: 'dowajuda', vi: 'giúp đỡ' },
        { w: '연락처', p: 'yeollakcheo', vi: 'thông tin liên lạc' },
        { w: '분실물 센터', p: 'bunsilmul senteo', vi: 'nơi giữ đồ thất lạc' },
        { w: '조심하다', p: 'josimhada', vi: 'cẩn thận' }
      ],
      phrases: [
        { w: '지갑을 잃어버렸어요.', p: 'Jigabeul ireobeoryeosseoyo.', vi: 'Tôi làm mất ví rồi.' },
        { w: '길을 잃었어요.', p: 'Gireul ireosseoyo.', vi: 'Tôi bị lạc đường rồi.' },
        { w: '좀 도와주시겠어요?', p: 'Jom dowajusigesseoyo?', vi: 'Anh/chị giúp tôi được không ạ?' },
        { w: '경찰서가 어디예요?', p: 'Gyeongchalseoga eodiyeyo?', vi: 'Đồn cảnh sát ở đâu?' },
        { w: '잘 못 알아들었어요.', p: 'Jal mot aradeureosseoyo.', vi: 'Tôi nghe không hiểu lắm.' },
        { w: '천천히 말해 주세요.', p: 'Cheoncheonhi malhae juseyo.', vi: 'Làm ơn nói chậm thôi.' }
      ],
      dialogue: [
        { s: '란', w: '저기요, 가방을 잃어버렸어요!', p: 'Jeogiyo, gabangeul ireobeoryeosseoyo!', vi: 'Anh ơi, tôi làm mất túi rồi!' },
        { s: '경찰', w: '걱정하지 마세요. 어디에서 잃어버렸어요?', p: 'Geokjeonghaji maseyo. Eodieseo ireobeoryeosseoyo?', vi: 'Đừng lo. Cô làm mất ở đâu?' },
        { s: '란', w: '지하철에서요.', p: 'Jihacheoreseoyo.', vi: 'Trên tàu điện ngầm ạ.' },
        { s: '경찰', w: '가방 안에 뭐가 있어요?', p: 'Gabang ane mwoga isseoyo?', vi: 'Trong túi có gì?' },
        { s: '란', w: '지갑하고 핸드폰하고 여권이 있어요.', p: 'Jigapago haendeuponhago yeogwoni isseoyo.', vi: 'Có ví, điện thoại và hộ chiếu.' },
        { s: '경찰', w: '이름하고 연락처를 써 주세요. 찾아 볼게요.', p: 'Ireumhago yeollakcheoreul sseo juseyo. Chaja bolgeyo.', vi: 'Cô viết tên và thông tin liên lạc nhé. Chúng tôi sẽ tìm thử.' },
        { s: '란', w: '정말 감사합니다!', p: 'Jeongmal gamsahamnida!', vi: 'Thật sự cảm ơn anh!' }
      ],
      reading: {
        title: '길을 잃었어요 – Tôi bị lạc',
        text: [
          { w: '어젯밤에 혼자 쇼핑하러 나갔다가 길을 잃었어요.', p: 'Eojetbame honja syopinghareo nagatdaga gireul ireosseoyo.', vi: 'Tối qua tôi đi mua sắm một mình và bị lạc đường.' },
          { w: '핸드폰 배터리도 없었어요.', p: 'Haendeupon baeteorido eopseosseoyo.', vi: 'Điện thoại cũng hết pin.' },
          { w: '너무 걱정돼서 경찰에게 물어봤어요.', p: 'Neomu geokjeongdwaeseo gyeongchalege mureobwasseoyo.', vi: 'Lo quá nên tôi đã hỏi một anh cảnh sát.' },
          { w: '경찰이 아주 친절하게 호텔까지 데려다줬어요.', p: 'Gyeongchari aju chinjeolhage hotelkkaji deryeodajwosseoyo.', vi: 'Anh cảnh sát rất tốt bụng, đưa tôi về tận khách sạn.' }
        ],
        qs: [
          { q: 'Điện thoại của người viết làm sao?', o: ['Bị mất', 'Hết pin', 'Bị hỏng'], a: 1 },
          { q: 'Ai đã giúp người viết?', o: ['Tài xế taxi', 'Một người bạn', 'Một anh cảnh sát'], a: 2 }
        ]
      },
      grammar: [
        '<b>-아/어 버렸어요</b> = (lỡ) … mất rồi, mang ý tiếc nuối: 잃어<b>버렸어요</b> – làm mất mất rồi.',
        '<b>-지 마세요</b> = đừng…: 걱정하<b>지 마세요</b> – Đừng lo.',
        '<b>N하고 N</b> = N và N (khi nói chuyện): 지갑<b>하고</b> 핸드폰.',
        '🆘 Ở Hàn Quốc: gọi <b>112</b> (cảnh sát), <b>119</b> (cấp cứu). Đường dây du lịch <b>1330</b> hỗ trợ cả tiếng Việt. Mất hộ chiếu: báo cảnh sát rồi liên hệ <b>Đại sứ quán Việt Nam</b>.'
      ]
    },
    {
      id: 'cafe', group: 'more', icon: '☕', name: 'Quán cà phê & Trà sữa', sub: '카페에서',
      vocab: [
        { w: '커피', p: 'keopi', vi: 'cà phê' },
        { w: '아메리카노', p: 'amerikano', vi: 'cà phê americano' },
        { w: '라떼', p: 'ratte', vi: 'cà phê latte' },
        { w: '차', p: 'cha', vi: 'trà' },
        { w: '아이스', p: 'aiseu', vi: 'đá, lạnh (đồ uống)' },
        { w: '따뜻한', p: 'ttatteutan', vi: 'ấm, nóng' },
        { w: '설탕', p: 'seoltang', vi: 'đường' },
        { w: '잔', p: 'jan', vi: 'cốc, ly (đơn vị đếm)' },
        { w: '사이즈', p: 'saijeu', vi: 'cỡ, size' },
        { w: '포장', p: 'pojang', vi: 'gói mang đi' },
        { w: '여기서', p: 'yeogiseo', vi: 'ở đây' },
        { w: '주문', p: 'jumun', vi: 'gọi món, đặt hàng' },
        { w: '달다', p: 'dalda', vi: 'ngọt' },
        { w: '케이크', p: 'keikeu', vi: 'bánh kem' }
      ],
      phrases: [
        { w: '아메리카노 한 잔 주세요.', p: 'Amerikano han jan juseyo.', vi: 'Cho tôi một ly americano.' },
        { w: '아이스로 주세요.', p: 'Aiseuro juseyo.', vi: 'Cho tôi loại đá (lạnh).' },
        { w: '여기서 드세요? 포장이세요?', p: 'Yeogiseo deuseyo? Pojangiseyo?', vi: 'Dùng ở đây hay mang đi ạ?' },
        { w: '포장해 주세요.', p: 'Pojanghae juseyo.', vi: 'Gói mang đi giúp tôi.' },
        { w: '덜 달게 해 주세요.', p: 'Deol dalge hae juseyo.', vi: 'Làm ít ngọt giúp tôi.' },
        { w: '카드 돼요?', p: 'Kadeu dwaeyo?', vi: 'Trả bằng thẻ được không?' }
      ],
      dialogue: [
        { s: '점원', w: '어서 오세요. 주문하시겠어요?', p: 'Eoseo oseyo. Jumunhasigesseoyo?', vi: 'Xin mời vào. Quý khách gọi món ạ?' },
        { s: '란', w: '아이스 라떼 한 잔 주세요.', p: 'Aiseu ratte han jan juseyo.', vi: 'Cho tôi một ly latte đá.' },
        { s: '점원', w: '사이즈는 어떻게 해 드릴까요?', p: 'Saijeuneun eotteoke hae deurilkkayo?', vi: 'Quý khách lấy cỡ nào ạ?' },
        { s: '란', w: '큰 사이즈로 주세요.', p: 'Keun saijeuro juseyo.', vi: 'Cho tôi cỡ lớn.' },
        { s: '점원', w: '여기서 드세요? 포장이세요?', p: 'Yeogiseo deuseyo? Pojangiseyo?', vi: 'Dùng ở đây hay mang đi ạ?' },
        { s: '란', w: '포장이요. 카드 돼요?', p: 'Pojangiyo. Kadeu dwaeyo?', vi: 'Mang đi ạ. Trả thẻ được không?' },
        { s: '점원', w: '네, 오천오백 원입니다.', p: 'Ne, ocheon-obaek wonimnida.', vi: 'Vâng, 5.500 won ạ.' }
      ],
      reading: {
        title: '한국의 카페 – Quán cà phê ở Hàn Quốc',
        text: [
          { w: '한국에는 카페가 정말 많아요.', p: 'Hangugeneun kapega jeongmal manayo.', vi: 'Ở Hàn Quốc có rất nhiều quán cà phê.' },
          { w: '한국 사람들은 아이스 아메리카노를 아주 좋아해요.', p: 'Hanguk saramdeureun aiseu amerikanoreul aju joahaeyo.', vi: 'Người Hàn rất thích americano đá.' },
          { w: '겨울에도 아이스 커피를 마셔요.', p: 'Gyeouredo aiseu keopireul masyeoyo.', vi: 'Cả mùa đông họ cũng uống cà phê đá.' },
          { w: '저는 커피를 못 마셔서 보통 차를 마셔요.', p: 'Jeoneun keopireul mot masyeoseo botong chareul masyeoyo.', vi: 'Tôi không uống được cà phê nên thường uống trà.' }
        ],
        qs: [
          { q: 'Người Hàn rất thích uống gì?', o: ['Trà sữa', 'Americano đá', 'Trà xanh'], a: 1 },
          { q: 'Người viết thường uống gì?', o: ['Cà phê', 'Trà', 'Nước ép'], a: 1 }
        ]
      },
      grammar: [
        '<b>Danh từ + 주세요</b> = cho tôi …: 아메리카노 <b>주세요</b>.',
        '<b>Số thuần Hàn + 잔</b> để đếm cốc: <b>한 잔</b> (1 ly), <b>두 잔</b> (2 ly), <b>세 잔</b> (3 ly).',
        '<b>-(으)로 주세요</b> = cho tôi loại …: 아이스<b>로</b> 주세요, 큰 사이즈<b>로</b> 주세요.',
        '<b>-아/어서</b> = vì … nên: 커피를 못 마<b>셔서</b> 차를 마셔요.'
      ]
    },
    {
      id: 'clothes', group: 'more', icon: '👕', name: 'Quần áo & Màu sắc', sub: '옷과 색깔',
      vocab: [
        { w: '옷', p: 'ot', vi: 'quần áo' },
        { w: '색깔', p: 'saekkal', vi: 'màu sắc' },
        { w: '빨간색', p: 'ppalgansaek', vi: 'màu đỏ' },
        { w: '하얀색', p: 'hayansaek', vi: 'màu trắng' },
        { w: '검은색', p: 'geomeunsaek', vi: 'màu đen' },
        { w: '파란색', p: 'paransaek', vi: 'màu xanh dương' },
        { w: '초록색', p: 'choroksaek', vi: 'màu xanh lá' },
        { w: '노란색', p: 'noransaek', vi: 'màu vàng' },
        { w: '바지', p: 'baji', vi: 'quần' },
        { w: '치마', p: 'chima', vi: 'váy' },
        { w: '신발', p: 'sinbal', vi: 'giày dép' },
        { w: '모자', p: 'moja', vi: 'mũ' },
        { w: '입다', p: 'ipda', vi: 'mặc' },
        { w: '작다', p: 'jakda', vi: 'nhỏ' },
        { w: '예쁘다', p: 'yeppeuda', vi: 'đẹp' }
      ],
      phrases: [
        { w: '무슨 색을 좋아해요?', p: 'Museun saegeul joahaeyo?', vi: 'Bạn thích màu gì?' },
        { w: '저는 파란색을 좋아해요.', p: 'Jeoneun paransaegeul joahaeyo.', vi: 'Tôi thích màu xanh dương.' },
        { w: '검은색 있어요?', p: 'Geomeunsaek isseoyo?', vi: 'Có màu đen không?' },
        { w: '입어 봐도 돼요?', p: 'Ibeo bwado dwaeyo?', vi: 'Tôi mặc thử được không?' },
        { w: '탈의실이 어디예요?', p: 'Taruisiri eodiyeyo?', vi: 'Phòng thử đồ ở đâu?' },
        { w: '이 바지는 좀 작아요.', p: 'I bajineun jom jagayo.', vi: 'Cái quần này hơi nhỏ.' },
        { w: '더 큰 사이즈 있어요?', p: 'Deo keun saijeu isseoyo?', vi: 'Có cỡ lớn hơn không?' }
      ],
      dialogue: [
        { s: '점원', w: '어서 오세요. 뭘 찾으세요?', p: 'Eoseo oseyo. Mwol chajeuseyo?', vi: 'Xin mời vào. Quý khách tìm gì ạ?' },
        { s: '란', w: '바지를 사고 싶어요.', p: 'Bajireul sago sipeoyo.', vi: 'Tôi muốn mua quần.' },
        { s: '점원', w: '이 바지 어때요? 요즘 인기가 많아요.', p: 'I baji eottaeyo? Yojeum ingiga manayo.', vi: 'Cái quần này thế nào? Dạo này rất được ưa chuộng.' },
        { s: '란', w: '예뻐요! 검은색 있어요?', p: 'Yeppeoyo! Geomeunsaek isseoyo?', vi: 'Đẹp quá! Có màu đen không?' },
        { s: '점원', w: '네, 있어요. 입어 보세요. 탈의실은 저쪽이에요.', p: 'Ne, isseoyo. Ibeo boseyo. Taruisireun jeojjogieyo.', vi: 'Có ạ. Quý khách mặc thử đi. Phòng thử ở đằng kia.' },
        { s: '란', w: '딱 맞아요! 이걸로 살게요.', p: 'Ttak majayo! Igeollo salgeyo.', vi: 'Vừa khít! Tôi sẽ mua cái này.' }
      ],
      reading: {
        title: '제 옷 – Quần áo của tôi',
        text: [
          { w: '저는 하얀색하고 파란색 옷을 좋아해요.', p: 'Jeoneun hayansaekhago paransaek oseul joahaeyo.', vi: 'Tôi thích quần áo màu trắng và xanh dương.' },
          { w: '제 동생은 빨간색을 좋아해서 빨간 치마가 많아요.', p: 'Je dongsaengeun ppalgansaegeul joahaeseo ppalgan chimaga manayo.', vi: 'Em tôi thích màu đỏ nên có nhiều váy đỏ.' },
          { w: '어제 검은색 신발을 샀어요.', p: 'Eoje geomeunsaek sinbareul sasseoyo.', vi: 'Hôm qua tôi mua một đôi giày màu đen.' },
          { w: '신발이 편하고 비싸지 않아요.', p: 'Sinbari pyeonhago bissaji anayo.', vi: 'Đôi giày thoải mái và không đắt.' }
        ],
        qs: [
          { q: 'Em của người viết thích màu gì?', o: ['Màu trắng', 'Màu đỏ', 'Màu đen'], a: 1 },
          { q: 'Hôm qua người viết mua gì?', o: ['Một chiếc váy', 'Một cái mũ', 'Một đôi giày'], a: 2 }
        ]
      },
      grammar: [
        'Màu sắc thường có đuôi <b>-색</b>: 빨간<b>색</b>, 하얀<b>색</b>. Đứng trước danh từ có thể bỏ 색: <b>빨간</b> 치마 – váy đỏ.',
        '<b>-아/어 보다</b> = thử làm: 입<b>어 보세요</b> – mặc thử đi.',
        '<b>-아/어도 돼요?</b> = … được không? (xin phép): 입어 <b>봐도 돼요</b>?',
        '<b>-(으)ㄹ게요</b> = tôi sẽ … (quyết định, hứa): 이걸로 <b>살게요</b> – tôi sẽ mua cái này.'
      ]
    },
    {
      id: 'home', group: 'more', icon: '🏠', name: 'Nhà cửa & Thuê nhà', sub: '집 구하기',
      vocab: [
        { w: '집', p: 'jip', vi: 'nhà' },
        { w: '방', p: 'bang', vi: 'phòng' },
        { w: '원룸', p: 'wollum', vi: 'phòng đơn (one-room)' },
        { w: '월세', p: 'wolse', vi: 'tiền thuê hằng tháng' },
        { w: '보증금', p: 'bojeunggeum', vi: 'tiền đặt cọc' },
        { w: '거실', p: 'geosil', vi: 'phòng khách' },
        { w: '침실', p: 'chimsil', vi: 'phòng ngủ' },
        { w: '부엌', p: 'bueok', vi: 'nhà bếp' },
        { w: '화장실', p: 'hwajangsil', vi: 'nhà vệ sinh' },
        { w: '층', p: 'cheung', vi: 'tầng' },
        { w: '엘리베이터', p: 'ellibeiteo', vi: 'thang máy' },
        { w: '에어컨', p: 'eeokeon', vi: 'điều hòa' },
        { w: '세탁기', p: 'setakgi', vi: 'máy giặt' },
        { w: '조용하다', p: 'joyonghada', vi: 'yên tĩnh' },
        { w: '근처', p: 'geuncheo', vi: 'gần đây, xung quanh' }
      ],
      phrases: [
        { w: '방을 구하고 있어요.', p: 'Bangeul guhago isseoyo.', vi: 'Tôi đang tìm phòng.' },
        { w: '월세가 얼마예요?', p: 'Wolsega eolmayeyo?', vi: 'Tiền thuê tháng bao nhiêu?' },
        { w: '보증금은 얼마예요?', p: 'Bojeunggeumeun eolmayeyo?', vi: 'Tiền cọc là bao nhiêu?' },
        { w: '에어컨하고 세탁기 있어요?', p: 'Eeokeonhago setakgi isseoyo?', vi: 'Có điều hòa và máy giặt không?' },
        { w: '근처에 지하철역 있어요?', p: 'Geuncheoe jihacheollyeok isseoyo?', vi: 'Gần đây có ga tàu điện ngầm không?' },
        { w: '방을 좀 볼 수 있어요?', p: 'Bangeul jom bol su isseoyo?', vi: 'Tôi xem phòng được không?' }
      ],
      dialogue: [
        { s: '란', w: '안녕하세요. 방을 구하고 있어요.', p: 'Annyeonghaseyo. Bangeul guhago isseoyo.', vi: 'Xin chào. Tôi đang tìm phòng.' },
        { s: '집주인', w: '이 방 어때요? 오 층인데 엘리베이터가 있어요.', p: 'I bang eottaeyo? O cheunginde ellibeiteoga isseoyo.', vi: 'Phòng này thế nào? Ở tầng 5 nhưng có thang máy.' },
        { s: '란', w: '깨끗하고 조용하네요. 월세가 얼마예요?', p: 'Kkaekkeutago joyonghaneyo. Wolsega eolmayeyo?', vi: 'Sạch sẽ và yên tĩnh nhỉ. Tiền thuê tháng bao nhiêu?' },
        { s: '집주인', w: '월세는 오십만 원이고 보증금은 오백만 원이에요.', p: 'Wolseneun osimman wonigo bojeunggeumeun obaengman wonieyo.', vi: 'Tiền thuê 500.000 won một tháng, tiền cọc 5 triệu won.' },
        { s: '란', w: '에어컨하고 세탁기 있어요?', p: 'Eeokeonhago setakgi isseoyo?', vi: 'Có điều hòa và máy giặt không?' },
        { s: '집주인', w: '네, 다 있어요. 근처에 편의점하고 지하철역도 있어요.', p: 'Ne, da isseoyo. Geuncheoe pyeonuijeomhago jihacheollyeokdo isseoyo.', vi: 'Vâng, đều có. Gần đây còn có cửa hàng tiện lợi và ga tàu điện.' }
      ],
      reading: {
        title: '제 원룸 – Căn phòng của tôi',
        text: [
          { w: '저는 서울에서 원룸을 구했어요.', p: 'Jeoneun Seoureseo wollumeul guhaesseoyo.', vi: 'Tôi đã tìm được một phòng đơn ở Seoul.' },
          { w: '방은 작지만 부엌하고 화장실이 있어요.', p: 'Bangeun jakjiman bueokago hwajangsiri isseoyo.', vi: 'Phòng nhỏ nhưng có bếp và nhà vệ sinh.' },
          { w: '월세는 한 달에 육십만 원이라서 좀 비싸요.', p: 'Wolseneun han dare yuksimman woniraseo jom bissayo.', vi: 'Tiền thuê 600.000 won một tháng nên hơi đắt.' },
          { w: '그래도 근처가 조용하고 학교까지 가까워요.', p: 'Geuraedo geuncheoga joyonghago hakgyokkaji gakkawoyo.', vi: 'Nhưng xung quanh yên tĩnh và gần trường.' }
        ],
        qs: [
          { q: 'Căn phòng có gì?', o: ['Bếp và nhà vệ sinh', 'Phòng khách và ban công', 'Hai phòng ngủ'], a: 0 },
          { q: 'Tiền thuê một tháng bao nhiêu?', o: ['500.000 won', '600.000 won', '60.000 won'], a: 1 }
        ]
      },
      grammar: [
        '<b>-고 있어요</b> = đang …: 방을 구하<b>고 있어요</b> – tôi đang tìm phòng.',
        '<b>-네요</b> = … nhỉ / … quá (cảm thán khi vừa nhận ra): 조용하<b>네요</b>.',
        '<b>-(이)고</b> nối hai câu: 월세는 오십만 원<b>이고</b> 보증금은 오백만 원이에요.',
        'Thuê nhà ở Hàn thường gồm <b>보증금</b> (tiền cọc lớn) + <b>월세</b> (tiền tháng). 1 triệu won = <b>백만 원</b>.'
      ]
    },
    {
      id: 'phone', group: 'social', icon: '📱', name: 'Điện thoại & Internet', sub: '휴대폰과 인터넷',
      vocab: [
        { w: '휴대폰', p: 'hyudaepon', vi: 'điện thoại di động' },
        { w: '전화', p: 'jeonhwa', vi: 'điện thoại, cuộc gọi' },
        { w: '전화하다', p: 'jeonhwahada', vi: 'gọi điện' },
        { w: '번호', p: 'beonho', vi: 'số' },
        { w: '문자', p: 'munja', vi: 'tin nhắn' },
        { w: '와이파이', p: 'waipai', vi: 'wifi' },
        { w: '비밀번호', p: 'bimilbeonho', vi: 'mật khẩu' },
        { w: '충전하다', p: 'chungjeonhada', vi: 'sạc pin' },
        { w: '충전기', p: 'chungjeongi', vi: 'cục sạc' },
        { w: '배터리', p: 'baeteori', vi: 'pin' },
        { w: '카톡', p: 'katok', vi: 'KakaoTalk' },
        { w: '사진', p: 'sajin', vi: 'ảnh' },
        { w: '보내다', p: 'bonaeda', vi: 'gửi' },
        { w: '인터넷', p: 'inteonet', vi: 'internet' }
      ],
      phrases: [
        { w: '전화번호가 뭐예요?', p: 'Jeonhwabeonhoga mwoyeyo?', vi: 'Số điện thoại của bạn là gì?' },
        { w: '와이파이 비밀번호가 뭐예요?', p: 'Waipai bimilbeonhoga mwoyeyo?', vi: 'Mật khẩu wifi là gì?' },
        { w: '배터리가 다 됐어요.', p: 'Baeteoriga da dwaesseoyo.', vi: 'Hết pin rồi.' },
        { w: '여기서 충전할 수 있어요?', p: 'Yeogiseo chungjeonhal su isseoyo?', vi: 'Ở đây sạc pin được không?' },
        { w: '카톡 있어요?', p: 'Katok isseoyo?', vi: 'Bạn có KakaoTalk không?' },
        { w: '나중에 문자 보낼게요.', p: 'Najunge munja bonaelgeyo.', vi: 'Lát nữa tôi sẽ nhắn tin.' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 카톡 있어요?', p: 'Ran ssi, katok isseoyo?', vi: 'Lan ơi, bạn có KakaoTalk không?' },
        { s: '란', w: '네, 있어요. 제 아이디 알려 줄게요.', p: 'Ne, isseoyo. Je aidi allyeo julgeyo.', vi: 'Có. Tôi sẽ cho anh ID của tôi.' },
        { s: '민수', w: '고마워요. 오늘 찍은 사진 보내 줄게요.', p: 'Gomawoyo. Oneul jjigeun sajin bonae julgeyo.', vi: 'Cảm ơn. Tôi sẽ gửi cho bạn ảnh chụp hôm nay.' },
        { s: '란', w: '아, 어떡해요! 배터리가 다 됐어요.', p: 'A, eotteokaeyo! Baeteoriga da dwaesseoyo.', vi: 'Ôi, làm sao đây! Hết pin rồi.' },
        { s: '민수', w: '제 충전기 쓰세요.', p: 'Je chungjeongi sseuseyo.', vi: 'Bạn dùng cục sạc của tôi đi.' },
        { s: '란', w: '정말 고마워요!', p: 'Jeongmal gomawoyo!', vi: 'Cảm ơn anh nhiều!' }
      ],
      reading: {
        title: '휴대폰 – Điện thoại',
        text: [
          { w: '한국 사람들은 휴대폰을 정말 많이 써요.', p: 'Hanguk saramdeureun hyudaeponeul jeongmal mani sseoyo.', vi: 'Người Hàn dùng điện thoại rất nhiều.' },
          { w: '친구하고 카톡으로 이야기해요.', p: 'Chinguhago katogeuro iyagihaeyo.', vi: 'Họ nói chuyện với bạn bè qua KakaoTalk.' },
          { w: '지하철에서도 와이파이가 잘 돼요.', p: 'Jihacheoreseodo waipaiga jal dwaeyo.', vi: 'Ngay cả trên tàu điện ngầm, wifi cũng rất tốt.' },
          { w: '저는 밖에 나갈 때 꼭 충전기를 가져가요.', p: 'Jeoneun bakke nagal ttae kkok chungjeongireul gajyeogayo.', vi: 'Khi ra ngoài, tôi luôn mang theo cục sạc.' }
        ],
        qs: [
          { q: 'Người Hàn nói chuyện với bạn bè qua gì?', o: ['KakaoTalk', 'Email', 'Thư tay'], a: 0 },
          { q: 'Khi ra ngoài người viết luôn mang gì?', o: ['Ô', 'Cục sạc', 'Máy ảnh'], a: 1 }
        ]
      },
      grammar: [
        '<b>-아/어 줄게요</b> = tôi sẽ làm … cho bạn: 사진 보내 <b>줄게요</b>.',
        '<b>-(으)로</b> = bằng (phương tiện): 카톡<b>으로</b> 이야기해요 – nói chuyện bằng KakaoTalk.',
        '<b>-(으)ㄹ 때</b> = khi …: 밖에 나<b>갈 때</b> – khi ra ngoài.',
        'Số điện thoại đọc từng số theo số Hán-Hàn, số 0 đọc là <b>공</b>: 010 = 공일공.'
      ]
    },
    {
      id: 'friends', group: 'social', icon: '🤝', name: 'Kết bạn & Hẹn gặp', sub: '친구 사귀기',
      vocab: [
        { w: '친구', p: 'chingu', vi: 'bạn bè' },
        { w: '만나다', p: 'mannada', vi: 'gặp' },
        { w: '반갑다', p: 'bangapda', vi: 'vui (được gặp)' },
        { w: '같이', p: 'gachi', vi: 'cùng nhau' },
        { w: '시간', p: 'sigan', vi: 'thời gian' },
        { w: '주말', p: 'jumal', vi: 'cuối tuần' },
        { w: '영화', p: 'yeonghwa', vi: 'phim' },
        { w: '약속', p: 'yaksok', vi: 'cuộc hẹn, lời hứa' },
        { w: '기다리다', p: 'gidarida', vi: 'chờ đợi' },
        { w: '늦다', p: 'neutda', vi: 'muộn' },
        { w: '이야기하다', p: 'iyagihada', vi: 'nói chuyện' },
        { w: '저녁', p: 'jeonyeok', vi: 'buổi tối; bữa tối' },
        { w: '연락하다', p: 'yeollakada', vi: 'liên lạc' },
        { w: '사귀다', p: 'sagwida', vi: 'kết (bạn)' }
      ],
      phrases: [
        { w: '만나서 반가워요!', p: 'Mannaseo bangawoyo!', vi: 'Rất vui được gặp bạn!' },
        { w: '주말에 시간 있어요?', p: 'Jumare sigan isseoyo?', vi: 'Cuối tuần bạn có rảnh không?' },
        { w: '같이 영화 볼래요?', p: 'Gachi yeonghwa bollaeyo?', vi: 'Cùng xem phim không?' },
        { w: '몇 시에 만날까요?', p: 'Myeot sie mannalkkayo?', vi: 'Mấy giờ mình gặp nhau?' },
        { w: '늦어서 미안해요.', p: 'Neujeoseo mianhaeyo.', vi: 'Xin lỗi vì đến muộn.' },
        { w: '오늘은 제가 살게요!', p: 'Oneureun jega salgeyo!', vi: 'Hôm nay để tôi mời!' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 주말에 시간 있어요?', p: 'Ran ssi, jumare sigan isseoyo?', vi: 'Lan ơi, cuối tuần bạn rảnh không?' },
        { s: '란', w: '토요일에 시간 있어요. 왜요?', p: 'Toyoire sigan isseoyo. Waeyo?', vi: 'Thứ Bảy tôi rảnh. Sao vậy?' },
        { s: '민수', w: '같이 영화 볼래요?', p: 'Gachi yeonghwa bollaeyo?', vi: 'Cùng xem phim không?' },
        { s: '란', w: '좋아요! 몇 시에 만날까요?', p: 'Joayo! Myeot sie mannalkkayo?', vi: 'Được đó! Mấy giờ mình gặp?' },
        { s: '민수', w: '저녁 일곱 시에 영화관 앞에서 만나요.', p: 'Jeonyeok ilgop sie yeonghwagwan apeseo mannayo.', vi: '7 giờ tối gặp ở trước rạp phim nhé.' },
        { s: '란', w: '네, 그때 봐요!', p: 'Ne, geuttae bwayo!', vi: 'Vâng, hẹn gặp lúc đó!' }
      ],
      reading: {
        title: '새 친구 – Người bạn mới',
        text: [
          { w: '지난달에 새 친구를 사귀었어요.', p: 'Jinandare sae chingureul sagwieosseoyo.', vi: 'Tháng trước tôi đã kết bạn mới.' },
          { w: '이름은 지수이고 부산 사람이에요.', p: 'Ireumeun Jisuigo Busan saramieyo.', vi: 'Tên cô ấy là Jisu, người Busan.' },
          { w: '우리는 자주 같이 커피를 마시고 이야기해요.', p: 'Urineun jaju gachi keopireul masigo iyagihaeyo.', vi: 'Chúng tôi thường cùng uống cà phê và trò chuyện.' },
          { w: '지수 씨는 저에게 한국어를 가르쳐 주고, 저는 베트남어를 가르쳐 줘요.', p: 'Jisu ssineun jeoege hangugeoreul gareuchyeo jugo, jeoneun beteunameoreul gareuchyeo jwoyo.', vi: 'Jisu dạy tôi tiếng Hàn, còn tôi dạy cô ấy tiếng Việt.' }
        ],
        qs: [
          { q: 'Người bạn mới là người ở đâu?', o: ['Seoul', 'Busan', 'Jeju'], a: 1 },
          { q: 'Người viết dạy bạn mới cái gì?', o: ['Tiếng Anh', 'Tiếng Việt', 'Nấu ăn'], a: 1 }
        ]
      },
      grammar: [
        '<b>-(으)ㄹ래요?</b> = … không? (rủ rê thân mật): 같이 영화 <b>볼래요</b>?',
        '<b>-(으)ㄹ까요?</b> = … nhé? (hỏi ý kiến người nghe): 몇 시에 <b>만날까요</b>?',
        '<b>-아/어서 미안해요</b> = xin lỗi vì …: 늦<b>어서</b> 미안해요.',
        '<b>Địa điểm + 에서 만나요</b> = gặp ở …: 영화관 앞<b>에서</b> 만나요.'
      ]
    },
    {
      id: 'feelings', group: 'social', icon: '😊', name: 'Cảm xúc & Tâm trạng', sub: '기분과 감정',
      vocab: [
        { w: '기분', p: 'gibun', vi: 'tâm trạng' },
        { w: '기쁘다', p: 'gippeuda', vi: 'vui mừng' },
        { w: '행복하다', p: 'haengbokada', vi: 'hạnh phúc' },
        { w: '슬프다', p: 'seulpeuda', vi: 'buồn' },
        { w: '피곤하다', p: 'pigonhada', vi: 'mệt' },
        { w: '화나다', p: 'hwanada', vi: 'tức giận' },
        { w: '긴장되다', p: 'ginjangdoeda', vi: 'căng thẳng, hồi hộp' },
        { w: '무섭다', p: 'museopda', vi: 'sợ, đáng sợ' },
        { w: '배고프다', p: 'baegopeuda', vi: 'đói' },
        { w: '심심하다', p: 'simsimhada', vi: 'chán' },
        { w: '걱정하다', p: 'geokjeonghada', vi: 'lo lắng' },
        { w: '재미있다', p: 'jaemiitda', vi: 'thú vị, vui' },
        { w: '친절하다', p: 'chinjeolhada', vi: 'tốt bụng, tử tế' },
        { w: '귀엽다', p: 'gwiyeopda', vi: 'dễ thương' }
      ],
      phrases: [
        { w: '무슨 일 있어요?', p: 'Museun il isseoyo?', vi: 'Có chuyện gì vậy?' },
        { w: '오늘 기분이 정말 좋아요!', p: 'Oneul gibuni jeongmal joayo!', vi: 'Hôm nay tâm trạng tôi rất tốt!' },
        { w: '좀 피곤해요.', p: 'Jom pigonhaeyo.', vi: 'Tôi hơi mệt.' },
        { w: '걱정하지 마세요!', p: 'Geokjeonghaji maseyo!', vi: 'Đừng lo!' },
        { w: '화내지 마세요.', p: 'Hwanaeji maseyo.', vi: 'Đừng giận nhé.' },
        { w: '정말 재미있어요!', p: 'Jeongmal jaemiisseoyo!', vi: 'Thật là thú vị!' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 무슨 일 있어요? 기분이 안 좋아 보여요.', p: 'Ran ssi, museun il isseoyo? Gibuni an joa boyeoyo.', vi: 'Lan ơi, có chuyện gì vậy? Trông bạn không vui.' },
        { s: '란', w: '내일 시험이 있어서 너무 긴장돼요.', p: 'Naeil siheomi isseoseo neomu ginjangdwaeyo.', vi: 'Mai có bài thi nên tôi căng thẳng quá.' },
        { s: '민수', w: '걱정하지 마세요! 공부를 열심히 했잖아요.', p: 'Geokjeonghaji maseyo! Gongbureul yeolsimhi haetjanayo.', vi: 'Đừng lo! Bạn đã học chăm chỉ mà.' },
        { s: '란', w: '그래도 아직 복습을 다 못 했어요.', p: 'Geuraedo ajik bokseubeul da mot haesseoyo.', vi: 'Dù vậy tôi vẫn chưa ôn xong.' },
        { s: '민수', w: '먼저 밥 먹고 다시 공부해요.', p: 'Meonjeo bap meokgo dasi gongbuhaeyo.', vi: 'Ăn cơm trước rồi học tiếp nhé.' },
        { s: '란', w: '고마워요. 이제 기분이 훨씬 좋아졌어요!', p: 'Gomawoyo. Ije gibuni hwolssin joajyeosseoyo!', vi: 'Cảm ơn anh. Giờ tâm trạng tôi tốt hơn nhiều rồi!' }
      ],
      reading: {
        title: '오늘 하루 – Một ngày của tôi',
        text: [
          { w: '오늘 아침에는 날씨가 좋아서 기분이 좋았어요.', p: 'Oneul achimeneun nalssiga joaseo gibuni joasseoyo.', vi: 'Sáng nay thời tiết đẹp nên tâm trạng tôi rất tốt.' },
          { w: '그런데 점심에 지갑을 잃어버려서 걱정했어요.', p: 'Geureonde jeomsime jigabeul ireobeoryeoseo geokjeonghaesseoyo.', vi: 'Nhưng buổi trưa tôi làm mất ví nên rất lo.' },
          { w: '오후에 친절한 사람이 지갑을 찾아 줬어요.', p: 'Ohue chinjeolhan sarami jigabeul chaja jwosseoyo.', vi: 'Buổi chiều một người tốt bụng đã tìm giúp tôi cái ví.' },
          { w: '저녁에는 피곤했지만 행복했어요.', p: 'Jeonyeogeneun pigonhaetjiman haengbokaesseoyo.', vi: 'Buổi tối tuy mệt nhưng tôi thấy hạnh phúc.' }
        ],
        qs: [
          { q: 'Vì sao buổi sáng người viết vui?', o: ['Vì được quà', 'Vì thời tiết đẹp', 'Vì được nghỉ'], a: 1 },
          { q: 'Buổi trưa đã xảy ra chuyện gì?', o: ['Mất ví', 'Mất điện thoại', 'Bị ốm'], a: 0 }
        ]
      },
      grammar: [
        '<b>-지 마세요</b> = đừng …: 걱정하<b>지 마세요</b> – đừng lo.',
        '<b>Tính từ + -아/어 보여요</b> = trông có vẻ …: 기분이 안 좋<b>아 보여요</b>.',
        '<b>-지만</b> = nhưng: 피곤했<b>지만</b> 행복했어요 – mệt nhưng hạnh phúc.',
        '<b>-아/어졌어요</b> = đã trở nên …: 좋<b>아졌어요</b> – đã tốt lên.'
      ]
    },
    {
      id: 'class', group: 'more', icon: '🏫', name: 'Lớp học tiếng', sub: '한국어 수업',
      vocab: [
        { w: '선생님', p: 'seonsaengnim', vi: 'giáo viên' },
        { w: '학생', p: 'haksaeng', vi: 'học sinh' },
        { w: '수업', p: 'sueop', vi: 'buổi học, giờ học' },
        { w: '질문', p: 'jilmun', vi: 'câu hỏi' },
        { w: '대답하다', p: 'daedapada', vi: 'trả lời' },
        { w: '뜻', p: 'tteut', vi: 'nghĩa' },
        { w: '알다', p: 'alda', vi: 'biết' },
        { w: '모르다', p: 'moreuda', vi: 'không biết' },
        { w: '이해하다', p: 'ihaehada', vi: 'hiểu' },
        { w: '다시', p: 'dasi', vi: 'lại, lần nữa' },
        { w: '천천히', p: 'cheoncheonhi', vi: 'chậm rãi' },
        { w: '숙제', p: 'sukje', vi: 'bài tập về nhà' },
        { w: '시험', p: 'siheom', vi: 'bài thi' },
        { w: '단어', p: 'daneo', vi: 'từ vựng' }
      ],
      phrases: [
        { w: '선생님, 질문이 있어요.', p: 'Seonsaengnim, jilmuni isseoyo.', vi: 'Thưa cô, em có câu hỏi.' },
        { w: '이 단어는 무슨 뜻이에요?', p: 'I daneoneun museun tteusieyo?', vi: 'Từ này nghĩa là gì?' },
        { w: '다시 한번 말해 주세요.', p: 'Dasi hanbeon malhae juseyo.', vi: 'Xin nói lại một lần nữa.' },
        { w: '천천히 말해 주세요.', p: 'Cheoncheonhi malhae juseyo.', vi: 'Xin nói chậm thôi.' },
        { w: '잘 모르겠어요.', p: 'Jal moreugesseoyo.', vi: 'Tôi không rõ lắm.' },
        { w: '한국어로 뭐라고 해요?', p: 'Hangugeoro mworago haeyo?', vi: 'Tiếng Hàn nói là gì?' }
      ],
      dialogue: [
        { s: '선생님', w: '여러분, 안녕하세요! 수업을 시작할게요.', p: 'Yeoreobun, annyeonghaseyo! Sueobeul sijakhalgeyo.', vi: 'Chào các em! Cô bắt đầu buổi học nhé.' },
        { s: '란', w: '선생님, 질문이 있어요.', p: 'Seonsaengnim, jilmuni isseoyo.', vi: 'Thưa cô, em có câu hỏi.' },
        { s: '선생님', w: '네, 말해 보세요.', p: 'Ne, malhae boseyo.', vi: 'Ừ, em nói đi.' },
        { s: '란', w: '이 단어는 무슨 뜻이에요?', p: 'I daneoneun museun tteusieyo?', vi: 'Từ này nghĩa là gì ạ?' },
        { s: '선생님', w: '‘춥다’는 ‘덥다’의 반대말이에요.', p: '‘Chupda’neun ‘deopda’ui bandaemarieyo.', vi: '“춥다” là từ trái nghĩa của “덥다” (nóng) – tức là lạnh.' },
        { s: '란', w: '아, 이해했어요. 감사합니다!', p: 'A, ihaehaesseoyo. Gamsahamnida!', vi: 'À, em hiểu rồi. Cảm ơn cô!' },
        { s: '선생님', w: '오늘 숙제는 단어 열 개 쓰기예요.', p: 'Oneul sukjeneun daneo yeol gae sseugiyeyo.', vi: 'Bài tập hôm nay là viết 10 từ.' }
      ],
      reading: {
        title: '한국어 수업 – Lớp tiếng Hàn',
        text: [
          { w: '저는 일주일에 세 번 한국어 수업을 들어요.', p: 'Jeoneun iljuire se beon hangugeo sueobeul deureoyo.', vi: 'Mỗi tuần tôi học 3 buổi tiếng Hàn.' },
          { w: '우리 선생님은 친절하시고 천천히 말씀하세요.', p: 'Uri seonsaengnimeun chinjeolhasigo cheoncheonhi malsseumhaseyo.', vi: 'Cô giáo chúng tôi tốt bụng và nói chậm rãi.' },
          { w: '한국어 문법은 어렵지만 재미있어요.', p: 'Hangugeo munbeobeun eoryeopjiman jaemiisseoyo.', vi: 'Ngữ pháp tiếng Hàn khó nhưng thú vị.' },
          { w: '다음 달에 시험이 있어서 열심히 공부해야 해요.', p: 'Daeum dare siheomi isseoseo yeolsimhi gongbuhaeya haeyo.', vi: 'Tháng sau có bài thi nên tôi phải học chăm chỉ.' }
        ],
        qs: [
          { q: 'Mỗi tuần người viết học mấy buổi?', o: ['Hai buổi', 'Ba buổi', 'Năm buổi'], a: 1 },
          { q: 'Người viết thấy ngữ pháp tiếng Hàn thế nào?', o: ['Dễ và vui', 'Khó nhưng thú vị', 'Khó và chán'], a: 1 }
        ]
      },
      grammar: [
        '<b>-아/어 주세요</b> = làm ơn … giúp tôi: 천천히 말해 <b>주세요</b>.',
        '<b>무슨 뜻이에요?</b> = nghĩa là gì?: 이 단어는 <b>무슨 뜻이에요</b>?',
        '<b>-(으)로 뭐라고 해요?</b> = nói bằng … là gì?: 한국어<b>로 뭐라고 해요</b>?',
        '<b>-아/어야 해요</b> = phải …: 공부<b>해야 해요</b> – phải học.'
      ]
    },
    {
      id: 'body', group: 'more', icon: '🧍', name: 'Cơ thể & Ngoại hình', sub: '몸과 외모',
      vocab: [
        { w: '몸', p: 'mom', vi: 'cơ thể' },
        { w: '머리', p: 'meori', vi: 'đầu; tóc' },
        { w: '눈', p: 'nun', vi: 'mắt' },
        { w: '귀', p: 'gwi', vi: 'tai' },
        { w: '코', p: 'ko', vi: 'mũi' },
        { w: '입', p: 'ip', vi: 'miệng' },
        { w: '손', p: 'son', vi: 'bàn tay' },
        { w: '발', p: 'bal', vi: 'bàn chân' },
        { w: '다리', p: 'dari', vi: 'chân (cẳng chân)' },
        { w: '키', p: 'ki', vi: 'chiều cao' },
        { w: '크다', p: 'keuda', vi: 'to, cao' },
        { w: '짧다', p: 'jjalda', vi: 'ngắn' },
        { w: '길다', p: 'gilda', vi: 'dài' },
        { w: '날씬하다', p: 'nalssinhada', vi: 'thon thả' },
        { w: '마르다', p: 'mareuda', vi: 'gầy' }
      ],
      phrases: [
        { w: '그 사람은 키가 커요.', p: 'Geu sarameun kiga keoyo.', vi: 'Người đó cao.' },
        { w: '눈이 정말 예뻐요.', p: 'Nuni jeongmal yeppeoyo.', vi: 'Mắt đẹp thật.' },
        { w: '머리가 길어요.', p: 'Meoriga gireoyo.', vi: 'Tóc dài.' },
        { w: '다리가 아파요.', p: 'Dariga apayo.', vi: 'Chân tôi đau.' },
        { w: '요즘 살이 빠졌어요?', p: 'Yojeum sari ppajyeosseoyo?', vi: 'Dạo này bạn giảm cân à?' },
        { w: '운동을 많이 하면 건강해요.', p: 'Undongeul mani hamyeon geonganghaeyo.', vi: 'Vận động nhiều thì khỏe.' }
      ],
      dialogue: [
        { s: '란', w: '새 동료는 어떻게 생겼어요?', p: 'Sae dongnyoneun eotteoke saenggyeosseoyo?', vi: 'Đồng nghiệp mới trông thế nào?' },
        { s: '민수', w: '키가 크고 좀 말랐어요.', p: 'Kiga keugo jom mallasseoyo.', vi: 'Cao và hơi gầy.' },
        { s: '란', w: '머리가 길어요?', p: 'Meoriga gireoyo?', vi: 'Tóc dài không?' },
        { s: '민수', w: '아니요, 머리가 짧고 눈이 커요.', p: 'Aniyo, meoriga jjalgo nuni keoyo.', vi: 'Không, tóc ngắn và mắt to.' },
        { s: '란', w: '저기 파란 옷 입은 사람이에요?', p: 'Jeogi paran ot ibeun saramieyo?', vi: 'Có phải người mặc áo xanh đằng kia không?' },
        { s: '민수', w: '네, 맞아요!', p: 'Ne, majayo!', vi: 'Đúng rồi!' }
      ],
      reading: {
        title: '우리 아버지 – Bố tôi',
        text: [
          { w: '우리 아버지는 올해 쉰 살이세요.', p: 'Uri abeojineun olhae swin sariseyo.', vi: 'Bố tôi năm nay 50 tuổi.' },
          { w: '키가 크지 않고 조금 뚱뚱하세요.', p: 'Kiga keuji anko jogeum ttungttunghaseyo.', vi: 'Bố không cao và hơi béo.' },
          { w: '매일 아침 달리기를 하셔서 건강하세요.', p: 'Maeil achim dalligireul hasyeoseo geonganghaseyo.', vi: 'Sáng nào bố cũng chạy bộ nên rất khỏe.' },
          { w: '아버지 눈은 제 눈하고 똑같이 커요.', p: 'Abeoji nuneun je nunhago ttokgachi keoyo.', vi: 'Mắt bố to giống hệt mắt tôi.' }
        ],
        qs: [
          { q: 'Bố người viết bao nhiêu tuổi?', o: ['40 tuổi', '50 tuổi', '60 tuổi'], a: 1 },
          { q: 'Mỗi sáng bố làm gì?', o: ['Đi bơi', 'Chạy bộ', 'Đọc báo'], a: 1 }
        ]
      },
      grammar: [
        '<b>어떻게 생겼어요?</b> = trông thế nào? – hỏi về ngoại hình.',
        'Tả người: <b>키가 크다 / 작다</b> (cao / thấp), <b>머리가 길다 / 짧다</b> (tóc dài / ngắn).',
        '<b>-고</b> = và (nối hai đặc điểm): 키가 크<b>고</b> 말랐어요.',
        '<b>-(으)시-</b> là kính ngữ, dùng khi nói về người lớn tuổi: 아버지는 건강하<b>세요</b>.'
      ]
    },
    {
      id: 'market', group: 'more', icon: '🍎', name: 'Chợ & Trái cây', sub: '시장과 과일',
      vocab: [
        { w: '과일', p: 'gwail', vi: 'hoa quả' },
        { w: '사과', p: 'sagwa', vi: 'táo' },
        { w: '바나나', p: 'banana', vi: 'chuối' },
        { w: '수박', p: 'subak', vi: 'dưa hấu' },
        { w: '포도', p: 'podo', vi: 'nho' },
        { w: '귤', p: 'gyul', vi: 'quýt' },
        { w: '채소', p: 'chaeso', vi: 'rau' },
        { w: '계란', p: 'gyeran', vi: 'trứng gà' },
        { w: '개', p: 'gae', vi: 'cái, quả (đơn vị đếm)' },
        { w: '신선하다', p: 'sinseonhada', vi: 'tươi' },
        { w: '마트', p: 'mateu', vi: 'siêu thị' },
        { w: '시장', p: 'sijang', vi: 'chợ' },
        { w: '전부', p: 'jeonbu', vi: 'tất cả, tổng cộng' },
        { w: '깎다', p: 'kkakda', vi: 'bớt giá; gọt' }
      ],
      phrases: [
        { w: '사과 얼마예요?', p: 'Sagwa eolmayeyo?', vi: 'Táo bao nhiêu tiền?' },
        { w: '한 개에 얼마예요?', p: 'Han gaee eolmayeyo?', vi: 'Một quả bao nhiêu?' },
        { w: '바나나 한 송이 주세요.', p: 'Banana han songi juseyo.', vi: 'Cho tôi một nải chuối.' },
        { w: '이 포도 신선해요?', p: 'I podo sinseonhaeyo?', vi: 'Nho này tươi không?' },
        { w: '전부 얼마예요?', p: 'Jeonbu eolmayeyo?', vi: 'Tất cả bao nhiêu tiền?' },
        { w: '좀 깎아 주세요.', p: 'Jom kkakka juseyo.', vi: 'Bớt cho tôi chút đi.' }
      ],
      dialogue: [
        { s: '란', w: '사장님, 사과 얼마예요?', p: 'Sajangnim, sagwa eolmayeyo?', vi: 'Ông chủ ơi, táo bao nhiêu ạ?' },
        { s: '주인', w: '다섯 개에 만 원이에요. 아주 신선해요!', p: 'Daseot gaee man wonieyo. Aju sinseonhaeyo!', vi: '5 quả 10.000 won. Tươi lắm!' },
        { s: '란', w: '다섯 개 주세요. 수박은요?', p: 'Daseot gae juseyo. Subageunyo?', vi: 'Cho tôi 5 quả. Còn dưa hấu?' },
        { s: '주인', w: '수박은 한 통에 이만 원이에요.', p: 'Subageun han tonge iman wonieyo.', vi: 'Dưa hấu 20.000 won một quả.' },
        { s: '란', w: '좀 깎아 주세요.', p: 'Jom kkakka juseyo.', vi: 'Bớt cho tôi chút đi.' },
        { s: '주인', w: '그럼 전부 이만 오천 원만 주세요.', p: 'Geureom jeonbu iman ocheon wonman juseyo.', vi: 'Vậy tất cả đưa tôi 25.000 won thôi.' }
      ],
      reading: {
        title: '시장에 가요 – Đi chợ',
        text: [
          { w: '주말에 저는 엄마하고 시장에 자주 가요.', p: 'Jumare jeoneun eommahago sijange jaju gayo.', vi: 'Cuối tuần tôi hay đi chợ với mẹ.' },
          { w: '시장 과일과 채소는 신선하고 마트보다 싸요.', p: 'Sijang gwailgwa chaesoneun sinseonhago mateuboda ssayo.', vi: 'Rau quả ở chợ tươi và rẻ hơn siêu thị.' },
          { w: '엄마는 포도를 좋아하시고 저는 수박을 좋아해요.', p: 'Eommaneun podoreul joahasigo jeoneun subageul joahaeyo.', vi: 'Mẹ thích nho, còn tôi thích dưa hấu.' },
          { w: '오늘은 사과 다섯 개하고 계란 열 개를 샀어요.', p: 'Oneureun sagwa daseot gaehago gyeran yeol gaereul sasseoyo.', vi: 'Hôm nay chúng tôi mua 5 quả táo và 10 quả trứng.' }
        ],
        qs: [
          { q: 'Vì sao hai mẹ con đi chợ?', o: ['Tươi và rẻ hơn siêu thị', 'Vì gần nhà', 'Vì có nhiều đồ ăn vặt'], a: 0 },
          { q: 'Hôm nay họ mua gì?', o: ['5 quả táo và 10 quả trứng', '2 chùm nho', 'Một quả dưa hấu'], a: 0 }
        ]
      },
      grammar: [
        '<b>Số lượng + 에 + giá</b>: 다섯 개<b>에</b> 만 원 – 5 quả 10.000 won.',
        'Đếm đồ vật: <b>số thuần Hàn + 개</b>: 한 개, 두 개, 다섯 개, 열 개.',
        '<b>A보다 + tính từ</b> = … hơn A: 마트<b>보다</b> 싸요 – rẻ hơn siêu thị.',
        '<b>깎아 주세요</b> = bớt giá cho tôi – câu trả giá quen thuộc ở chợ Hàn Quốc.'
      ]
    },
    {
      id: 'festival', group: 'social', icon: '🧧', name: 'Lễ Tết & Chúc mừng', sub: '명절과 축하',
      vocab: [
        { w: '명절', p: 'myeongjeol', vi: 'ngày lễ truyền thống' },
        { w: '설날', p: 'seollal', vi: 'Tết Nguyên đán' },
        { w: '추석', p: 'chuseok', vi: 'Tết Trung thu (Chuseok)' },
        { w: '생일', p: 'saengil', vi: 'sinh nhật' },
        { w: '축하하다', p: 'chukahada', vi: 'chúc mừng' },
        { w: '새해', p: 'saehae', vi: 'năm mới' },
        { w: '선물', p: 'seonmul', vi: 'quà' },
        { w: '세뱃돈', p: 'sebaetdon', vi: 'tiền mừng tuổi' },
        { w: '떡국', p: 'tteokguk', vi: 'canh bánh gạo' },
        { w: '송편', p: 'songpyeon', vi: 'bánh songpyeon (Chuseok)' },
        { w: '가족', p: 'gajok', vi: 'gia đình' },
        { w: '고향', p: 'gohyang', vi: 'quê hương' },
        { w: '휴가', p: 'hyuga', vi: 'kỳ nghỉ' },
        { w: '파티', p: 'pati', vi: 'bữa tiệc' }
      ],
      phrases: [
        { w: '새해 복 많이 받으세요!', p: 'Saehae bok mani badeuseyo!', vi: 'Chúc mừng năm mới!' },
        { w: '생일 축하해요!', p: 'Saengil chukahaeyo!', vi: 'Chúc mừng sinh nhật!' },
        { w: '건강하세요!', p: 'Geonganghaseyo!', vi: 'Chúc bạn mạnh khỏe!' },
        { w: '이거 선물이에요.', p: 'Igeo seonmurieyo.', vi: 'Đây là quà.' },
        { w: '추석에 고향에 가요?', p: 'Chuseoge gohyange gayo?', vi: 'Chuseok bạn có về quê không?' },
        { w: '즐거운 명절 보내세요!', p: 'Jeulgeoun myeongjeol bonaeseyo!', vi: 'Chúc ngày lễ vui vẻ!' }
      ],
      dialogue: [
        { s: '민수', w: '란 씨, 설날에 베트남에 가요?', p: 'Ran ssi, seollare beteuname gayo?', vi: 'Lan ơi, Tết bạn có về Việt Nam không?' },
        { s: '란', w: '네! 베트남도 설날을 지내요.', p: 'Ne! Beteunamdo seollareul jinaeyo.', vi: 'Có! Việt Nam cũng ăn Tết.' },
        { s: '민수', w: '베트남에서는 설날에 뭘 먹어요?', p: 'Beteunameseoneun seollare mwol meogeoyo?', vi: 'Ở Việt Nam Tết ăn gì?' },
        { s: '란', w: '반쯩이라는 떡을 먹어요. 한국은요?', p: 'Banjjeungiraneun tteogeul meogeoyo. Hangugeunyo?', vi: 'Bọn mình ăn bánh gọi là bánh chưng. Còn Hàn Quốc?' },
        { s: '민수', w: '떡국을 먹고 아이들한테 세뱃돈을 줘요.', p: 'Tteokgugeul meokgo aideulhante sebaetdoneul jwoyo.', vi: 'Ăn canh bánh gạo và mừng tuổi cho trẻ con.' },
        { s: '란', w: '베트남에도 세뱃돈이 있어요! 새해 복 많이 받으세요!', p: 'Beteunamedo sebaetdoni isseoyo! Saehae bok mani badeuseyo!', vi: 'Việt Nam cũng có lì xì! Chúc mừng năm mới!' }
      ],
      reading: {
        title: '추석 – Tết Chuseok',
        text: [
          { w: '추석은 음력 팔월 십오일이에요.', p: 'Chuseogeun eumnyeok parwol siboirieyo.', vi: 'Chuseok là ngày 15 tháng 8 âm lịch.' },
          { w: '이날 밤에는 달이 아주 크고 둥글어요.', p: 'Inal bameneun dari aju keugo dunggeureoyo.', vi: 'Đêm đó trăng rất to và tròn.' },
          { w: '가족들이 모여서 송편을 먹고 달을 봐요.', p: 'Gajokdeuri moyeoseo songpyeoneul meokgo dareul bwayo.', vi: 'Cả nhà tụ họp, ăn bánh songpyeon và ngắm trăng.' },
          { w: '베트남 아이들은 이날 등불을 가지고 놀아요.', p: 'Beteunam aideureun inal deungbureul gajigo norayo.', vi: 'Trẻ em Việt Nam ngày này chơi đèn lồng.' }
        ],
        qs: [
          { q: 'Chuseok là ngày nào?', o: ['15/8 âm lịch', '1/1 âm lịch', '15/1 âm lịch'], a: 0 },
          { q: 'Cả nhà cùng nhau làm gì?', o: ['Ăn canh bánh gạo', 'Ăn bánh songpyeon, ngắm trăng', 'Đi du lịch'], a: 1 }
        ]
      },
      grammar: [
        '<b>새해 복 많이 받으세요</b> = Chúc mừng năm mới (nghĩa đen: năm mới nhận thật nhiều phúc).',
        '<b>Danh từ + 축하해요</b> = chúc mừng …: 생일 <b>축하해요</b>, 결혼 <b>축하해요</b> (chúc mừng đám cưới).',
        '<b>-(이)라는</b> = gọi là …: 반쯩<b>이라는</b> 떡 – loại bánh gọi là bánh chưng.',
        '<b>-아/어서</b> nối hai hành động nối tiếp: 모<b>여서</b> 송편을 먹어요 – tụ họp rồi ăn bánh.'
      ]
    }
  ]
};
