/* Dữ liệu Unit 1: Leisure Time - GLOBAL SUCCESS 8 - FROM THNLX */

const VOCAB_DATA = [
    {
        "id": 1,
        "group": "I. GETTING STARTED",
        "word": "free time / leisure time",
        "pos": "n",
        "ipa": "/ˈleʒ.ə(r) taɪm/",
        "mean": "thời gian rảnh"
    },
    {
        "id": 2,
        "group": "I. GETTING STARTED",
        "word": "spend time",
        "pos": "v phrase",
        "ipa": "/spend taɪm/",
        "mean": "dành thời gian"
    },
    {
        "id": 3,
        "group": "I. GETTING STARTED",
        "word": "knitting kit",
        "pos": "n",
        "ipa": "/ˈnɪtɪŋ kɪt/",
        "mean": "bộ dụng cụ đan len"
    },
    {
        "id": 4,
        "group": "I. GETTING STARTED",
        "word": "DIY (do it yourself)",
        "pos": "abr",
        "ipa": "/ˌdiː aɪ ˈwaɪ/",
        "mean": "tự làm"
    },
    {
        "id": 5,
        "group": "I. GETTING STARTED",
        "word": "dollhouse",
        "pos": "n",
        "ipa": "/ˈdɒlhaʊs/",
        "mean": "ngôi nhà búp bê"
    },
    {
        "id": 6,
        "group": "I. GETTING STARTED",
        "word": "join",
        "pos": "v",
        "ipa": "/dʒɔɪn/",
        "mean": "tham gia vào"
    },
    {
        "id": 7,
        "group": "I. GETTING STARTED",
        "word": "comedy",
        "pos": "n",
        "ipa": "/ˈkɒmədi/",
        "mean": "hài kịch; phim hài"
    },
    {
        "id": 8,
        "group": "I. GETTING STARTED",
        "word": "surf the net",
        "pos": "v phrase",
        "ipa": "/sɜːf ðə net/",
        "mean": "lướt mạng"
    },
    {
        "id": 9,
        "group": "I. GETTING STARTED",
        "word": "improve",
        "pos": "v",
        "ipa": "/ɪmˈpruːv/",
        "mean": "cải thiện, nâng cao"
    },
    {
        "id": 10,
        "group": "I. GETTING STARTED",
        "word": "memory",
        "pos": "n",
        "ipa": "/ˈmeməri/",
        "mean": "trí nhớ"
    },
    {
        "id": 11,
        "group": "I. GETTING STARTED",
        "word": "mental exercise",
        "pos": "n phrase",
        "ipa": "/ˈmentl ˈeksəsaɪz/",
        "mean": "bài tập trí não"
    },
    {
        "id": 12,
        "group": "I. GETTING STARTED",
        "word": "save money",
        "pos": "v phrase",
        "ipa": "/seɪv ˈmʌni/",
        "mean": "tiết kiệm tiền"
    },
    {
        "id": 13,
        "group": "I. GETTING STARTED",
        "word": "increase creativity",
        "pos": "v phrase",
        "ipa": "/ɪnˈkriːs ˌkriːeɪˈtɪvəti/",
        "mean": "tăng khả năng sáng tạo"
    },
    {
        "id": 14,
        "group": "I. GETTING STARTED",
        "word": "physical health",
        "pos": "n phrase",
        "ipa": "/ˈfɪzɪkl helθ/",
        "mean": "sức khỏe thể chất"
    },
    {
        "id": 15,
        "group": "I. GETTING STARTED",
        "word": "make friends",
        "pos": "v phrase",
        "ipa": "/meɪk frendz/",
        "mean": "kết bạn"
    },
    {
        "id": 16,
        "group": "I. GETTING STARTED",
        "word": "keep in touch",
        "pos": "v phrase",
        "ipa": "/kiːp ɪn tʌtʃ/",
        "mean": "giữ liên lạc"
    },
    {
        "id": 17,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "be keen on",
        "pos": "adj phrase",
        "ipa": "/biː kiːn ɒn/",
        "mean": "thích, rất hứng thú với điều gì (+ V-ing)"
    },
    {
        "id": 18,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "be fond of",
        "pos": "adj phrase",
        "ipa": "/biː fɒnd əv/",
        "mean": "thích (+ V-ing)"
    },
    {
        "id": 19,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "be crazy about",
        "pos": "adj phrase",
        "ipa": "/biː ˈkreɪzi əˈbaʊt/",
        "mean": "rất thích, say mê (+ V-ing)"
    },
    {
        "id": 20,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "be interested in",
        "pos": "adj phrase",
        "ipa": "/biː ˈɪntrəstɪd ɪn/",
        "mean": "quan tâm, hứng thú (+ V-ing)"
    },
    {
        "id": 21,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "be into",
        "pos": "adj phrase",
        "ipa": "/biː ˈɪntə/",
        "mean": "thích, say mê (+ V-ing)"
    },
    {
        "id": 22,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "fancy",
        "pos": "v",
        "ipa": "/ˈfænsi/",
        "mean": "thích, mến (+ V-ing)"
    },
    {
        "id": 23,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "prefer",
        "pos": "v",
        "ipa": "/prɪˈfɜː(r)/",
        "mean": "thích hơn, muốn (làm gì)"
    },
    {
        "id": 24,
        "group": "II. A CLOSER LOOK 1 & 2",
        "word": "detest",
        "pos": "v",
        "ipa": "/dɪˈtest/",
        "mean": "ghét, cực kỳ không thích (+ V-ing)"
    },
    {
        "id": 25,
        "group": "III. COMMUNICATION",
        "word": "do / make origami",
        "pos": "v",
        "ipa": "/duː ˌɒrɪˈɡɑːmi/",
        "mean": "xếp giấy, gấp giấy"
    },
    {
        "id": 26,
        "group": "III. COMMUNICATION",
        "word": "paper folding",
        "pos": "n",
        "ipa": "/ˈpeɪpə(r) ˈfəʊldɪŋ/",
        "mean": "nghệ thuật gấp giấy"
    },
    {
        "id": 27,
        "group": "III. COMMUNICATION",
        "word": "a sheet of paper",
        "pos": "n phrase",
        "ipa": "/ə ʃiːt əv ˈpeɪpə(r)/",
        "mean": "một tờ giấy"
    },
    {
        "id": 28,
        "group": "III. COMMUNICATION",
        "word": "ski resort",
        "pos": "n phrase",
        "ipa": "/skiː rɪˈzɔːt/",
        "mean": "khu nghỉ dưỡng trượt tuyết"
    },
    {
        "id": 29,
        "group": "III. COMMUNICATION",
        "word": "nearby",
        "pos": "adj",
        "ipa": "/ˌnɪəˈbaɪ/",
        "mean": "gần"
    },
    {
        "id": 30,
        "group": "III. COMMUNICATION",
        "word": "snowboarding",
        "pos": "n",
        "ipa": "/ˈsnəʊbɔːdɪŋ/",
        "mean": "môn trượt ván trên tuyết"
    },
    {
        "id": 31,
        "group": "III. COMMUNICATION",
        "word": "overall health",
        "pos": "n phrase",
        "ipa": "/ˌəʊvərˈɔːl helθ/",
        "mean": "sức khỏe tổng thể"
    },
    {
        "id": 32,
        "group": "III. COMMUNICATION",
        "word": "balance",
        "pos": "n",
        "ipa": "/ˈbæləns/",
        "mean": "sự cân bằng"
    },
    {
        "id": 33,
        "group": "III. COMMUNICATION",
        "word": "muscle strength",
        "pos": "n phrase",
        "ipa": "/ˈmʌsl streŋθ/",
        "mean": "sức mạnh cơ bắp"
    },
    {
        "id": 34,
        "group": "III. COMMUNICATION",
        "word": "reduce stress",
        "pos": "v phrase",
        "ipa": "/rɪˈdjuːs stres/",
        "mean": "giảm căng thẳng"
    },
    {
        "id": 35,
        "group": "III. COMMUNICATION",
        "word": "benefit",
        "pos": "n",
        "ipa": "/ˈbenɪfɪt/",
        "mean": "lợi ích"
    },
    {
        "id": 36,
        "group": "IV. SKILLS 1",
        "word": "connect",
        "pos": "v",
        "ipa": "/kəˈnekt/",
        "mean": "kết nối"
    },
    {
        "id": 37,
        "group": "IV. SKILLS 1",
        "word": "recipe",
        "pos": "n",
        "ipa": "/ˈresəpi/",
        "mean": "công thức nấu ăn"
    },
    {
        "id": 38,
        "group": "IV. SKILLS 1",
        "word": "ingredient",
        "pos": "n",
        "ipa": "/ɪnˈɡriːdiənt/",
        "mean": "nguyên liệu"
    },
    {
        "id": 39,
        "group": "IV. SKILLS 1",
        "word": "nevertheless",
        "pos": "adv",
        "ipa": "/ˌnevəðəˈles/",
        "mean": "tuy nhiên, dù vậy"
    },
    {
        "id": 40,
        "group": "IV. SKILLS 1",
        "word": "occasion",
        "pos": "n",
        "ipa": "/əˈkeɪʒn/",
        "mean": "dịp, cơ hội"
    },
    {
        "id": 41,
        "group": "IV. SKILLS 1",
        "word": "costume contest",
        "pos": "n phrase",
        "ipa": "/ˈkɒstjuːm ˈkɒntest/",
        "mean": "cuộc thi hóa trang"
    },
    {
        "id": 42,
        "group": "IV. SKILLS 1",
        "word": "family member",
        "pos": "n phrase",
        "ipa": "/ˈfæməli ˈmembə(r)/",
        "mean": "thành viên trong gia đình"
    },
    {
        "id": 43,
        "group": "V. SKILLS 2",
        "word": "interview",
        "pos": "n",
        "ipa": "/ˈɪntəvjuː/",
        "mean": "cuộc phỏng vấn"
    },
    {
        "id": 44,
        "group": "V. SKILLS 2",
        "word": "neighbour",
        "pos": "n",
        "ipa": "/ˈneɪbə(r)/",
        "mean": "hàng xóm"
    },
    {
        "id": 45,
        "group": "V. SKILLS 2",
        "word": "relative",
        "pos": "n",
        "ipa": "/ˈrelətɪv/",
        "mean": "họ hàng"
    },
    {
        "id": 46,
        "group": "V. SKILLS 2",
        "word": "penfriend",
        "pos": "n",
        "ipa": "/ˈpenfrend/",
        "mean": "bạn qua thư"
    }
];

const PRONUN_QUESTIONS = [
    {
        "q": "1.",
        "opts": [
            "A. tool",
            "B. food",
            "C. noon",
            "D. cook"
        ],
        "ans": 3,
        "exp": "cook /kʊk/ có âm /ʊ/, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân được phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. tool /tuːl/ (n): dụng cụ, công cụ\n  - B. food /fuːd/ (n): thức ăn, đồ ăn\n  - C. noon /nuːn/ (n): buổi trưa\n  - D. cook /kʊk/ (v/n): nấu ăn; đầu bếp\n• Công thức, dấu hiệu nhận biết: 'oo' thường phát âm là /uː/ (như food, noon, tool), nhưng có các trường hợp ngoại lệ phổ biến phát âm /ʊ/ như cook, wood, book, look, foot, good.\n• Phân tích đáp án: Đáp án đúng là D (cook) vì có nguyên âm ngắn /ʊ/, trong khi A, B, C đều có nguyên âm dài /uː/."
    },
    {
        "q": "2.",
        "opts": [
            "A. truth",
            "B. bull",
            "C. rude",
            "D. June"
        ],
        "ans": 1,
        "exp": "bull /bʊl/ có âm /ʊ/, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. truth /truːθ/ (n): sự thật\n  - B. bull /bʊl/ (n): con bò đực\n  - C. rude /ruːd/ (adj): thô lỗ, bất lịch sự\n  - D. June /dʒuːn/ (n): tháng Sáu\n• Công thức, dấu hiệu nhận biết: Chữ cái 'u' trong các từ có cấu trúc phụ âm + u + phụ âm + e (rude, June) hoặc sau 'tr' (truth) thường đọc là /uː/, nhưng trong 'bull', 'full', 'pull', 'put' đọc là /ʊ/.\n• Phân tích đáp án: Đáp án đúng là B (bull) vì âm /ʊ/ ngắn, còn A, C, D phát âm là /uː/."
    },
    {
        "q": "3.",
        "opts": [
            "A. blew",
            "B. new",
            "C. sew",
            "D. drew"
        ],
        "ans": 2,
        "exp": "sew /səʊ/ có âm /əʊ/, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. blew /bluː/ (v - quá khứ của blow): thổi\n  - B. new /njuː/ (adj): mới\n  - C. sew /səʊ/ (v): may, khâu\n  - D. drew /druː/ (v - quá khứ của draw): vẽ\n• Công thức, dấu hiệu nhận biết: Tổ hợp chữ 'ew' đa số phát âm là /uː/ hoặc /juː/ (blew, new, drew, flew), nhưng 'sew' phát âm là /əʊ/.\n• Phân tích đáp án: Đáp án đúng là C (sew) với âm /əʊ/, khác với A, B, D mang âm /uː/."
    },
    {
        "q": "4.",
        "opts": [
            "A. prove",
            "B. do",
            "C. lose",
            "D. cold"
        ],
        "ans": 3,
        "exp": "cold /kəʊld/ có âm /əʊ/, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. prove /pruːv/ (v): chứng minh\n  - B. do /duː/ (v): làm\n  - C. lose /luːz/ (v): mất, thua\n  - D. cold /kəʊld/ (adj): lạnh\n• Công thức, dấu hiệu nhận biết: Chữ 'o' đơn trong prove, do, lose phát âm là /uː/, còn trong 'cold' phát âm là /əʊ/.\n• Phân tích đáp án: Đáp án đúng là D (cold) vì có âm /əʊ/, còn A, B, C đều phát âm là /uː/."
    },
    {
        "q": "5.",
        "opts": [
            "A. dengue",
            "B. blue",
            "C. statue",
            "D. true"
        ],
        "ans": 0,
        "exp": "dengue /ˈdeŋ.ɡi/ có âm /i/ ở cuối, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. dengue /ˈdeŋ.ɡi/ (n): sốt xuất huyết\n  - B. blue /bluː/ (adj/n): màu xanh dương\n  - C. statue /ˈstætʃ.uː/ (n): bức tượng\n  - D. true /truː/ (adj): đúng, chân thật\n• Công thức, dấu hiệu nhận biết: Đuôi '-ue' trong blue, statue, true phát âm là /uː/, riêng từ mượn 'dengue' phát âm là /i/ ở âm tiết cuối.\n• Phân tích đáp án: Đáp án đúng là A (dengue) vì phát âm /i/, khác hẳn với B, C, D phát âm /uː/."
    },
    {
        "q": "6.",
        "opts": [
            "A. could",
            "B. group",
            "C. routine",
            "D. soup"
        ],
        "ans": 0,
        "exp": "could /kʊd/ có âm /ʊ/, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. could /kʊd/ (modal v): có thể\n  - B. group /ɡruːp/ (n): nhóm\n  - C. routine /ruːˈtiːn/ (n): thói quen hằng ngày\n  - D. soup /suːp/ (n): súp, canh\n• Công thức, dấu hiệu nhận biết: Nhóm 'ou' trong group, soup, routine phát âm là /uː/, nhưng trong 'could', 'should', 'would' phát âm là /ʊ/.\n• Phân tích đáp án: Đáp án đúng là A (could) vì phát âm /ʊ/, các từ B, C, D đều phát âm là /uː/."
    },
    {
        "q": "7.",
        "opts": [
            "A. fruit",
            "B. juice",
            "C. build",
            "D. recruit"
        ],
        "ans": 2,
        "exp": "build /bɪld/ có âm /ɪ/, các từ còn lại có âm /uː/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. fruit /fruːt/ (n): trái cây\n  - B. juice /dʒuːs/ (n): nước ép\n  - C. build /bɪld/ (v): xây dựng\n  - D. recruit /rɪˈkruːt/ (v/n): tuyển dụng; tân binh\n• Công thức, dấu hiệu nhận biết: Cụm 'ui' trong fruit, juice, recruit phát âm là /uː/, nhưng trong 'build' (và 'guild', 'guilt') phát âm là /ɪ/.\n• Phân tích đáp án: Đáp án đúng là C (build) vì âm /ɪ/, các đáp án A, B, D đều có âm /uː/."
    },
    {
        "q": "8.",
        "opts": [
            "A. foot",
            "B. afternoon",
            "C. wood",
            "D. cook"
        ],
        "ans": 1,
        "exp": "afternoon /ˌɑːf.təˈnuːn/ có âm /uː/, các từ còn lại có âm /ʊ/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. foot /fʊt/ (n): bàn chân\n  - B. afternoon /ˌɑːf.təˈnuːn/ (n): buổi chiều\n  - C. wood /wʊd/ (n): gỗ, rừng\n  - D. cook /kʊk/ (v/n): nấu ăn; đầu bếp\n• Công thức, dấu hiệu nhận biết: Dấu hiệu nhận biết nằm ở nguyên âm 'oo': foot /ʊ/, wood /ʊ/, cook /ʊ/ là nguyên âm ngắn, còn afternoon /uː/ là nguyên âm dài.\n• Phân tích đáp án: Đáp án đúng là B (afternoon) vì có âm /uː/, khác với A, C, D có âm /ʊ/."
    },
    {
        "q": "9.",
        "opts": [
            "A. cushion",
            "B. bull",
            "C. pudding",
            "D. ruler"
        ],
        "ans": 3,
        "exp": "ruler /ˈruː.lə(r)/ có âm /uː/, các từ còn lại có âm /ʊ/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. cushion /ˈkʊʃ.ən/ (n): cái đệm, gối tựa\n  - B. bull /bʊl/ (n): con bò đực\n  - C. pudding /ˈpʊd.ɪŋ/ (n): bánh pudding\n  - D. ruler /ˈruː.lə(r)/ (n): thước kẻ; người cai trị\n• Công thức, dấu hiệu nhận biết: Chữ 'u' trong cushion, bull, pudding phát âm là /ʊ/, còn trong 'ruler' (âm tiết mở /ruː-/) phát âm là /uː/.\n• Phân tích đáp án: Đáp án đúng là D (ruler) vì phát âm /uː/, còn A, B, C đều phát âm là /ʊ/."
    },
    {
        "q": "10.",
        "opts": [
            "A. should",
            "B. could",
            "C. would",
            "D. round"
        ],
        "ans": 3,
        "exp": "round /raʊnd/ có âm /aʊ/, các từ còn lại có âm /ʊ/.",
        "guide": "• Dịch nghĩa câu hỏi: Tìm từ có phần gạch chân phát âm khác với các từ còn lại.\n• Giải nghĩa các phương án & Phiên âm:\n  - A. should /ʃʊd/ (modal v): nên\n  - B. could /kʊd/ (modal v): có thể\n  - C. would /wʊd/ (modal v): sẽ, sẵn lòng\n  - D. round /raʊnd/ (adj/adv/prep): tròn; xung quanh\n• Công thức, dấu hiệu nhận biết: 'ould' trong should, could, would đều phát âm là /ʊd/, riêng 'round' có 'ou' đọc là nguyên âm đôi /aʊ/.\n• Phân tích đáp án: Đáp án đúng là D (round) vì phát âm /aʊ/, các từ A, B, C đều mang âm /ʊ/."
    }
];

