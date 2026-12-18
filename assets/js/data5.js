/* Dữ liệu Unit 5: Our Customs and Traditions - GLOBAL SUCCESS 8 - FROM THNLX */

const VOCAB_DATA = [
    { "id": 1, "group": "I. GETTING STARTED", "word": "admire", "pos": "v", "ipa": "/ədˈmaɪə(r)/", "mean": "ngưỡng mộ, khâm phục" },
    { "id": 2, "group": "I. GETTING STARTED", "word": "bloom", "pos": "v, n", "ipa": "/bluːm/", "mean": "nở hoa; hoa, sự nở hoa" },
    { "id": 3, "group": "I. GETTING STARTED", "word": "ornamental tree", "pos": "n phrase", "ipa": "/ˌɔːnəˈmentl ˈtriː/", "mean": "cây cảnh" },
    { "id": 4, "group": "I. GETTING STARTED", "word": "bamboo pole", "pos": "n phrase", "ipa": "/ˌbæmˈbuː pəʊl/", "mean": "cây nêu" },
    { "id": 5, "group": "I. GETTING STARTED", "word": "communal house", "pos": "n phrase", "ipa": "/kəˈmjuːnl haʊs/", "mean": "nhà rông, đình làng, nhà sinh hoạt cộng đồng" },
    { "id": 6, "group": "I. GETTING STARTED", "word": "decorative", "pos": "adj", "ipa": "/ˈdekərətɪv/", "mean": "có tính trang trí, dùng để trang trí" },
    { "id": 7, "group": "I. GETTING STARTED", "word": "item", "pos": "n", "ipa": "/ˈaɪtəm/", "mean": "món đồ, vật dụng" },
    { "id": 8, "group": "I. GETTING STARTED", "word": "lantern", "pos": "n", "ipa": "/ˈlæntən/", "mean": "đèn lồng" },
    { "id": 9, "group": "I. GETTING STARTED", "word": "pray", "pos": "v", "ipa": "/preɪ/", "mean": "cầu nguyện, lễ bái" },
    { "id": 10, "group": "I. GETTING STARTED", "word": "Buddhist", "pos": "n, adj", "ipa": "/ˈbʊdɪst/", "mean": "đạo Phật; thuộc Phật giáo" },
    { "id": 11, "group": "I. GETTING STARTED", "word": "square", "pos": "n", "ipa": "/skweə(r)/", "mean": "hình vuông; quảng trường" },

    { "id": 12, "group": "II. A CLOSER LOOK 1 & 2", "word": "alive", "pos": "adj", "ipa": "/əˈlaɪv/", "mean": "còn sống; vẫn tồn tại, sinh động" },
    { "id": 13, "group": "II. A CLOSER LOOK 1 & 2", "word": "carp", "pos": "n", "ipa": "/kɑːp/", "mean": "cá chép" },
    { "id": 14, "group": "II. A CLOSER LOOK 1 & 2", "word": "ceremony", "pos": "n", "ipa": "/ˈserəməni/", "mean": "nghi thức, nghi lễ" },
    { "id": 15, "group": "II. A CLOSER LOOK 1 & 2", "word": "coastal", "pos": "adj", "ipa": "/ˈkəʊstl/", "mean": "thuộc vùng duyên hải, ven biển" },
    { "id": 16, "group": "II. A CLOSER LOOK 1 & 2", "word": "family reunion", "pos": "n phrase", "ipa": "/ˈfæməli riːˈjuːniən/", "mean": "cuộc họp mặt, sum họp gia đình" },
    { "id": 17, "group": "II. A CLOSER LOOK 1 & 2", "word": "festival goer", "pos": "n phrase", "ipa": "/ˈfestɪvl ˈɡəʊə(r)/", "mean": "người tham dự, đi xem lễ hội" },
    { "id": 18, "group": "II. A CLOSER LOOK 1 & 2", "word": "kitchen gods", "pos": "n phrase", "ipa": "/ˈkɪtʃɪn ɡɒdz/", "mean": "Táo quân, các vị thần bếp" },
    { "id": 19, "group": "II. A CLOSER LOOK 1 & 2", "word": "longevity", "pos": "n", "ipa": "/lɒnˈdʒevəti/", "mean": "tuổi thọ, sự sống lâu" },
    { "id": 20, "group": "II. A CLOSER LOOK 1 & 2", "word": "martial arts", "pos": "n", "ipa": "/ˌmɑːʃl ˈɑːts/", "mean": "võ thuật" },
    { "id": 21, "group": "II. A CLOSER LOOK 1 & 2", "word": "offering", "pos": "n", "ipa": "/ˈɒfərɪŋ/", "mean": "lễ vật, đồ thờ cúng" },
    { "id": 22, "group": "II. A CLOSER LOOK 1 & 2", "word": "value", "pos": "n", "ipa": "/ˈvæljuː/", "mean": "giá trị" },
    { "id": 23, "group": "II. A CLOSER LOOK 1 & 2", "word": "worship", "pos": "v", "ipa": "/ˈwɜːʃɪp/", "mean": "tôn thờ, thờ phụng" },

    { "id": 24, "group": "III. COMMUNICATION", "word": "acrobatics", "pos": "n", "ipa": "/ˌækrəˈbætɪks/", "mean": "xiếc, các động tác nhào lộn" },
    { "id": 25, "group": "III. COMMUNICATION", "word": "bad spirit", "pos": "n phrase", "ipa": "/ˌbæd ˈspɪrɪt/", "mean": "tà ma, linh hồn xấu" },
    { "id": 26, "group": "III. COMMUNICATION", "word": "lion dance", "pos": "n phrase", "ipa": "/ˈlaɪən dɑːns/", "mean": "múa lân, múa sư tử" },
    { "id": 27, "group": "III. COMMUNICATION", "word": "spirit", "pos": "n", "ipa": "/ˈspɪrɪt/", "mean": "tinh thần; linh hồn" },
    { "id": 28, "group": "III. COMMUNICATION", "word": "table manners", "pos": "n phrase", "ipa": "/ˈteɪbl ˌmænəz/", "mean": "phép tắc ăn uống" },
    { "id": 29, "group": "III. COMMUNICATION", "word": "unicorn", "pos": "n", "ipa": "/ˈjuːnɪkɔːn/", "mean": "con kỳ lân" },

    { "id": 30, "group": "IV. SKILLS 1", "word": "atmosphere", "pos": "n", "ipa": "/ˈætməsfɪə(r)/", "mean": "bầu không khí; khí quyển" },
    { "id": 31, "group": "IV. SKILLS 1", "word": "contestant", "pos": "n", "ipa": "/kənˈtestənt/", "mean": "thí sinh, người tham gia cuộc thi" },
    { "id": 32, "group": "IV. SKILLS 1", "word": "family bonding", "pos": "n phrase", "ipa": "/ˈfæməli ˈbɒndɪŋ/", "mean": "sự gắn kết tình cảm gia đình" },
    { "id": 33, "group": "IV. SKILLS 1", "word": "maintain", "pos": "v", "ipa": "/meɪnˈteɪn/", "mean": "duy trì, gìn giữ" },
    { "id": 34, "group": "IV. SKILLS 1", "word": "release", "pos": "v", "ipa": "/rɪˈliːs/", "mean": "thả, phóng thích, giải phóng" },
    { "id": 35, "group": "IV. SKILLS 1", "word": "riverside", "pos": "n", "ipa": "/ˈrɪvəsaɪd/", "mean": "bờ sông, khu vực ven sông" },
    { "id": 36, "group": "IV. SKILLS 1", "word": "steamed", "pos": "adj", "ipa": "/stiːmd/", "mean": "được hấp, nấu bằng hơi nước" },
    { "id": 37, "group": "IV. SKILLS 1", "word": "valuable / invaluable", "pos": "adj", "ipa": "/ˈvæljuəbl/ ; /ɪnˈvæljuəbl/", "mean": "có giá trị; vô giá, cực kỳ hữu ích" },

    { "id": 38, "group": "V. SKILLS 2", "word": "mark", "pos": "v", "ipa": "/mɑːk/", "mean": "đánh dấu, ghi dấu, biểu thị" },
    { "id": 39, "group": "V. SKILLS 2", "word": "monk", "pos": "n", "ipa": "/mʌŋk/", "mean": "nhà sư" },
    { "id": 40, "group": "V. SKILLS 2", "word": "young rice", "pos": "n phrase", "ipa": "/jʌŋ raɪs/", "mean": "cốm, lúa non" }
];

