/* ===================== 🔤 BẢNG CHỮ CÁI HANGEUL – nền tảng ===================== */
(function () {
var st0 = document.createElement('style'); st0.textContent = '.hgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:8px}.hgl{display:flex;flex-direction:column;gap:4px;text-align:left;background:#fff;border:2px solid var(--line);border-radius:14px;padding:10px 12px;cursor:pointer;font:inherit;color:inherit}.hgl:hover{border-color:var(--blue)}.hgl.done{background:var(--ok2);border-color:#86c79b}.hgl b{font-size:15px}'; document.head.appendChild(st0);
var CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
var CHO_R = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
var JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
var JUNG_R = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
var JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
var JONG_R = ['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
function comp(l, v, t) { return String.fromCharCode(0xAC00 + (CHO.indexOf(l) * 21 + JUNG.indexOf(v)) * 28 + (t ? JONG.indexOf(t) : 0)); }
function dcp(ch) { var c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return null; return [CHO[Math.floor(c / 588)], JUNG[Math.floor(c % 588 / 28)], JONG[c % 28]]; }
function rom(s) { return s.split('').map(function (ch) { var d = dcp(ch); if (!d) return ch; return CHO_R[CHO.indexOf(d[0])] + JUNG_R[JUNG.indexOf(d[1])] + JONG_R[JONG.indexOf(d[2])]; }).join('-'); }
window.HG_comp = comp; window.HG_rom = rom;

/* ---- Dữ liệu chữ cái (cách đọc theo kiểu Việt hóa dùng ở lớp) ---- */
function V(c, r, vi, tip, ex) { return { c: c, n: c, r: r, vi: vi, tip: tip, s: comp('ㅇ', c), ex: ex }; }
function C(c, n, r, vi, tip, ex) { return { c: c, n: n, r: r, vi: vi, tip: tip, s: comp(c, 'ㅏ'), ex: ex, cons: 1 }; }
var VOW1 = [
  V('ㅏ', 'a', 'a', 'Nét dọc, gạch ngang hướng ra ngoài (bên phải). Mở miệng to.', [['아이', 'đứa trẻ'], ['가다', 'đi']]),
  V('ㅓ', 'eo', 'o (giữa “ơ” và “o”)', 'Gạch ngang hướng vào trong (bên trái). Miệng mở như “o” nhưng không tròn môi.', [['어머니', 'mẹ'], ['너', 'bạn, cậu']]),
  V('ㅗ', 'o', 'ô', 'Gạch đứng nằm trên nét ngang. Tròn môi, đẩy môi ra trước.', [['오이', 'dưa chuột'], ['고기', 'thịt']]),
  V('ㅜ', 'u', 'u', 'Gạch đứng nằm dưới nét ngang. Chu môi như “u”.', [['우유', 'sữa'], ['누나', 'chị (em trai gọi)']]),
  V('ㅡ', 'eu', 'ư', 'Một nét ngang. Kéo căng môi sang hai bên, đọc “ư”.', [['으', '(âm ư)'], ['크다', 'to, lớn']]),
  V('ㅣ', 'i', 'i', 'Một nét dọc. Đọc “i”.', [['이', 'răng / số 2'], ['비', 'mưa']])
];
var VOW2 = [
  V('ㅑ', 'ya', 'ya', 'ㅏ thêm 1 gạch = thêm âm “y” phía trước.', [['야구', 'bóng chày'], ['야채', 'rau']]),
  V('ㅕ', 'yeo', 'yo (yơ)', 'ㅓ thêm 1 gạch.', [['여자', 'con gái, phụ nữ'], ['여우', 'con cáo']]),
  V('ㅛ', 'yo', 'yô', 'ㅗ thêm 1 gạch.', [['요리', 'nấu ăn'], ['요가', 'yoga']]),
  V('ㅠ', 'yu', 'yu', 'ㅜ thêm 1 gạch.', [['우유', 'sữa'], ['유리', 'thủy tinh']])
];
var CON1 = [
  C('ㄱ', '기역', 'g/k', 'kh (đầu) · k (cuối)', 'Đứng đầu đọc “kh” giọng trầm, không bật hơi; làm patchim đọc “k”.', [['가구', 'đồ nội thất'], ['고기', 'thịt']]),
  C('ㄴ', '니은', 'n', 'n', 'Đọc như “n” tiếng Việt.', [['나', 'tôi'], ['누나', 'chị']]),
  C('ㄷ', '디귿', 'd/t', 'th (đầu) · t (cuối)', 'Đứng đầu đọc “th” giọng trầm, không ra hơi; ở cuối đọc “t”.', [['다리', 'chân / cây cầu'], ['도시', 'thành phố']]),
  C('ㄹ', '리을', 'r/l', 'r / l', 'Đầu âm tiết đọc “r” lướt nhẹ (gần “l”); làm patchim đọc “l”. ㄹ + ㄹ → đọc “L”.', [['라디오', 'radio'], ['우리', 'chúng ta']]),
  C('ㅁ', '미음', 'm', 'm', 'Đọc như “m”.', [['머리', 'đầu, tóc'], ['모자', 'mũ']]),
  C('ㅂ', '비읍', 'b/p', 'p (b nhẹ)', 'Đọc “p” giọng trầm, không bật hơi (nghe gần “b”).', [['바다', 'biển'], ['비', 'mưa']]),
  C('ㅅ', '시옷', 's', 's (x)', 'Đọc “s/x”; gặp ㅣ, ㅑ, ㅕ, ㅛ, ㅠ đọc gần “sh” (시 = shi).', [['사자', 'sư tử'], ['소', 'con bò']])
];
var CON2 = [
  C('ㅇ', '이응', '–/ng', 'câm (đầu) · ng (cuối)', 'Đứng đầu là ÂM CÂM – chỉ đọc nguyên âm (아 = a). Làm patchim đọc “ng”.', [['아이', 'đứa trẻ'], ['오이', 'dưa chuột']]),
  C('ㅈ', '지읒', 'j', 'ch', 'Đọc “ch” giọng trầm, không bật hơi.', [['자두', 'quả mận'], ['지도', 'bản đồ']]),
  C('ㅎ', '히읗', 'h', 'h', 'Đọc “h”, có hơi.', [['하나', 'một'], ['허리', 'eo, thắt lưng']])
];
var CON3 = [
  C('ㅋ', '키읔', 'k', 'kh’ (bật hơi)', 'ㄱ thêm 1 gạch = bật hơi. Đọc ngang, đẩy hơi mạnh ra (để tờ giấy trước miệng sẽ rung).', [['코', 'mũi'], ['커피', 'cà phê']]),
  C('ㅌ', '티읕', 't', 'th’ (bật hơi)', 'ㄷ thêm 1 gạch = bật hơi mạnh.', [['토끼', 'con thỏ'], ['기타', 'đàn ghi-ta']]),
  C('ㅍ', '피읖', 'p', 'p’ (bật hơi)', 'Bật hơi mạnh từ hai môi.', [['파', 'hành lá'], ['포도', 'quả nho']]),
  C('ㅊ', '치읓', 'ch', 'ch’ (bật hơi)', 'ㅈ thêm 1 gạch = bật hơi mạnh.', [['차', 'trà / xe ô tô'], ['치마', 'váy']])
];
var CON4 = [
  C('ㄲ', '쌍기역', 'kk', 'k (căng)', 'Phụ âm CĂNG: giọng ngang, to, rõ, dứt khoát, KHÔNG ra hơi (cổ họng căng).', [['꼬리', 'cái đuôi'], ['까치', 'chim ác là']]),
  C('ㄸ', '쌍디귿', 'tt', 't (căng)', 'Đọc “t” căng, dứt khoát.', [['따다', 'hái'], ['머리띠', 'băng đô']]),
  C('ㅃ', '쌍비읍', 'pp', 'p (căng)', 'Đọc “p/b” căng, dứt khoát.', [['아빠', 'bố'], ['뿌리', 'rễ cây']]),
  C('ㅆ', '쌍시옷', 'ss', 'x (căng)', 'Đọc “x” căng, mạnh.', [['싸다', 'rẻ'], ['아저씨', 'chú']]),
  C('ㅉ', '쌍지읒', 'jj', 'ch (căng)', 'Đọc “ch” căng, dứt khoát.', [['짜다', 'mặn'], ['찌개', 'canh hầm']])
];
var VOW3 = [
  V('ㅐ', 'ae', 'e', 'ㅏ + ㅣ. Mở miệng hơn ㅔ một chút (ngày nay nghe gần giống ㅔ).', [['개', 'con chó'], ['새', 'con chim']]),
  V('ㅔ', 'e', 'ê', 'ㅓ + ㅣ.', [['게', 'con cua'], ['네', 'vâng']]),
  V('ㅒ', 'yae', 'ye', 'ㅑ + ㅣ.', [['얘기', 'câu chuyện'], ['얘', 'đứa này']]),
  V('ㅖ', 'ye', 'yê', 'ㅕ + ㅣ. Sau phụ âm (trừ ㅇ, ㄹ) thường đọc là “ê”: 시계 → si-gê.', [['예', 'vâng'], ['시계', 'đồng hồ']])
];
var VOW4 = [
  V('ㅘ', 'wa', 'oa', 'ㅗ + ㅏ → đọc lướt “oa”.', [['과자', 'bánh quy'], ['사과', 'quả táo']]),
  V('ㅙ', 'wae', 'ue (oe)', 'ㅗ + ㅐ.', [['왜', 'tại sao'], ['돼지', 'con lợn']]),
  V('ㅚ', 'oe', 'uê', 'ㅗ + ㅣ nhưng đọc “uê”.', [['외국', 'nước ngoài'], ['회사', 'công ty']]),
  V('ㅝ', 'wo', 'uơ', 'ㅜ + ㅓ.', [['뭐', 'cái gì'], ['더워요', 'nóng']]),
  V('ㅞ', 'we', 'uê', 'ㅜ + ㅔ (ㅙ, ㅚ, ㅞ ngày nay nghe gần giống nhau).', [['웨이터', 'bồi bàn'], ['궤도', 'quỹ đạo']]),
  V('ㅟ', 'wi', 'uy', 'ㅜ + ㅣ.', [['귀', 'cái tai'], ['위', 'phía trên']]),
  V('ㅢ', 'ui', 'ưi', 'ㅡ + ㅣ. 4 cách đọc: đứng đầu → “ưi” (의사); sau phụ âm khác ㅇ → “i” (희망 → hi); ở vị trí thứ 2 trở đi → “i” (편의점 → 펴니점); 의 = “của” → “ê” (저의 → chơ-ê).', [['의사', 'bác sĩ'], ['의자', 'cái ghế']])
];
/* ---- Âm tiết / patchim / quy tắc ---- */
function P(w, p, vi, rule, x) { return { c: w, w: w, p: p, vi: vi, tip: rule, s: w, x: x || [] }; }
var SYL = [
  { c: '가', r: 'ga', vi: 'Loại 1 – phụ âm + nguyên âm DỌC (ㅏㅑㅓㅕㅣㅐㅔ…): nguyên âm đứng BÊN PHẢI phụ âm.', tip: 'ㄱ + ㅏ = 가 · ㄴ + ㅓ = 너 · ㅂ + ㅣ = 비', s: '가', ex: [['너', 'bạn'], ['비', 'mưa']] },
  { c: '고', r: 'go', vi: 'Loại 1 – phụ âm + nguyên âm NGANG (ㅗㅛㅜㅠㅡ): nguyên âm đứng BÊN DƯỚI phụ âm.', tip: 'ㄷ + ㅗ = 도 · ㄹ + ㅜ = 루 · ㅁ + ㅡ = 므', s: '고', ex: [['도', 'độ'], ['루', 'ru']] },
  { c: '과', r: 'gwa', vi: 'Loại 1 – phụ âm + nguyên âm GHÉP (ㅘㅙㅚㅝㅞㅟㅢ): phụ âm ở góc trên-trái, nguyên âm bao quanh.', tip: 'ㄱ + ㅘ = 과 · ㄱ + ㅟ = 귀', s: '과', ex: [['귀', 'tai'], ['뭐', 'cái gì']] },
  { c: '만', r: 'man', vi: 'Loại 2 – phụ âm đầu + nguyên âm + PHỤ ÂM DƯỚI (patchim): patchim luôn nằm DƯỚI CÙNG.', tip: 'ㅁ + ㅏ + ㄴ = 만 · ㄱ + ㅜ + ㄱ = 국 · ㅂ + ㅓ + ㄹ = 벌', s: '만', ex: [['국', 'canh, quốc'], ['벌', 'con ong']] },
  { c: '아', r: 'a', vi: 'Chữ bắt đầu bằng nguyên âm: luôn viết thêm ㅇ (âm câm) vào vị trí phụ âm đầu.', tip: 'ㅇ + ㅏ = 아 · ㅇ + ㅗ = 오 · ㅇ + ㅢ = 의', s: '아', ex: [['오', 'năm (số 5)'], ['의', 'của']] }
];
var PC1 = [
  P('책', '[책] chaek', 'quyển sách', 'Nhóm [k]: ㄱ, ㅋ, ㄲ ở cuối đều đọc “k” (bật nhẹ, không nhả hơi).', ['[채]', '[챈]', '[챙]']),
  P('부엌', '[부억] bu-eok', 'nhà bếp', 'ㅋ làm patchim → đọc [k] như ㄱ.', ['[부어크]', '[부엉]', '[부언]']),
  P('밖', '[박] bak', 'bên ngoài', 'ㄲ làm patchim → đọc [k].', ['[바끄]', '[반]', '[방]']),
  P('산', '[산] san', 'núi', 'Nhóm [n]: patchim ㄴ đọc “n”.', ['[상]', '[삼]', '[삭]']),
  P('옷', '[옫] ot', 'quần áo', 'Nhóm [t]: ㄷ ㅌ ㅅ ㅆ ㅈ ㅊ ㅎ ở cuối đều đọc “t”.', ['[오스]', '[온]', '[옹]']),
  P('꽃', '[꼳] kkot', 'bông hoa', 'ㅊ làm patchim → [t].', ['[꼬츠]', '[꼰]', '[꼭]']),
  P('낮', '[낟] nat', 'ban ngày', 'ㅈ làm patchim → [t].', ['[나즈]', '[난]', '[남]']),
  P('밭', '[받] bat', 'ruộng, vườn', 'ㅌ làm patchim → [t].', ['[바트]', '[밥]', '[반]']),
  P('물', '[물] mul', 'nước', 'Nhóm [l]: patchim ㄹ đọc “l” (uốn lưỡi lên vòm).', ['[무르]', '[문]', '[뭄]']),
  P('밤', '[밤] bam', 'ban đêm', 'Nhóm [m]: ㅁ đọc “m”, ngậm môi.', ['[반]', '[방]', '[밥]']),
  P('밥', '[밥] bap', 'cơm', 'Nhóm [p]: ㅂ, ㅍ ở cuối đọc “p”, ngậm môi.', ['[밤]', '[바브]', '[받]']),
  P('앞', '[압] ap', 'phía trước', 'ㅍ làm patchim → [p].', ['[아프]', '[안]', '[암]']),
  P('방', '[방] bang', 'căn phòng', 'Nhóm [ng]: ㅇ ở cuối đọc “ng”.', ['[반]', '[밤]', '[바]'])
];
var PC2 = [
  P('넋', '[넉] neok', 'hồn, linh hồn', 'ㄳ → đọc phụ âm bên TRÁI ㄱ [k].', ['[넛]', '[너스]', '[넌]']),
  P('앉다', '[안따] an-tta', 'ngồi', 'ㄵ → đọc ㄴ (bên trái); phụ âm sau bị căng hóa.', ['[아다]', '[앚다]', '[알다]']),
  P('많다', '[만타] man-tha', 'nhiều', 'ㄶ → đọc ㄴ; ㅎ + ㄷ → ㅌ (bật hơi).', ['[만다]', '[마나]', '[많따]']),
  P('닭', '[닥] dak', 'con gà', 'ㄺ → thường đọc ㄱ (bên PHẢI) [k].', ['[달]', '[다크]', '[단]']),
  P('읽다', '[익따] ik-tta', 'đọc', 'ㄺ → đọc ㄱ [k]; ㄷ sau đó căng → ㄸ.', ['[일다]', '[이다]', '[읽다]']),
  P('젊다', '[점따] jeom-tta', 'trẻ', 'ㄻ → đọc ㅁ (bên PHẢI).', ['[절다]', '[저다]', '[젊따]']),
  P('삶', '[삼] sam', 'cuộc sống', 'ㄻ → đọc ㅁ [m].', ['[살]', '[사]', '[산]']),
  P('넓다', '[널따] neol-tta', 'rộng', 'ㄼ → thường đọc ㄹ (bên trái).', ['[넙다]', '[너다]', '[넓따]']),
  P('여덟', '[여덜] yeo-deol', 'số 8', 'ㄼ → đọc ㄹ [l].', ['[여덥]', '[여더]', '[여던]']),
  P('밟다', '[밥따] bap-tta', 'giẫm', 'Ngoại lệ: 밟다 đọc ㅂ [p].', ['[발다]', '[바다]', '[발따]']),
  P('핥다', '[할따] hal-tta', 'liếm', 'ㄾ → đọc ㄹ.', ['[핟다]', '[하다]', '[할타]']),
  P('읊다', '[읍따] eup-tta', 'ngâm (thơ)', 'ㄿ → đọc ㅍ → [p].', ['[을다]', '[으다]', '[을따]']),
  P('싫다', '[실타] sil-tha', 'ghét', 'ㅀ → đọc ㄹ; ㅎ + ㄷ → ㅌ.', ['[실다]', '[시다]', '[싣따]']),
  P('값', '[갑] gap', 'giá cả', 'ㅄ → đọc ㅂ [p].', ['[갓]', '[가]', '[감]']),
  P('없다', '[업따] eop-tta', 'không có', 'ㅄ → đọc ㅂ; ㄷ căng → ㄸ.', ['[얻다]', '[어다]', '[엇다]'])
];
var RU1 = [
  P('음악', '[으막] eu-mak', 'âm nhạc', 'NỐI ÂM: patchim + âm tiết bắt đầu bằng ㅇ → patchim chuyển sang đọc ở âm tiết sau.', ['[음악]', '[음막]', '[으낙]']),
  P('한국어', '[한구거] han-gu-geo', 'tiếng Hàn', 'Nối âm: ㄱ + 어 → 거.', ['[한국어]', '[항구거]', '[한구어]']),
  P('옷이', '[오시] o-si', 'áo (chủ ngữ)', 'Nối âm: ㅅ + 이 → 시.', ['[옫이]', '[오디]', '[옷시]']),
  P('읽어요', '[일거요] il-geo-yo', '(tôi) đọc', 'Patchim kép + nguyên âm: phụ âm bên phải nối sang.', ['[익어요]', '[이거요]', '[읽어요]']),
  P('앉아요', '[안자요] an-ja-yo', '(mời) ngồi', 'Patchim kép ㄵ: ㅈ nối sang âm tiết sau.', ['[아나요]', '[안아요]', '[앚아요]']),
  P('좋아요', '[조아요] jo-a-yo', 'tốt, thích', 'ㅎ + nguyên âm → ㅎ bị LƯỢC (câm).', ['[조하요]', '[좋아요]', '[조타요]']),
  P('많이', '[마니] ma-ni', 'nhiều', 'ㄶ + nguyên âm: ㅎ câm, ㄴ nối sang.', ['[만히]', '[만이]', '[만티]']),
  P('축하해요', '[추카해요] chu-kha-hae-yo', 'chúc mừng', 'BẬT HƠI HÓA: ㄱ + ㅎ → ㅋ.', ['[축하해요]', '[추가해요]', '[축카해요]']),
  P('좋다', '[조타] jo-tha', 'tốt', 'Bật hơi hóa: ㅎ + ㄷ → ㅌ.', ['[좋다]', '[조다]', '[졷따]']),
  P('입학', '[이팍] i-phak', 'nhập học', 'Bật hơi hóa: ㅂ + ㅎ → ㅍ.', ['[입학]', '[이박]', '[임학]']),
  P('빨리', '[빨리] ppal-li', 'nhanh', 'ㄹ + ㄹ → đọc “L” và nối sang nguyên âm sau (pali).', ['[빠리]', '[빨이]', '[빤리]']),
  P('기차', '[긷차] git-cha', 'tàu hỏa', 'Âm tiết trước kết thúc bằng nguyên âm + âm sau bật hơi/căng → kéo âm xuống (như có patchim).', ['[기자]', '[긴차]', '[깇차]'])
];
var RU2 = [
  P('감사합니다', '[감사함니다] gam-sa-ham-ni-da', 'cảm ơn', 'MŨI HÓA: ㅂ + ㄴ/ㅁ → ㅁ.', ['[감사합니다]', '[감사한니다]', '[감사하니다]']),
  P('한국말', '[한궁말] han-gung-mal', 'tiếng Hàn (nói)', 'Mũi hóa: ㄱ + ㅁ/ㄴ → ㅇ.', ['[한국말]', '[한군말]', '[한구말]']),
  P('먹는다', '[멍는다] meong-neun-da', 'ăn', 'Mũi hóa: ㄱ + ㄴ → ㅇ.', ['[먹는다]', '[머는다]', '[먼는다]']),
  P('거짓말', '[거진말] geo-jin-mal', 'lời nói dối', 'Mũi hóa: [t] + ㅁ → ㄴ.', ['[거짓말]', '[거지말]', '[거짐말]']),
  P('신라', '[실라] sil-la', 'Silla (triều đại)', 'LỎNG HÓA (ㄹ hóa): ㄴ + ㄹ → ㄹㄹ.', ['[신나]', '[신라]', '[시라]']),
  P('연락', '[열락] yeol-lak', 'liên lạc', 'Lỏng hóa: ㄴ + ㄹ → ㄹㄹ.', ['[연낙]', '[연락]', '[여락]']),
  P('설날', '[설랄] seol-lal', 'Tết âm lịch', 'Lỏng hóa: ㄹ + ㄴ → ㄹㄹ.', ['[선날]', '[설날]', '[서날]']),
  P('학교', '[학꾜] hak-kkyo', 'trường học', 'CĂNG HÓA: sau [k] [t] [p], ㄱㄷㅂㅅㅈ → ㄲㄸㅃㅆㅉ.', ['[학교]', '[하교]', '[항교]']),
  P('식당', '[식땅] sik-ttang', 'nhà ăn', 'Căng hóa: ㄱ + ㄷ → ㄸ.', ['[식당]', '[시당]', '[싱당]']),
  P('잡지', '[잡찌] jap-jji', 'tạp chí', 'Căng hóa: ㅂ + ㅈ → ㅉ.', ['[잡지]', '[자지]', '[잠지]']),
  P('같이', '[가치] ga-chi', 'cùng nhau', 'VÒM HÓA: ㅌ + 이 → 치.', ['[가티]', '[같이]', '[가시]']),
  P('굳이', '[구지] gu-ji', 'nhất thiết', 'Vòm hóa: ㄷ + 이 → 지.', ['[구디]', '[굳이]', '[구시]']),
  P('편의점', '[펴니점] pyeo-ni-jeom', 'cửa hàng tiện lợi', '의 ở vị trí thứ 2 trở đi → đọc “i”.', ['[편의점]', '[펴늬점]', '[편이점]']),
  P('저의 집', '[저에 집] jeo-e jip', 'nhà của tôi', '의 mang nghĩa “của” → đọc “ê”.', ['[저의 집]', '[저이 집]', '[저으 집]'])
];
var ALLV = VOW1.concat(VOW2, VOW3, VOW4), ALLC = CON1.concat(CON2, CON3, CON4);
var LES = [
  { id: 'H1', t: 'Nguyên âm cơ bản (1)', d: 'ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ', type: 'v', it: VOW1, intro: '📜 Chữ Hangeul do <b>vua Sejong</b> cùng Tập Hiền Điện sáng tạo (1443, ban bố 1446).<br>Tiếng Hàn có <b>21 nguyên âm</b> (10 cơ bản + 11 nguyên âm đôi/ghép) và <b>19 phụ âm</b> (9 thường + 5 bật hơi + 5 căng).<br><br>Nguyên âm được tạo từ 3 nét: <b>• (trời) – ㅡ (đất) – ㅣ (người)</b>. Khi viết một mình, nguyên âm luôn đi với <b>ㅇ câm</b>: ㅏ → <b class="ko">아</b>.<br><br>✍️ Thứ tự viết: <b>trái → phải, trên → dưới</b>.' },
  { id: 'H2', t: 'Nguyên âm cơ bản (2) – có “y”', d: 'ㅑ ㅕ ㅛ ㅠ', type: 'v', it: VOW2, intro: 'Thêm <b>1 gạch</b> vào ㅏ ㅓ ㅗ ㅜ → thêm âm <b>“y”</b> phía trước: ㅏ→ㅑ (ya), ㅓ→ㅕ (yo), ㅗ→ㅛ (yô), ㅜ→ㅠ (yu).' },
  { id: 'H3', t: 'Phụ âm thường (1)', d: 'ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ', type: 'c', it: CON1, intro: '💡 Hình dáng phụ âm mô phỏng <b>vị trí lưỡi, răng, môi, họng</b> khi phát âm (ㄱ: lưỡi chạm vòm mềm, ㄴ: lưỡi chạm lợi trên, ㅁ: hình miệng, ㅅ: hình răng, ㅇ: hình họng).<br><b>Phụ âm thường</b>: đọc giọng trầm (hơi giống dấu huyền), <b>không ra hơi</b>.<br>• ㄱ đầu = “kh”, cuối = “k” · ㄷ đầu = “th”, cuối = “t” · ㄹ đầu = “r”, cuối = “l”.<br>Ghép: phụ âm thay vào vị trí ㅇ câm: 아 → <b class="ko">가 나 다 라 마 바 사</b>.' },
  { id: 'H4', t: 'Phụ âm thường (2) – ㅇ ㅈ ㅎ', d: 'ㅇ ㅈ ㅎ', type: 'c', it: CON2, intro: '<b>ㅇ</b> đứng đầu là <b>âm câm</b> (아 = a), đứng cuối đọc <b>“ng”</b> (강 = kang).<br>ㅈ đọc “ch” trầm, ㅎ đọc “h”.' },
  { id: 'H5', t: 'Phụ âm bật hơi', d: 'ㅋ ㅌ ㅍ ㅊ (ㅎ)', type: 'c', it: CON3, pairs: 1, intro: '<b>Phụ âm bật hơi</b>: đọc ngang và <b>ra hơi mạnh</b> (để tờ giấy trước miệng sẽ rung).<br>ㄱ→ㅋ · ㄷ→ㅌ · ㅂ→ㅍ · ㅈ→ㅊ (thêm 1 nét = thêm hơi).' },
  { id: 'H6', t: 'Phụ âm căng (phụ âm đôi)', d: 'ㄲ ㄸ ㅃ ㅆ ㅉ', type: 'c', it: CON4, pairs: 1, intro: '<b>Phụ âm căng</b>: viết đôi phụ âm thường. Đọc giọng <b>ngang, to, rõ, dứt khoát</b>, không ra hơi.<br>🎯 Phân biệt 3 cấp: <b class="ko">가 – 카 – 까</b> · <b class="ko">다 – 타 – 따</b> · <b class="ko">바 – 파 – 빠</b> · <b class="ko">자 – 차 – 짜</b> · <b class="ko">사 – 싸</b>.' },
  { id: 'H7', t: 'Nguyên âm đôi (1)', d: 'ㅐ ㅔ ㅒ ㅖ', type: 'v', it: VOW3, intro: 'Nguyên âm + ㅣ: ㅏ+ㅣ = ㅐ (e) · ㅓ+ㅣ = ㅔ (ê) · ㅑ+ㅣ = ㅒ (ye) · ㅕ+ㅣ = ㅖ (yê).' },
  { id: 'H8', t: 'Nguyên âm đôi (2) – ghép', d: 'ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ', type: 'v', it: VOW4, intro: 'Ghép 2 nguyên âm, đọc lướt nhanh thành 1 âm: ㅗ+ㅏ = ㅘ (oa) · ㅗ+ㅐ = ㅙ (ue) · ㅗ+ㅣ = ㅚ (uê) · ㅜ+ㅓ = ㅝ (uơ) · ㅜ+ㅔ = ㅞ (uê) · ㅜ+ㅣ = ㅟ (uy) · ㅡ+ㅣ = ㅢ (ưi).' },
  { id: 'H9', t: 'Ghép chữ (âm tiết)', d: 'Loại 1 & 2 – vị trí các chữ cái', type: 'sy', it: SYL, intro: 'Một chữ (âm tiết) có ít nhất <b>1 phụ âm + 1 nguyên âm</b>.<br>• <b>Loại 1</b>: Phụ âm + Nguyên âm (가, 고, 과).<br>• <b>Loại 2</b>: Phụ âm đầu + Nguyên âm + <b>Phụ âm dưới (patchim)</b> (만, 국).<br>Nguyên âm dọc → đặt bên phải; nguyên âm ngang → đặt bên dưới; patchim luôn ở dưới cùng.' },
  { id: 'H10', t: 'Phụ âm dưới (patchim) – 7 âm đại diện', d: '[k] [n] [t] [l] [m] [p] [ng]', type: 'pc', it: PC1, intro: 'Mọi patchim chỉ đọc theo <b>7 âm</b>:<br>• [k] ← ㄱ ㅋ ㄲ · [n] ← ㄴ · [t] ← ㄷ ㅌ ㅅ ㅆ ㅈ ㅊ ㅎ · [l] ← ㄹ · [m] ← ㅁ · [p] ← ㅂ ㅍ · [ng] ← ㅇ.<br>Âm cuối đọc <b>ngắn, không nhả hơi</b>.' },
  { id: 'H11', t: 'Patchim kép (phụ âm dưới kép)', d: 'ㄳ ㄵ ㄶ ㄺ ㄻ ㄼ ㄾ ㄿ ㅀ ㅄ', type: 'pc', it: PC2, intro: 'Patchim kép chỉ đọc <b>1 phụ âm</b>:<br>• Đọc phụ âm <b>bên trái</b>: ㄳ ㄵ ㄶ ㄼ ㄽ ㄾ ㅀ ㅄ (앉 → 안, 많 → 만, 넓 → 널, 값 → 갑).<br>• Đọc phụ âm <b>bên phải</b>: ㄺ ㄻ ㄿ (읽 → 익, 젊 → 점, 읊 → 읍).<br>• Nếu sau đó là nguyên âm → phụ âm bên phải <b>nối sang</b> (읽어요 → 일거요).' },
  { id: 'H12', t: 'Quy tắc phát âm (1)', d: 'Nối âm · lược ㅎ · bật hơi hóa · ㄹㄹ', type: 'rule', it: RU1, intro: '• <b>Nối âm</b>: patchim + ㅇ → patchim chuyển sang (음악 → 으막).<br>• <b>Lược ㅎ</b>: ㅎ + nguyên âm → câm (좋아요 → 조아요).<br>• <b>Bật hơi hóa</b>: ㄱㄷㅂㅈ + ㅎ (hoặc ㅎ + ㄱㄷㅈ) → ㅋㅌㅍㅊ (축하 → 추카).<br>• <b>ㄹ + ㄹ</b> → “L” nối sang (빨리 → pali).' },
  { id: 'H13', t: 'Quy tắc phát âm (2)', d: 'Mũi hóa · ㄹ hóa · căng hóa · vòm hóa · 의', type: 'rule', it: RU2, intro: '• <b>Mũi hóa</b>: [k]+ㄴ/ㅁ → ㅇ · [t]+ㄴ/ㅁ → ㄴ · [p]+ㄴ/ㅁ → ㅁ (합니다 → 함니다).<br>• <b>ㄹ hóa</b>: ㄴ + ㄹ / ㄹ + ㄴ → ㄹㄹ (신라 → 실라).<br>• <b>Căng hóa</b>: sau [k][t][p] → ㄲㄸㅃㅆㅉ (학교 → 학꾜).<br>• <b>Vòm hóa</b>: ㄷ/ㅌ + 이 → 지/치 (같이 → 가치).<br>• <b>의</b>: đầu từ “ưi” · vị trí sau “i” · nghĩa “của” → “ê”.' },
  { id: 'H14', t: '🏁 Kiểm tra tổng hợp bảng chữ cái', d: '40 nguyên âm + phụ âm + ghép chữ', type: 'all', it: ALLV.concat(ALLC), intro: 'Bài kiểm tra tổng hợp: nhận diện chữ cái, nghe phân biệt, ghép chữ và đọc từ. Đạt <b>≥ 80%</b> là em đã nắm chắc nền tảng – sẵn sàng sang <b>Lộ trình TOPIK</b>!' }
];
window.HG_LES = LES;
function known(n) { // phụ âm & nguyên âm đã học đến bài n (chỉ số)
  var c = {}, v = {}; LES.slice(0, n + 1).forEach(function (L) { if (L.type === 'v') L.it.forEach(function (x) { v[x.c] = 1; }); if (L.type === 'c') L.it.forEach(function (x) { c[x.c] = 1; }); });
  c['ㅇ'] = 1; if (n >= 8) { ALLV.forEach(function (x) { v[x.c] = 1; }); ALLC.forEach(function (x) { c[x.c] = 1; }); }
  return { c: Object.keys(c), v: Object.keys(v) };
}
function wordsFor(n) {
  var K = known(n), out = [], seen = {};
  (window.KV || []).forEach(function (w) {
    var t = String(w.w).replace(/\d+$/, ''); if (seen[t] || t.length > 3 || !w.r) return;
    var ok = t.split('').every(function (ch) { var d = dcp(ch); return d && K.c.indexOf(d[0]) > -1 && K.v.indexOf(d[1]) > -1 && (n >= 9 || !d[2]); });
    if (ok) { seen[t] = 1; out.push({ i: 'w' + w.i, c: t, w: t, r: w.r, vi: w.vi }); }
  });
  return out;
}

/* ---- giao diện tab ---- */
function hrec(id) { S.data.hg = S.data.hg || {}; return S.data.hg[id]; }
window.tabHangul = function (root) {
  var done = LES.filter(function (L) { var r = hrec(L.id); return r && r.best >= 80; }).length;
  var h = '<div class="card"><h2>🔤 Bảng chữ cái Hangeul – nền tảng</h2><p class="muted small">Học kĩ từng nhóm: nguyên âm cơ bản → phụ âm thường → bật hơi → căng → nguyên âm đôi → ghép chữ → patchim → quy tắc phát âm. Mỗi bài: thẻ học có phát âm · nhìn chữ chọn cách đọc · nghe chọn chữ · phân biệt âm gần giống · ghép chữ · tập viết · đọc từ.</p>' +
    '<div class="row"><button class="btn pri" id="hgW">✍️ Luyện viết tay theo nhóm</button><button class="btn" id="hgTab">📋 Bảng chữ cái đầy đủ (chạm để nghe)</button><button class="btn" id="hgGrid">🧩 Bảng ghép phụ âm × nguyên âm</button></div>' +
    '<p class="small" style="margin-top:10px">Đã đạt ≥80%: <b>' + done + '/' + LES.length + '</b> bài</p><div class="hgg">';
  LES.forEach(function (L, k) { var r = hrec(L.id);
    h += '<button class="hgl' + (r && r.best >= 80 ? ' done' : '') + '" data-h="' + k + '"><span class="small muted">Bài ' + (k + 1) + '</span><b>' + esc(L.t) + '</b><span class="small ko" style="opacity:.8">' + esc(L.d) + '</span><span class="small">' + (r ? (r.best >= 80 ? '✅ ' : '🔁 ') + r.best + '%' : '▶ Chưa học') + '</span></button>'; });
  root.innerHTML = h + '</div></div>';
  $$('[data-h]', root).forEach(function (b) { b.onclick = function () { startHangul(+b.dataset.h); }; });
  $('#hgTab').onclick = showTable; $('#hgGrid').onclick = showGrid; $('#hgW').onclick = showWrite;
};
var WG = [
  ['6 nguyên âm đơn', VOW1.map(function (x) { return x.c; })], ['Nguyên âm + ㅇ câm: 아 어 오 우 으 이', VOW1.map(function (x) { return x.s; })],
  ['4 nguyên âm “y”: ㅑ ㅕ ㅛ ㅠ', VOW2.map(function (x) { return x.c; }).concat(VOW2.map(function (x) { return x.s; }))],
  ['Phụ âm thường', CON1.concat(CON2).map(function (x) { return x.c; })], ['Phụ âm bật hơi', CON3.map(function (x) { return x.c; })], ['Phụ âm căng', CON4.map(function (x) { return x.c; })],
  ['11 nguyên âm đôi', VOW3.concat(VOW4).map(function (x) { return x.c; })], ['Nguyên âm đôi + ㅇ: 애 에 얘 예 와 워 왜 웨 외 위 의', VOW3.concat(VOW4).map(function (x) { return x.s; })]
];
CON1.concat(CON2, CON3, CON4).forEach(function (x) { if (x.c !== 'ㅇ') WG.push(['Hàng ' + x.c + ' × ㅏㅓㅗㅜㅡㅣ', ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ'].map(function (v) { return comp(x.c, v); })]); });
WG.push(['Chữ có patchim: 만 국 벌 출 렌 뽑 병 원', ['만', '국', '벌', '출', '렌', '뽑', '병', '원']], ['Patchim kép: 읽 젊 많 앉 닭 값', ['읽', '젊', '많', '앉', '닭', '값']]);
function showWrite() {
  var h = '<div class="card"><button class="btn ghost" id="bk">← Quay lại</button><h2>✍️ Luyện viết tay Hangeul</h2><p class="small muted">Như phiếu luyện viết trên lớp: mỗi chữ <b>tô theo chữ mờ</b> rồi <b>tự viết lại không nhìn mẫu</b>, hệ thống chấm độ giống. Viết đúng thứ tự: <b>trái → phải, trên → dưới</b>. Viết bằng ngón tay hoặc bút cảm ứng.</p><div class="hgg">';
  WG.forEach(function (g, k) { var r = (S.data.hgw || {})[k]; h += '<button class="hgl' + (r && r >= 80 ? ' done' : '') + '" data-w="' + k + '"><b class="small">' + esc(g[0]) + '</b><span class="ko" style="font-size:18px">' + g[1].slice(0, 8).join(' ') + '</span><span class="small">' + (r ? '✅ ' + r + '%' : '▶ Viết') + '</span></button>'; });
  app.innerHTML = h + '</div></div>'; window.scrollTo(0, 0); $('#bk').onclick = renderHome;
  $$('[data-w]').forEach(function (b) { b.onclick = function () { var k = +b.dataset.w, g = WG[k];
    SES = { u: null, hg: { id: 'W' + k, t: 'Luyện viết: ' + g[0], it: [] }, hk: -1, hw: k, title: '✍️ Luyện viết · ' + g[0], ws: [], steps: [{ k: 'hwg', n: 'Tô theo mẫu → tự viết lại' }], si: 0, scores: {}, wrong: [], first: {}, t0: Date.now() };
    SES.hwItems = g[1].map(function (c) { var d = dcp(c); return { w: c, vi: d ? 'Chữ ' + rom(c) : 'Chữ cái ' + c }; }); runStep(); }; });
}
window.showWrite = showWrite;
function showTable() {
  function blk(title, arr, isC) { return '<h3>' + title + '</h3><div class="opts" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">' + arr.map(function (x) { return '<button class="opt" data-say="' + x.s + '" style="flex-direction:column;align-items:flex-start"><span class="ko" style="font-size:30px;font-weight:900">' + x.c + '</span><span class="small">' + (isC ? x.n + ' · ' : '') + esc(x.vi) + ' <span class="muted">[' + x.r + ']</span></span></button>'; }).join('') + '</div>'; }
  app.innerHTML = '<div class="card"><button class="btn ghost" id="bk">← Quay lại</button><h2>📋 Bảng chữ cái tiếng Hàn</h2><p class="small muted">21 nguyên âm (10 cơ bản + 11 đôi) · 19 phụ âm (9 thường + 5 bật hơi + 5 căng). Chạm vào chữ để nghe (nguyên âm đọc với ㅇ câm, phụ âm đọc với ㅏ).</p>' +
    blk('10 nguyên âm cơ bản', VOW1.concat(VOW2)) + blk('11 nguyên âm đôi', VOW3.concat(VOW4)) + blk('Phụ âm thường', CON1.concat(CON2), 1) + blk('Phụ âm bật hơi', CON3, 1) + blk('Phụ âm căng', CON4, 1) + '</div>';
  bindSpk(app); $('#bk').onclick = renderHome; window.scrollTo(0, 0);
}
function showGrid() {
  var vs = VOW1.concat(VOW2).map(function (x) { return x.c; }), cs = CON1.concat(CON2, CON3, CON4).map(function (x) { return x.c; });
  var h = '<div class="card"><button class="btn ghost" id="bk">← Quay lại</button><h2>🧩 Bảng ghép phụ âm × nguyên âm</h2><p class="small muted">Chạm ô để nghe. Bấm <b>“Che chữ”</b> rồi tự đọc từng ô, chạm để kiểm tra.</p><button class="btn" id="hide">🙈 Che chữ / hiện chữ</button><div style="overflow:auto;margin-top:10px"><table class="ko" id="gt" style="border-collapse:collapse;text-align:center;font-size:20px"><tr><th></th>' + vs.map(function (v) { return '<th style="padding:6px 8px;color:var(--red)">' + v + '</th>'; }).join('') + '</tr>';
  cs.forEach(function (c) { h += '<tr><th style="padding:6px 8px;color:var(--blue)">' + c + '</th>' + vs.map(function (v) { var s = comp(c, v); return '<td data-say="' + s + '" style="border:1px solid var(--line);padding:6px 8px;cursor:pointer;min-width:42px"><span class="gc">' + s + '</span><div style="font-size:11px;color:#888" class="gc">' + rom(s) + '</div></td>'; }).join('') + '</tr>'; });
  app.innerHTML = h + '</table></div></div>';
  bindSpk(app); $('#bk').onclick = renderHome; var hid = false;
  $('#hide').onclick = function () { hid = !hid; $$('.gc').forEach(function (x) { x.style.visibility = hid ? 'hidden' : ''; }); };
  $$('#gt td').forEach(function (td) { td.addEventListener('click', function () { $$('.gc', td).forEach(function (x) { x.style.visibility = ''; }); }); });
  window.scrollTo(0, 0);
}

/* ---- phiên học ---- */
function startHangul(k) {
  var L = LES[k], st = [{ k: 'hlearn', n: 'Thẻ học & phát âm' }];
  if (L.type === 'v' || L.type === 'c') {
    st.push({ k: 'hsee', n: 'Nhìn chữ – chọn cách đọc' }, { k: 'hhear', n: 'Nghe – chọn chữ' });
    if (L.pairs) st.push({ k: 'hpair', n: 'Phân biệt thường – bật hơi – căng' });
    if (L.type === 'c' || k >= 6) st.push({ k: 'hbuild', n: 'Ghép chữ theo âm nghe được' });
    st.push({ k: 'hwrite', n: '✍️ Viết tay từng chữ cái (tô → tự viết)' }, { k: 'hwrite2', n: '✍️ Viết tay chữ ghép' });
    if (wordsFor(k).length >= 6) st.push({ k: 'hread', n: 'Đọc từ có chữ đã học' }, { k: 'hwrite3', n: '✍️ Nghe – viết từ' });
  } else if (L.type === 'sy') st.push({ k: 'hbuild', n: 'Ghép chữ loại 1' }, { k: 'hwrite2', n: '✍️ Viết tay chữ loại 1' }, { k: 'hbuild2', n: 'Ghép chữ loại 2 (có patchim)' }, { k: 'hwrite2b', n: '✍️ Viết tay chữ có patchim' }, { k: 'hread', n: 'Đọc từ' }, { k: 'hwrite3', n: '✍️ Nghe – viết từ' });
  else if (L.type === 'pc' || L.type === 'rule') st.push({ k: 'hpron', n: 'Chọn cách đọc đúng' }, { k: 'hlisten', n: 'Nghe – chọn từ' }, { k: 'hwritew', n: '✍️ Viết tay các từ' }, { k: 'hpron', n: 'Ôn lại cách đọc' });
  else st = [{ k: 'hsee', n: 'Nhận diện chữ cái' }, { k: 'hhear', n: 'Nghe – chọn chữ' }, { k: 'hpair', n: 'Phân biệt âm gần giống' }, { k: 'hbuild2', n: 'Ghép chữ' }, { k: 'hwritex', n: '✍️ Viết tay chữ cái (ngẫu nhiên)' }, { k: 'hread', n: 'Đọc từ' }, { k: 'hwrite3', n: '✍️ Nghe – viết từ' }];
  SES = { u: null, hg: L, hk: k, title: 'Bảng chữ cái · Bài ' + (k + 1) + ': ' + L.t, ws: L.it.map(function (x, j) { return { i: 'h' + k + '_' + j, w: x.c, vi: (x.n && x.n !== x.c ? x.n + ' – ' : '') + (x.p || x.vi), r: x.r }; }), steps: st, si: 0, scores: {}, wrong: [], first: {}, t0: Date.now() };
  runStep();
}
window.startHangul = startHangul;
function opts4(right, pool, key) { var o = [right], seen = {}; seen[right[key]] = 1; shuffle(pool).forEach(function (x) { if (o.length < 4 && !seen[x[key]]) { seen[x[key]] = 1; o.push(x); } }); return shuffle(o); }
function mark(item, ok) { var d = day(); d.q++; if (ok) { d.ok++; addXP(3); } else { var t = item.c + ' – ' + (item.p || item.vi); if (SES.wrong.indexOf(t) < 0) SES.wrong.push(t); } }
function quizLoop(list, render) { var qi = 0, ok = 0; (function draw() { if (qi >= list.length) return nextStep(Math.round(ok / Math.max(1, list.length) * 100)); render(list[qi], qi, list.length, function (good) { if (good) ok++; }, function () { qi++; draw(); }); })(); }
function mcScreen(head, opts, isRight, lbl, fbHtml, it, onAns, next, auto) {
  app.innerHTML = '<div class="card">' + sesHead() + '<div class="q">' + head + '</div><div class="opts">' + opts.map(function (o, k) { return '<button class="opt" data-k="' + k + '"><span class="k">' + 'ABCD'[k] + '</span>' + lbl(o) + '</button>'; }).join('') + '</div><div class="fb" id="fb"></div><button class="btn pri big" id="nx" style="margin-top:12px;display:none">Tiếp tục</button></div>';
  bindQuit(); bindSpk(app); if (auto) setTimeout(auto, 300);
  $$('.opt').forEach(function (b) { b.onclick = function () {
    var o = opts[+b.dataset.k], good = isRight(o); onAns(good); mark(it, good);
    $$('.opt').forEach(function (x) { x.disabled = true; if (isRight(opts[+x.dataset.k])) x.classList.add('ok'); }); if (!good) b.classList.add('bad');
    var fb = $('#fb'); fb.className = 'fb ' + (good ? 'ok' : 'bad'); fb.innerHTML = (good ? '✅ Chính xác! ' : '❌ Chưa đúng. ') + fbHtml; bindSpk(fb);
    $('#nx').style.display = 'block'; $('#nx').onclick = next;
  }; });
}
function itemInfo(x) { return '<b class="ko">' + esc(x.c) + '</b> ' + (x.n && x.n !== x.c ? '(' + esc(x.n) + ') ' : '') + '= ' + esc(x.p || x.vi) + (x.r ? ' [' + esc(x.r) + ']' : '') + ' <button class="spk sm" data-say="' + esc(x.s) + '">🔊</button>'; }
function rep(a, n) { var o = []; while (o.length < n) o = o.concat(shuffle(a)); return o.slice(0, n); }

function hlearn() {
  var L = SES.hg, i = -1;
  function draw() {
    if (i < 0) {
      app.innerHTML = '<div class="card">' + sesHead() + '<h2>📘 ' + esc(L.t) + '</h2><div class="note" style="text-align:left;font-size:16px;line-height:1.7">' + L.intro + '</div><button class="btn pri big" id="go">Bắt đầu học từng chữ →</button></div>';
      bindQuit(); $('#go').onclick = function () { i = 0; draw(); }; return;
    }
    var x = L.it[i], isW = L.type === 'pc' || L.type === 'rule';
    app.innerHTML = '<div class="card">' + sesHead() + '<div style="text-align:center"><div class="bigko ko" style="font-size:' + (isW ? 64 : 110) + 'px;line-height:1.1">' + esc(x.c) + '</div>' +
      (x.n && x.n !== x.c ? '<div class="small muted">Tên chữ: <b class="ko">' + esc(x.n) + '</b> <button class="spk sm" data-say="' + esc(x.n) + '">🔊</button></div>' : '') +
      '<div style="font-size:22px;margin:8px 0"><b>' + esc(x.p || x.vi) + '</b>' + (x.r && !isW ? ' <span class="muted">· La-tinh: ' + esc(x.r) + '</span>' : '') + '</div>' +
      (isW ? '<div class="muted">Nghĩa: ' + esc(x.vi) + '</div>' : '') + '<div class="note" style="text-align:left">💡 ' + esc(x.tip) + '</div>' +
      '<div class="row" style="justify-content:center;margin:10px 0"><button class="spk" data-say="' + esc(x.s) + '">🔊</button><button class="btn ghost" id="slow">🐢 Nghe chậm</button></div>' +
      (x.ex ? '<div class="row" style="justify-content:center;flex-wrap:wrap">' + x.ex.map(function (e) { return '<button class="btn ghost" data-say="' + esc(e[0]) + '"><span class="ko" style="font-size:20px">' + esc(e[0]) + '</span> <span class="small muted">' + esc(rom(e[0])) + ' · ' + esc(e[1]) + '</span></button>'; }).join('') + '</div>' : '') +
      '</div><div class="row" style="margin-top:12px"><button class="btn ghost" id="pv">‹ Trước</button><span style="flex:1;text-align:center" class="small muted">' + (i + 1) + '/' + L.it.length + ' · đọc to theo 3 lần</span><button class="btn pri" id="nx">' + (i < L.it.length - 1 ? 'Sau ›' : 'Luyện tập →') + '</button></div></div>';
    bindQuit(); bindSpk(app); $('#slow').onclick = function () { speak(x.s, 1); };
    $('#pv').onclick = function () { i--; draw(); };
    $('#nx').onclick = function () { if (i < L.it.length - 1) { i++; draw(); } else nextStep(null); };
    setTimeout(function () { speak(x.s); }, 250);
  }
  draw();
}
function hsee() {
  var L = SES.hg, pool = L.type === 'all' ? L.it : L.it.concat(L.type === 'v' ? ALLV : ALLC), list = rep(L.it, L.type === 'all' ? 16 : Math.max(8, L.it.length * 2));
  quizLoop(list, function (x, qi, n, okf, next) {
    var o = opts4(x, pool.filter(function (y) { return (y.cons || 0) === (x.cons || 0); }), 'vi');
    mcScreen('<div class="bigko ko" style="font-size:96px">' + x.c + '</div><div class="small muted">Chữ cái này đọc là gì? (' + (qi + 1) + '/' + n + ')</div>', o, function (y) { return y.c === x.c; }, function (y) { return esc(y.vi) + ' <small class="muted">[' + esc(y.r) + ']</small>'; }, itemInfo(x), x, okf, next, null);
  });
}
function hhear() {
  var L = SES.hg, pool = L.type === 'all' ? L.it : L.it.concat(L.type === 'v' ? ALLV : ALLC), list = rep(L.it, L.type === 'all' ? 14 : Math.max(8, L.it.length * 2));
  quizLoop(list, function (x, qi, n, okf, next) {
    var o = opts4(x, pool.filter(function (y) { return (y.cons || 0) === (x.cons || 0); }), 's');
    mcScreen('<button class="spk" id="pl" style="width:84px;height:84px;font-size:36px">🔊</button><div class="small muted" style="margin-top:8px">Nghe và chọn chữ đúng · <a href="#" id="sl">nghe chậm</a> (' + (qi + 1) + '/' + n + ')</div>', o, function (y) { return y.c === x.c; }, function (y) { return '<span class="ko" style="font-size:28px">' + y.s + '</span>'; }, itemInfo(x), x, okf, next, function () { speak(x.s); });
    $('#pl').onclick = function () { speak(x.s); }; $('#sl').onclick = function (e) { e.preventDefault(); speak(x.s, 1); };
  });
}
var TRI = [['ㄱ', 'ㅋ', 'ㄲ'], ['ㄷ', 'ㅌ', 'ㄸ'], ['ㅂ', 'ㅍ', 'ㅃ'], ['ㅈ', 'ㅊ', 'ㅉ'], ['ㅅ', 'ㅆ', 'ㅎ']];
function hpair() {
  var vs = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ'], list = [];
  for (var k = 0; k < 12; k++) { var g = TRI[k % TRI.length], c = g[Math.floor(Math.random() * 3)], v = vs[Math.floor(Math.random() * vs.length)]; list.push({ c: comp(c, v), s: comp(c, v), g: g, v: v, vi: '', r: rom(comp(c, v)) }); }
  quizLoop(list, function (x, qi, n, okf, next) {
    var o = x.g.map(function (c) { return { c: comp(c, x.v) }; });
    mcScreen('<button class="spk" id="pl" style="width:84px;height:84px;font-size:36px">🔊</button><div class="small muted" style="margin-top:8px">Âm thường – bật hơi – căng: em nghe thấy chữ nào? · <a href="#" id="sl">nghe chậm</a> (' + (qi + 1) + '/' + n + ')</div>', o, function (y) { return y.c === x.c; }, function (y) { return '<span class="ko" style="font-size:30px">' + y.c + '</span>'; }, '<b class="ko">' + x.c + '</b> [' + x.r + '] <button class="spk sm" data-say="' + x.c + '">🔊</button> · nghe lại cả 3: ' + o.map(function (y) { return '<button class="btn ghost" data-say="' + y.c + '"><span class="ko">' + y.c + '</span></button>'; }).join(' '), { c: x.c, vi: 'phân biệt ' + x.g.join('/') }, okf, next, function () { speak(x.s); });
    $('#pl').onclick = function () { speak(x.s); }; $('#sl').onclick = function (e) { e.preventDefault(); speak(x.s, 1); };
  });
}
function buildStep(withT) {
  var K = known(SES.hg.type === 'all' ? 12 : SES.hk), cs = K.c, vs = K.v, ts = ['', 'ㄱ', 'ㄴ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'], list = [];
  if (SES.hg.type !== 'v' && SES.hg.type !== 'sy' && SES.hg.type !== 'all') cs = shuffle(SES.hg.it.map(function (x) { return x.c; }).concat(cs)).slice(0, 10).concat(SES.hg.it.map(function (x) { return x.c; }));
  cs = cs.filter(function (c, k) { return cs.indexOf(c) === k; });
  for (var k = 0; k < 8; k++) { var c = cs[Math.floor(Math.random() * cs.length)], v = vs[Math.floor(Math.random() * vs.length)], t = withT ? ts[1 + Math.floor(Math.random() * 7)] : ''; list.push({ l: c, v: v, t: t, s: comp(c, v, t) }); }
  var pc = cs.slice().sort(function (a, b) { return CHO.indexOf(a) - CHO.indexOf(b); }), pv = vs.slice().sort(function (a, b) { return JUNG.indexOf(a) - JUNG.indexOf(b); });
  quizLoop(list, function (x, qi, n, okf, next) {
    var sel = { l: null, v: null, t: withT ? null : '' }, locked = false;
    function pal(arr, key) { return '<div class="small muted" style="margin:8px 0 4px">' + { l: 'Phụ âm đầu', v: 'Nguyên âm', t: 'Phụ âm dưới (patchim)' }[key] + '</div><div class="row" style="flex-wrap:wrap;gap:6px">' + arr.map(function (a) { return '<button class="btn ghost ko pk" data-key="' + key + '" data-v="' + a + '" style="min-width:46px;font-size:22px;padding:6px 10px">' + (a || '∅') + '</button>'; }).join('') + '</div>'; }
    app.innerHTML = '<div class="card">' + sesHead() + '<div class="q"><button class="spk" id="pl" style="width:72px;height:72px;font-size:30px">🔊</button><div class="small muted">Nghe rồi <b>ghép chữ</b>: chọn ' + (withT ? 'phụ âm đầu + nguyên âm + patchim' : 'phụ âm + nguyên âm') + ' · gợi ý La-tinh: <b>' + rom(x.s) + '</b> (' + (qi + 1) + '/' + n + ')</div><div class="ko" id="out" style="font-size:72px;font-weight:900;min-height:90px">?</div></div>' +
      pal(pc, 'l') + pal(pv, 'v') + (withT ? pal(ts, 't') : '') + '<button class="btn pri big" id="chk" style="margin-top:12px">Kiểm tra</button><div class="fb" id="fb"></div><button class="btn pri big" id="nx" style="margin-top:12px;display:none">Tiếp tục</button></div>';
    bindQuit(); setTimeout(function () { speak(x.s); }, 300); $('#pl').onclick = function () { speak(x.s); };
    function show() { $('#out').textContent = sel.l && sel.v ? comp(sel.l, sel.v, sel.t || '') : (sel.l || '') + (sel.v || '') || '?'; }
    $$('.pk').forEach(function (b) { b.onclick = function () { if (locked) return; sel[b.dataset.key] = b.dataset.v; $$('.pk[data-key="' + b.dataset.key + '"]').forEach(function (y) { y.classList.toggle('pri', y === b); y.classList.toggle('ghost', y !== b); }); show(); if (sel.l && sel.v) speak(comp(sel.l, sel.v, sel.t || '')); }; });
    $('#chk').onclick = function () {
      if (!sel.l || !sel.v || (withT && sel.t == null)) return toast('Chọn đủ các phần của chữ nhé!');
      locked = true; var got = comp(sel.l, sel.v, sel.t || ''), good = got === x.s; okf(good); mark({ c: x.s, vi: 'ghép ' + x.l + ' + ' + x.v + (x.t ? ' + ' + x.t : '') }, good);
      var fb = $('#fb'); fb.className = 'fb ' + (good ? 'ok' : 'bad'); fb.innerHTML = (good ? '✅ Chính xác! ' : '❌ Em ghép: <b class="ko">' + got + '</b> · Đáp án: ') + '<b class="ko">' + x.l + ' + ' + x.v + (x.t ? ' + ' + x.t : '') + ' = ' + x.s + '</b> [' + rom(x.s) + '] <button class="spk sm" data-say="' + x.s + '">🔊</button>'; bindSpk(fb);
      $('#chk').style.display = 'none'; $('#nx').style.display = 'block'; $('#nx').onclick = next;
    };
  });
}
function hread() {
  var ws = wordsFor(SES.hg.type === 'all' ? 12 : SES.hk), list = shuffle(ws).slice(0, 8);
  if (list.length < 4) return nextStep(null);
  quizLoop(list, function (x, qi, n, okf, next) {
    var o = opts4(x, ws, 'r');
    mcScreen('<div class="bigko ko">' + esc(x.w) + '</div><div class="small muted">Đọc từ này thế nào? (' + (qi + 1) + '/' + n + ')</div>', o, function (y) { return y.w === x.w; }, function (y) { return esc(y.r); }, '<b class="ko">' + esc(x.w) + '</b> [' + esc(x.r) + '] = ' + esc(x.vi) + ' <button class="spk sm" data-say="' + esc(x.w) + '">🔊</button>', { c: x.w, vi: x.vi }, okf, next, null);
  });
}
function hpron() {
  var L = SES.hg, list = shuffle(L.it).slice(0, Math.min(10, L.it.length));
  quizLoop(list, function (x, qi, n, okf, next) {
    var o = shuffle([x.p.split(' ')[0]].concat(x.x.slice(0, 3))).map(function (t) { return { t: t }; }), right = x.p.split(' ')[0];
    mcScreen('<div class="bigko ko" style="font-size:52px">' + esc(x.w) + '</div><div class="small muted">' + esc(x.vi) + ' · Từ này <b>đọc thực tế</b> là gì? (' + (qi + 1) + '/' + n + ')</div>', o, function (y) { return y.t === right; }, function (y) { return '<span class="ko" style="font-size:22px">' + esc(y.t) + '</span>'; }, '<b class="ko">' + esc(x.w) + '</b> → <b class="ko">' + esc(x.p) + '</b> <button class="spk sm" data-say="' + esc(x.w) + '">🔊</button><br>📌 ' + esc(x.tip), x, okf, next, null);
  });
}
function hlisten() {
  var L = SES.hg, list = shuffle(L.it).slice(0, Math.min(8, L.it.length));
  quizLoop(list, function (x, qi, n, okf, next) {
    var o = opts4(x, L.it, 'w');
    mcScreen('<button class="spk" id="pl" style="width:84px;height:84px;font-size:36px">🔊</button><div class="small muted" style="margin-top:8px">Nghe và chọn từ đúng (viết) · <a href="#" id="sl">nghe chậm</a> (' + (qi + 1) + '/' + n + ')</div>', o, function (y) { return y.w === x.w; }, function (y) { return '<span class="ko" style="font-size:24px">' + esc(y.w) + '</span>'; }, '<b class="ko">' + esc(x.w) + '</b> đọc ' + esc(x.p) + ' – ' + esc(x.vi), x, okf, next, function () { speak(x.s); });
    $('#pl').onclick = function () { speak(x.s); }; $('#sl').onclick = function (e) { e.preventDefault(); speak(x.s, 1); };
  });
}
window.HG_STEPS = { hlearn: hlearn, hsee: hsee, hhear: hhear, hpair: hpair, hbuild: function () { buildStep(false); }, hbuild2: function () { buildStep(true); }, hread: hread, hpron: hpron, hlisten: hlisten,
  hwg: function () { wr(SES.hwItems); },
  hwrite: function () { wr(SES.hg.it.map(function (x) { return { w: x.c, vi: (x.n && x.n !== x.c ? x.n + ' · ' : '') + x.vi + ' – ví dụ: ' + x.s }; })); },
  hwritex: function () { wr(shuffle(SES.hg.it).slice(0, 10).map(function (x) { return { w: x.c, vi: x.vi }; })); },
  hwrite2: function () { wr(sylList(false)); }, hwrite2b: function () { wr(sylList(true)); },
  hwrite3: function () { wr(shuffle(wordsFor(SES.hg.type === 'all' ? 12 : SES.hk)).slice(0, 5).map(function (x) { return { w: x.w, vi: x.vi + ' [' + x.r + ']' }; })); },
  hwritew: function () { wr(shuffle(SES.hg.it).slice(0, 6).map(function (x) { return { w: x.w, vi: x.vi + ' – đọc ' + x.p }; })); } };
function wr(items) {
  var keep = SES.ws; SES.wkeep = 1; SES.wmax = 99;
  SES.ws = items.map(function (x, j) { return { i: 'hw' + SES.si + '_' + j, w: x.w, vi: x.vi }; });
  window.stWrite(); SES.ws = keep; SES.wkeep = 0; SES.wmax = 0;
}
function sylList(withT) {
  var L = SES.hg, out = [], vs = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ'], ts = ['ㄱ', 'ㄴ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ'];
  if (L.type === 'c') L.it.forEach(function (x) { shuffle(vs).slice(0, 2).forEach(function (v) { out.push(comp(x.c, v)); }); });
  else if (L.type === 'v') { var K = known(SES.hk); L.it.forEach(function (x) { out.push(x.s); var c = shuffle(K.c.filter(function (y) { return y !== 'ㅇ'; }))[0]; if (c) out.push(comp(c, x.c)); }); }
  else { var K2 = known(12); for (var k = 0; k < 8; k++) out.push(comp(shuffle(K2.c)[0], shuffle(vs.concat(['ㅑ', 'ㅕ', 'ㅛ', 'ㅠ', 'ㅐ', 'ㅔ']))[0], withT ? shuffle(ts)[0] : '')); }
  return out.slice(0, 10).map(function (s) { return { w: s, vi: 'Viết chữ ' + rom(s) }; });
}
})();