const PRACTICE_EXERCISES = [
    {
        "short": "Ex 1",
        "title": "EXERCISE 1: Write the activities from the box under the correct pictures.",
        "instruction": "Box: knitting; riding a horse; making paper-flowers; playing sports; cycling; playing badminton; surfing the net; doing DIY; cooking; messaging friends; doing puzzles; going shopping.",
        "type": "text",
        "items": [
            {
                "q": "1. Hình 1:",
                "ans": [
                    "playing sports"
                ],
                "exp": "playing sports",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 1 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'playing sports' /ˈpleɪ.ɪŋ spɔːts/ — chơi thể thao.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'playing sports' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 1; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "2. Hình 2:",
                "ans": [
                    "knitting"
                ],
                "exp": "knitting",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 2 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'knitting' /ˈnɪt.ɪŋ/ — đan len.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'knitting' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 2; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "3. Hình 3:",
                "ans": [
                    "making paper-flowers",
                    "making paper flowers"
                ],
                "exp": "making paper-flowers",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 3 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'making paper-flowers' /ˈmeɪ.kɪŋ ˈpeɪ.pə ˌflaʊ.əz/ — làm hoa giấy.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'making paper-flowers' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 3; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "4. Hình 4:",
                "ans": [
                    "surfing the net"
                ],
                "exp": "surfing the net",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 4 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'surfing the net' /ˈsɜː.fɪŋ ðə net/ — lướt mạng.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'surfing the net' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 4; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "5. Hình 5:",
                "ans": [
                    "doing puzzles"
                ],
                "exp": "doing puzzles",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 5 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'doing puzzles' /ˈduː.ɪŋ ˈpʌz.əlz/ — giải đố / xếp hình.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'doing puzzles' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 5; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "6. Hình 6:",
                "ans": [
                    "messaging friends"
                ],
                "exp": "messaging friends",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 6 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'messaging friends' /ˈmes.ɪdʒ.ɪŋ frendz/ — nhắn tin cho bạn bè.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'messaging friends' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 6; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "7. Hình 7:",
                "ans": [
                    "cooking"
                ],
                "exp": "cooking",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 7 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'cooking' /ˈkʊk.ɪŋ/ — nấu ăn.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'cooking' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 7; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "8. Hình 8:",
                "ans": [
                    "doing DIY"
                ],
                "exp": "doing DIY",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 8 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'doing DIY' /ˈduː.ɪŋ ˌdiː.aɪˈwaɪ/ — tự làm đồ.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'doing DIY' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 8; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "9. Hình 9:",
                "ans": [
                    "going shopping"
                ],
                "exp": "going shopping",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 9 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'going shopping' /ˈɡəʊ.ɪŋ ˈʃɒp.ɪŋ/ — đi mua sắm.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'going shopping' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 9; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "10. Hình 10:",
                "ans": [
                    "riding a horse"
                ],
                "exp": "riding a horse",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 10 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'riding a horse' /ˈraɪ.dɪŋ ə hɔːs/ — cưỡi ngựa.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'riding a horse' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 10; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "11. Hình 11:",
                "ans": [
                    "playing badminton"
                ],
                "exp": "playing badminton",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 11 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'playing badminton' /ˈpleɪ.ɪŋ ˈbæd.mɪn.tən/ — chơi cầu lông.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'playing badminton' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 11; các cụm còn lại thuộc các vị trí hoạt động khác."
            },
            {
                "q": "12. Hình 12:",
                "ans": [
                    "cycling"
                ],
                "exp": "cycling",
                "guide": "• Dịch nghĩa câu hỏi: Xác định hoạt động giải trí tương ứng với mục số 12 từ khung từ vựng.\n• Giải nghĩa & Phiên âm phương án đúng: 'cycling' /ˈsaɪ.klɪŋ/ — đạp xe.\n• Công thức, dấu hiệu nhận biết: Khi gọi tên hoạt động giải trí chung hoặc sau động từ chỉ sở thích, thường dùng danh động từ V-ing hoặc cụm danh từ (play + môn thể thao/cầu lông; go + V-ing như shopping/cycling; do + DIY/puzzles; ride + a horse).\n• Phân tích đáp án: Đáp án đúng là 'cycling' vì đây là cụm từ vựng chuẩn của Unit 1 cho vị trí số 12; các cụm còn lại thuộc các vị trí hoạt động khác."
            }
        ]
    },
    {
        "short": "Ex 2",
        "title": "EXERCISE 2: Complete each of the sentences with a suitable word or phrase from the box.",
        "instruction": "Box: crazy, interested, fond, into, keen, not fond, about",
        "type": "text",
        "items": [
            {
                "q": "1. I'm _______________ of taking photos. In my free time, I usually go out and take photos of people and things.",
                "ans": [
                    "fond"
                ],
                "exp": "be fond of + V-ing: thích làm gì.",
                "guide": "• Dịch nghĩa câu hỏi: Tớ/Mình _______________ chụp ảnh. Vào thời gian rảnh, tớ thường ra ngoài và chụp ảnh mọi người và mọi vật.\n• Giải nghĩa các phương án trong khung: fond (thích), interested (quan tâm), keen (hứng thú), crazy (say mê), into (thích/mê), not fond (không thích), about (về).\n• Từ vựng & Phiên âm: fond /fɒnd/ (adj): thích; take photos /teɪk ˈfəʊ.təʊz/ (v phrase): chụp ảnh.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be fond of + V-ing / N' = thích làm gì/cái gì. Ngay sau chỗ trống có giới từ 'of'.\n• Phân tích đáp án: Đáp án đúng là 'fond' vì đi liền với 'of' tạo thành 'fond of'. Các từ như 'interested' đi với 'in', 'keen' đi với 'on', 'crazy' đi với 'about' nên không phù hợp trước 'of'."
            },
            {
                "q": "2. Mai is _______________ in history. She often goes to museums to see new exhibits and learn about the past.",
                "ans": [
                    "interested"
                ],
                "exp": "be interested in + N/V-ing: quan tâm/hứng thú với.",
                "guide": "• Dịch nghĩa câu hỏi: Mai _______________ lịch sử. Cô ấy thường đến bảo tàng để xem các hiện vật mới và tìm hiểu về quá khứ.\n• Giải nghĩa các phương án trong khung: interested (quan tâm/hứng thú), fond (thích), keen (hứng thú), crazy (say mê), into (thích), not fond (không thích), about (về).\n• Từ vựng & Phiên âm: interested /ˈɪn.trə.stɪd/ (adj): quan tâm, hứng thú; exhibit /ɪɡˈzɪb.ɪt/ (n): hiện vật trưng bày; museum /mjuːˈziː.əm/ (n): bảo tàng.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be interested in + N / V-ing' = quan tâm/thích thú điều gì. Sau chỗ trống có giới từ 'in'.\n• Phân tích đáp án: Đáp án đúng là 'interested' vì kết hợp đúng với 'in' ('interested in history'). 'fond' đi với 'of', 'keen' đi với 'on', 'crazy' đi với 'about'."
            },
            {
                "q": "3. My sister is _______________ on cooking. She wants to become a chef in the future.",
                "ans": [
                    "keen"
                ],
                "exp": "be keen on + V-ing: thích, hứng thú với.",
                "guide": "• Dịch nghĩa câu hỏi: Chị/Em gái mình _______________ nấu ăn. Cô ấy muốn trở thành đầu bếp trong tương lai.\n• Giải nghĩa các phương án trong khung: keen (hứng thú/thích), fond (thích), interested (quan tâm), crazy (say mê), into (thích), not fond (không thích), about (về).\n• Từ vựng & Phiên âm: keen /kiːn/ (adj): ham thích, hứng thú; chef /ʃef/ (n): đầu bếp.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be keen on + V-ing / N' = rất thích/hứng thú với việc gì. Ngay sau chỗ trống là giới từ 'on'.\n• Phân tích đáp án: Đáp án đúng là 'keen' vì đi với 'on' tạo thành 'keen on cooking'. Các từ khác không đi với giới từ 'on' theo cấu trúc sở thích này."
            },
            {
                "q": "4. (Mất câu 4 trong bản gốc) — Nhập 'skip' hoặc để trống:",
                "ans": [
                    "skip",
                    ""
                ],
                "exp": "Câu 4 bị khuyết trong bản gốc.",
                "guide": "• Dịch nghĩa câu hỏi: Câu số 4 bị khuyết nội dung trong tài liệu gốc.\n• Giải nghĩa các phương án: Không có đề câu hỏi gốc để đối chiếu phương án.\n• Công thức, dấu hiệu nhận biết: Ghi chú khuyết câu từ đề bài gốc; có thể bỏ qua hoặc nhập 'skip'.\n• Phân tích đáp án: Hệ thống chấp nhận 'skip' hoặc để trống để không làm ảnh hưởng điểm các câu khác."
            },
            {
                "q": "5. My cousin is crazy _______________ surfing the net and playing computer games.",
                "ans": [
                    "about"
                ],
                "exp": "be crazy about + V-ing/N: rất thích, say mê.",
                "guide": "• Dịch nghĩa câu hỏi: Anh/Em họ mình rất say mê _______________ lướt mạng và chơi trò chơi điện tử.\n• Giải nghĩa các phương án trong khung: about (về), crazy (say mê), interested (quan tâm), fond (thích), keen (hứng thú), into (thích), not fond (không thích).\n• Từ vựng & Phiên âm: crazy /ˈkreɪ.zi/ (adj): phát cuồng, say mê; surf the net /sɜːf ðə net/ (v phrase): lướt mạng.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be crazy about + V-ing / N' = rất thích, say mê điều gì/làm gì. Phía trước đã có 'is crazy'.\n• Phân tích đáp án: Đáp án đúng là 'about' vì hoàn chỉnh cụm 'crazy about'. Các từ còn lại không ghép thành cụm cố định sau 'is crazy'."
            },
            {
                "q": "6. My brother spends lots of time surfing the net, but I'm not _______________ it.",
                "ans": [
                    "into"
                ],
                "exp": "be (not) into + N/V-ing: (không) thích.",
                "guide": "• Dịch nghĩa câu hỏi: Anh/Em trai mình dành nhiều thời gian lướt mạng, nhưng mình không _______________ điều đó.\n• Giải nghĩa các phương án trong khung: into (thích/mê), crazy (say mê), interested (quan tâm), fond (thích), keen (hứng thú), not fond (không thích), about (về).\n• Từ vựng & Phiên âm: into /ˈɪn.tuː/ hoặc /ˈɪn.tə/ (prep): thích thú, mê; spend time /spend taɪm/ (v phrase): dành thời gian.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be (not) into + N / V-ing' = (không) thích điều gì. Sau chỗ trống là đại từ 'it' thay cho việc lướt mạng.\n• Phân tích đáp án: Đáp án đúng là 'into' vì tạo thành 'not into it' (không thích nó). 'interested' cần 'in', 'fond' cần 'of', 'keen' cần 'on' nên không dùng trực tiếp trước 'it'."
            },
            {
                "q": "7. I'm _______________ of making models because I'm not patient.",
                "ans": [
                    "not fond"
                ],
                "exp": "be not fond of: không thích.",
                "guide": "• Dịch nghĩa câu hỏi: Mình _______________ làm mô hình vì mình không kiên nhẫn.\n• Giải nghĩa các phương án trong khung: not fond (không thích), crazy (say mê), interested (quan tâm), fond (thích), keen (hứng thú), into (thích), about (về).\n• Từ vựng & Phiên âm: patient /ˈpeɪ.ʃənt/ (adj): kiên nhẫn; make models /meɪk ˈmɒd.əlz/ (v phrase): làm mô hình.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be not fond of + V-ing / N' = không thích làm gì. Lý do đưa ra là 'vì không kiên nhẫn' nên mang nghĩa phủ định.\n• Phân tích đáp án: Đáp án đúng là 'not fond' vì đứng sau \"I'm\" và trước \"of making models\", diễn tả sự không thích hợp lý với vế nguyên nhân."
            },
            {
                "q": "8. I'm not _______________ about doing DIY. I'm never able to finish any DIY projects I start.",
                "ans": [
                    "crazy"
                ],
                "exp": "be not crazy about: không say mê lắm.",
                "guide": "• Dịch nghĩa câu hỏi: Mình không _______________ làm đồ DIY. Mình không bao giờ hoàn thành được bất kỳ dự án DIY nào mình bắt đầu.\n• Giải nghĩa các phương án trong khung: crazy (say mê), interested (quan tâm), fond (thích), into (thích), keen (hứng thú), not fond (không thích), about (về).\n• Từ vựng & Phiên âm: DIY /ˌdiː.aɪˈwaɪ/ (abr): tự làm; project /ˈprɒdʒ.ekt/ (n): dự án.\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'be (not) crazy about + V-ing / N' = (không) say mê lắm việc gì. Phía trước đã có phủ định \"I'm not\" và phía sau có giới từ 'about'.\n• Phân tích đáp án: Đáp án đúng là 'crazy' vì đi với \"I'm not ... about doing DIY\" tạo nghĩa 'không say mê làm DIY'. Các từ khác không đi với 'about' trong cấu trúc này."
            }
        ]
    },
    {
        "short": "Ex 3",
        "title": "EXERCISE 3: Fill in each blank with a suitable word.",
        "instruction": "Điền từ thích hợp vào chỗ trống.",
        "type": "text",
        "items": [
            {
                "q": "1. Mark is _______________ about sport, and he can play basketball, football, table tennis, and golf.",
                "ans": [
                    "crazy"
                ],
                "exp": "crazy about",
                "guide": "• Dịch nghĩa câu hỏi: Mark _______________ thể thao, và anh ấy có thể chơi bóng rổ, bóng đá, bóng bàn và gôn.\n• Từ vựng & Phiên âm: crazy /ˈkreɪ.zi/ (adj): say mê; basketball /ˈbɑː.skɪt.bɔːl/ (n): bóng rổ.\n• Công thức, dấu hiệu nhận biết: 'be crazy about + N/V-ing' (say mê điều gì). Sau chỗ trống là 'about sport'.\n• Phân tích đáp án: Đáp án đúng là 'crazy' vì tạo thành cụm 'is crazy about sport' (say mê thể thao)."
            },
            {
                "q": "2. Are you keen _______________ gardening or going shopping?",
                "ans": [
                    "on"
                ],
                "exp": "keen on",
                "guide": "• Dịch nghĩa câu hỏi: Bạn có hứng thú _______________ làm vườn hay đi mua sắm không?\n• Từ vựng & Phiên âm: keen /kiːn/ (adj): hứng thú; gardening /ˈɡɑː.dən.ɪŋ/ (n): làm vườn.\n• Công thức, dấu hiệu nhận biết: 'be keen on + V-ing/N' (thích/hứng thú với). Trước chỗ trống là 'keen'.\n• Phân tích đáp án: Đáp án đúng là 'on' để hoàn chỉnh cấu trúc 'keen on'."
            },
            {
                "q": "3. Many girls are interested _______________ doing DIY.",
                "ans": [
                    "in"
                ],
                "exp": "interested in",
                "guide": "• Dịch nghĩa câu hỏi: Nhiều bạn nữ quan tâm/hứng thú _______________ làm đồ DIY.\n• Từ vựng & Phiên âm: interested /ˈɪn.trə.stɪd/ (adj): quan tâm, hứng thú.\n• Công thức, dấu hiệu nhận biết: 'be interested in + V-ing/N' (hứng thú với). Trước chỗ trống là 'interested'.\n• Phân tích đáp án: Đáp án đúng là 'in' để tạo cụm 'interested in doing DIY'."
            },
            {
                "q": "4. My mum and I love _______________, so we can spend hours in the kitchen.",
                "ans": [
                    "cooking"
                ],
                "exp": "love + V-ing (cooking)",
                "guide": "• Dịch nghĩa câu hỏi: Mẹ mình và mình thích _______________, nên chúng mình có thể dành hàng giờ trong bếp.\n• Từ vựng & Phiên âm: cook /kʊk/ (v): nấu ăn -> cooking /ˈkʊk.ɪŋ/ (n/V-ing); kitchen /ˈkɪtʃ.ɪn/ (n): nhà bếp.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'. Ngữ cảnh 'in the kitchen' cho thấy hoạt động nấu ăn.\n• Phân tích đáp án: Đáp án đúng là 'cooking' vì phù hợp ngữ cảnh nhà bếp và dạng V-ing sau 'love'."
            },
            {
                "q": "5. Is your grandfather fond _______________ collecting stamps and coins? - Yes, he is.",
                "ans": [
                    "of"
                ],
                "exp": "fond of",
                "guide": "• Dịch nghĩa câu hỏi: Ông của bạn có thích _______________ sưu tầm tem và tiền xu không? - Có, ông có.\n• Từ vựng & Phiên âm: fond /fɒnd/ (adj): thích; stamp /stæmp/ (n): tem; coin /kɔɪn/ (n): tiền xu.\n• Công thức, dấu hiệu nhận biết: 'be fond of + V-ing/N' (thích làm gì). Trước chỗ trống là 'fond'.\n• Phân tích đáp án: Đáp án đúng là 'of' để hoàn chỉnh 'fond of collecting...'."
            },
            {
                "q": "6. What does your brother do in his free time? - He usually _______________ the net.",
                "ans": [
                    "surfs"
                ],
                "exp": "surfs the net (hiện tại đơn, chủ ngữ số ít 'He')",
                "guide": "• Dịch nghĩa câu hỏi: Anh/Em trai bạn làm gì vào thời gian rảnh? - Anh/Em ấy thường _______________ mạng.\n• Từ vựng & Phiên âm: surf /sɜːf/ (v): lướt; usually /ˈjuː.ʒə.li/ (adv): thường xuyên.\n• Công thức, dấu hiệu nhận biết: Thì hiện tại đơn diễn tả thói quen với 'usually', chủ ngữ số ít 'He' nên động từ thêm '-s': 'surfs the net'.\n• Phân tích đáp án: Đáp án đúng là 'surfs' (chia ngôi thứ 3 số ít hiện tại đơn cho 'He')."
            },
            {
                "q": "7. My friends are _______________ on doing judo, and they go to the judo club every Sunday.",
                "ans": [
                    "keen"
                ],
                "exp": "keen on",
                "guide": "• Dịch nghĩa câu hỏi: Các bạn của mình thích _______________ võ judo, và họ đến câu lạc bộ judo mỗi Chủ nhật.\n• Từ vựng & Phiên âm: keen /kiːn/ (adj): thích/hứng thú; judo /ˈdʒuː.dəʊ/ (n): môn judo.\n• Công thức, dấu hiệu nhận biết: 'be keen on + V-ing/N'. Trước chỗ trống là 'are' và sau là 'on doing judo'.\n• Phân tích đáp án: Đáp án đúng là 'keen' để tạo cụm 'are keen on doing judo'."
            },
            {
                "q": "8. Why are you not _______________ cooking? Because I often burn myself.",
                "ans": [
                    "into",
                    "keen on",
                    "fond of"
                ],
                "exp": "not into / not keen on / not fond of",
                "guide": "• Dịch nghĩa câu hỏi: Tại sao bạn không _______________ nấu ăn? Vì mình thường làm bỏng chính mình.\n• Từ vựng & Phiên âm: burn /bɜːn/ (v): làm bỏng, cháy.\n• Công thức, dấu hiệu nhận biết: Các cấu trúc chỉ sở thích: 'be not into + V-ing/N', 'be not keen on + V-ing/N', 'be not fond of + V-ing/N'.\n• Phân tích đáp án: Đáp án đúng là 'into' (hoặc 'keen on' / 'fond of' tùy cấu trúc) để diễn tả sự không thích nấu ăn."
            },
            {
                "q": "9. Are they _______________ in playing badminton after school?",
                "ans": [
                    "interested"
                ],
                "exp": "interested in",
                "guide": "• Dịch nghĩa câu hỏi: Họ có hứng thú _______________ chơi cầu lông sau giờ học không?\n• Từ vựng & Phiên âm: badminton /ˈbæd.mɪn.tən/ (n): cầu lông.\n• Công thức, dấu hiệu nhận biết: 'be interested in + V-ing/N'. Trước chỗ trống là 'Are they' và sau là 'in playing...'.\n• Phân tích đáp án: Đáp án đúng là 'interested' để hoàn chỉnh 'interested in playing badminton'."
            },
            {
                "q": "10. I am not keen _______________ going shopping because it takes so much time.",
                "ans": [
                    "on"
                ],
                "exp": "keen on",
                "guide": "• Dịch nghĩa câu hỏi: Mình không thích _______________ đi mua sắm vì nó tốn rất nhiều thời gian.\n• Từ vựng & Phiên âm: keen /kiːn/ (adj): thích/hứng thú.\n• Công thức, dấu hiệu nhận biết: 'be not keen on + V-ing/N'. Trước chỗ trống là 'keen'.\n• Phân tích đáp án: Đáp án đúng là 'on' để tạo cụm 'not keen on going shopping'."
            },
            {
                "q": "11. My sister _______________ playing sport.",
                "ans": [
                    "loves",
                    "likes",
                    "enjoys"
                ],
                "exp": "loves / likes / enjoys + V-ing",
                "guide": "• Dịch nghĩa câu hỏi: Chị/Em gái mình _______________ chơi thể thao.\n• Từ vựng & Phiên âm: love /lʌv/ (v), like /laɪk/ (v), enjoy /ɪnˈdʒɔɪ/ (v): thích.\n• Công thức, dấu hiệu nhận biết: Động từ chỉ sở thích + V-ing; chủ ngữ số ít 'My sister' ở thì hiện tại đơn nên động từ thêm '-s'.\n• Phân tích đáp án: Đáp án đúng là 'loves' (hoặc 'likes' / 'enjoys') chia theo chủ ngữ số ít 'My sister'."
            },
            {
                "q": "12. Are you interested _______________ doing DIY?",
                "ans": [
                    "in"
                ],
                "exp": "interested in",
                "guide": "• Dịch nghĩa câu hỏi: Bạn có hứng thú _______________ làm đồ DIY không?\n• Từ vựng & Phiên âm: DIY /ˌdiː.aɪˈwaɪ/ (abr): tự làm.\n• Công thức, dấu hiệu nhận biết: 'be interested in + V-ing/N'. Trước chỗ trống là 'interested'.\n• Phân tích đáp án: Đáp án đúng là 'in' để tạo cụm 'interested in doing DIY'."
            },
            {
                "q": "13. Mai and Quynh Anh are crazy _______________ playing board games.",
                "ans": [
                    "about"
                ],
                "exp": "crazy about",
                "guide": "• Dịch nghĩa câu hỏi: Mai và Quỳnh Anh rất say mê _______________ chơi trò chơi cờ bàn.\n• Từ vựng & Phiên âm: crazy /ˈkreɪ.zi/ (adj): say mê; board game /ˈbɔːd ɡeɪm/ (n): trò chơi cờ bàn.\n• Công thức, dấu hiệu nhận biết: 'be crazy about + V-ing/N'. Trước chỗ trống là 'crazy'.\n• Phân tích đáp án: Đáp án đúng là 'about' để tạo cụm 'crazy about playing board games'."
            },
            {
                "q": "14. Phong isn't fond _______________ doing puzzles very much.",
                "ans": [
                    "of"
                ],
                "exp": "fond of",
                "guide": "• Dịch nghĩa câu hỏi: Phong không thích _______________ giải đố cho lắm.\n• Từ vựng & Phiên âm: fond /fɒnd/ (adj): thích; puzzle /ˈpʌz.əl/ (n): trò chơi đố/xếp hình.\n• Công thức, dấu hiệu nhận biết: 'be (not) fond of + V-ing/N'. Trước chỗ trống là 'fond'.\n• Phân tích đáp án: Đáp án đúng là 'of' để tạo cụm \"isn't fond of doing puzzles\"."
            },
            {
                "q": "15. Peter spends one hour on the Internet almost everyday. He is keen _______________ surfing the net.",
                "ans": [
                    "on"
                ],
                "exp": "keen on",
                "guide": "• Dịch nghĩa câu hỏi: Peter dành một giờ trên mạng hầu như mỗi ngày. Cậu ấy thích _______________ lướt mạng.\n• Từ vựng & Phiên âm: keen /kiːn/ (adj): thích/hứng thú.\n• Công thức, dấu hiệu nhận biết: 'be keen on + V-ing/N'. Trước chỗ trống là 'keen'.\n• Phân tích đáp án: Đáp án đúng là 'on' để tạo cụm 'keen on surfing the net'."
            }
        ]
    },
    {
        "short": "Ex 4",
        "title": "EXERCISE 4: Complete the sentences with appropriate leisure activities.",
        "instruction": "Box: playing sport, doing, doing puzzles, messaging friends, doing DIY, surfing the net, spending, going",
        "type": "text",
        "items": [
            {
                "q": "1. Mai loves _______________ 30 minutes a day. She thinks puzzles are good for the brain.",
                "ans": [
                    "doing puzzles"
                ],
                "exp": "doing puzzles",
                "guide": "• Dịch nghĩa câu hỏi: Mai thích _______________ 30 phút mỗi ngày. Cô ấy nghĩ giải đố tốt cho trí não.\n• Từ vựng & Phiên âm: doing puzzles /ˈduː.ɪŋ ˈpʌz.əlz/: giải đố; brain /breɪn/ (n): trí não.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing'; vế sau nhắc đến 'puzzles are good for the brain'.\n• Phân tích đáp án: Đáp án đúng là 'doing puzzles' vì khớp trực tiếp với gợi ý 'puzzles' ở câu sau."
            },
            {
                "q": "2. My favourite leisure activity is _______________. I can make many things myself, such as paper flowers and bracelets.",
                "ans": [
                    "doing DIY"
                ],
                "exp": "doing DIY",
                "guide": "• Dịch nghĩa câu hỏi: Hoạt động giải trí yêu thích của mình là _______________. Mình có thể tự làm nhiều thứ, như hoa giấy và vòng tay.\n• Từ vựng & Phiên âm: doing DIY /ˈduː.ɪŋ ˌdiː.aɪˈwaɪ/: tự làm; bracelet /ˈbreɪ.slət/ (n): vòng tay.\n• Công thức, dấu hiệu nhận biết: 'Tự làm nhiều thứ' (make many things myself) chính là định nghĩa của DIY.\n• Phân tích đáp án: Đáp án đúng là 'doing DIY' vì phù hợp với việc tự làm hoa giấy và vòng tay."
            },
            {
                "q": "3. _______________ is a popular way for teens to spend their free time. Many of them send messages to each other every day.",
                "ans": [
                    "Messaging friends"
                ],
                "exp": "Messaging friends",
                "guide": "• Dịch nghĩa câu hỏi: _______________ là một cách phổ biến để thanh thiếu niên dành thời gian rảnh. Nhiều bạn gửi tin nhắn cho nhau mỗi ngày.\n• Từ vựng & Phiên âm: messaging friends /ˈmes.ɪdʒ.ɪŋ frendz/: nhắn tin cho bạn bè; popular /ˈpɒp.jə.lər/ (adj): phổ biến.\n• Công thức, dấu hiệu nhận biết: Đứng đầu câu làm chủ ngữ dùng V-ing; vế sau giải thích 'send messages to each other every day'.\n• Phân tích đáp án: Đáp án đúng là 'Messaging friends' vì tương ứng trực tiếp với việc gửi tin nhắn cho nhau hằng ngày."
            },
            {
                "q": "4. What do you like _______________ in your free time?",
                "ans": [
                    "doing"
                ],
                "exp": "like doing",
                "guide": "• Dịch nghĩa câu hỏi: Bạn thích _______________ gì vào thời gian rảnh?\n• Từ vựng & Phiên âm: do /duː/ (v): làm -> doing /ˈduː.ɪŋ/.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V' dùng để hỏi hoạt động giải trí nói chung.\n• Phân tích đáp án: Đáp án đúng là 'doing' để tạo câu hỏi tự nhiên 'What do you like doing in your free time?'."
            },
            {
                "q": "5. My brother is fond of _______________ with his friends. On Sundays, he usually plays football, goes swimming, or plays badminton with them.",
                "ans": [
                    "playing sport"
                ],
                "exp": "playing sport",
                "guide": "• Dịch nghĩa câu hỏi: Anh/Em trai mình thích _______________ cùng các bạn. Vào Chủ nhật, anh/em ấy thường chơi bóng đá, đi bơi hoặc chơi cầu lông với họ.\n• Từ vựng & Phiên âm: playing sport /ˈpleɪ.ɪŋ spɔːt/: chơi thể thao.\n• Công thức, dấu hiệu nhận biết: 'be fond of + V-ing'; câu sau liệt kê các môn thể thao (football, swimming, badminton).\n• Phân tích đáp án: Đáp án đúng là 'playing sport' vì khái quát các hoạt động thể thao được liệt kê ở câu sau."
            },
            {
                "q": "6. Do you fancy _______________ out for a drink?",
                "ans": [
                    "going"
                ],
                "exp": "fancy + V-ing: going",
                "guide": "• Dịch nghĩa câu hỏi: Bạn có hứng thú _______________ ra ngoài uống nước không?\n• Từ vựng & Phiên âm: going out /ˈɡəʊ.ɪŋ aʊt/: đi ra ngoài; fancy /ˈfænsi/ (v): thích, có hứng.\n• Công thức, dấu hiệu nhận biết: 'fancy + V-ing' (chỉ đi với V-ing).\n• Phân tích đáp án: Đáp án đúng là 'going' (cụm 'going out for a drink') theo sau 'fancy'."
            },
            {
                "q": "7. Some teenagers enjoy _______________ free time with their friends.",
                "ans": [
                    "spending"
                ],
                "exp": "enjoy + V-ing: spending",
                "guide": "• Dịch nghĩa câu hỏi: Một số thanh thiếu niên thích _______________ thời gian rảnh với bạn bè.\n• Từ vựng & Phiên âm: spending /ˈspen.dɪŋ/: dành (thời gian).\n• Công thức, dấu hiệu nhận biết: 'enjoy + V-ing'; cụm cố định 'spend free time with friends'.\n• Phân tích đáp án: Đáp án đúng là 'spending' để tạo cụm 'spending free time with their friends'."
            },
            {
                "q": "8. Tom spends one hour on the Internet almost every day. He is keen on _______________.",
                "ans": [
                    "surfing the net"
                ],
                "exp": "keen on + V-ing: surfing the net",
                "guide": "• Dịch nghĩa câu hỏi: Tom dành một giờ trên mạng hầu như mỗi ngày. Cậu ấy thích _______________.\n• Từ vựng & Phiên âm: surfing the net /ˈsɜː.fɪŋ ðə net/: lướt mạng.\n• Công thức, dấu hiệu nhận biết: 'be keen on + V-ing'; vế trước nhắc đến 'one hour on the Internet'.\n• Phân tích đáp án: Đáp án đúng là 'surfing the net' vì gắn với hoạt động trên mạng mỗi ngày."
            }
        ]
    },
    {
        "short": "Ex 5",
        "title": "EXERCISE 5: Choose the correct option of the verb in bracket.",
        "instruction": "Chọn đáp án đúng trong ngoặc.",
        "type": "mcq",
        "items": [
            {
                "q": "1. Many people prefer (surfing / surf) the Internet to reading books.",
                "opts": [
                    "surfing",
                    "surf"
                ],
                "ans": 0,
                "exp": "prefer + V-ing to + V-ing.",
                "guide": "• Dịch nghĩa câu hỏi: Nhiều người thích lướt mạng hơn đọc sách.\n• Giải nghĩa các phương án: surfing (dạng V-ing), surf (động từ nguyên mẫu).\n• Công thức, dấu hiệu nhận biết: Cấu trúc 'prefer + V-ing + to + V-ing' khi so sánh hai hoạt động.\n• Phân tích đáp án: Chọn A (surfing) vì sau 'prefer' ở đây đối chiếu với 'to reading books' nên dùng V-ing; B (surf) sai dạng danh động từ."
            },
            {
                "q": "2. They fancy dancing, but they rarely (going / go) to a discotheque.",
                "opts": [
                    "going",
                    "go"
                ],
                "ans": 1,
                "exp": "Thì hiện tại đơn với chủ ngữ 'they' và trạng từ tần suất 'rarely' -> go.",
                "guide": "• Dịch nghĩa câu hỏi: Họ thích khiêu vũ, nhưng họ hiếm khi đi đến quán khiêu vũ/sàn nhảy.\n• Giải nghĩa các phương án: going (V-ing), go (động từ nguyên mẫu).\n• Công thức, dấu hiệu nhận biết: Sau chủ ngữ số nhiều 'they' và trạng từ tần suất 'rarely' là động từ chính chia ở thì hiện tại đơn.\n• Phân tích đáp án: Chọn B (go) vì là động từ chính của mệnh đề sau 'but'; A (going) không thể làm vị ngữ chính khi thiếu trợ động từ/tobe."
            },
            {
                "q": "3. She enjoys (to make / making) crafts, especially birthday and greeting cards.",
                "opts": [
                    "to make",
                    "making"
                ],
                "ans": 1,
                "exp": "enjoy + V-ing -> making.",
                "guide": "• Dịch nghĩa câu hỏi: Cô ấy thích làm đồ thủ công, đặc biệt là thiệp sinh nhật và thiệp chúc mừng.\n• Giải nghĩa các phương án: to make (động từ nguyên mẫu có to), making (danh động từ V-ing).\n• Công thức, dấu hiệu nhận biết: Trong chương trình Global Success 8 Unit 1, 'enjoy + V-ing'.\n• Phân tích đáp án: Chọn B (making) vì 'enjoy' đi với V-ing; A (to make) không đúng cấu trúc với 'enjoy'."
            },
            {
                "q": "4. Would you mind (help / helping) me with the computer settings?",
                "opts": [
                    "help",
                    "helping"
                ],
                "ans": 1,
                "exp": "mind + V-ing -> helping.",
                "guide": "• Dịch nghĩa câu hỏi: Bạn có phiền giúp mình cài đặt máy tính không?\n• Giải nghĩa các phương án: help (nguyên mẫu), helping (V-ing).\n• Công thức, dấu hiệu nhận biết: Cấu trúc lời đề nghị lịch sự 'Would you mind + V-ing...?'.\n• Phân tích đáp án: Chọn B (helping) vì sau 'mind' bắt buộc dùng V-ing; A (help) sai cấu trúc."
            },
            {
                "q": "5. My grandfather doesn't like (watch / to watch) cartoons.",
                "opts": [
                    "watch",
                    "to watch"
                ],
                "ans": 1,
                "exp": "like + to V / V-ing -> to watch.",
                "guide": "• Dịch nghĩa câu hỏi: Ông mình không thích xem phim hoạt hình.\n• Giải nghĩa các phương án: watch (nguyên mẫu không to), to watch (động từ nguyên mẫu có to).\n• Công thức, dấu hiệu nhận biết: 'like' có thể đi với 'to V' hoặc 'V-ing'.\n• Phân tích đáp án: Chọn B (to watch) đúng dạng to-infinitive; A (watch) thiếu 'to' hoặc đuôi '-ing'."
            },
            {
                "q": "6. Jane prefers (visit / visiting) the beautiful beaches in Vietnam.",
                "opts": [
                    "visit",
                    "visiting"
                ],
                "ans": 1,
                "exp": "prefer + V-ing -> visiting.",
                "guide": "• Dịch nghĩa câu hỏi: Jane thích đi thăm những bãi biển đẹp ở Việt Nam hơn/thích.\n• Giải nghĩa các phương án: visit (nguyên mẫu), visiting (V-ing).\n• Công thức, dấu hiệu nhận biết: 'prefer + V-ing' khi diễn tả sở thích làm gì.\n• Phân tích đáp án: Chọn B (visiting) đúng dạng V-ing sau 'prefer'; A (visit) không đúng dạng."
            },
            {
                "q": "7. I'm into playing sport, especially table tennis. I (play / to play) table tennis almost every afternoon.",
                "opts": [
                    "play",
                    "to play"
                ],
                "ans": 0,
                "exp": "Động từ chính thì hiện tại đơn với 'I' -> play.",
                "guide": "• Dịch nghĩa câu hỏi: Mình thích chơi thể thao, đặc biệt là bóng bàn. Mình chơi bóng bàn hầu như mỗi buổi chiều.\n• Giải nghĩa các phương án: play (động từ nguyên mẫu), to play (to-infinitive).\n• Công thức, dấu hiệu nhận biết: Câu thứ hai là câu khẳng định thì hiện tại đơn với chủ ngữ 'I' và trạng từ 'almost every afternoon'.\n• Phân tích đáp án: Chọn A (play) vì đóng vai trò động từ chính sau 'I'; B (to play) không dùng làm động từ chính trực tiếp sau chủ ngữ."
            },
            {
                "q": "8. Do your parents love (going / go) to the cinema in their free time?",
                "opts": [
                    "going",
                    "go"
                ],
                "ans": 0,
                "exp": "love + V-ing -> going.",
                "guide": "• Dịch nghĩa câu hỏi: Bố mẹ bạn có thích đi xem phim vào thời gian rảnh không?\n• Giải nghĩa các phương án: going (V-ing), go (nguyên mẫu).\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'.\n• Phân tích đáp án: Chọn A (going) đúng dạng V-ing sau 'love'; B (go) thiếu 'to' hoặc '-ing'."
            },
            {
                "q": "9. My mother adores (to make / making) paper flowers very much.",
                "opts": [
                    "to make",
                    "making"
                ],
                "ans": 1,
                "exp": "adore + V-ing -> making.",
                "guide": "• Dịch nghĩa câu hỏi: Mẹ mình rất thích làm hoa giấy.\n• Giải nghĩa các phương án: to make (to V), making (V-ing).\n• Công thức, dấu hiệu nhận biết: Động từ 'adore' (rất thích, yêu mến) chỉ đi với V-ing.\n• Phân tích đáp án: Chọn B (making) vì 'adore + V-ing'; A (to make) sai quy tắc của 'adore'."
            },
            {
                "q": "10. Does she fancy (messaging / to message) her friends?",
                "opts": [
                    "messaging",
                    "to message"
                ],
                "ans": 0,
                "exp": "fancy + V-ing -> messaging.",
                "guide": "• Dịch nghĩa câu hỏi: Cô ấy có hứng nhắn tin cho bạn bè không?\n• Giải nghĩa các phương án: messaging (V-ing), to message (to V).\n• Công thức, dấu hiệu nhận biết: Động từ 'fancy' chỉ đi với V-ing.\n• Phân tích đáp án: Chọn A (messaging) vì 'fancy + V-ing'; B (to message) sai cấu trúc."
            }
        ]
    },
    {
        "short": "Ex 6",
        "title": "EXERCISE 6: Fill in each blank with the correct form(s) of the verb in bracket.",
        "instruction": "Chia dạng đúng của động từ trong ngoặc.",
        "type": "text",
        "items": [
            {
                "q": "1. Lan and Ann love (chat) _______________ each other in their free time.",
                "ans": [
                    "chatting",
                    "to chat"
                ],
                "exp": "love + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Lan và Ann thích trò chuyện với nhau vào thời gian rảnh.\n• Từ vựng & Phiên âm: chat /tʃæt/ (v): trò chuyện.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'.\n• Phân tích đáp án: Điền 'chatting' hoặc 'to chat' đều đúng ngữ pháp."
            },
            {
                "q": "2. What do Nam and Mark prefer (do) _______________ at the weekend?",
                "ans": [
                    "doing",
                    "to do"
                ],
                "exp": "prefer + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Nam và Mark thích làm gì vào cuối tuần?\n• Từ vựng & Phiên âm: prefer /prɪˈfɜː(r)/ (v): thích hơn.\n• Công thức, dấu hiệu nhận biết: 'prefer + V-ing / to V'.\n• Phân tích đáp án: Điền 'doing' hoặc 'to do' đều hợp lý."
            },
            {
                "q": "3. My sister hates (get) _______________ up early to do exercise.",
                "ans": [
                    "getting",
                    "to get"
                ],
                "exp": "hate + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Chị/Em gái mình ghét dậy sớm để tập thể dục.\n• Từ vựng & Phiên âm: hate /heɪt/ (v): ghét.\n• Công thức, dấu hiệu nhận biết: 'hate + V-ing / to V'.\n• Phân tích đáp án: Điền 'getting' hoặc 'to get' đều đúng."
            },
            {
                "q": "4. Some teenagers don't like (read) _______________ comic books.",
                "ans": [
                    "reading",
                    "to read"
                ],
                "exp": "like + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Một số thanh thiếu niên không thích đọc truyện tranh.\n• Từ vựng & Phiên âm: comic book /ˈkɒm.ɪk bʊk/ (n): truyện tranh.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V'.\n• Phân tích đáp án: Điền 'reading' hoặc 'to read' đều đúng."
            },
            {
                "q": "5. Does Tom fancy (cycle) _______________ in the park with his friends?",
                "ans": [
                    "cycling"
                ],
                "exp": "fancy + V-ing -> cycling.",
                "guide": "• Dịch nghĩa câu hỏi: Tom có thích đạp xe trong công viên với các bạn không?\n• Từ vựng & Phiên âm: cycle /ˈsaɪ.kəl/ (v): đạp xe.\n• Công thức, dấu hiệu nhận biết: 'fancy + V-ing' (chỉ dùng V-ing).\n• Phân tích đáp án: Điền 'cycling' (gấp đôi/bỏ 'e' thêm '-ing': cycle -> cycling)."
            },
            {
                "q": "6. In my leisure time, I love (knit) _______________, (build) _______________ dollhouses. (Nhập cách nhau dấu phẩy, vd: knitting, building)",
                "ans": [
                    "knitting, building",
                    "to knit, to build",
                    "knitting, to build",
                    "to knit, building"
                ],
                "exp": "love + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Vào thời gian rảnh, mình thích đan len, làm nhà búp bê.\n• Từ vựng & Phiên âm: knit /nɪt/ (v): đan; build /bɪld/ (v): xây, dựng, làm.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'; lưu ý 'knit' khi thêm '-ing' gấp đôi phụ âm cuối 't' -> 'knitting'.\n• Phân tích đáp án: Điền 'knitting, building' (hoặc các cặp 'to knit, to build' / 'knitting, to build' / 'to knit, building')."
            },
            {
                "q": "7. Nga detests (play) _______________ sport because it's tiring.",
                "ans": [
                    "playing"
                ],
                "exp": "detest + V-ing -> playing.",
                "guide": "• Dịch nghĩa câu hỏi: Nga cực kỳ ghét chơi thể thao vì nó mệt.\n• Từ vựng & Phiên âm: detest /dɪˈtest/ (v): ghét.\n• Công thức, dấu hiệu nhận biết: 'detest + V-ing'.\n• Phân tích đáp án: Điền 'playing' vì sau 'detest' dùng V-ing."
            },
            {
                "q": "8. Tom enjoys (do) _______________ puzzles, especially Sudoku.",
                "ans": [
                    "doing"
                ],
                "exp": "enjoy + V-ing -> doing.",
                "guide": "• Dịch nghĩa câu hỏi: Tom thích giải đố, đặc biệt là Sudoku.\n• Từ vựng & Phiên âm: enjoy /ɪnˈdʒɔɪ/ (v): thích.\n• Công thức, dấu hiệu nhận biết: 'enjoy + V-ing'.\n• Phân tích đáp án: Điền 'doing' vì sau 'enjoy' dùng V-ing."
            },
            {
                "q": "9. Do you love (spend) _______________ free time with other people?",
                "ans": [
                    "spending",
                    "to spend"
                ],
                "exp": "love + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Bạn có thích dành thời gian rảnh với người khác không?\n• Từ vựng & Phiên âm: spend /spend/ (v): dành.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'.\n• Phân tích đáp án: Điền 'spending' hoặc 'to spend' đều đúng."
            },
            {
                "q": "10. I love (spend) _______________ time with my family because it's a great way to connect with them.",
                "ans": [
                    "spending",
                    "to spend"
                ],
                "exp": "love + V-ing / to V.",
                "guide": "• Dịch nghĩa câu hỏi: Mình thích dành thời gian cho gia đình vì đó là cách tuyệt vời để kết nối với họ.\n• Từ vựng & Phiên âm: connect /kəˈnekt/ (v): kết nối.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'.\n• Phân tích đáp án: Điền 'spending' hoặc 'to spend' đều đúng."
            }
        ]
    },
    {
        "short": "Ex 7",
        "title": "EXERCISE 7: Complete the sentences using the correct form of the verbs in the box.",
        "instruction": "Box: come, play, practice, drive, cook, swim, high-jump, talk, run, repair, sew, recycle, learn, work",
        "type": "text",
        "items": [
            {
                "q": "1. Liz likes _______________ to our house.",
                "ans": [
                    "coming",
                    "to come"
                ],
                "exp": "coming / to come",
                "guide": "• Dịch nghĩa câu hỏi: Liz thích đến nhà chúng mình.\n• Từ vựng & Phiên âm: come /kʌm/ (v): đến.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V'.\n• Phân tích đáp án: Dùng 'coming' hoặc 'to come'."
            },
            {
                "q": "2. Nam hates _______________ video games.",
                "ans": [
                    "playing",
                    "to play"
                ],
                "exp": "playing / to play",
                "guide": "• Dịch nghĩa câu hỏi: Nam ghét chơi trò chơi điện tử.\n• Từ vựng & Phiên âm: play /pleɪ/ (v): chơi.\n• Công thức, dấu hiệu nhận biết: 'hate + V-ing / to V' + 'video games'.\n• Phân tích đáp án: Dùng 'playing' hoặc 'to play'."
            },
            {
                "q": "3. Mrs. Robinson doesn't like _______________ the car.",
                "ans": [
                    "driving",
                    "to drive"
                ],
                "exp": "driving / to drive",
                "guide": "• Dịch nghĩa câu hỏi: Bà Robinson không thích lái xe ô tô.\n• Từ vựng & Phiên âm: drive /draɪv/ (v): lái xe.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V' + 'the car'.\n• Phân tích đáp án: Dùng 'driving' hoặc 'to drive'."
            },
            {
                "q": "4. Do you like _______________ in the sea?",
                "ans": [
                    "swimming",
                    "to swim"
                ],
                "exp": "swimming / to swim",
                "guide": "• Dịch nghĩa câu hỏi: Bạn có thích bơi ở biển không?\n• Từ vựng & Phiên âm: swim /swɪm/ (v): bơi.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V' + 'in the sea'.\n• Phân tích đáp án: Dùng 'swimming' (gấp đôi 'm') hoặc 'to swim'."
            },
            {
                "q": "5. Ba is very good at _______________.",
                "ans": [
                    "high-jumping",
                    "running",
                    "swimming"
                ],
                "exp": "be good at + V-ing",
                "guide": "• Dịch nghĩa câu hỏi: Ba rất giỏi môn _______________.\n• Từ vựng & Phiên âm: high-jump /ˈhaɪ.dʒʌmp/ (n): nhảy cao.\n• Công thức, dấu hiệu nhận biết: 'be good at + V-ing / N'.\n• Phân tích đáp án: Dùng 'high-jumping' (hoặc 'running' / 'swimming')."
            },
            {
                "q": "6. Mr. Robinson loves _______________ to his neighbors.",
                "ans": [
                    "talking",
                    "to talk"
                ],
                "exp": "talking / to talk",
                "guide": "• Dịch nghĩa câu hỏi: Ông Robinson thích nói chuyện với hàng xóm.\n• Từ vựng & Phiên âm: talk /tɔːk/ (v): nói chuyện; neighbour /ˈneɪ.bər/ (n): hàng xóm.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V' + 'to his neighbors'.\n• Phân tích đáp án: Dùng 'talking' hoặc 'to talk'."
            },
            {
                "q": "7. Hoa thinks _______________ household appliances is very helpful to all girls.",
                "ans": [
                    "repairing"
                ],
                "exp": "repairing",
                "guide": "• Dịch nghĩa câu hỏi: Hoa nghĩ việc sửa chữa đồ gia dụng rất hữu ích cho các bạn gái.\n• Từ vựng & Phiên âm: repair /rɪˈpeər/ (v): sửa chữa; household appliance /ˈhaʊs.həʊld əˈplaɪ.əns/: thiết bị gia dụng.\n• Công thức, dấu hiệu nhận biết: Danh động từ làm chủ ngữ cho mệnh đề 'repairing household appliances...'.\n• Phân tích đáp án: Dùng 'repairing'."
            },
            {
                "q": "8. Hoa and Ba really like _______________.",
                "ans": [
                    "cooking",
                    "sewing",
                    "running"
                ],
                "exp": "like + V-ing",
                "guide": "• Dịch nghĩa câu hỏi: Hoa và Ba thực sự thích _______________.\n• Từ vựng & Phiên âm: cook /kʊk/ (v): nấu ăn; sew /səʊ/ (v): may vá.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing'.\n• Phân tích đáp án: Dùng 'cooking' (hoặc 'sewing' / 'running')."
            },
            {
                "q": "9. The students often collect waste paper for _______________ in the school Y & Y.",
                "ans": [
                    "recycling"
                ],
                "exp": "for + V-ing: recycling",
                "guide": "• Dịch nghĩa câu hỏi: Học sinh thường thu gom giấy vụn để tái chế trong đội TNTP/trường.\n• Từ vựng & Phiên âm: recycle /ˌriːˈsaɪ.kəl/ (v): tái chế; waste paper /weɪst ˈpeɪ.pər/: giấy vụn.\n• Công thức, dấu hiệu nhận biết: Sau giới từ 'for' dùng V-ing: 'for recycling'.\n• Phân tích đáp án: Dùng 'recycling'."
            },
            {
                "q": "10. The girls enjoy _______________ fitness exercises after class.",
                "ans": [
                    "doing",
                    "practising",
                    "practicing"
                ],
                "exp": "enjoy + V-ing",
                "guide": "• Dịch nghĩa câu hỏi: Các bạn nữ thích tập các bài tập thể dục sau giờ học.\n• Từ vựng & Phiên âm: fitness exercise /ˈfɪt.nəs ˈek.sə.saɪz/: bài tập thể dục.\n• Công thức, dấu hiệu nhận biết: 'enjoy + V-ing'.\n• Phân tích đáp án: Dùng 'doing' (hoặc 'practising' / 'practicing')."
            }
        ]
    },
    {
        "short": "Ex 8",
        "title": "EXERCISE 8: Complete the sentences with the correct form (to-infinitive or -ing form) of the verbs in the box.",
        "instruction": "Box: stay, watch, cycle, travel, get, make, do, eat, hang out, read, mind",
        "type": "text",
        "items": [
            {
                "q": "1. I don't _______________ at home to look after the children.",
                "ans": [
                    "mind staying"
                ],
                "exp": "don't mind + V-ing",
                "guide": "• Dịch nghĩa câu hỏi: Mình không ngại ở nhà trông bọn trẻ.\n• Từ vựng & Phiên âm: mind /maɪnd/ (v): ngại, phiền; stay at home /steɪ ət həʊm/: ở nhà.\n• Công thức, dấu hiệu nhận biết: 'don't mind + V-ing'.\n• Phân tích đáp án: Dùng 'mind staying'."
            },
            {
                "q": "2. She doesn't like _______________ up early in the morning, especially at the weekend.",
                "ans": [
                    "getting",
                    "to get"
                ],
                "exp": "getting / to get",
                "guide": "• Dịch nghĩa câu hỏi: Cô ấy không thích dậy sớm vào buổi sáng, nhất là vào cuối tuần.\n• Từ vựng & Phiên âm: get up /ɡet ʌp/ (v): thức dậy.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V'.\n• Phân tích đáp án: Dùng 'getting' hoặc 'to get'."
            },
            {
                "q": "3. I fancy _______________ out tonight because I'm too tired to cook.",
                "ans": [
                    "eating"
                ],
                "exp": "fancy + V-ing: eating",
                "guide": "• Dịch nghĩa câu hỏi: Tối nay mình muốn/thích đi ăn ngoài vì mình quá mệt để nấu ăn.\n• Từ vựng & Phiên âm: eat out /iːt aʊt/ (v): ăn ngoài; fancy /ˈfænsi/ (v): thích.\n• Công thức, dấu hiệu nhận biết: 'fancy + V-ing'.\n• Phân tích đáp án: Dùng 'eating'."
            },
            {
                "q": "4. My brother loves _______________ live football on TV.",
                "ans": [
                    "watching",
                    "to watch"
                ],
                "exp": "watching / to watch",
                "guide": "• Dịch nghĩa câu hỏi: Anh/Em trai mình thích xem bóng đá trực tiếp trên TV.\n• Từ vựng & Phiên âm: watch /wɒtʃ/ (v): xem; live /laɪv/ (adj/adv): trực tiếp.\n• Công thức, dấu hiệu nhận biết: 'love + V-ing / to V'.\n• Phân tích đáp án: Dùng 'watching' hoặc 'to watch'."
            },
            {
                "q": "5. Do people in your country like _______________ abroad on vacation?",
                "ans": [
                    "travelling",
                    "traveling",
                    "to travel"
                ],
                "exp": "travelling / traveling / to travel",
                "guide": "• Dịch nghĩa câu hỏi: Mọi người ở nước bạn có thích đi du lịch nước ngoài vào kỳ nghỉ không?\n• Từ vựng & Phiên âm: travel abroad /ˈtræv.əl əˈbrɔːd/: đi nước ngoài; vacation /veɪˈkeɪ.ʃən/ (n): kỳ nghỉ.\n• Công thức, dấu hiệu nhận biết: 'like + V-ing / to V'.\n• Phân tích đáp án: Dùng 'travelling', 'traveling' hoặc 'to travel'."
            },
            {
                "q": "6. Riding a bike is Lan's pleasure, but she detests _______________ in the rain.",
                "ans": [
                    "cycling"
                ],
                "exp": "detest + V-ing: cycling",
                "guide": "• Dịch nghĩa câu hỏi: Đi xe đạp là niềm vui của Lan, nhưng cô ấy ghét đạp xe dưới mưa.\n• Từ vựng & Phiên âm: cycle /ˈsaɪ.kəl/ (v): đạp xe; detest /dɪˈtest/ (v): ghét.\n• Công thức, dấu hiệu nhận biết: 'detest + V-ing'.\n• Phân tích đáp án: Dùng 'cycling'."
            },
            {
                "q": "7. As a child, he hated _______________ books, but now he finds it enjoyable.",
                "ans": [
                    "reading",
                    "to read"
                ],
                "exp": "reading / to read",
                "guide": "• Dịch nghĩa câu hỏi: Khi còn nhỏ, anh ấy ghét đọc sách, nhưng giờ anh ấy thấy việc đó thú vị.\n• Từ vựng & Phiên âm: read /riːd/ (v): đọc; enjoyable /ɪnˈdʒɔɪ.ə.bəl/ (adj): thú vị.\n• Công thức, dấu hiệu nhận biết: 'hate + V-ing / to V'.\n• Phân tích đáp án: Dùng 'reading' hoặc 'to read'."
            },
            {
                "q": "8. Minh is in good shape. He enjoys _______________ sport and exercise.",
                "ans": [
                    "doing"
                ],
                "exp": "enjoy + V-ing: doing",
                "guide": "• Dịch nghĩa câu hỏi: Minh có vóc dáng đẹp/khỏe mạnh. Cậu ấy thích chơi thể thao và tập thể dục.\n• Từ vựng & Phiên âm: in good shape /ɪn ɡʊd ʃeɪp/: có vóc dáng cân đối/khỏe mạnh.\n• Công thức, dấu hiệu nhận biết: 'enjoy + V-ing'.\n• Phân tích đáp án: Dùng 'doing'."
            },
            {
                "q": "9. Emily dislikes _______________ crafts, but she enjoys origami.",
                "ans": [
                    "making"
                ],
                "exp": "dislike + V-ing: making",
                "guide": "• Dịch nghĩa câu hỏi: Emily không thích làm đồ thủ công, nhưng cô ấy thích gấp giấy origami.\n• Từ vựng & Phiên âm: dislike /dɪsˈlaɪk/ (v): không thích; craft /krɑːft/ (n): đồ thủ công.\n• Công thức, dấu hiệu nhận biết: 'dislike + V-ing'.\n• Phân tích đáp án: Dùng 'making'."
            },
            {
                "q": "10. Nancy adores _______________ with her best friend Helen.",
                "ans": [
                    "hanging out"
                ],
                "exp": "adore + V-ing: hanging out",
                "guide": "• Dịch nghĩa câu hỏi: Nancy rất thích đi chơi với bạn thân Helen.\n• Từ vựng & Phiên âm: adore /əˈdɔːr/ (v): rất thích; hang out /hæŋ aʊt/ (v): đi chơi.\n• Công thức, dấu hiệu nhận biết: 'adore + V-ing'.\n• Phân tích đáp án: Dùng 'hanging out'."
            }
        ]
    },
    {
        "short": "Ex 9 (Read 1)",
        "title": "B. READING — EXERCISE 9: Choose the best option A, B, C or D.",
        "instruction": "Đọc đoạn văn và chọn đáp án đúng A, B, C hoặc D cho mỗi chỗ trống.",
        "passage": "My grandma and I share a pastime: knitting. She taught me how to (1) _________ when I was ten years old. In the evening, we both sit in front of the TV and knit. Now I can knit scarves, hats, and even sweaters. I remember last year I (2) _________ find a birthday present for my dad. Then I thought of knitting a sweater for him. I searched (3) _________ for a day, and finally I found the pattern that came with a YouTube video showing me how to make a sweater. It took me a week to finish it. Dad was so happy (4) _________ the present and said it was his favourite sweater. The best thing about knitting is that it makes you be (5) _________ careful and patient. Sometimes you drop stitches or hold the wool too tight, so you need to continually practise. My grandma says knitting is magical because you can create anything you want with just wool and a pair of needles. I love knitting!",
        "type": "mcq",
        "items": [
            {
                "q": "1.",
                "opts": [
                    "A. read",
                    "B. paint",
                    "C. knit",
                    "D. draw"
                ],
                "ans": 2,
                "exp": "Chủ đề đoạn văn là 'knitting' (đan len).",
                "guide": "• Dịch nghĩa câu hỏi: Chọn từ đúng để điền vào chỗ trống (1): 'Bà dạy tớ cách _______________ khi tớ mười tuổi.'\n• Giải nghĩa các phương án: A. read (đọc), B. paint (vẽ tranh), C. knit (đan len), D. draw (vẽ).\n• Bằng chứng trong bài đọc: Câu mở đầu 'My grandma and I share a pastime: knitting.' và 'In the evening, we both sit in front of the TV and knit.' cho thấy hoạt động chung của hai bà cháu là đan len.\n• Công thức, dấu hiệu nhận biết: 'how to + V' (cách làm gì).\n• Phân tích đáp án: Chọn C (knit) vì khớp trực tiếp với chủ đề đan len của đoạn văn; A, B, D không được nhắc tới là sở thích chung."
            },
            {
                "q": "2.",
                "opts": [
                    "A. had to",
                    "B. start",
                    "C. have to",
                    "D. began"
                ],
                "ans": 0,
                "exp": "Quá khứ 'last year' + 'had to find' (phải tìm).",
                "guide": "• Dịch nghĩa câu hỏi: Chọn từ/cụm từ đúng cho chỗ trống (2): 'Tớ nhớ năm ngoái tớ _______________ tìm một món quà sinh nhật cho bố.'\n• Giải nghĩa các phương án: A. had to (đã phải), B. start (bắt đầu - sai thì), C. have to (phải - sai thì), D. began (đã bắt đầu - thiếu 'to' trước 'find').\n• Bằng chứng trong bài đọc: 'I remember last year I ___ find a birthday present for my dad. Then I thought of knitting a sweater for him.'\n• Công thức, dấu hiệu nhận biết: 'last year' -> thì quá khứ đơn; 'have to + V' -> quá khứ 'had to + V'.\n• Phân tích đáp án: Chọn A (had to) vì đúng thì quá khứ đơn và đúng cấu trúc 'had to find'."
            },
            {
                "q": "3.",
                "opts": [
                    "A. stereo",
                    "B. radio",
                    "C. television",
                    "D. the Internet"
                ],
                "ans": 3,
                "exp": "Tìm mẫu và video hướng dẫn trên 'the Internet'.",
                "guide": "• Dịch nghĩa câu hỏi: Chọn đáp án đúng cho chỗ trống (3): 'Tớ đã tìm kiếm trên _______________ suốt một ngày, và cuối cùng tớ tìm thấy mẫu áo kèm video YouTube...'\n• Giải nghĩa các phương án: A. stereo (dàn âm thanh), B. radio (đài radio), C. television (ti-vi), D. the Internet (mạng Internet).\n• Bằng chứng trong bài đọc: '...I found the pattern that came with a YouTube video showing me how to make a sweater.' (YouTube hoạt động trên Internet).\n• Công thức, dấu hiệu nhận biết: 'search the Internet' (tìm kiếm trên mạng).\n• Phân tích đáp án: Chọn D (the Internet) vì YouTube thuộc Internet; A, B, C không phù hợp để tìm video hướng dẫn đan áo."
            },
            {
                "q": "4.",
                "opts": [
                    "A. about",
                    "B. with",
                    "C. on",
                    "D. at"
                ],
                "ans": 1,
                "exp": "happy with + something: hài lòng/vui với món quà.",
                "guide": "• Dịch nghĩa câu hỏi: Chọn giới từ đúng cho chỗ trống (4): 'Bố rất vui _______________ món quà và nói đó là chiếc áo len yêu thích của bố.'\n• Giải nghĩa các phương án: A. about, B. with, C. on, D. at.\n• Bằng chứng trong bài đọc: 'Dad was so happy ___ the present and said it was his favourite sweater.'\n• Công thức, dấu hiệu nhận biết: Tính từ 'happy with + something' = hài lòng/vui với điều gì/món quà.\n• Phân tích đáp án: Chọn B (with) vì tạo thành cụm đúng 'happy with the present'."
            },
            {
                "q": "5.",
                "opts": [
                    "A. more",
                    "B. many",
                    "C. the most",
                    "D. some"
                ],
                "ans": 0,
                "exp": "So sánh hơn với tính từ dài: 'more careful and patient'.",
                "guide": "• Dịch nghĩa câu hỏi: Chọn đáp án đúng cho chỗ trống (5): '...nó khiến bạn trở nên _______________ cẩn thận và kiên nhẫn.'\n• Giải nghĩa các phương án: A. more, B. many, C. the most, D. some.\n• Bằng chứng trong bài đọc: 'The best thing about knitting is that it makes you be ___ careful and patient.'\n• Công thức, dấu hiệu nhận biết: So sánh hơn với tính từ dài dùng 'more + adj' (không dùng 'the most' vì không có ngữ cảnh so sánh nhất 3 đối tượng trở lên).\n• Phân tích đáp án: Chọn A (more) vì tạo dạng so sánh hơn 'more careful and patient'."
            }
        ]
    },
    {
        "short": "Ex 10 (Read 2)",
        "title": "B. READING — EXERCISE 10: Read the passage and choose the best answer.",
        "instruction": "Đọc đoạn văn và chọn câu trả lời đúng nhất.",
        "passage": "Sport is one of the UK's most popular leisure activities, with two-thirds of all adults taking part in one or more sporting activities. Sadly, this is not true for children and young adults. Of all sporting activities, walking is by far the most popular for men and women of all ages. While men tend to dominate golf and \"cue sport\" such as snooker and billiards, women generally prefer swimming, keep-fit classes and yoga. The UK claims to be among the top five most successful nations in world sport. UK sportsmen and sportswomen hold over 50 world titles in a variety of sports, such as professional boxing, modern pentathlon, rowing, snooker, squash and motorcycle sports. The Government's view is that sport is an important component of regeneration and can have a beneficial effect in helping the development of run-down areas.",
        "type": "mcq",
        "items": [
            {
                "q": "1. Two-thirds of all adults taking part in _________",
                "opts": [
                    "A. one sporting activities",
                    "B. many sporting activities",
                    "C. one or more sporting activities",
                    "D. no sporting activities"
                ],
                "ans": 2,
                "exp": "'...taking part in one or more sporting activities.'",
                "guide": "• Dịch nghĩa câu hỏi: Hai phần ba người trưởng thành tham gia vào _________\n• Giải nghĩa các phương án: A. một hoạt động thể thao (sai ngữ pháp/nội dung), B. nhiều hoạt động thể thao, C. một hoặc nhiều hoạt động thể thao, D. không hoạt động thể thao nào.\n• Bằng chứng trong bài đọc: Câu 1 đoạn 1: '...with two-thirds of all adults taking part in one or more sporting activities.'\n• Phân tích đáp án: Chọn C vì sao chép chính xác ý từ bài đọc; các phương án A, B, D bóp méo hoặc thu hẹp thông tin."
            },
            {
                "q": "2. Among sporting activities, walking is the most popular for _________",
                "opts": [
                    "A. children",
                    "B. men and women",
                    "C. young adults",
                    "D. men only"
                ],
                "ans": 1,
                "exp": "'...walking is by far the most popular for men and women of all ages.'",
                "guide": "• Dịch nghĩa câu hỏi: Trong các hoạt động thể thao, đi bộ phổ biến nhất đối với _________\n• Giải nghĩa các phương án: A. trẻ em, B. nam giới và nữ giới, C. thanh niên, D. chỉ nam giới.\n• Bằng chứng trong bài đọc: Câu 3 đoạn 1: 'Of all sporting activities, walking is by far the most popular for men and women of all ages.'\n• Phân tích đáp án: Chọn B vì bài đọc nêu rõ 'for men and women of all ages'."
            },
            {
                "q": "3. Women generally like _________",
                "opts": [
                    "A. golf",
                    "B. keep-fit class",
                    "C. \"cue sports\"",
                    "D. swimming, keep-fit classes and yoga"
                ],
                "ans": 3,
                "exp": "'...women generally prefer swimming, keep-fit classes and yoga.'",
                "guide": "• Dịch nghĩa câu hỏi: Phụ nữ nhìn chung thích _________\n• Giải nghĩa các phương án: A. gôn, B. lớp giữ dáng, C. các môn thể thao cơ/bi-a, D. bơi lội, các lớp giữ dáng và yoga.\n• Bằng chứng trong bài đọc: Câu 4 đoạn 1: '...women generally prefer swimming, keep-fit classes and yoga.'\n• Phân tích đáp án: Chọn D vì liệt kê đầy đủ cả ba hoạt động mà bài đọc viết."
            },
            {
                "q": "4. UK sportsmen and sportswomen hold over 50 world titles in _________",
                "opts": [
                    "A. a variety of sport",
                    "B. \"cue sports\"",
                    "C. motorcycle sports",
                    "D. keep-fit classes"
                ],
                "ans": 0,
                "exp": "'...hold over 50 world titles in a variety of sports...'",
                "guide": "• Dịch nghĩa câu hỏi: Các vận động viên nam và nữ của Vương quốc Anh nắm giữ hơn 50 danh hiệu thế giới ở _________\n• Giải nghĩa các phương án: A. nhiều môn thể thao đa dạng, B. thể thao cơ, C. môn mô tô, D. lớp giữ dáng.\n• Bằng chứng trong bài đọc: Câu 2 đoạn 2: 'UK sportsmen and sportswomen hold over 50 world titles in a variety of sports...'\n• Phân tích đáp án: Chọn A vì 'a variety of sports' khớp trực tiếp với bài đọc."
            },
            {
                "q": "5. The Government's view is that sport can have a beneficial effect in helping the development of _________",
                "opts": [
                    "A. running activities",
                    "B. neglected areas",
                    "C. prosperous areas",
                    "D. remote areas"
                ],
                "ans": 1,
                "exp": "'run-down areas' đồng nghĩa với 'neglected areas' (khu vực kém phát triển/bị bỏ bê).",
                "guide": "• Dịch nghĩa câu hỏi: Quan điểm của Chính phủ là thể thao có thể mang lại tác dụng có lợi trong việc giúp phát triển _________\n• Giải nghĩa các phương án: A. các hoạt động chạy, B. các khu vực bị bỏ bê/kém phát triển, C. các khu vực thịnh vượng, D. các vùng sâu vùng xa.\n• Bằng chứng trong bài đọc: Câu cuối đoạn 2: '...can have a beneficial effect in helping the development of run-down areas.'\n• Từ vựng: run-down (adj) = xuống cấp, kém phát triển ~ neglected (bị bỏ bê/ít được quan tâm).\n• Phân tích đáp án: Chọn B vì 'neglected areas' tương đương nghĩa với 'run-down areas' trong văn cảnh."
            }
        ]
    },
    {
        "short": "Ex 11 (Write 1)",
        "title": "C. WRITING — EXERCISE 11: Rearrange the words and phrases to make complete sentences.",
        "instruction": "Sắp xếp các từ và cụm từ thành câu hoàn chỉnh.",
        "type": "text",
        "items": [
            {
                "q": "1. My / doing DIY / leisure activity / favourite / is /",
                "ans": [
                    "My favourite leisure activity is doing DIY",
                    "My favorite leisure activity is doing DIY"
                ],
                "exp": "My favourite leisure activity is doing DIY.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Từ vựng & Phiên âm: favourite /ˈfeɪ.vər.ɪt/ (adj): yêu thích; leisure activity /ˈleʒ.ər ækˈtɪv.ə.ti/: hoạt động giải trí.\n• Công thức, dấu hiệu nhận biết: S (My favourite leisure activity) + V (is) + C (doing DIY).\n• Phân tích đáp án: Câu đúng là 'My favourite leisure activity is doing DIY.'."
            },
            {
                "q": "2. My brother / doing puzzles / interested in / is",
                "ans": [
                    "My brother is interested in doing puzzles"
                ],
                "exp": "My brother is interested in doing puzzles.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Từ vựng & Phiên âm: interested in /ˈɪn.trə.stɪd ɪn/: hứng thú với.\n• Công thức, dấu hiệu nhận biết: S (My brother) + be (is) + interested in + V-ing (doing puzzles).\n• Phân tích đáp án: Câu đúng là 'My brother is interested in doing puzzles.'."
            },
            {
                "q": "3. My sister / hanging out / enjoys / her friends. / with /",
                "ans": [
                    "My sister enjoys hanging out with her friends"
                ],
                "exp": "My sister enjoys hanging out with her friends.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Từ vựng & Phiên âm: hang out with /hæŋ aʊt wɪð/: đi chơi với.\n• Công thức, dấu hiệu nhận biết: S (My sister) + enjoys + V-ing (hanging out with her friends).\n• Phân tích đáp án: Câu đúng là 'My sister enjoys hanging out with her friends.'."
            },
            {
                "q": "4. I love / with my family / free time / spending",
                "ans": [
                    "I love spending free time with my family"
                ],
                "exp": "I love spending free time with my family.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Từ vựng & Phiên âm: spend free time /spend friː taɪm/: dành thời gian rảnh.\n• Công thức, dấu hiệu nhận biết: S (I) + love + V-ing (spending free time with my family).\n• Phân tích đáp án: Câu đúng là 'I love spending free time with my family.'."
            },
            {
                "q": "5. Would / to go / you like to with me? / the cinema /",
                "ans": [
                    "Would you like to go to the cinema with me"
                ],
                "exp": "Would you like to go to the cinema with me?",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hỏi hoàn chỉnh.\n• Công thức, dấu hiệu nhận biết: Lời mời lịch sự: 'Would you like to + V + ... with me?'.\n• Phân tích đáp án: Câu đúng là 'Would you like to go to the cinema with me?'."
            },
            {
                "q": "6. They / about cooking. / crazy / are /",
                "ans": [
                    "They are crazy about cooking"
                ],
                "exp": "They are crazy about cooking.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Từ vựng & Phiên âm: crazy about /ˈkreɪ.zi əˈbaʊt/: say mê.\n• Công thức, dấu hiệu nhận biết: S (They) + are + crazy about + V-ing (cooking).\n• Phân tích đáp án: Câu đúng là 'They are crazy about cooking.'."
            },
            {
                "q": "7. What / leisure activities / do with your mum? / do / usually / you /",
                "ans": [
                    "What leisure activities do you usually do with your mum"
                ],
                "exp": "What leisure activities do you usually do with your mum?",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hỏi hoàn chỉnh.\n• Công thức, dấu hiệu nhận biết: Wh-question: What + leisure activities + do + S (you) + trạng từ tần suất (usually) + V (do) + with your mum?\n• Phân tích đáp án: Câu đúng là 'What leisure activities do you usually do with your mum?'."
            },
            {
                "q": "8. I / reading books / prefer / to music and drawing. / listening / to /",
                "ans": [
                    "I prefer reading books to listening to music and drawing"
                ],
                "exp": "I prefer reading books to listening to music and drawing.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Công thức, dấu hiệu nhận biết: 'prefer + V-ing (reading books) + to + V-ing (listening to music and drawing)'.\n• Phân tích đáp án: Câu đúng là 'I prefer reading books to listening to music and drawing.'."
            },
            {
                "q": "9. I'm / making models / not fond / of because / I'm not patient /",
                "ans": [
                    "I'm not fond of making models because I'm not patient",
                    "I am not fond of making models because I am not patient"
                ],
                "exp": "I'm not fond of making models because I'm not patient.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Công thức, dấu hiệu nhận biết: \"I'm not fond of + V-ing (making models) + because + mệnh đề nguyên nhân (I'm not patient)\".\n• Phân tích đáp án: Câu đúng là \"I'm not fond of making models because I'm not patient.\"."
            },
            {
                "q": "10. Some students / with their friends / enjoy / free time / spending /",
                "ans": [
                    "Some students enjoy spending free time with their friends"
                ],
                "exp": "Some students enjoy spending free time with their friends.",
                "guide": "• Dịch nghĩa câu hỏi: Sắp xếp các từ thành câu hoàn chỉnh.\n• Công thức, dấu hiệu nhận biết: S (Some students) + enjoy + V-ing (spending free time with their friends).\n• Phân tích đáp án: Câu đúng là 'Some students enjoy spending free time with their friends.'."
            }
        ]
    },
    {
        "short": "Ex 12 (Write 2)",
        "title": "C. WRITING — EXERCISE 12: Make sentences, using the words and phrases below to help you.",
        "instruction": "Viết câu hoàn chỉnh từ các từ gợi ý.",
        "type": "text",
        "items": [
            {
                "q": "1. I / be / fond of / swim / in the river.",
                "ans": [
                    "I am fond of swimming in the river",
                    "I'm fond of swimming in the river"
                ],
                "exp": "I am fond of swimming in the river.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Mình thích bơi ở sông.\n• Công thức, dấu hiệu nhận biết: 'be fond of + V-ing' -> I am fond of swimming in the river.\n• Phân tích đáp án: Chia 'be' thành 'am' (hoặc \"I'm\") và 'swim' thành 'swimming'."
            },
            {
                "q": "2. My brother / be / interested / find / new job.",
                "ans": [
                    "My brother is interested in finding a new job",
                    "My brother is interested in finding new job"
                ],
                "exp": "My brother is interested in finding a new job.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Anh/Em trai mình quan tâm đến việc tìm công việc mới.\n• Công thức, dấu hiệu nhận biết: 'be interested in + V-ing' -> My brother is interested in finding a new job.\n• Phân tích đáp án: Thêm giới từ 'in', đổi 'find' -> 'finding'."
            },
            {
                "q": "3. She / hate / get / up early.",
                "ans": [
                    "She hates getting up early",
                    "She hates to get up early"
                ],
                "exp": "She hates getting up early / to get up early.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Cô ấy ghét dậy sớm.\n• Công thức, dấu hiệu nhận biết: 'hate + V-ing / to V', chủ ngữ số ít 'She' thêm 's' vào 'hate'.\n• Phân tích đáp án: She hates getting up early (hoặc to get up early)."
            },
            {
                "q": "4. My child / bored with / play / with / the same picture.",
                "ans": [
                    "My child is bored with playing with the same picture"
                ],
                "exp": "My child is bored with playing with the same picture.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Con mình chán chơi với cùng một bức tranh.\n• Công thức, dấu hiệu nhận biết: 'be bored with + V-ing / N'.\n• Phân tích đáp án: My child is bored with playing with the same picture."
            },
            {
                "q": "5. My cousin / crazy about / play / computer / games",
                "ans": [
                    "My cousin is crazy about playing computer games"
                ],
                "exp": "My cousin is crazy about playing computer games.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Anh/Em họ mình say mê chơi trò chơi máy tính.\n• Công thức, dấu hiệu nhận biết: 'be crazy about + V-ing / N'.\n• Phân tích đáp án: My cousin is crazy about playing computer games."
            },
            {
                "q": "6. They / interested / play / badminton / after school",
                "ans": [
                    "They are interested in playing badminton after school"
                ],
                "exp": "They are interested in playing badminton after school.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Họ thích chơi cầu lông sau giờ học.\n• Công thức, dấu hiệu nhận biết: 'be interested in + V-ing / N'.\n• Phân tích đáp án: They are interested in playing badminton after school."
            },
            {
                "q": "7. I / not fond / make models / because / I / not patient.",
                "ans": [
                    "I am not fond of making models because I am not patient",
                    "I'm not fond of making models because I'm not patient"
                ],
                "exp": "I'm not fond of making models because I'm not patient.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Mình không thích làm mô hình vì mình không kiên nhẫn.\n• Công thức, dấu hiệu nhận biết: 'be not fond of + V-ing' + 'because'.\n• Phân tích đáp án: I'm not fond of making models because I'm not patient."
            },
            {
                "q": "8. Why / you / not interested / cook? because / often / burn myself",
                "ans": [
                    "Why are you not interested in cooking? Because I often burn myself",
                    "Why aren't you interested in cooking? Because I often burn myself"
                ],
                "exp": "Why aren't you interested in cooking? Because I often burn myself.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu hỏi và trả lời: Tại sao bạn không thích nấu ăn? Vì mình thường làm bỏng bản thân.\n• Công thức, dấu hiệu nhận biết: Câu hỏi với 'Why are you not / aren't you interested in + V-ing?'.\n• Phân tích đáp án: Why aren't you interested in cooking? Because I often burn myself."
            },
            {
                "q": "9. My friends keen / do judo / and / they / go / judo club / every Sunday",
                "ans": [
                    "My friends are keen on doing judo and they go to the judo club every Sunday"
                ],
                "exp": "My friends are keen on doing judo and they go to the judo club every Sunday.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Các bạn mình thích tập judo và họ đến câu lạc bộ judo mỗi Chủ nhật.\n• Công thức, dấu hiệu nhận biết: 'be keen on + V-ing'.\n• Phân tích đáp án: My friends are keen on doing judo and they go to the judo club every Sunday."
            },
            {
                "q": "10. Their children / be / afraid of / walk / on the street / night",
                "ans": [
                    "Their children are afraid of walking on the street at night"
                ],
                "exp": "Their children are afraid of walking on the street at night.",
                "guide": "• Dịch nghĩa câu hỏi: Viết câu từ gợi ý: Các con của họ sợ đi bộ trên phố vào ban đêm.\n• Công thức, dấu hiệu nhận biết: 'be afraid of + V-ing' và cụm 'at night'.\n• Phân tích đáp án: Their children are afraid of walking on the street at night."
            }
        ]
    },
    {
        "short": "Ex 13 (Write 3)",
        "title": "C. WRITING — EXERCISE 13: Rewrite the following sentences so that the meaning stays the same.",
        "instruction": "Viết lại câu sao cho nghĩa không đổi.",
        "type": "text",
        "items": [
            {
                "q": "1. I like playing football better than watching TV. → I prefer ...",
                "ans": [
                    "I prefer playing football to watching TV"
                ],
                "exp": "prefer + V-ing + to + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Mình thích chơi bóng đá hơn xem TV.\n• Công thức chuyển đổi: 'like V-ing better than V-ing' = 'prefer V-ing to V-ing'.\n• Phân tích đáp án: I prefer playing football to watching TV."
            },
            {
                "q": "2. Minh really likes to hang out with friends. → Minh really enjoys ...",
                "ans": [
                    "Minh really enjoys hanging out with friends"
                ],
                "exp": "enjoy + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Minh rất thích đi chơi với bạn bè.\n• Công thức chuyển đổi: 'like to V' / 'really like to V' = 'enjoy + V-ing'.\n• Phân tích đáp án: Minh really enjoys hanging out with friends."
            },
            {
                "q": "3. My sister doesn't like to get up early and prepare breakfast in the cold winter. → My sister hates ...",
                "ans": [
                    "My sister hates getting up early and preparing breakfast in the cold winter",
                    "My sister hates to get up early and prepare breakfast in the cold winter"
                ],
                "exp": "hate + V-ing / to V.",
                "guide": "• Dịch nghĩa câu gốc: Chị/Em gái mình không thích dậy sớm và chuẩn bị bữa sáng vào mùa đông lạnh giá.\n• Công thức chuyển đổi: 'not like to V' (không thích) ~ 'hate + V-ing / to V' (ghét).\n• Phân tích đáp án: My sister hates getting up early and preparing breakfast in the cold winter."
            },
            {
                "q": "4. Watching historical films is very interesting to my younger sister. → My younger sister enjoys ...",
                "ans": [
                    "My younger sister enjoys watching historical films"
                ],
                "exp": "enjoy + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Xem phim lịch sử rất thú vị đối với em gái mình.\n• Công thức chuyển đổi: 'Watching ... is interesting to sb' -> 'sb enjoys + V-ing'.\n• Phân tích đáp án: My younger sister enjoys watching historical films."
            },
            {
                "q": "5. The thing that I hate most is motor racing, (and I will never do it in my life) → I detest ...",
                "ans": [
                    "I detest motor racing"
                ],
                "exp": "detest + N/V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Điều mình ghét nhất là đua mô tô (và mình sẽ không bao giờ làm điều đó trong đời).\n• Công thức chuyển đổi: 'hate most' -> 'detest + N / V-ing'.\n• Phân tích đáp án: I detest motor racing."
            },
            {
                "q": "6. My brother likes swimming and sunbathing. → My brother is interested ...",
                "ans": [
                    "My brother is interested in swimming and sunbathing"
                ],
                "exp": "be interested in + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Anh/Em trai mình thích bơi lội và tắm nắng.\n• Công thức chuyển đổi: 'like + V-ing' ~ 'be interested in + V-ing'.\n• Phân tích đáp án: My brother is interested in swimming and sunbathing."
            },
            {
                "q": "7. It took Bill one hour to travel to his hometown! → Bill spent ...",
                "ans": [
                    "Bill spent one hour travelling to his hometown",
                    "Bill spent one hour traveling to his hometown",
                    "Bill spent an hour travelling to his hometown",
                    "Bill spent an hour traveling to his hometown"
                ],
                "exp": "spend + time + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Bill mất một giờ để đi về quê!\n• Công thức chuyển đổi: 'It took + O + time + to V' = 'S + spent + time + V-ing'.\n• Phân tích đáp án: Bill spent one hour travelling to his hometown."
            },
            {
                "q": "8. Nga dislikes doing any sports or exercises, (so her health is not good enough to study) → Nga doesn't like ...",
                "ans": [
                    "Nga doesn't like doing any sports or exercises",
                    "Nga doesn't like to do any sports or exercises"
                ],
                "exp": "doesn't like + V-ing / to V.",
                "guide": "• Dịch nghĩa câu gốc: Nga không thích tập thể dục thể thao (nên sức khỏe cô ấy không đủ tốt để học).\n• Công thức chuyển đổi: 'dislike + V-ing' = \"doesn't like + V-ing / to V\".\n• Phân tích đáp án: Nga doesn't like doing any sports or exercises."
            },
            {
                "q": "9. Some of my friends fancy making crafts. They often save money for some craft kits. → Some of my friends enjoy ...",
                "ans": [
                    "Some of my friends enjoy making crafts"
                ],
                "exp": "enjoy + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Một số bạn của mình thích làm đồ thủ công. Họ thường tiết kiệm tiền mua bộ dụng cụ thủ công.\n• Công thức chuyển đổi: 'fancy + V-ing' = 'enjoy + V-ing'.\n• Phân tích đáp án: Some of my friends enjoy making crafts."
            },
            {
                "q": "10. Going fishing in the rural areas is really enjoyable. → I really enjoy ...",
                "ans": [
                    "I really enjoy going fishing in the rural areas"
                ],
                "exp": "really enjoy + V-ing.",
                "guide": "• Dịch nghĩa câu gốc: Đi câu cá ở vùng nông thôn thực sự thú vị.\n• Công thức chuyển đổi: 'V-ing is enjoyable' -> 'I really enjoy + V-ing'.\n• Phân tích đáp án: I really enjoy going fishing in the rural areas."
            }
        ]
    },
    {
        "short": "Ex 14 (Word Form)",
        "title": "D. WORD FORMATION PRACTICE — EXERCISE 14: Fill in the blanks with the correct form of the words.",
        "instruction": "1. addict (n), addicted (adj), addictive (adj) | 2. advertise (v), advertisement (n) | 3. decide (v), decision (n) | 4. exist (v), existence (n) | 5. organise (v), organisation / organization (n)",
        "type": "text",
        "items": [
            {
                "q": "1. Many teenagers are _______________ to social media because they spend hours checking their phones.",
                "ans": [
                    "addicted"
                ],
                "exp": "be addicted to: nghiện.",
                "guide": "• Dịch nghĩa câu hỏi: Nhiều thanh thiếu niên bị _______________ mạng xã hội vì họ dành hàng giờ kiểm tra điện thoại.\n• Từ vựng & Phiên âm: addicted /əˈdɪk.tɪd/ (adj): nghiện; addict /ˈæd.ɪkt/ (n): người nghiện; addictive /əˈdɪk.tɪv/ (adj): gây nghiện.\n• Công thức, dấu hiệu nhận biết: Sau 'are' và trước 'to social media' dùng tính từ 'addicted' ('be addicted to').\n• Phân tích đáp án: Đáp án đúng là 'addicted'."
            },
            {
                "q": "2. After thinking carefully, she _______________ to join the English club.",
                "ans": [
                    "decided"
                ],
                "exp": "decide to V (quá khứ: decided).",
                "guide": "• Dịch nghĩa câu hỏi: Sau khi suy nghĩ kỹ, cô ấy _______________ tham gia câu lạc bộ tiếng Anh.\n• Từ vựng & Phiên âm: decide /dɪˈsaɪd/ (v): quyết định.\n• Công thức, dấu hiệu nhận biết: Sau chủ ngữ 'she' cần động từ chính chia ở quá khứ đơn: 'decided'.\n• Phân tích đáp án: Đáp án đúng là 'decided'."
            },
            {
                "q": "3. It was a difficult _______________ because he had to choose between two schools.",
                "ans": [
                    "decision"
                ],
                "exp": "Sau tính từ 'difficult' cần danh từ: decision.",
                "guide": "• Dịch nghĩa câu hỏi: Đó là một _______________ khó khăn vì cậu ấy phải chọn giữa hai trường.\n• Từ vựng & Phiên âm: decision /dɪˈsɪʒ.ən/ (n): sự quyết định.\n• Công thức, dấu hiệu nhận biết: Sau mạo từ 'a' và tính từ 'difficult' cần danh từ đếm được số ít: 'decision'.\n• Phân tích đáp án: Đáp án đúng là 'decision'."
            },
            {
                "q": "4. Some people believe that aliens _______________ on other planets.",
                "ans": [
                    "exist"
                ],
                "exp": "Động từ 'exist' (tồn tại).",
                "guide": "• Dịch nghĩa câu hỏi: Một số người tin rằng người ngoài hành tinh _______________ trên các hành tinh khác.\n• Từ vựng & Phiên âm: exist /ɪɡˈzɪst/ (v): tồn tại; alien /ˈeɪ.li.ən/ (n): người ngoài hành tinh.\n• Công thức, dấu hiệu nhận biết: Sau chủ ngữ số nhiều 'aliens' cần động từ nguyên mẫu 'exist'.\n• Phân tích đáp án: Đáp án đúng là 'exist'."
            },
            {
                "q": "5. That video game can be very _______________. Many children cannot stop playing it.",
                "ans": [
                    "addictive"
                ],
                "exp": "Sau 'very' cần tính từ: addictive (có tính gây nghiện).",
                "guide": "• Dịch nghĩa câu hỏi: Trò chơi điện tử đó có thể rất _______________. Nhiều trẻ em không thể ngừng chơi nó.\n• Từ vựng & Phiên âm: addictive /əˈdɪk.tɪv/ (adj): có tính gây nghiện.\n• Công thức, dấu hiệu nhận biết: Sau trạng từ chỉ mức độ 'very' và động từ nối 'be' dùng tính từ: 'addictive'.\n• Phân tích đáp án: Đáp án đúng là 'addictive'."
            },
            {
                "q": "6. Our class will _______________ a charity event next month.",
                "ans": [
                    "organise",
                    "organize"
                ],
                "exp": "Sau 'will' cần động từ nguyên mẫu: organise / organize.",
                "guide": "• Dịch nghĩa câu hỏi: Lớp chúng mình sẽ _______________ một sự kiện từ thiện vào tháng tới.\n• Từ vựng & Phiên âm: organise /ˈɔː.ɡə.naɪz/ (v): tổ chức; charity /ˈtʃær.ə.ti/ (n): từ thiện.\n• Công thức, dấu hiệu nhận biết: Sau trợ động từ 'will' dùng động từ nguyên mẫu: 'organise' (hoặc 'organize').\n• Phân tích đáp án: Đáp án đúng là 'organise' / 'organize'."
            },
            {
                "q": "7. This _______________ helps young people learn new skills.",
                "ans": [
                    "organisation",
                    "organization"
                ],
                "exp": "Sau 'This' cần danh từ: organisation / organization.",
                "guide": "• Dịch nghĩa câu hỏi: _______________ này giúp người trẻ học các kỹ năng mới.\n• Từ vựng & Phiên âm: organisation /ˌɔː.ɡə.naɪˈzeɪ.ʃən/ (n): tổ chức.\n• Công thức, dấu hiệu nhận biết: Sau 'This' và trước động từ 'helps' cần danh từ số ít chỉ tổ chức: 'organisation' / 'organization'.\n• Phân tích đáp án: Đáp án đúng là 'organisation' / 'organization'."
            },
            {
                "q": "8. The company wants to _______________ its new product on TV and social media.",
                "ans": [
                    "advertise"
                ],
                "exp": "want to + V: advertise.",
                "guide": "• Dịch nghĩa câu hỏi: Công ty muốn _______________ sản phẩm mới trên TV và mạng xã hội.\n• Từ vựng & Phiên âm: advertise /ˈæd.və.taɪz/ (v): quảng cáo.\n• Công thức, dấu hiệu nhận biết: Sau 'wants to' dùng động từ nguyên mẫu: 'advertise'.\n• Phân tích đáp án: Đáp án đúng là 'advertise'."
            },
            {
                "q": "9. I saw a funny _______________ for a new smartphone yesterday.",
                "ans": [
                    "advertisement"
                ],
                "exp": "Sau 'a funny' cần danh từ: advertisement.",
                "guide": "• Dịch nghĩa câu hỏi: Hôm qua mình thấy một _______________ hài hước cho một chiếc điện thoại thông minh mới.\n• Từ vựng & Phiên âm: advertisement /ədˈvɜː.tɪs.mənt/ (n): mẫu/bài quảng cáo.\n• Công thức, dấu hiệu nhận biết: Sau 'a funny' cần danh từ chỉ mẫu quảng cáo: 'advertisement'.\n• Phân tích đáp án: Đáp án đúng là 'advertisement'."
            },
            {
                "q": "10. The scientist is studying the _______________ of life in extreme environments.",
                "ans": [
                    "existence"
                ],
                "exp": "Sau mạo từ 'the' và trước 'of' cần danh từ: existence.",
                "guide": "• Dịch nghĩa câu hỏi: Nhà khoa học đang nghiên cứu _______________ của sự sống trong môi trường khắc nghiệt.\n• Từ vựng & Phiên âm: existence /ɪɡˈzɪs.təns/ (n): sự tồn tại.\n• Công thức, dấu hiệu nhận biết: Cụm danh từ 'the + N + of ...' -> 'the existence of life'.\n• Phân tích đáp án: Đáp án đúng là 'existence'."
            },
            {
                "q": "11. My brother is a computer game _______________. He plays games all night.",
                "ans": [
                    "addict"
                ],
                "exp": "Sau 'a computer game' cần danh từ chỉ người: addict.",
                "guide": "• Dịch nghĩa câu hỏi: Anh/Em trai mình là một _______________ game máy tính. Cậu ấy chơi game suốt đêm.\n• Từ vựng & Phiên âm: addict /ˈæd.ɪkt/ (n): người nghiện/say mê.\n• Công thức, dấu hiệu nhận biết: Sau 'a computer game' cần danh từ chỉ người: 'addict'.\n• Phân tích đáp án: Đáp án đúng là 'addict'."
            }
        ]
    },
    {
        "short": "Ex 15 (Read Ext 1)",
        "title": "E. READING PART 1: What does it say? Choose the correct letter, A, B or C.",
        "instruction": "Đọc thông báo/tin nhắn ngắn và chọn đáp án đúng A, B hoặc C.",
        "type": "mcq",
        "items": [
            {
                "q": "1. [Notice] This week's fitness class will be half an hour earlier, at 6.30 pm, and in the sports hall, not the gym! Next week's class will be back in the gym at the usual time.",
                "opts": [
                    "A. The fitness class will only last for half an hour this week.",
                    "B. There won't be a fitness class next week.",
                    "C. The fitness class will be somewhere different this week."
                ],
                "ans": 2,
                "exp": "Tuần này đổi sang 'sports hall' thay vì 'gym' -> somewhere different this week.",
                "guide": "• Dịch nghĩa câu hỏi: [Thông báo] Lớp thể dục tuần này sẽ sớm hơn nửa tiếng, lúc 6h30 tối, và ở nhà thi đấu thể thao (sports hall), không phải phòng gym! Lớp tuần sau sẽ trở lại phòng gym vào giờ thường lệ. -> Ý thông báo là gì?\n• Giải nghĩa các phương án: A. Lớp chỉ kéo dài nửa tiếng tuần này. B. Tuần sau không có lớp. C. Lớp diễn ra ở một địa điểm khác tuần này.\n• Bằng chứng trong thông báo: '...and in the sports hall, not the gym!'\n• Phân tích đáp án: Chọn C vì địa điểm đổi sang 'sports hall' thay vì 'gym'."
            },
            {
                "q": "2. [Message] Tara, we've run out of coffee! Can you get some at the supermarket when you're coming back from college this afternoon? I'll pay you back tomorrow. Daisy — What should Tara do?",
                "opts": [
                    "A. buy coffee tomorrow",
                    "B. go shopping on her way home",
                    "C. give Daisy some money to go to the supermarket"
                ],
                "ans": 1,
                "exp": "Mua cà phê ở siêu thị khi đang trên đường từ trường về nhà chiều nay.",
                "guide": "• Dịch nghĩa câu hỏi: [Tin nhắn] Tara, bọn mình hết cà phê rồi! Chiều nay trên đường từ trường cao đẳng về nhà, cậu mua giúp ở siêu thị được không? Mai tớ trả lại tiền. Daisy. -> Tara nên làm gì?\n• Giải nghĩa các phương án: A. mua cà phê ngày mai. B. đi mua sắm trên đường về nhà. C. đưa tiền cho Daisy đi siêu thị.\n• Bằng chứng trong tin nhắn: 'Can you get some at the supermarket when you're coming back from college this afternoon?'\n• Phân tích đáp án: Chọn B vì Tara ghé siêu thị mua khi đang trên đường về nhà chiều nay."
            },
            {
                "q": "3. [Sign] BANK OPENING HOURS: Monday-Friday 9 a.m. to 5 p.m. | Saturday 9 a.m. to 11 a.m. | The cash machine outside is in use 24 hours.",
                "opts": [
                    "A. You can't go into the bank on Saturday afternoons.",
                    "B. The cash machine can only be used when the bank is open.",
                    "C. The bank closes at the same time every day."
                ],
                "ans": 0,
                "exp": "Thứ Bảy chỉ mở từ 9 a.m. đến 11 a.m., buổi chiều không vào ngân hàng được.",
                "guide": "• Dịch nghĩa câu hỏi: [Biển báo] GIỜ MỞ CỬA NGÂN HÀNG: Thứ Hai - Thứ Sáu 9h sáng đến 5h chiều | Thứ Bảy 9h sáng đến 11h sáng | Cây rút tiền bên ngoài hoạt động 24/24.\n• Giải nghĩa các phương án: A. Bạn không thể vào ngân hàng vào các buổi chiều thứ Bảy. B. Cây rút tiền chỉ dùng khi ngân hàng mở. C. Ngân hàng đóng cửa cùng giờ mỗi ngày.\n• Bằng chứng trên biển báo: 'Saturday 9 a.m. to 11 a.m.' và 'outside is in use 24 hours'.\n• Phân tích đáp án: Chọn A vì thứ Bảy đóng cửa lúc 11 giờ sáng."
            },
            {
                "q": "4. [Note] Max, There's a problem with the shower. You can use it unless you want a cold one! Someone's coming to fix it this afternoon, so it'll be OK tomorrow. Mum",
                "opts": [
                    "A. Someone is mending the shower at the moment.",
                    "B. It isn't possible to have a hot shower this morning.",
                    "C. Max will have to take a cold shower tomorrow."
                ],
                "ans": 1,
                "exp": "Chiều mới sửa xong nên sáng nay không có nước nóng.",
                "guide": "• Dịch nghĩa câu hỏi: [Lời nhắn] Max, vòi hoa sen bị hỏng. Con có thể dùng trừ khi muốn tắm nước lạnh! Chiều nay có thợ tới sửa nên ngày mai sẽ ổn. Mẹ.\n• Giải nghĩa các phương án: A. Hiện tại đang có người sửa vòi hoa sen. B. Sáng nay không thể có nước nóng để tắm. C. Max sẽ phải tắm nước lạnh vào ngày mai.\n• Bằng chứng trong lời nhắn: 'You can use it unless you want a cold one! Someone's coming to fix it this afternoon...'\n• Phân tích đáp án: Chọn B vì sáng nay vòi nước nóng gặp sự cố, chiều mới sửa."
            },
            {
                "q": "5. [Text] Hi Mia, I might be late for the band practice tonight. I usually get the bus, but there are lots of delays this week. See you later. Henry — Why has Henry written the text?",
                "opts": [
                    "A. to warn Mia that he may not be on time",
                    "B. to remind Mia about delays on the buses",
                    "C. to ask which bus he should get to band practice"
                ],
                "ans": 0,
                "exp": "Henry báo trước rằng anh ấy có thể đến trễ giờ tập ban nhạc tối nay.",
                "guide": "• Dịch nghĩa câu hỏi: [Tin nhắn] Chào Mia, tối nay tớ có thể đến muộn buổi tập ban nhạc. Tớ thường đi xe buýt nhưng tuần này hay bị trễ chuyến. Hẹn gặp sau. Henry. -> Vì sao Henry nhắn tin?\n• Giải nghĩa các phương án: A. để báo trước rằng cậu ấy có thể đến không đúng giờ. B. để nhắc Mia về xe buýt trễ. C. để hỏi nên đi xe buýt nào.\n• Bằng chứng trong tin nhắn: 'I might be late for the band practice tonight.'\n• Phân tích đáp án: Chọn A ('warn' ở đây mang sắc thái báo trước/cảnh báo khả năng trễ giờ)."
            }
        ]
    },
    {
        "short": "Ex 16 (Read Ext 2)",
        "title": "E. READING PART 2 PRACTICE: Match the people (1-5) with the most suitable club (A-H).",
        "instruction": "Clubs: A. Think! | B. Games and chat | C. Action! | D. Come dine with me | E. Nature lovers | F. Party Plus | G. A world of food | H. City explorers",
        "type": "mcq",
        "items": [
            {
                "q": "1. Emma loves using her imagination in a creative way. She loves working on projects with other people, and she would like to visit places and see creative people at work.",
                "opts": [
                    "A. Think!",
                    "B. Games and chat",
                    "C. Action!",
                    "D. Come dine with me",
                    "E. Nature lovers",
                    "F. Party Plus",
                    "G. A world of food",
                    "H. City explorers"
                ],
                "ans": 2,
                "exp": "C (Action!): làm phim nhóm sáng tạo và đi thăm xưởng phim/chuyên gia.",
                "guide": "• Dịch nghĩa câu hỏi: Emma thích dùng trí tưởng tượng sáng tạo, thích làm dự án nhóm và muốn đến thăm nơi làm việc của người sáng tạo.\n• Bằng chứng mô tả CLB C (Action!): 'We are a film club... we make them!... small groups... trips to film studios to see how the professionals do things.'\n• Phân tích đáp án: Chọn C (Action!)."
            },
            {
                "q": "2. Marco loves making things, and he enjoys meeting people from other cultures. He would like to learn a skill that he can use outside the class.",
                "opts": [
                    "A. Think!",
                    "B. Games and chat",
                    "C. Action!",
                    "D. Come dine with me",
                    "E. Nature lovers",
                    "F. Party Plus",
                    "G. A world of food",
                    "H. City explorers"
                ],
                "ans": 6,
                "exp": "G (A world of food): học nấu ăn từ giáo viên 5 quốc gia và áp dụng ở nhà.",
                "guide": "• Dịch nghĩa câu hỏi: Marco thích làm ra đồ vật, thích gặp gỡ người từ các nền văn hóa khác và muốn học kỹ năng áp dụng ngoài lớp học.\n• Bằng chứng mô tả CLB G (A world of food): 'teach you to prepare delicious dishes!... trainers come from five countries... teach you how to create wonderful food in your own kitchen.'\n• Phân tích đáp án: Chọn G (A world of food)."
            },
            {
                "q": "3. Amina is interested in serious issues. She enjoys listening to talks and learning about life in other countries. She would also like to discuss her ideas and opinions with other people.",
                "opts": [
                    "A. Think!",
                    "B. Games and chat",
                    "C. Action!",
                    "D. Come dine with me",
                    "E. Nature lovers",
                    "F. Party Plus",
                    "G. A world of food",
                    "H. City explorers"
                ],
                "ans": 0,
                "exp": "A (Think!): thảo luận sự kiện quốc tế, xem phim/nghe diễn giả và trao đổi ý kiến.",
                "guide": "• Dịch nghĩa câu hỏi: Amina quan tâm các vấn đề nghiêm túc, thích nghe nói chuyện, tìm hiểu đời sống nước khác và thảo luận ý kiến với mọi người.\n• Bằng chứng mô tả CLB A (Think!): 'international events... informal discussion... watch a film from around the world and/or invite speakers...'\n• Phân tích đáp án: Chọn A (Think!)."
            },
            {
                "q": "4. Niko enjoys going to different places and meeting people from different backgrounds. He's also keen to find out about the place where he lives. He's especially interested in history.",
                "opts": [
                    "A. Think!",
                    "B. Games and chat",
                    "C. Action!",
                    "D. Come dine with me",
                    "E. Nature lovers",
                    "F. Party Plus",
                    "G. A world of food",
                    "H. City explorers"
                ],
                "ans": 7,
                "exp": "H (City explorers): khám phá thành phố, lịch sử xưa và nay, gặp gỡ nhóm khác.",
                "guide": "• Dịch nghĩa câu hỏi: Niko thích đi nhiều nơi, gặp người từ nhiều nền tảng khác nhau, tìm hiểu nơi mình sống và đặc biệt thích lịch sử.\n• Bằng chứng mô tả CLB H (City explorers): 'explore our own city... maps of the city, past and present, showing how it's changed... get together with groups from other towns and cities...'\n• Phân tích đáp án: Chọn H (City explorers)."
            },
            {
                "q": "5. Erica is keen to help other people. She enjoys events where there are crowds of people. She wants to learn skills she can use in a job when she finishes her studies.",
                "opts": [
                    "A. Think!",
                    "B. Games and chat",
                    "C. Action!",
                    "D. Come dine with me",
                    "E. Nature lovers",
                    "F. Party Plus",
                    "G. A world of food",
                    "H. City explorers"
                ],
                "ans": 5,
                "exp": "F (Party Plus): tổ chức sự kiện đông người gây quỹ từ thiện và rèn kỹ năng cho công việc tương lai.",
                "guide": "• Dịch nghĩa câu hỏi: Erica muốn giúp người khác, thích sự kiện đông người và muốn học kỹ năng phục vụ công việc sau khi ra trường.\n• Bằng chứng mô tả CLB F (Party Plus): 'organise street parties and concerts to raise money for local charities... work with a wide range of people, but you'll have a lot to offer future employers...'\n• Phân tích đáp án: Chọn F (Party Plus)."
            }
        ]
    }
];