const PRONUN_QUESTIONS = [
    {
        "q": "1.",
        "opts": ["A. atmosphere", "B. carp", "C. lantern", "D. value"],
        "ans": 1,
        "exp": "carp /kɑːp/ có nguyên âm dài /ɑː/, các từ còn lại có âm /æ/ (atmosphere /ˈætməsfɪə(r)/, lantern /ˈlæntən/, value /ˈvæljuː/).",
        "guide": "• Dịch nghĩa: Tìm từ có phần gạch chân phát âm khác.\n• Phiên âm: atmosphere /ˈætməsfɪə(r)/, carp /kɑːp/, lantern /ˈlæntən/, value /ˈvæljuː/.\n• Đáp án đúng: B."
    },
    {
        "q": "2.",
        "opts": ["A. offer", "B. contestant", "C. decorative", "D. effort"],
        "ans": 1,
        "exp": "contestant /kənˈtestənt/ có 'o' đọc là /ə/, các từ còn lại có âm /ɒ/ (offer /ˈɒfə(r)/, decorative /ˈdekərətɪv/, effort /ˈefət/).",
        "guide": "• Dịch nghĩa: Tìm từ có phần gạch chân phát âm khác.\n• Phiên âm: offer /ˈɒfə(r)/, contestant /kənˈtestənt/, decorative /ˈdekərətɪv/, effort /ˈefət/.\n• Đáp án đúng: B."
    },
    {
        "q": "3.",
        "opts": ["A. column", "B. nervous", "C. ceremony", "D. maintain"],
        "ans": 0,
        "exp": "column /ˈkɒləm/ có 'n' cuối là âm câm (không phát âm /n/), các từ còn lại phát âm /n/ (nervous /ˈnɜːvəs/, ceremony /ˈserəməni/, maintain /meɪnˈteɪn/).",
        "guide": "• Quy tắc: 'mn' ở cuối từ như column /ˈkɒləm/ thường câm 'n'.\n• Đáp án đúng: A."
    },
    {
        "q": "4.",
        "opts": ["A. monk", "B. maintain", "C. sink", "D. donkey"],
        "ans": 1,
        "exp": "maintain /meɪnˈteɪn/ có âm /n/, các từ còn lại có âm mũi /ŋ/ trước /k/ (monk /mʌŋk/, sink /sɪŋk/, donkey /ˈdɒŋki/).",
        "guide": "• Quy tắc: 'n' đứng trước /k/ thường phát âm là /ŋ/.\n• Đáp án đúng: B."
    },
    {
        "q": "5.",
        "opts": ["A. guarantee", "B. language", "C. goer", "D. god"],
        "ans": 1,
        "exp": "language /ˈlæŋɡwɪdʒ/ có 'g' cuối phát âm /dʒ/, các từ còn lại phát âm /ɡ/ (guarantee /ˌɡærənˈtiː/, goer /ˈɡəʊə(r)/, god /ɡɒd/).",
        "guide": "• 'g' trong language đọc là /dʒ/, các từ còn lại đọc là /ɡ/.\n• Đáp án đúng: B."
    },
    {
        "q": "6.",
        "opts": ["A. pray", "B. mark", "C. table", "D. celebration"],
        "ans": 1,
        "exp": "mark /mɑːk/ có âm /ɑː/, các từ còn lại có nguyên âm đôi /eɪ/ (pray /preɪ/, table /ˈteɪbl/, celebration /ˌselɪˈbreɪʃn/).",
        "guide": "• mark /mɑːk/ đọc là /ɑː/; pray, table, celebration có âm /eɪ/.\n• Đáp án đúng: B."
    },
    {
        "q": "7.",
        "opts": ["A. acrobatics", "B. admire", "C. bamboo", "D. family"],
        "ans": 1,
        "exp": "admire /ədˈmaɪə(r)/ có 'a' không nhấn đọc là /ə/, các từ còn lại đọc là /æ/ (acrobatics /ˌækrəˈbætɪks/, bamboo /ˌbæmˈbuː/, family /ˈfæməli/).",
        "guide": "• admire /ədˈmaɪə(r)/ đọc là /ə/; các từ còn lại đọc là /æ/.\n• Đáp án đúng: B."
    },
    {
        "q": "8.",
        "opts": ["A. popular", "B. offerings", "C. October", "D. organize"],
        "ans": 2,
        "exp": "October /ɒkˈtəʊbə(r)/ có 'o' đầu đọc là /ɒ/, các từ còn lại có âm /ə/ (popular /ˈpɒpjələ(r)/, offerings /ˈɒfərɪŋz/, organize /ˈɔːɡənaɪz/).",
        "guide": "• October /ɒkˈtəʊbə(r)/ đọc là /ɒ/; các từ còn lại đọc là /ə/.\n• Đáp án đúng: C."
    },
    {
        "q": "9.",
        "opts": ["A. accident", "B. dance", "C. autumn", "D. happen"],
        "ans": 2,
        "exp": "autumn /ˈɔːtəm/ có 'n' cuối câm (không phát âm /n/), các từ còn lại có âm /n/ (accident /ˈæksɪdənt/, dance /dɑːns/, happen /ˈhæpən/).",
        "guide": "• Quy tắc: 'mn' ở cuối từ như autumn /ˈɔːtəm/ thường câm 'n'.\n• Đáp án đúng: C."
    },
    {
        "q": "10.",
        "opts": ["A. thought", "B. weigh", "C. plough", "D. laugh"],
        "ans": 3,
        "exp": "laugh /lɑːf/ có 'gh' phát âm /f/, thought /θɔːt/ và weigh /weɪ/ có 'gh' câm, plough /plaʊ/ có 'gh' câm.",
        "guide": "• laugh /lɑːf/ có 'gh' phát âm là /f/.\n• Đáp án đúng: D."
    }
];

const PRACTICE_EXERCISES = [
    {
        "short": "Ex 1 (Pictures)",
        "title": "EXERCISE 1: Write the word / phrase from the box under the correct pictures.",
        "instruction": "Box: ornamental tree, blooming flowers, communal house, bamboo pole, wedding ceremony, family reunion, decorative items (8 mục a–h).",
        "type": "text",
        "items": [
            { "q": "a. Mục a (cây nêu):", "ans": ["bamboo pole"], "exp": "bamboo pole: cây nêu.", "guide": "• Từ vựng: bamboo pole = cây nêu." },
            { "q": "b. Mục b (nhà rông / đình làng):", "ans": ["communal house"], "exp": "communal house: nhà rông / đình làng.", "guide": "• Từ vựng: communal house = nhà rông, đình làng." },
            { "q": "c. Mục c (hoa nở):", "ans": ["blooming flowers"], "exp": "blooming flowers: hoa nở.", "guide": "• Từ vựng: blooming flowers = hoa đang nở." },
            { "q": "d. Mục d (cây cảnh):", "ans": ["ornamental tree"], "exp": "ornamental tree: cây cảnh.", "guide": "• Từ vựng: ornamental tree = cây cảnh." },
            { "q": "e. Mục e (đồ trang trí):", "ans": ["decorative items"], "exp": "decorative items: đồ trang trí.", "guide": "• Từ vựng: decorative items = các món đồ trang trí." },
            { "q": "f. Mục f (sum họp gia đình):", "ans": ["family reunion"], "exp": "family reunion: cuộc sum họp gia đình.", "guide": "• Từ vựng: family reunion = sum họp gia đình." },
            { "q": "g. Mục g (lễ cưới):", "ans": ["wedding ceremony"], "exp": "wedding ceremony: nghi lễ cưới.", "guide": "• Từ vựng: wedding ceremony = lễ cưới." },
            { "q": "h. Mục h (biến thể cụm từ trong box / lễ hội):", "ans": ["decorative items", "wedding ceremony", "family reunion", "bamboo pole"], "exp": "Kiểm tra lại nhãn hình ảnh h theo đề bài.", "guide": "• Đối chiếu với các cụm từ trong box của đề bài." }
        ]
    },
    {
        "short": "Ex 2 (Box 1)",
        "title": "EXERCISE 2: Complete each of the sentences with a suitable word or phrase from the box.",
        "instruction": "Box: custom, practise, keep, break, peach blossoms.",
        "type": "text",
        "items": [
            { "q": "1. The British decorate their Christmas trees and __________ presents under them.", "ans": ["practise", "keep", "put"], "exp": "Hoàn chỉnh nghĩa câu về phong tục Giáng sinh.", "guide": "• Dựa vào ngữ cảnh câu và từ vựng trong box." },
            { "q": "2. Tom likes to __________ the view from the hill.", "ans": ["admire", "enjoy"], "exp": "admire / enjoy the view: ngắm nhìn quang cảnh.", "guide": "• Động từ chỉ việc ngắm nhìn khung cảnh." },
            { "q": "3. This year, we will __________ with tradition and go on holiday instead of staying at home during Tet.", "ans": ["break"], "exp": "break with tradition: phá vỡ truyền thống / làm khác truyền thống.", "guide": "• Cụm từ: break with tradition." },
            { "q": "4. __________, children in the US go from house to house to ask for sweets on Halloween.", "ans": ["Traditionally"], "exp": "Traditionally: theo truyền thống.", "guide": "• Trạng từ đứng đầu câu chỉ thói quen truyền thống." },
            { "q": "5. Many Asians go to Buddhist temples to __________ for good luck.", "ans": ["pray"], "exp": "pray for good luck: cầu nguyện cho may mắn.", "guide": "• Cụm từ: pray for good luck." },
            { "q": "6. Holding a party to wish our grandparents longevity is one of the customs we __________ at Tet.", "ans": ["keep", "practise"], "exp": "keep / practise a custom: duy trì / thực hiện một phong tục.", "guide": "• Đi với danh từ 'customs' -> keep / practise." },
            { "q": "7. In many cultures, knocking on wood is a way to __________ away bad spirits.", "ans": ["keep", "drive"], "exp": "keep away bad spirits: xua đuổi tà ma.", "guide": "• Cụm: keep ... away." },
            { "q": "8. Organising a folk song club is one way for young people to __________ traditions alive.", "ans": ["keep"], "exp": "keep traditions alive: giữ cho truyền thống luôn sống động.", "guide": "• Cụm cố định: keep traditions alive." },
            { "q": "9. It’s becoming a __________ for young people to celebrate New Years in addition to Tet.", "ans": ["custom"], "exp": "a custom: một phong tục / thói quen.", "guide": "• Sau 'a' cần danh từ số ít -> custom." },
            { "q": "10. We usually visit Nhat Tan village to buy kumquat trees and __________.", "ans": ["peach blossoms"], "exp": "peach blossoms: hoa đào (đặc trưng làng Nhật Tân).", "guide": "• Làng Nhật Tân nổi tiếng với hoa đào -> peach blossoms." }
        ]
    },
    {
        "short": "Ex 3 (Box 2)",
        "title": "EXERCISE 3: Complete each of the sentences with a suitable word or phrase from the box.",
        "instruction": "Box: reunion, keep, practises, custom, Traditionally.",
        "type": "text",
        "items": [
            { "q": "1. My mum puts in a lot of effort to prepare __________ to worship our ancestors.", "ans": ["offerings"], "exp": "offerings: lễ vật thờ cúng tổ tiên.", "guide": "• Chuẩn bị lễ vật cúng tổ tiên -> offerings." },
            { "q": "2. We happened to see some locals __________ animals in their village temples.", "ans": ["worshipping", "worshiping"], "exp": "see + O + V-ing: bắt gặp ai đang làm gì.", "guide": "• Sau 'locals' cần dạng V-ing -> worshipping." },
            { "q": "3. It is becoming a __________ for many families in Viet Nam to celebrate Women’s Day and Family Day.", "ans": ["custom"], "exp": "custom: phong tục / thói quen.", "guide": "• Sau 'a' -> custom." },
            { "q": "4. __________, we hold the Spring Festival on the 15th of January in lunar calendar.", "ans": ["Traditionally"], "exp": "Traditionally: theo truyền thống.", "guide": "• Trạng từ đầu câu -> Traditionally." },
            { "q": "5. Janet is from a family of doctors, but she broke with __________ when she went to an art college.", "ans": ["tradition"], "exp": "broke with tradition: đi ngược truyền thống gia đình.", "guide": "• Cụm từ: break with tradition." },
            { "q": "6. The festival __________ gathered on the riverside to cheer the boat racers.", "ans": ["goers"], "exp": "festival goers: những người đi xem lễ hội.", "guide": "• Người tham dự lễ hội -> goers." },
            { "q": "7. Having dinner at my grandparents’ house on Saturdays is one of the customs our family __________.", "ans": ["keeps", "practises"], "exp": "Chủ ngữ 'our family' (số ít) -> keeps / practises.", "guide": "• Chia động từ số ít ở hiện tại đơn." },
            { "q": "8. Story telling is a great way to __________ the local tradition alive.", "ans": ["keep"], "exp": "keep the local tradition alive: giữ gìn truyền thống địa phương.", "guide": "• Cụm: keep ... alive." },
            { "q": "9. Kien was so tall that no one recognised him at the family __________ last summer.", "ans": ["reunion"], "exp": "family reunion: buổi sum họp gia đình.", "guide": "• Cụm từ: family reunion." },
            { "q": "10. Dragon-snake (Rong ran len may) is a __________ Vietnamese game for children. It is enjoyed for good __________.", "ans": ["traditional", "traditional, luck"], "exp": "traditional game; good luck.", "guide": "• Trò chơi truyền thống -> traditional." }
        ]
    },
    {
        "short": "Ex 4 (Articles 1)",
        "title": "EXERCISE 4: Choose the correct option in each sentence below.",
        "instruction": "Chọn mạo từ đúng (a / an / the / Ø).",
        "type": "text",
        "items": [
            { "q": "1. We went to Can Tho by an / a / the / Ø air.", "ans": ["Ø", "zero article"], "exp": "by + phương tiện (by air / by plane / by bus) -> không dùng mạo từ (Ø).", "guide": "• Đi bằng phương tiện/đường hàng không: by air -> Ø." },
            { "q": "2. The Ok Om Bok Festival takes place in the / a / Ø October.", "ans": ["Ø", "zero article"], "exp": "Trước tên tháng (October) -> Ø.", "guide": "• Không dùng mạo từ trước tên tháng -> Ø." },
            { "q": "3. I lost my watch on / at / the last day of my stay in Paris.", "ans": ["the"], "exp": "Trước số thứ tự / từ chỉ thứ tự (last) -> the.", "guide": "• Dùng 'the' trước 'last day'." },
            { "q": "4. What are some things I should know about a / the / Ø Vietnamese table manners?", "ans": ["Ø", "zero article"], "exp": "Danh từ số nhiều nói chung / tên riêng/quốc tịch trong ngữ cảnh chung -> Ø.", "guide": "• 'Vietnamese table manners' (nói chung) -> Ø." },
            { "q": "5. It takes more than a / an / Ø hour to drive to Can Tho.", "ans": ["an"], "exp": "'hour' /ˈaʊə(r)/ bắt đầu bằng nguyên âm -> an hour.", "guide": "• 'hour' phát âm bắt đầu bằng nguyên âm -> an." },
            { "q": "6. We often stay at home on New Year’s Eve but this year was an / the / Ø exception.", "ans": ["an"], "exp": "'exception' bắt đầu bằng nguyên âm 'e' -> an exception.", "guide": "• 'exception' bắt đầu bằng nguyên âm -> an." },
            { "q": "7. It’s a / Ø tradition for children to wake up early on Christmas Day.", "ans": ["a"], "exp": "'tradition' là danh từ đếm được số ít -> a tradition.", "guide": "• Danh từ đếm được số ít -> a." },
            { "q": "8. We went to the / a / Ø Chinese restaurant last night.", "ans": ["a"], "exp": "Nhắc đến một nhà hàng Trung Hoa lần đầu -> a Chinese restaurant.", "guide": "• Lần đầu nhắc đến -> a." },
            { "q": "9. It is a custom in my family to have a / an / Ø breakfast at home on Sundays.", "ans": ["Ø", "zero article"], "exp": "Không dùng mạo từ trước bữa ăn (have breakfast) -> Ø.", "guide": "• Trước tên bữa ăn (breakfast, lunch, dinner) -> Ø." },
            { "q": "10. When visiting a family home in some countries, you should bring the / a / Ø small gift with you.", "ans": ["a"], "exp": "'small gift' là danh từ đếm được số ít -> a small gift.", "guide": "• Danh từ đếm được số ít -> a." }
        ]
    },
    {
        "short": "Ex 5 (Articles 2)",
        "title": "EXERCISE 5: Complete the following sentences with a, an, the or Ø (zero article).",
        "instruction": "Điền a, an, the hoặc Ø.",
        "type": "text",
        "items": [
            { "q": "1. I brush my teeth twice ______ day.", "ans": ["a"], "exp": "twice a day: hai lần một ngày.", "guide": "• Chỉ tần suất: twice a day -> a." },
            { "q": "2. There is ______ cup and ______ two glasses on the table.", "ans": ["a, Ø", "a and Ø"], "exp": "'cup' số ít dùng 'a'; 'two glasses' đã có số đếm 'two' nên không dùng mạo từ (Ø).", "guide": "• 'a cup' và 'two glasses' (Ø)." },
            { "q": "3. My father gave me ______ ten-pound note.", "ans": ["a"], "exp": "'ten-pound' bắt đầu bằng phụ âm /t/ -> a ten-pound note.", "guide": "• 'ten' bắt đầu bằng phụ âm -> a." },
            { "q": "4. These days, many teenagers write ______ emails instead of letters.", "ans": ["Ø", "zero article"], "exp": "'emails' số nhiều nói chung -> Ø.", "guide": "• Danh từ số nhiều không xác định -> Ø." },
            { "q": "5. They bought ______ ice cream ______ my brother.", "ans": ["an, for"], "exp": "'ice cream' (một cây kem) bắt đầu bằng nguyên âm -> an ice cream for my brother.", "guide": "• an ice cream for my brother." },
            { "q": "6. My dad bought ______ ornamental kumquat tree for Tet.", "ans": ["an"], "exp": "'ornamental' bắt đầu bằng nguyên âm 'o' -> an ornamental kumquat tree.", "guide": "• Trước nguyên âm 'o' -> an." },
            { "q": "7. This is ______ love story and that is ______ interesting short story!", "ans": ["a, an"], "exp": "'love story' dùng 'a'; 'interesting' bắt đầu bằng nguyên âm 'i' dùng 'an'.", "guide": "• a love story ... an interesting short story." },
            { "q": "8. I don’t like that restaurant. ______ food there isn’t very good.", "ans": ["The"], "exp": "'The food there' đã được xác định cụ thể ở nhà hàng đó -> The.", "guide": "• Xác định cụ thể món ăn ở nhà hàng đó -> The." },
            { "q": "9. I usually have ______ orange every day.", "ans": ["an"], "exp": "'orange' bắt đầu bằng nguyên âm 'o' -> an orange.", "guide": "• Trước nguyên âm 'o' -> an." },
            { "q": "10. Don’t wear ______ hat when you go into a temple or a pagoda.", "ans": ["a"], "exp": "'hat' là danh từ đếm được số ít -> a hat.", "guide": "• Danh từ đếm được số ít -> a." }
        ]
    },
    {
        "short": "Ex 6 (Articles 3)",
        "title": "EXERCISE 6: Complete the following sentences with a, an, the or Ø (zero article).",
        "instruction": "Điền a, an, the hoặc Ø (lưu ý môn thể thao, môn học, ngôn ngữ, nhạc cụ).",
        "type": "text",
        "items": [
            { "q": "1. I like to play ______ chess with my grandfather.", "ans": ["Ø", "zero article"], "exp": "Chơi môn thể thao/trò chơi (play chess) -> Ø.", "guide": "• play + môn thể thao/trò chơi -> Ø." },
            { "q": "2. Would you like me to play ______ guitar for you?", "ans": ["the"], "exp": "Chơi nhạc cụ (play the guitar) -> the.", "guide": "• play + the + nhạc cụ -> the." },
            { "q": "3. The children are playing ______ badminton in the yard.", "ans": ["Ø", "zero article"], "exp": "Chơi môn thể thao (play badminton) -> Ø.", "guide": "• play + môn thể thao -> Ø." },
            { "q": "4. When my father was a young man he was interested in ______ Chemistry.", "ans": ["Ø", "zero article"], "exp": "Tên môn học (Chemistry) -> Ø.", "guide": "• Không dùng mạo từ trước tên môn học -> Ø." },
            { "q": "5. I speak ______ English and ______ French, but I don’t speak ______ Spanish.", "ans": ["Ø, Ø, Ø", "Ø"], "exp": "Tên ngôn ngữ (English, French, Spanish) -> Ø.", "guide": "• Không dùng mạo từ trước tên ngôn ngữ -> Ø." },
            { "q": "6. ______ Gymnastics is very popular in our country.", "ans": ["Ø", "zero article"], "exp": "Tên môn thể thao/môn học (Gymnastics) -> Ø.", "guide": "• Gymnastics -> Ø." },
            { "q": "7. My brother is a great specialist in ______ Physics.", "ans": ["Ø", "zero article"], "exp": "Tên môn học (Physics) -> Ø.", "guide": "• Physics -> Ø." },
            { "q": "8. ______ Vietnamese are very friendly and hard-working.", "ans": ["The"], "exp": "The + quốc tịch chỉ toàn thể dân tộc -> The Vietnamese.", "guide": "• The Vietnamese = người Việt Nam." },
            { "q": "9. ______ Chinese language is rather difficult.", "ans": ["The"], "exp": "Khi có từ 'language' đi kèm -> The Chinese language.", "guide": "• The + [quốc tịch] + language -> The." },
            { "q": "10. The kids like playing ______ hide and seek.", "ans": ["Ø", "zero article"], "exp": "Tên trò chơi (hide and seek) -> Ø.", "guide": "• play + trò chơi -> Ø." }
        ]
    },
    {
        "short": "Ex 7 (Kate Fest)",
        "title": "EXERCISE 7: Read the following passage and choose the best option A, B, C or D — The Kate Festival",
        "instruction": "Đọc đoạn văn về Lễ hội Katê của người Chăm và chọn đáp án đúng.",
        "passage": "The Kate Festival is the most important festival of the Cham in Viet Nam. It is held for three days at the beginning of October. The main ceremony takes (1) __________ in PoRome, PoNugar, and PoKlong Garai towers in Ninh Thuan Province. The festival helps people remember Cham heroes and (2) __________ their ancestors. It is also a time for people to relax, visit each other, and wish others (3) __________ luck. For festival goers, it is a great opportunity to (4) __________ the beauty in the Cham culture. The ceremony starts with people calling their ancestors and gods. Then, they pray for health and prosperity. The festival follows with traditional music and dance performances. The festival is full (5) __________ sounds and colours, and is a wonderful time for both the locals and visitors.",
        "type": "mcq",
        "items": [
            { "q": "1. Chọn từ điền vào chỗ trống (1) — 'takes ______ in...':", "opts": ["A. time", "B. place", "C. effort", "D. occasion"], "ans": 1, "exp": "take place: diễn ra, tổ chức.", "guide": "• Cụm từ: take place = diễn ra.\n• Đáp án đúng: B." },
            { "q": "2. Chọn từ điền vào chỗ trống (2) — '...remember Cham heroes and ______ their ancestors':", "opts": ["A. worship", "B. miss", "C. offer", "D. pray"], "ans": 0, "exp": "worship their ancestors: thờ cúng tổ tiên.", "guide": "• Thờ cúng tổ tiên -> worship.\n• Đáp án đúng: A." },
            { "q": "3. Chọn từ điền vào chỗ trống (3) — '...wish others ______ luck':", "opts": ["A. happy", "B. nice", "C. good", "D. lucky"], "ans": 2, "exp": "wish someone good luck: chúc ai may mắn.", "guide": "• Cụm từ: good luck.\n• Đáp án đúng: C." },
            { "q": "4. Chọn từ điền vào chỗ trống (4) — '...opportunity to ______ the beauty in the Cham culture':", "opts": ["A. take", "B. show", "C. look", "D. experience"], "ans": 3, "exp": "experience the beauty: trải nghiệm vẻ đẹp.", "guide": "• Trải nghiệm nét đẹp văn hóa -> experience.\n• Đáp án đúng: D." },
            { "q": "5. Chọn từ điền vào chỗ trống (5) — 'The festival is full ______ sounds and colours...':", "opts": ["A. of", "B. with", "C. for", "D. harmful"], "ans": 0, "exp": "be full of + N: tràn ngập...", "guide": "• Tính từ: full of.\n• Đáp án đúng: A." }
        ]
    },
    {
        "short": "Ex 8 (Longevity)",
        "title": "EXERCISE 8: Read the passage. Circle the best answer A, B, or C — A Longevity Celebration",
        "instruction": "Đọc bài đọc về Lễ mừng thọ ở làng Bình An và chọn đáp án A, B hoặc C.",
        "passage": "On the fifth day of Tet, Binh An Village holds a longevity celebration for elderly people over 70. This tradition has continued for centuries in the village.\nIn the morning, everyone dresses nicely and walks to the village temple. According to tradition, the elderly wear traditional ao dai. They sit at the most honourable place. The village leaders congratulate them. They offer each “longevity flag” and a bunch of flowers. Then, each family takes photographs with their elders. At noon, families hold a home party for their elders. It is customary for the family members to cook for their elders. The special dishes served are five-colour sticky rice, steamed chicken, spring rolls, and deep-fried fish.\nThe longevity celebration is important to all villagers. It is an opportunity for them to show their respect to the elders. It is also a great time for family gatherings.",
        "type": "mcq",
        "items": [
            { "q": "1. What is the passage mainly about?", "opts": ["A. celebration for the elderly.", "B. spring festival.", "C. cooking contest."], "ans": 0, "exp": "Bài đọc nói về lễ mừng thọ cho người cao tuổi (over 70).", "guide": "• Nội dung chính: lễ mừng người cao tuổi -> A." },
            { "q": "2. How do people go to the village temple?", "opts": ["A. By car.", "B. By motorbike.", "C. On foot."], "ans": 2, "exp": "Thông tin: 'everyone dresses nicely and walks to the village temple' -> đi bộ (On foot).", "guide": "• 'walks to the village temple' = On foot -> C." },
            { "q": "3. According to the passage, what do the elders NOT do during the official ceremony?", "opts": ["A. Sit at an honourable place.", "B. Take photographs of the event.", "C. Receive congratulations from other people."], "ans": 1, "exp": "Bài viết nêu người lớn tuổi ngồi ở vị trí trang trọng, nhận lời chúc mừng và chụp ảnh cùng gia đình, không nêu việc tự chụp ảnh sự kiện.", "guide": "• Đối chiếu đoạn 2 -> B." },
            { "q": "4. Who cooks at the home party?", "opts": ["A. The elderly.", "B. The nearby restaurant.", "C. The family members."], "ans": 2, "exp": "Thông tin: 'It is customary for the family members to cook for their elders'.", "guide": "• Thành viên gia đình nấu ăn -> C." },
            { "q": "5. The celebration is important to Binh An villagers because", "opts": ["A. it shows that they respect the elders.", "B. it is an opportunity to admire their culture.", "C. it is a great opportunity for them to gather."], "ans": 0, "exp": "Thông tin: 'It is an opportunity for them to show their respect to the elders' (cũng gắn với sum họp gia đình).", "guide": "• Thể hiện sự kính trọng người lớn tuổi -> A." }
        ]
    },
    {
        "short": "Ex 9 (Make Sent)",
        "title": "EXERCISE 9: Make sentences using the words and phrases below.",
        "instruction": "Viết câu hoàn chỉnh từ các từ/cụm từ đã cho.",
        "type": "text",
        "items": [
            { "q": "1. I think we should buy this ornamental tree.", "ans": ["I think we should buy this ornamental tree"], "exp": "I think we should buy this ornamental tree.", "guide": "• Câu hoàn chỉnh: I think we should buy this ornamental tree." },
            { "q": "2. My mum made the spring rolls for the longevity party.", "ans": ["My mum made the spring rolls for the longevity party"], "exp": "My mum made the spring rolls for the longevity party.", "guide": "• Câu hoàn chỉnh: My mum made the spring rolls for the longevity party." },
            { "q": "3. I will bring some food to the party on Saturday.", "ans": ["I will bring some food to the party on Saturday"], "exp": "I will bring some food to the party on Saturday.", "guide": "• Câu hoàn chỉnh: I will bring some food to the party on Saturday." },
            { "q": "4. Traditionally, the Khmers use the festival to thank the Moon God for giving them a good harvest.", "ans": ["Traditionally, the Khmers use the festival to thank the Moon God for giving them a good harvest"], "exp": "Traditionally, the Khmers use the festival to thank the Moon God for giving them a good harvest.", "guide": "• Câu hoàn chỉnh theo ngữ pháp chuẩn." },
            { "q": "5. When attending the Ok Om Bok, the religious ceremony, you shouldn’t wear shorts or sleeveless shirt.", "ans": ["When attending the Ok Om Bok, the religious ceremony, you shouldn't wear shorts or sleeveless shirt", "When attending the Ok Om Bok, the religious ceremony, you shouldn't wear shorts or a sleeveless shirt"], "exp": "Lưu ý trang phục trang nghiêm khi tham dự lễ tôn giáo.", "guide": "• Dùng 'shouldn't' để khuyên không nên mặc trang phục không phù hợp." },
            { "q": "6. Tourists should dress up for the Moon God offering ceremony.", "ans": ["Tourists should dress up for the Moon God offering ceremony"], "exp": "Tourists should dress up for the Moon God offering ceremony.", "guide": "• dress up: ăn mặc chỉnh tề, đẹp đẽ." },
            { "q": "7. Tourists should keep quiet when the monks and the elders are talking.", "ans": ["Tourists should keep quiet when the monks and the elders are talking"], "exp": "Tourists should keep quiet when the monks and the elders are talking.", "guide": "• keep quiet: giữ im lặng." },
            { "q": "8. Tourists shouldn’t climb on the animal statues in the temple ground.", "ans": ["Tourists shouldn't climb on the animal statues in the temple ground"], "exp": "Tourists shouldn't climb on the animal statues in the temple ground.", "guide": "• Không leo trèo lên tượng trong khuôn viên chùa/đền." },
            { "q": "9. You shouldn’t refuse young rice when the elders offer it to you.", "ans": ["You shouldn't refuse young rice when the elders offer it to you"], "exp": "You shouldn't refuse young rice when the elders offer it to you.", "guide": "• Không nên từ chối cốm khi người lớn tuổi mời." },
            { "q": "10. He thanked the host for the enjoyable party.", "ans": ["He thanked the host for the enjoyable party"], "exp": "He thanked the host for the enjoyable party.", "guide": "• thank someone for something." }
        ]
    },
    {
        "short": "Ex 10 (Word Order)",
        "title": "EXERCISE 10: Put the words in order to make sentences.",
        "instruction": "Sắp xếp các từ đã cho thành câu hoàn chỉnh.",
        "type": "text",
        "items": [
            { "q": "1. If/ a/ should/ Vietnamese home/ bring/ invited/ to/ gift/ you/ a/ small", "ans": ["If invited to a Vietnamese home, you should bring a small gift"], "exp": "If invited to a Vietnamese home, you should bring a small gift.", "guide": "• Cấu trúc: If (you are) invited to..., S + should + V." },
            { "q": "2. as/ custom/ ojigi/ bowing/ in/ Known/ is/ important/ Japan/ an", "ans": ["Known as ojigi, bowing is an important custom in Japan"], "exp": "Known as ojigi, bowing is an important custom in Japan.", "guide": "• Chủ ngữ chính là 'bowing', vị ngữ 'is an important custom in Japan'." },
            { "q": "3. greeting/ shake hands/ when/ saying/ The Vietnamese/ and/ both/ when/ good-bye", "ans": ["The Vietnamese shake hands both when greeting and when saying good-bye"], "exp": "The Vietnamese shake hands both when greeting and when saying good-bye.", "guide": "• Cấu trúc: both when + V-ing and when + V-ing." },
            { "q": "4. don’t/ wear/ a/ You/ tie/ to/ have to/ dinner party/ if/ want to/ you/ don’t/ a", "ans": ["You don't have to wear a tie to a dinner party if you don't want to"], "exp": "You don't have to wear a tie to a dinner party if you don't want to.", "guide": "• don't have to + V: không cần thiết phải làm gì." },
            { "q": "5. taking off/ when/ house/ a/ It’s/ entering/ the Japanese/ shoes/ custom/ of", "ans": ["It's the custom of the Japanese to take off shoes when entering a house", "It's a custom of the Japanese to take off shoes when entering a house"], "exp": "It's the/a custom of the Japanese to take off shoes when entering a house.", "guide": "• Cấu trúc: It's the/a custom of + sb + to V." },
            { "q": "6. follow/ cleaning/ the tradition/ the house/ Do/ before/ we/ of/ have to/ Tet?", "ans": ["Do we have to follow the tradition of cleaning the house before Tet?"], "exp": "Do we have to follow the tradition of cleaning the house before Tet?", "guide": "• Câu hỏi với 'Do we have to + V...?'" },
            { "q": "7. We/ together/ on/ have/ dinner/ a/ family/ of/ eating/ New Year’s Eve/ tradition.", "ans": ["We have a family tradition of eating dinner together on New Year's Eve"], "exp": "We have a family tradition of eating dinner together on New Year's Eve.", "guide": "• Cụm: have a family tradition of + V-ing." },
            { "q": "8. wear/ occasions/ special/ on/ women/ Vietnamese/ ao dai/ usually", "ans": ["Vietnamese women usually wear ao dai on special occasions"], "exp": "Vietnamese women usually wear ao dai on special occasions.", "guide": "• on special occasions: vào những dịp đặc biệt." }
        ]
    },
    {
        "short": "Ex 11 (Should/Have to)",
        "title": "EXERCISE 11: Write complete sentences using the correct form of SHOULD and HAVE TO.",
        "instruction": "Viết câu hoàn chỉnh dùng dạng đúng của SHOULD / SHOULDN'T hoặc HAVE TO / DON'T HAVE TO / HAD TO.",
        "type": "text",
        "items": [
            { "q": "1. You / always / wash your hands / before meals.", "ans": ["You should always wash your hands before meals", "You have to always wash your hands before meals"], "exp": "Lời khuyên/thói quen tốt -> should always wash.", "guide": "• Nên rửa tay trước bữa ăn -> should always wash." },
            { "q": "2. We / obey / regulation of / place / we visit.", "ans": ["We have to obey the regulations of the place we visit", "We should obey the regulations of the place we visit"], "exp": "Tuân thủ quy định nơi đến thăm -> have to / should obey.", "guide": "• Quy định bắt buộc/nên tuân thủ -> have to / should obey." },
            { "q": "3. You / take / things / adults / with one hand.", "ans": ["You shouldn't take things from adults with one hand"], "exp": "Không nên nhận đồ từ người lớn bằng một tay -> shouldn't take.", "guide": "• Phép lịch sự: shouldn't take things from adults with one hand." },
            { "q": "4. We / go to school / public holidays.", "ans": ["We don't have to go to school on public holidays"], "exp": "Ngày lễ không phải đi học -> don't have to go to school on public holidays.", "guide": "• Không bắt buộc -> don't have to." },
            { "q": "5. She / wait / airport / because / flight was delayed.", "ans": ["She had to wait at the airport because the flight was delayed"], "exp": "Quá khứ ('was delayed') -> had to wait at the airport because the flight was delayed.", "guide": "• Bị hoãn chuyến bay nên phải đợi -> had to wait." },
            { "q": "6. We / be / honest / other people, / especially / the elderly.", "ans": ["We should be honest with other people, especially the elderly"], "exp": "We should be honest with other people, especially the elderly.", "guide": "• be honest with someone." },
            { "q": "7. you / wear / glasses / when / have / food and drinks?", "ans": ["Do you have to wear glasses when having food and drinks?", "Should you wear glasses when having food and drinks?"], "exp": "Câu hỏi với have to / should.", "guide": "• Chia đúng dạng câu hỏi." },
            { "q": "8. You / start / eat / before / host / start / eat.", "ans": ["You shouldn't start eating before the host starts eating"], "exp": "Không nên ăn trước chủ nhà -> shouldn't start eating.", "guide": "• Phép tắc ăn uống: shouldn't start eating before the host starts eating." }
        ]
    },
    {
        "short": "Ex 12 (Rewrite)",
        "title": "EXERCISE 12: Complete the second sentence so that it means the same as the first one.",
        "instruction": "Viết lại câu giữ nguyên nghĩa.",
        "type": "text",
        "items": [
            { "q": "1. It’s not necessary for customers to tip for poor services. -> Customers don’t ______", "ans": ["Customers don't have to tip for poor services", "don't have to tip for poor services"], "exp": "It's not necessary for sb to V = sb don't/doesn't have to V.", "guide": "• not necessary to V = don't have to V." },
            { "q": "2. My family traditionally cooks bánh chưng at Tet holiday. -> My family follows a tradition ______", "ans": ["My family follows a tradition of cooking banh chung at Tet holiday", "of cooking banh chung at Tet holiday", "of cooking bánh chưng at Tet holiday"], "exp": "follows a tradition of V-ing.", "guide": "• follows a tradition of + V-ing." },
            { "q": "3. Speaking loudly inside a temple or pagoda is impolite. -> You shouldn’t ______", "ans": ["You shouldn't speak loudly inside a temple or pagoda", "speak loudly inside a temple or pagoda"], "exp": "is impolite -> shouldn't + V.", "guide": "• Không nên làm điều bất lịch sự -> shouldn't speak loudly..." },
            { "q": "4. It’s mandatory for him to learn to use chopsticks for eating rice. -> He must ______", "ans": ["He must learn to use chopsticks for eating rice", "learn to use chopsticks for eating rice"], "exp": "It's mandatory for sb to V = sb must V.", "guide": "• Bắt buộc -> must + V." },
            { "q": "5. A British friend has invited me to a Western buffet party. -> I ______", "ans": ["I have been invited to a Western buffet party by a British friend", "have been invited to a Western buffet party by a British friend"], "exp": "Chuyển sang câu bị động thì hiện tại hoàn thành.", "guide": "• have/has been + V3/ed." },
            { "q": "6. They will probably travel to Japan to experience Japanese lifestyle. -> They might ______", "ans": ["They might travel to Japan to experience Japanese lifestyle", "travel to Japan to experience Japanese lifestyle"], "exp": "will probably = might (có thể).", "guide": "• will probably + V ≈ might + V." },
            { "q": "7. Our custom is to take off hats before going into the house. -> We have the custom ______", "ans": ["We have the custom of taking off hats before going into the house", "of taking off hats before going into the house"], "exp": "have the custom of V-ing.", "guide": "• have the custom of + V-ing." },
            { "q": "8. You shouldn’t touch another person’s head because it’s disrespectful. -> It’s disrespectful for ______", "ans": ["It's disrespectful for you to touch another person's head", "you to touch another person's head"], "exp": "It's + adj + for sb + to V.", "guide": "• It's disrespectful for you to touch..." }
        ]
    },
    {
        "short": "Ex 13 (Word Form)",
        "title": "D. WORD FORMATION PRACTICE — Complete each sentence with the correct form of the word in brackets.",
        "instruction": "Điền dạng đúng của từ trong ngoặc (15 câu).",
        "type": "text",
        "items": [
            { "q": "1. The students will __________ a short play about Tet traditions. (ACT)", "ans": ["act"], "exp": "will + V nguyên thể -> act.", "guide": "• Sau động từ khuyết thiếu 'will' dùng động từ nguyên thể: act." },
            { "q": "2. Minh is an __________ member of the school’s culture club. (ACT)", "ans": ["active"], "exp": "active (adj): năng động, tích cực.", "guide": "• Trước danh từ 'member' cần tính từ: active." },
            { "q": "3. Lantern making is a popular __________ during the Mid-Autumn Festival. (ACT)", "ans": ["activity"], "exp": "activity (n): hoạt động.", "guide": "• Sau tính từ 'popular' cần danh từ: activity." },
            { "q": "4. Her effort to protect traditional customs is truly __________. (ADMIRE)", "ans": ["admirable"], "exp": "admirable (adj): đáng ngưỡng mộ.", "guide": "• Sau 'is truly' cần tính từ: admirable." },
            { "q": "5. The young performers received great __________ from the audience. (ADMIRE)", "ans": ["admiration"], "exp": "admiration (n): sự ngưỡng mộ.", "guide": "• Sau tính từ 'great' cần danh từ: admiration." },
            { "q": "6. Young people should be __________ of the importance of local traditions. (AWARE)", "ans": ["aware"], "exp": "be aware of: nhận thức về.", "guide": "• Cụm tính từ: be aware of." },
            { "q": "7. The campaign aims to raise public __________ of cultural preservation. (AWARE)", "ans": ["awareness"], "exp": "raise public awareness of: nâng cao nhận thức cộng đồng về.", "guide": "• Cụm danh từ: public awareness." },
            { "q": "8. The New Year __________ began with a colourful lion dance. (CELEBRATE)", "ans": ["celebration"], "exp": "celebration (n): lễ kỷ niệm / hoạt động kỷ niệm.", "guide": "• Chủ ngữ danh từ: celebration." },
            { "q": "9. The traditional cooking __________ attracted teams from ten villages. (COMPETE)", "ans": ["competition"], "exp": "competition (n): cuộc thi.", "guide": "• Cuộc thi nấu ăn truyền thống -> competition." },
            { "q": "10. The final round was highly __________ because all the teams performed well. (COMPETE)", "ans": ["competitive"], "exp": "competitive (adj): mang tính cạnh tranh cao.", "guide": "• Sau 'highly' cần tính từ: competitive." },
            { "q": "11. Each __________ must prepare a traditional dish within thirty minutes. (CONTEST)", "ans": ["contestant"], "exp": "contestant (n): thí sinh.", "guide": "• Sau 'Each' cần danh từ chỉ người: contestant." },
            { "q": "12. The festival __________ invited several famous folk artists. (ORGANISE)", "ans": ["organiser", "organisers", "organizers"], "exp": "organiser (n): ban tổ chức / người tổ chức.", "guide": "• Chủ ngữ chỉ người/đơn vị tổ chức -> organiser(s)." },
            { "q": "13. The dancers gave an impressive __________ at the communal house. (PERFORM)", "ans": ["performance"], "exp": "performance (n): màn biểu diễn.", "guide": "• Sau tính từ 'impressive' cần danh từ: performance." },
            { "q": "14. The __________ of traditional customs is important for future generations. (PRESERVE)", "ans": ["preservation"], "exp": "preservation (n): sự bảo tồn.", "guide": "• Sau 'The' cần danh từ: preservation." },
            { "q": "15. Community festivals help __________ relationships among family members. (STRONG)", "ans": ["strengthen"], "exp": "strengthen (v): củng cố, làm bền chặt.", "guide": "• help + V(inf)/to V -> strengthen." }
        ]
    },
    {
        "short": "Ex 14 (B1 Read 5)",
        "title": "E. B1 READING PART 5 — Emma Watson",
        "instruction": "Chọn đáp án đúng A, B, C hoặc D cho mỗi chỗ trống.",
        "passage": "The actress Emma Watson grew up near Oxford in the south of England and trained as an actress at the Stagecoach School in Oxford.<br>Although she had only acted in a few school plays, in 2001, she was lucky enough to get the (1) __________ of Hermione in the Harry Potter film (2) __________. This was the part which first (3) __________ her famous. She appeared in all eight of the Harry Potter films from 2001 to 2011. After the Harry Potter films, Emma (4) __________ to work in films, but also (5) __________ a few years studying English Literature at university. She acted while she studied and since 2012 she has continued to develop her career and has appeared in (6) __________ very successful films.",
        "type": "mcq",
        "items": [
            { "q": "1. ...get the (1) ______ of Hermione...", "opts": ["A. title", "B. person", "C. role", "D. hero"], "ans": 2, "exp": "get the role of: nhận vai diễn.", "guide": "• Nhận vai diễn -> get the role of (C)." },
            { "q": "2. ...in the Harry Potter film (2) ______.", "opts": ["A. set", "B. series", "C. group", "D. collection"], "ans": 1, "exp": "film series: loạt phim.", "guide": "• Loạt phim -> film series (B)." },
            { "q": "3. This was the part which first (3) ______ her famous.", "opts": ["A. produced", "B. created", "C. caused", "D. made"], "ans": 3, "exp": "make sb famous: làm cho ai nổi tiếng.", "guide": "• Cấu trúc: make + sb + adj -> made (D)." },
            { "q": "4. ...Emma (4) ______ to work in films...", "opts": ["A. continued", "B. kept", "C. stayed", "D. remained"], "ans": 0, "exp": "continue to work: tiếp tục làm việc.", "guide": "• continue to do sth -> continued (A)." },
            { "q": "5. ...but also (5) ______ a few years studying English Literature...", "opts": ["A. passed", "B. spent", "C. gave", "D. allowed"], "ans": 1, "exp": "spend time + V-ing: dành thời gian làm gì.", "guide": "• spend + time + V-ing -> spent (B)." },
            { "q": "6. ...has appeared in (6) ______ very successful films.", "opts": ["A. several", "B. plenty", "C. lots", "D. few"], "ans": 0, "exp": "several + N số nhiều: một vài bộ phim.", "guide": "• several đi trực tiếp với danh từ số nhiều -> several (A)." }
        ]
    },
    {
        "short": "Ex 15 (B1 Read 6)",
        "title": "E. B1 READING PART 6 — Making my clothes (Write ONE word)",
        "instruction": "Điền MỘT từ thích hợp vào mỗi chỗ trống.",
        "passage": "I started making some of my own clothes last year and I’m really enjoying it. It was my (1) __________ first got me interested in learning to sew because she makes a lot of her own clothes. I started off by designing something quite simple – a T-shirt. It wasn’t as easy (2) __________ I thought it would be, and it took me quite a long time. I was pleased (3) __________ the finished product, though I enjoyed sewing it. I liked it so much, (4) __________ fact, that I decided to study how to make clothes at college. I signed (5) __________ for a course earlier this year and started in July. So far on the course, I’ve learned all about making trousers and skirts and we’re going to start looking at shirts quite soon. It’s great, and I’ve saved loads (6) __________ money, as I’ve bought fewer clothes.",
        "type": "text",
        "items": [
            { "q": "1. It was my (1) ______ first got me interested... ('she makes a lot of her own clothes')", "ans": ["mum", "mother", "sister", "aunt", "grandmother", "gran"], "exp": "Danh từ chỉ người nữ (vì phía sau dùng 'she').", "guide": "• Đại từ 'she' gợi ý người nữ -> mum / mother / sister..." },
            { "q": "2. It wasn’t as easy (2) ______ I thought it would be...", "ans": ["as"], "exp": "So sánh bằng/không bằng: as + adj + as.", "guide": "• Cấu trúc: as + adj + as -> as." },
            { "q": "3. I was pleased (3) ______ the finished product...", "ans": ["with"], "exp": "be pleased with: hài lòng với.", "guide": "• Tính từ: pleased with -> with." },
            { "q": "4. I liked it so much, (4) ______ fact, that...", "ans": ["in"], "exp": "in fact: thực tế là.", "guide": "• Cụm từ: in fact -> in." },
            { "q": "5. I signed (5) ______ for a course earlier this year...", "ans": ["up"], "exp": "sign up for a course: đăng ký một khóa học.", "guide": "• Cụm động từ: sign up for -> up." },
            { "q": "6. ...I’ve saved loads (6) ______ money...", "ans": ["of"], "exp": "loads of + N: rất nhiều.", "guide": "• Cụm từ: loads of -> of." }
        ]
    }
];