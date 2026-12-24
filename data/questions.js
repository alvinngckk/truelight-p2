window.QUIZ_DATA = {
  updated: "2026-12-24",
  subjects: [
    {
      id: "chi",
      name: "中文",
      emoji: "📖",
      blurb: "生字、部首、詞語、句子同短閱讀",
      quizzes: [
        {
          id: "chi-words",
          title: "生字詞語",
          questions: [
            {q:"「秋天到了，樹葉慢慢變____，像一片片小蝴蝶。」", options:["煌","黃","皇"], a:1, why:"顏色用「黃」；「皇」是皇帝，「煌」多用於輝煌。"},
            {q:"哪一組詞語全都寫對？", options:["香蕉、認真、禮貌","香焦、認真、禮貌","香蕉、認鍼、禮貌"], a:0, why:"香蕉、認真、禮貌都是正確寫法。"},
            {q:"「上課時要____心聽講，才聽得明白。」", options:["轉","磚","專"], a:2, why:"專心的專；「磚」是磚頭，「轉」是轉動。"},
            {q:"「農曆新年街上很____鬧，到處都是人。」", options:["熱","熟","執"], a:0, why:"熱鬧；「熟」是熟識，「執」是執拾。"},
            {q:"「消防隊員很____敢，常常救人。」和「見到老師要有____貌」空缺應填？", options:["勇／禮","涌／裡","踴／理"], a:0, why:"勇敢、禮貌。"},
            {q:"「老師教我們要愛護公____，例如課室的桌椅。」", options:["吻","物","勿"], a:1, why:"公物是大家共用的東西。"},
            {q:"「妹妹很喜歡吃香____，顏色黃黃的。」哪字最合適？", options:["礁","蕉","焦"], a:1, why:"水果是香蕉。"},
            {q:"把正確的一組選出來：____真寫字、____鬧的街道", options:["鎮／熱","認／熱","認／熟"], a:1, why:"認真、熱鬧。"}
          ]
        },
        {
          id: "chi-mw",
          title: "量詞與句子",
          questions: [
            {q:"「一____鉛筆、一____書、一____花」正確量詞是？", options:["本／支／朵","支／本／朵","支／朵／本"], a:1, why:"鉛筆用支、書用本、花用朵。"},
            {q:"「一____汽車停在路邊。」", options:["雙","隻","輛"], a:2, why:"車輛用「輛」。"},
            {q:"哪一句最通順？", options:["因為下雨，但是我帶傘。","因為下雨，所以我帶傘。","因為下雨，還是我帶傘。"], a:1, why:"因為…所以…成對使用。"},
            {q:"「小美____喜歡畫畫，____喜歡唱歌。」表示兩樣都喜歡：", options:["不但…還…","雖然…但是…","如果…就…"], a:0, why:"兩件都喜歡用不但…還…。"},
            {q:"詞語：公園／在／玩耍／小朋友 → 最通順的是？", options:["公園小朋友在玩耍。","玩耍在小朋友公園。","小朋友在公園玩耍。"], a:2, why:"誰＋在哪裡＋做什麼。"},
            {q:"「快」的反義詞是？「高」的反義詞較接近？", options:["慢／低","近／大","慢／大"], a:0, why:"快對慢，高對低。"},
            {q:"「雖然天氣很熱，____大家仍然去操場跑步。」", options:["所以","但是","因為"], a:1, why:"雖然…但是…表示轉折。"},
            {q:"哪一句量詞用錯了？", options:["一輛單車","一本書","一朵汽車"], a:2, why:"汽車不用「朵」，應用「輛」。"}
          ]
        },
        {
          id: "chi-read",
          title: "短閱讀",
          passage: "星期天，小恩和爸爸去海洋公園。他們先看海豚表演，海豚跳出水面，觀眾都拍手。之後小恩吃了一支雪糕。回家時，小恩說：「今天真開心！」爸爸笑着說：「下次我們再來看熊貓。」",
          questions: [
            {q:"小恩是哪一天去海洋公園？", options:["星期一","星期日","星期五"], a:1, why:"文中寫星期天。"},
            {q:"小恩和誰一起去？之後爸爸提到下次想看什麼？", options:["媽媽；海豚","同學；雪糕","爸爸；熊貓"], a:2, why:"和爸爸去；爸爸說下次看熊貓。"},
            {q:"他們「先」看了什麼？", options:["海豚表演","熊貓","過山車"], a:0, why:"先看海豚表演。"},
            {q:"觀眾為什麼拍手？", options:["因為海豚跳出水面","因為小恩哭了","因為要回家"], a:0, why:"海豚表演令觀眾拍手。"},
            {q:"小恩吃了什麼？用量詞說正確的是？", options:["一個雪糕","一支雪糕","一輛雪糕"], a:1, why:"文中寫一支雪糕。"},
            {q:"從「今天真開心」可知小恩的心情是？", options:["害怕","無聊","愉快"], a:2, why:"開心即愉快。"},
            {q:"這篇文章主要寫什麼？", options:["小恩星期天出遊的經過","海豚怎樣睡覺","小恩在學校上課"], a:0, why:"全文講一次出遊。"},
            {q:"根據文章，下面哪句正確？", options:["他們最後先看熊貓","小恩一個人去","他們看完表演後小恩才吃雪糕"], a:2, why:"先看表演，之後吃雪糕；熊貓是下次才看。"}
          ]
        },
        {
          id: "chi-radical",
          title: "部首與近反義詞",
          questions: [
            {q:"「河、湖、海」都有哪個部首？為甚麼？", options:["木，因為和水無關","氵，因為和水有關","口，因為要喝水"], a:1, why:"和水有關的字多用「氵」（三點水）。"},
            {q:"「媽、姐、妹」的部首是？", options:["女","馬","木"], a:0, why:"和女性有關，部首多是「女」。"},
            {q:"「樹、林、桌」的部首是？", options:["日","手","木"], a:2, why:"和樹木、木頭有關，部首是「木」。"},
            {q:"「吃、喝、叫」的部首是？哪一個字也屬同一部首？", options:["心；想","口；吹","足；跑"], a:1, why:"口部；「吹」也有口字旁。"},
            {q:"「高興」的近義詞是？", options:["傷心","快樂","生氣"], a:1, why:"高興和快樂意思相近。"},
            {q:"「乾淨」的反義詞是？", options:["骯髒","整齊","清潔"], a:0, why:"乾淨對骯髒；清潔是近義詞。"},
            {q:"「早」對「____」；「開始」對「____」", options:["近／起來","晚／結束","高／出發"], a:1, why:"早對晚，開始對結束。"},
            {q:"哪一組全是反義詞？", options:["大小、快慢、長短","大小、快慢、快樂","高低、開始、乾淨"], a:0, why:"大小、快慢、長短都是反義詞對。"}
          ]
        },
        {
          id: "chi-sound",
          title: "同音近音字",
          questions: [
            {q:"「爸爸帶我去公____玩滑梯。」應填？", options:["圓","園","員"], a:1, why:"公園的「園」；「圓」是圓形，「員」是人員。"},
            {q:"哪一組讀音最接近，但意思不同？", options:["花／瓜","書／樹","貓／狗"], a:1, why:"「書」和「樹」讀音相近，意思卻不同。"},
            {q:"「請把窗戶關____。」哪字最合適？", options:["好","號","昊"], a:0, why:"關好；「號」是號碼，「昊」較少用。"},
            {q:"「今天天氣真____朗。」和「媽媽買了一____蘋果。」空缺應填？", options:["晴／斤","清／今","青／金"], a:0, why:"晴朗的晴；一斤蘋果。"},
            {q:"「小明很____心幫助同學。」正確字是？", options:["熱","日","人"], a:0, why:"熱心；表示很願意幫忙。"},
            {q:"哪一句「教／較」用對了？", options:["老師教我寫字。","老師較我寫字。","這本書教厚。"], a:0, why:"教書用「教」；比較厚薄用「較」。"},
            {q:"「坐」和「做」讀音相近。哪句用對了？", options:["請坐在椅子上。","請做在椅子上。","請座在椅子上。"], a:0, why:"坐下用「坐」；「做」是做事。"},
            {q:"「再」和「在」：____見！我____課室裏。", options:["在／再","再／在","載／栽"], a:1, why:"再見的再；在課室裏的在。"}
          ]
        },
        {
          id: "chi-punct",
          title: "標點符號與句子",
          questions: [
            {q:"「你今天吃了早餐嗎____」句末應用哪個標點？", options:["。","？","！"], a:1, why:"這是問句，句末用問號「？」。"},
            {q:"「哇____這朵花真漂亮____」兩個空格應填？", options:["？／。","，／？","！／！"], a:2, why:"表示驚訝、讚歎，用感歎號「！」。"},
            {q:"「我喜歡吃蘋果____香蕉和橙。」空格應填？", options:["、","。","？"], a:0, why:"並列的詞語之間用頓號「、」。"},
            {q:"「老師說____「明天要帶圖書。」」空格應填？", options:["、","：","？"], a:1, why:"說話的內容前面用冒號「：」，再加引號。"},
            {q:"哪一句的標點用得正確？", options:["媽媽問「你做完功課了嗎。」","媽媽問、你做完功課了嗎！","媽媽問：「你做完功課了嗎？」"], a:2, why:"說話前用冒號，說話內容加引號，問句用問號。"},
            {q:"「放學後，我先做功課，然後去公園玩。」句中的「，」叫甚麼？", options:["逗號","句號","頓號"], a:0, why:"句子中間要停一停，用逗號「，」。"},
            {q:"故事書《小熊找朋友》的「《》」叫甚麼？", options:["引號","書名號","冒號"], a:1, why:"書本、文章的名稱用書名號「《》」。"},
            {q:"把詞語排成通順的句子：公園／我們／去／星期日", options:["我們星期日去公園。","公園去我們星期日。","星期日公園我們去。"], a:0, why:"誰（我們）＋甚麼時候（星期日）＋做甚麼（去公園）。"}
          ]
        },
        {
          id: "chi-pattern",
          title: "句式與關聯詞",
          questions: [
            {q:"「____下雨了，____我們不能去公園玩。」空格應填？", options:["因為／所以","雖然／但是","一邊／一邊"], a:0, why:"下雨是原因，不能去公園是結果，用「因為……所以……」。"},
            {q:"「弟弟____吃飯，____看電視。」空格應填？", options:["因為／所以","一邊／一邊","如果／就"], a:1, why:"同時做兩件事，用「一邊……一邊……」。"},
            {q:"「這條數學題____很難，____我會努力做完。」空格應填？", options:["雖然／但是","因為／所以","一邊／一邊"], a:0, why:"前後意思相反（難，但仍會做），用「雖然……但是……」。"},
            {q:"「____明天天晴，我們____去郊遊。」空格應填？", options:["雖然／但是","如果／就","一邊／一邊"], a:1, why:"說的是假設的情況，用「如果……就……」。"},
            {q:"哪一句用得正確？", options:["因為我很累，所以我早點睡覺。","雖然我很累，所以我早點睡覺。","一邊我很累，一邊早點睡覺。"], a:0, why:"「累」是原因，「早點睡」是結果，配「因為……所以……」。"},
            {q:"「小貓的眼睛____兩顆亮晶晶的寶石。」哪個詞語最合適？", options:["像","在","和"], a:0, why:"把眼睛比作寶石，用「像」。"},
            {q:"把句子改成問句：「哥哥喜歡踢足球。」", options:["哥哥喜歡踢足球嗎？","哥哥喜歡踢足球！","哥哥喜歡踢足球。"], a:0, why:"句末加「嗎」再用問號，就變成問句。"},
            {q:"「媽媽把衣服洗乾淨了。」意思和哪一句相同？", options:["衣服被媽媽洗乾淨了。","媽媽被衣服洗乾淨了。","衣服把媽媽洗乾淨了。"], a:0, why:"「把」字句和「被」字句可以互換：衣服被媽媽洗乾淨了。"}
          ]
        },
        {
          id: "chi-poly",
          title: "多音字與讀音",
          questions: [
            {q:"「我去銀行提款。」的「行」讀法應跟哪一組相同？", options:["行人過馬路","銀行、行業","行李搬運（讀成行人）"], a:1, why:"銀行的「行」和「行業」同一讀音，不是「行人」那組。"},
            {q:"「今天真快樂！」的「樂」意思是？", options:["開心","音樂","藥"], a:0, why:"快樂的「樂」表示開心、高興。"},
            {q:"「妹妹會游泳。」這句的「會」是甚麼意思？", options:["開會","懂得、能夠","會面"], a:1, why:"「會游泳」表示懂得、能夠游泳。"},
            {q:"「這個西瓜很重」和「我們要重視運動」兩個「重」：", options:["寫法不同","同一個字，意思不同","意思完全一樣"], a:1, why:"都寫「重」：一個指分量大，一個指覺得重要。"},
            {q:"「弟弟長大了。」的「長」應跟哪一組相同？", options:["長短、長方形","校長、長大","長城（長度的長）"], a:1, why:"長大、校長的「長」同一讀音；長短的「長」是另一讀音。"},
            {q:"哪一句用「得／的／地」正確？", options:["小魚游得很快。","小魚游的很快。","小魚游地很快。"], a:0, why:"形容動作怎樣，用「得」。"},
            {q:"「這枝筆很便宜。」的「便」和「方便」的「便」：", options:["讀音相同","讀音不同","寫法不同"], a:1, why:"便宜和方便的「便」讀音不同。"},
            {q:"「請數一數窗邊有幾朵花。」的「數」在這裏是？", options:["數目字","點着算一算","數學書"], a:1, why:"這裏的「數」是動詞：點着算一算。"}
          ]
        },
        {
          id: "chi-colloc",
          title: "詞語配搭",
          questions: [
            {q:"「媽媽把窗戶____，讓新鮮空氣進來。」哪一個最合適？", options:["打開","打敗","打聽"], a:0, why:"窗戶可以「打開」；打敗是贏了對方，打聽是詢問消息。"},
            {q:"哪一組動詞和事物全部配得妥當？", options:["唱歌、畫畫、踢球","唱畫、畫歌、踢書","唱球、畫唱、踢畫"], a:0, why:"唱的是歌、畫的是畫、踢的是球，三組都配得對。"},
            {q:"「香香的」最適合配哪一樣？", options:["石頭","麪包","尺子"], a:1, why:"麪包有香味，說「香香的麪包」最自然。"},
            {q:"「過馬路時要____地左右看，才安全。」", options:["小心","香噴噴","圓滾滾"], a:0, why:"形容做事認真正確，用「小心地」。"},
            {q:"「我____鳥兒唱歌；我____花兒很香。」空格應填？", options:["聞到／看見","聽見／聞到","看見／聽見"], a:1, why:"歌聲用耳朵「聽見」，香味用鼻子「聞到」。"},
            {q:"「明亮的」最適合配哪一樣？", options:["課室","泥土","叫聲"], a:0, why:"課室可以很明亮；泥土多說乾燥或濕潤，叫聲多說響亮。"},
            {q:"「妹妹____地向老師打招呼。」哪一個最合適？", options:["有禮貌","香噴噴","冰涼涼"], a:0, why:"打招呼要有禮貌；香噴噴、冰涼涼不是用來形容這個動作。"},
            {q:"哪一句詞語配搭最正確？", options:["爸爸戴上帽子出門。","爸爸吃上帽子出門。","爸爸寫上帽子出門。"], a:0, why:"帽子是「戴」的；吃是食物，寫是字或功課。"}
          ]
        },
        {
          id: "chi-alike",
          title: "形近字",
          questions: [
            {q:"「我____經做完功課了。」應填哪一個字？", options:["已","己","巳"], a:0, why:"「已經」用「已」；「己」是自己，「巳」較少這樣單獨使用。"},
            {q:"「這個星期____，全家去郊遊。」和「我____來想當老師。」空缺應填？", options:["末／未","未／末","末／末"], a:0, why:"週末的「末」一橫在下；未來的「未」一橫在上。"},
            {q:"「請從門口走____課室。」哪一個字最合適？", options:["入","人","八"], a:0, why:"走入是進入；「人」是人物，「八」是數目。"},
            {q:"「這隻象很____。」和「今天天氣____熱。」空缺應填？", options:["大／太","太／大","犬／大"], a:0, why:"很大的「大」；太熱的「太」多一點。"},
            {q:"「媽媽去街市____菜；農夫把蔬菜____給客人。」空缺應填？", options:["買／賣","賣／買","買／買"], a:0, why:"買是用錢換東西；賣是把東西換金錢。兩字外形相近，但中間不同。"},
            {q:"「小明向老師____問題。」和「課室____有二十張桌子。」空缺應填？", options:["問／間","間／問","門／開"], a:0, why:"問問題的「問」裏面是口；課室「間」表示地方或空間。"},
            {q:"「我有一個____弟。」和「請先做____三題。」空缺應填？", options:["弟／第","第／弟","弟／弟"], a:0, why:"弟弟的「弟」；第幾題的「第」有竹字頭。"},
            {q:"哪一組形近字全部用對了？", options:["自己已經到了；這個週末去旅行。","自已己經到了；這個星期未去旅行。","自己已經到了；這個星期未去旅行。"], a:0, why:"「自己」用「己」，「已經」用「已」，「週末」用「末」，不是「未」。"}
          ]
        },
        {
          id: "chi-expand",
          title: "擴寫句子",
          questions: [
            {q:"把「小恩吃雪糕。」寫得更清楚，哪一句最好？", options:["小恩吃。","小恩在公園慢慢吃雪糕。","雪糕小恩吃公園。"], a:1, why:"加上地點「在公園」和怎樣「慢慢」，句子更清楚完整。"},
            {q:"「妹妹唱歌。」要說明「怎樣唱」，哪一句最合適？", options:["妹妹大聲唱歌。","妹妹唱歌功課。","妹妹桌子唱歌。"], a:0, why:"「大聲」說明怎樣唱；另外兩句不通順。"},
            {q:"「老師走進課室。」想說明時間，哪一句最合適？", options:["老師走進課室的書包。","早上，老師走進課室。","老師走進很課室。"], a:1, why:"「早上」說明甚麼時候發生。"},
            {q:"「小狗跑。」哪一句擴寫後又通順又更生動？", options:["小狗在草地上快活地跑。","小狗跑草地快活。","跑小狗很快活草地。"], a:0, why:"先寫誰，再寫在哪裏、怎樣做，句子才通順。"},
            {q:"「哥哥做功課。」同時加上地點和原因，哪一句最好？", options:["哥哥因為明天要測驗，在書桌前做功課。","哥哥做功課書桌明天測驗。","因為哥哥，書桌做功課明天。"], a:0, why:"「因為明天要測驗」說明原因，「在書桌前」說明地點。"},
            {q:"要把「小鳥飛。」寫得更豐富，應優先補充哪些資料？", options:["顏色或怎樣飛","只要重複寫「飛飛飛」","加上「的的的」就夠"], a:0, why:"補充樣子或動作怎樣進行，句子會更具體。"},
            {q:"「小朋友畫畫。」選出擴寫正確的一句：", options:["小朋友用彩色筆在畫紙上畫畫。","小朋友畫畫用彩色筆畫紙上在。","用小朋友彩色筆畫畫畫紙。"], a:0, why:"「用什麼、在哪裏」要放在合適位置，不能把詞語次序弄亂。"},
            {q:"哪一組都是把句子寫得更具體的好方法？", options:["加上時間、地點、怎樣做","把標點全部刪去、把主語刪去","把句子改得越短越好、不加任何詞語"], a:0, why:"加上時間、地點和怎樣做，能讓別人更明白。"}
          ]
        },
        {
          id: "chi-reorder",
          title: "句子重組",
          questions: [
            {q:"把詞語排成通順的句子：「公園／在／小朋友／踢球」。哪一句正確？", options:["小朋友在公園踢球。","公園小朋友在踢球。","踢球在小朋友公園。"], a:0, why:"先寫誰，再寫在哪裏做什麼，句子才通順。"},
            {q:"「昨天／媽媽／做了／美味的湯」。正確的句子是？", options:["媽媽昨天湯做了美味的。","昨天媽媽做了美味的湯。","美味的湯昨天做了媽媽。"], a:1, why:"時間可以放在句首，接着寫誰做了什麼。"},
            {q:"「圖書室／安靜地／同學們／看書」。哪一句詞語次序正確？", options:["同學們在圖書室安靜地看書。","安靜地圖書室同學們看書。","看書同學們圖書室安靜地。"], a:0, why:"「同學們」是誰，「在圖書室」是地點，「安靜地」說明怎樣看書。"},
            {q:"選出重組後通順的一句：「把／書包／小明／放在／椅子上」。", options:["書包把小明放在椅子上。","小明把書包放在椅子上。","椅子上把書包小明放在。"], a:1, why:"「把」字句的次序是：誰＋把＋什麼＋放到哪裏。"},
            {q:"「因為／下雨／所以／我們／留在／課室」。哪一句正確？", options:["因為下雨，所以我們留在課室。","所以下雨因為我們留在課室。","我們因為課室所以下雨留在。"], a:0, why:"「因為……所以……」要先說原因，再說結果。"},
            {q:"「大聲地／老師／講故事／給我們」。哪一句最好？", options:["老師給我們大聲地講故事。","講故事老師給我們大聲地。","大聲地給我們老師講故事。"], a:0, why:"先寫誰，再寫給誰、怎樣做、做什麼。"},
            {q:"哪一句的詞語次序是錯的？", options:["妹妹在客廳認真地畫畫。","在客廳妹妹認真地畫畫。","畫畫認真地客廳在妹妹。"], a:2, why:"第三句把動作、怎樣、地點和人物全弄亂了，不通順。"},
            {q:"把「早上／校園／在／同學／做早操」組成完整句子，哪一句最清楚？", options:["早上同學在校園做早操。","早上做早操同學校園在。","校園早上做早操在同學。"], a:0, why:"時間（早上）＋誰（同學）＋在哪裏（在校園）＋做什麼（做早操）。"}
          ]
        },
        {
          id: "chi-written",
          title: "書面語與口語",
          questions: [
            {q:"「媽媽叫我快啲食飯。」改成書面語，哪一句最好？", options:["媽媽叫我快點吃飯。","媽媽叫我快啲食飯呀。","飯食快啲媽媽叫。"], a:0, why:"「快啲」改為「快點」，「食飯」改為「吃飯」，才是通順的書面語。"},
            {q:"哪一組全部是書面語？", options:["吃飯、睡覺、上學","食飯、瞓覺、返學","食嘢、睇書、屋企"], a:0, why:"「吃飯、睡覺、上學」是書面語；「食飯、瞓覺、返學」較口語。"},
            {q:"「我哋今日去公園玩。」最合適的書面語是？", options:["我們今天去公園玩。","我哋今日去公園玩呀。","公園今日我們去玩哋。"], a:0, why:"「我哋」改為「我們」，「今日」改為「今天」。"},
            {q:"「弟弟喺屋企睇書。」最合適的書面語是？", options:["弟弟在家裏看書。","弟弟喺屋企看書。","弟弟在睇家裏書。"], a:0, why:"「喺」改為「在」，「屋企」改為「家裏」，「睇」改為「看」。"},
            {q:"哪一句已經是通順的書面語？", options:["小恩把書包放在椅子上。","小恩將書包擺喺椅度。","小恩擺書包喺嗰度椅。"], a:0, why:"第一句用「把……放在……」，用詞完整，是通順的書面語。"},
            {q:"「點解你唔開心？」改成書面語，哪一句正確？", options:["為什麼你不開心？","點解你不開心？","你唔開心為什麼點解？"], a:0, why:"「點解」是「為什麼」，「唔」是「不」。"},
            {q:"「爸爸俾本書我。」改成書面語較好的是？", options:["爸爸給我一本書。","爸爸俾我一本書。","一本書爸爸俾我啦。"], a:0, why:"口語「俾」書面語多用「給」，可寫成「爸爸給我一本書。」"},
            {q:"哪一項說明正確？", options:["寫作文、日記時應多用書面語，令句子更清楚。","寫功課時全部用口語詞，例如「瞓」「睇」，會更正確。","書面語和口語完全沒有分別，隨便寫就可以。"], a:0, why:"寫作時要用書面語，讀起來才清楚、規範。"}
          ]
        },
        {
          id: "chi-redup",
          title: "疊詞",
          questions: [
            {q:"哪一個是疊詞？", options:["快樂","快快","很樂"], a:1, why:"「快快」把「快」重複一次，是疊詞。"},
            {q:"「天上的白雲____的，像一團團棉花。」哪一個最合適？", options:["白白","白","百百"], a:0, why:"「白白的」用疊詞形容白雲很白。"},
            {q:"哪一組全部是疊詞？", options:["高興、乾淨、開心","很高興、很乾淨、很開心","高高興興、乾乾淨淨、開開心心"], a:2, why:"「高高興興、乾乾淨淨、開開心心」都是把詞語重疊的疊詞。"},
            {q:"「河水____的，可以看見水底的小石子。」", options:["青青","清清","輕輕"], a:1, why:"形容水清用「清清的」；「青青」多形容草，「輕輕」形容動作。"},
            {q:"「亮晶晶」屬於哪一種疊詞形式？", options:["ABB 式","AAB 式","ABAB 式"], a:0, why:"「亮」後面重複「晶晶」，是 ABB 式疊詞。"},
            {q:"「妹妹____地笑，露出兩顆小虎牙。」", options:["田田","填填","甜甜"], a:2, why:"「甜甜地笑」形容笑得很可愛；「田」和「填」都不合適。"},
            {q:"把「快樂」變成疊詞，正確的是？", options:["快快樂樂","快樂樂","快快樂"], a:0, why:"兩個字的詞語疊詞多用 AABB 式，所以是「快快樂樂」。"},
            {q:"哪一句的疊詞用得正確？", options:["媽媽把衣服洗得乾淨淨。","媽媽把衣服洗得乾乾淨淨。","媽媽把衣服洗得乾淨乾。"], a:1, why:"「乾淨」的疊詞是「乾乾淨淨」。"}
          ]
        },
        {
          id: "chi-simile",
          title: "比喻句",
          questions: [
            {q:"哪一句是比喻句？", options:["天上的白雲很白。","天上的白雲像一團團棉花。","天上有很多白雲。"], a:1, why:"用「像」把白雲比作棉花，是比喻句。"},
            {q:"「彎彎的月亮____一艘小船。」空格應填哪一個字？", options:["在","像","是"], a:1, why:"比喻句常用「像」把月亮比作小船。"},
            {q:"「妹妹的臉紅紅的，____一個紅蘋果。」", options:["因為","但是","好像"], a:2, why:"「好像」用來打比方，把妹妹的臉比作紅蘋果。"},
            {q:"「小星星像一顆顆亮晶晶的寶石。」這句把星星比作什麼？", options:["寶石","月亮","花朵"], a:0, why:"句中「像」後面是「寶石」，所以星星被比作寶石。"},
            {q:"哪一句不是比喻句？", options:["弟弟跑得像一陣風。","弟弟在操場跑步。","弟弟的眼睛像黑葡萄。"], a:1, why:"「弟弟在操場跑步」只是說一件事，沒有打比方。"},
            {q:"「平靜的湖水像一面____，照出藍天。」哪一個最合適？", options:["桌子","書包","鏡子"], a:2, why:"湖水平靜時能照出東西，像一面鏡子。"},
            {q:"「媽媽的手像棉花____軟。」", options:["一起","一樣","一直"], a:1, why:"「像……一樣……」是常用的比喻句式。"},
            {q:"哪一句比喻用得最合適？", options:["樹上的果子像一輛汽車。","樹上的果子像一張桌子。","樹上的果子像一盞盞小燈籠。"], a:2, why:"果子圓圓的掛在樹上，像小燈籠；汽車和桌子跟果子不像。"}
          ]
        }
      ]
    },
    {
      id: "eng",
      name: "英文",
      emoji: "🔤",
      blurb: "Vocabulary, grammar and a short story",
      quizzes: [
        {
          id: "eng-vocab",
          title: "Vocabulary",
          questions: [
            {q:"We borrow books from the school ____. We play ball in the ____.", options:["playground / library","library / playground","dentist / kitchen"], a:1, why:"Books → library; play → playground."},
            {q:"When it is ____, I take an umbrella. When it is ____, I wear sunglasses.", options:["sunny / rainy","rainy / sunny","hungry / rainy"], a:1, why:"Rainy needs an umbrella; sunny needs sunglasses."},
            {q:"Miss Chan teaches English. She is our ____.", options:["pencil","window","teacher"], a:2, why:"A person who teaches is a teacher."},
            {q:"I brush my teeth after ____. I have a toothache, so I see the ____.", options:["breakfast / dentist","library / baker","recess / pilot"], a:0, why:"Brush after a meal; dentist looks after teeth."},
            {q:"My father's father is my ____. My mother's sister is my ____.", options:["uncle / grandfather","grandfather / aunt","cousin / uncle"], a:1, why:"Father's father = grandfather; mother's sister = aunt."},
            {q:"I write with a ____ and colour with a ____.", options:["shoe / apple","pencil / crayon","apple / shoe"], a:1, why:"Write with a pencil; colour with a crayon."},
            {q:"Which place is for sick people?", options:["playground","hospital","kitchen"], a:1, why:"A hospital is for sick people."},
            {q:"Choose the odd one out (not a school place):", options:["library","classroom","bakery"], a:2, why:"A bakery is not a school place."}
          ]
        },
        {
          id: "eng-gram",
          title: "Grammar",
          questions: [
            {q:"There ____ a book on the desk. There ____ three books on the shelf.", options:["are / is","is / are","am / are"], a:1, why:"One book → is; three books → are."},
            {q:"I ____ to school by bus every day. She ____ to school on foot.", options:["go / goes","goes / go","going / goes"], a:0, why:"I + go; She + goes."},
            {q:"She ____ a red schoolbag. We ____ blue schoolbags.", options:["have / has","has / have","having / have"], a:1, why:"She + has; We + have."},
            {q:"This is ____ apple. That is ____ book.", options:["a / an","an / a","the / an"], a:1, why:"Apple → an; book → a."},
            {q:"There are three ____ in the garden.", options:["cat","cates","cats"], a:2, why:"Plural: cats."},
            {q:"The toys are ____ the box. The book is ____ the desk.", options:["in / on","on / in","under / in"], a:0, why:"Inside → in; on top → on."},
            {q:"____ is my brother. ____ is my sister.", options:["She / He","They / She","He / She"], a:2, why:"Brother → He; sister → She."},
            {q:"We ____ shout in the library. We ____ listen to the teacher.", options:["must / must not","must not / must","can / must not"], a:1, why:"Must not shout; must listen."}
          ]
        },
        {
          id: "eng-read",
          title: "Short reading",
          passage: "Amy gets up at seven o'clock. She eats bread and milk for breakfast. She goes to school by bus. At recess she plays with Tom in the playground. After school she does her homework and reads a story. On Sunday she visits Grandma.",
          questions: [
            {q:"What time does Amy get up?", options:["At nine o'clock","At seven o'clock","At noon"], a:1, why:"She gets up at seven."},
            {q:"What does she eat for breakfast?", options:["Rice and fish","Noodles","Bread and milk"], a:2, why:"Bread and milk."},
            {q:"How does she go to school?", options:["By bus","By ferry","On foot"], a:0, why:"By bus."},
            {q:"Who does she play with at recess, and where?", options:["Miss Chan in the library","Tom in the playground","Mum at home"], a:1, why:"Tom in the playground."},
            {q:"What does she do after school?", options:["Swimming and shopping","Homework and reading","Only watching TV"], a:1, why:"Homework and a story."},
            {q:"When does Amy visit Grandma?", options:["On Sunday","Every morning","At night only"], a:0, why:"On Sunday she visits Grandma."},
            {q:"Which word means 功課?", options:["breakfast","homework","playground"], a:1, why:"Homework is 功課."},
            {q:"Which sentence is TRUE?", options:["Amy never plays at recess.","Amy goes to school by ferry.","Amy reads a story after school."], a:2, why:"She does homework and reads a story after school."}
          ]
        },
        {
          id: "eng-school",
          title: "At school",
          questions: [
            {q:"I sit on a ____. The teacher writes on the ____.", options:["chair / blackboard","cloud / pillow","banana / fridge"], a:0, why:"Chair to sit; blackboard to write."},
            {q:"We put our books in a ____.", options:["teapot","schoolbag","ladder"], a:1, why:"Books go in a schoolbag."},
            {q:"At recess we can ____ with friends. Please ____ your hand before you speak.", options:["drive / eat","play / raise","fly / kick"], a:1, why:"Play at recess; raise your hand to speak."},
            {q:"There ____ twenty children in our class.", options:["is","am","are"], a:2, why:"Twenty children → are."},
            {q:"She ____ English every Monday.", options:["learn","learns","learning"], a:1, why:"She + learns."},
            {q:"Which one do we use to colour a picture?", options:["ruler only","umbrella","crayon"], a:2, why:"A crayon is for colouring."},
            {q:"Choose the best classroom rule:", options:["Run and shout in the library.","Listen when the teacher talks.","Throw books on the floor."], a:1, why:"We should listen to the teacher."},
            {q:"A ____ helps us draw straight lines.", options:["crayon","ruler","schoolbag"], a:1, why:"A ruler draws straight lines."}
          ]
        },
        {
          id: "eng-daily",
          title: "My day",
          questions: [
            {q:"Little Bunny wakes up at seven. He ____ his face, then eats breakfast.", options:["washes","wash","washing"], a:0, why:"He + washes (present simple)."},
            {q:"In the morning I go to school. At night I ____ to bed.", options:["go","goes","going"], a:0, why:"I + go."},
            {q:"Momo the cat has milk ____ breakfast and rice ____ dinner.", options:["for / for","to / to","at / on"], a:0, why:"We say for breakfast / for dinner."},
            {q:"We have recess ____ the morning. We sleep ____ night.", options:["in / at","at / in","on / on"], a:0, why:"in the morning; at night."},
            {q:"First I put on my shoes. ____ I walk to the bus stop.", options:["Then","Never","Because"], a:0, why:"Then shows the next step."},
            {q:"Which meal do we usually eat at noon?", options:["breakfast","lunch","bedtime snack only"], a:1, why:"Lunch is the midday meal."},
            {q:"Choose the odd one out (not a daily routine):", options:["brush my teeth","do my homework","fly to the moon"], a:2, why:"Flying to the moon is not a daily routine."},
            {q:"Amy: \"I tidy my desk after school.\" What does she do after school?", options:["She tidies her desk.","She never comes home.","She only watches TV all day."], a:0, why:"She says she tidies her desk after school."}
          ]
        },
        {
          id: "eng-family",
          title: "My family",
          questions: [
            {q:"My father's mother is my ____.", options:["grandmother","sister","aunt"], a:0, why:"Your father's mother is your grandmother."},
            {q:"Tom has a baby sister. ____ name is Lily.", options:["Her","His","Their"], a:0, why:"We use Her for a girl."},
            {q:"Panda Pip ____ two brothers and one sister.", options:["has","have","having"], a:0, why:"He / Pip + has."},
            {q:"\"Who is this?\" \"____ my uncle.\"", options:["He's","She's","They're"], a:0, why:"An uncle is a man, so He's."},
            {q:"There ____ five people in my family.", options:["are","is","am"], a:0, why:"five people = more than one, so are."},
            {q:"My mum cooks dinner. My dad ____ the dishes.", options:["washes","wash","washing"], a:0, why:"My dad + washes (present simple)."},
            {q:"Choose the odd one out (not a family member):", options:["cousin","brother","teacher"], a:2, why:"A teacher is not a family member."},
            {q:"Ben: \"I play chess with my grandpa on Sundays.\" When does Ben play chess?", options:["On Sundays.","Every morning.","Never."], a:0, why:"He says he plays on Sundays."}
          ]
        },
        {
          id: "eng-weather",
          title: "Weather",
          questions: [
            {q:"It is sunny today. I can ____ a T-shirt.", options:["wear","wears","wearing"], a:0, why:"After can we use the base verb: wear."},
            {q:"Look at the sky! There are many dark clouds. It is ____.", options:["cloudy","sunny","snowy"], a:0, why:"Dark clouds mean cloudy weather."},
            {q:"\"____ is the weather like?\" \"It's rainy.\"", options:["What","How","Where"], a:0, why:"We ask What is the weather like?"},
            {q:"I take an umbrella when it is ____.", options:["raining","hungry","noisy"], a:0, why:"An umbrella is for rain."},
            {q:"In winter it is cold. We wear ____.", options:["a coat","shorts","flip-flops"], a:0, why:"A coat keeps us warm in cold weather."},
            {q:"The sun is shining. The weather is ____.", options:["fine","windy and dark","wet"], a:0, why:"Sunshine usually means fine weather."},
            {q:"Panda Pip: \"I like flying a kite.\" Which day is best?", options:["A windy day","A rainy day","A stormy night"], a:0, why:"Kites need wind."},
            {q:"Choose the odd one out (not weather):", options:["sunny","cloudy","hungry"], a:2, why:"Hungry is a feeling, not weather."}
          ]
        },
        {
          id: "eng-animals",
          title: "Animals",
          questions: [
            {q:"A cat says ____. A dog says ____.", options:["moo / quack","meow / woof","roar / tweet"], a:1, why:"Cats meow; dogs woof (bark)."},
            {q:"Pandas like to eat ____. Fish live in the ____.", options:["bamboo / water","ice cream / sky","bread / tree only"], a:0, why:"Pandas eat bamboo; fish live in water."},
            {q:"There ____ three rabbits in the garden.", options:["is","are","am"], a:1, why:"three rabbits → are."},
            {q:"A baby dog is a ____. A baby cat is a ____.", options:["puppy / kitten","cub / chick","lamb / calf"], a:0, why:"Baby dog = puppy; baby cat = kitten."},
            {q:"Birds can ____. Fish can ____.", options:["fly / swim","swim / fly","drive / cook"], a:0, why:"Birds fly; fish swim."},
            {q:"Little Bunny: \"I ____ a carrot every morning.\"", options:["eat","eats","eating"], a:0, why:"I + eat (present simple)."},
            {q:"Choose the odd one out (not an animal):", options:["tiger","elephant","pencil"], a:2, why:"A pencil is not an animal."},
            {q:"Which animal has a long neck?", options:["giraffe","mouse","frog"], a:0, why:"A giraffe has a long neck."}
          ]
        },
        {
          id: "eng-food",
          title: "Food",
          questions: [
            {q:"I eat ____ apple and ____ banana.", options:["an / a","a / an","an / an"], a:0, why:"apple starts with a vowel sound → an; banana → a."},
            {q:"Rice and noodles are ____. Milk and juice are ____.", options:["food / drinks","toys / books","drinks / food"], a:0, why:"Rice and noodles are food; milk and juice are drinks."},
            {q:"Tom ____ ice cream, but I ____ apples.", options:["like / likes","likes / like","liking / like"], a:1, why:"Tom (he) + likes; I + like."},
            {q:"There ____ a sandwich. There ____ three grapes.", options:["is / are","are / is","am / are"], a:0, why:"a sandwich → is; three grapes → are."},
            {q:"Little Bunny: \"Can I have some ____, please? I am thirsty.\"", options:["a sock","water","a pencil"], a:1, why:"Thirsty means you want a drink, such as water."},
            {q:"Which breakfast is healthier?", options:["lots of sweets only","milk and bread","cola and chocolate only"], a:1, why:"Milk and bread make a healthier breakfast than sweets or cola only."},
            {q:"Choose the odd one out (not a food):", options:["rice","chair","fish"], a:1, why:"A chair is not a food."},
            {q:"We buy bread at a ____. We eat lunch in the school ____.", options:["library / playground","clinic / gym","bakery / canteen"], a:2, why:"A bakery sells bread; many schools have a canteen for lunch."}
          ]
        },
        {
          id: "eng-clothes",
          title: "Clothes",
          questions: [
            {q:"I wear a ____ on my head. I wear ____ on my feet.", options:["shoe / a hat","hat / shoes","sock / a dress"], a:1, why:"A hat goes on your head; shoes go on your feet."},
            {q:"____ is my coat. ____ are my gloves.", options:["These / This","This / These","These / These"], a:1, why:"One coat → This is; two or more gloves → These are."},
            {q:"Sam ____ a yellow raincoat. I ____ a green jacket.", options:["wear / wears","wears / wear","wearing / wear"], a:1, why:"Sam (he) + wears; I + wear."},
            {q:"When it is cold, I put on a ____. When it is rainy, I put on a ____.", options:["swimsuit / cap","coat / raincoat","sunglasses / sandals"], a:1, why:"A coat keeps you warm; a raincoat keeps you dry."},
            {q:"Little Bunny: \"I put on my ____ first, then I put on my shoes.\"", options:["socks","a school bag","an umbrella"], a:0, why:"We usually put on socks before shoes."},
            {q:"She is wearing ____ orange dress and ____ blue hat.", options:["a / an","an / a","an / an"], a:1, why:"orange starts with a vowel sound → an; blue hat → a."},
            {q:"Choose the odd one out (not a piece of clothing):", options:["dress","trousers","banana"], a:2, why:"A banana is food, not clothing."},
            {q:"It is hot now. I should ____ my thick coat.", options:["put on","take off","eat"], a:1, why:"When it is hot, we take off a thick coat, not put it on."}
          ]
        },
        {
          id: "eng-transport",
          title: "Transport",
          questions: [
            {q:"I go to school ____ bus. My grandpa goes to the park ____ foot.", options:["by / by","by / on","on / by"], a:1, why:"We say by bus, but on foot."},
            {q:"The MTR is a kind of ____. A ferry goes on the ____.", options:["train / water","bicycle / sky","plane / road"], a:0, why:"The MTR is a train; a ferry travels on the water."},
            {q:"____ do you go to the library? I ____ there by minibus.", options:["Where / goes","How / go","Who / going"], a:1, why:"Ask How do you go...? I go there by minibus."},
            {q:"There ____ one tram. There ____ two taxis.", options:["is / are","are / is","is / is"], a:0, why:"One tram → there is; two taxis → there are."},
            {q:"Tom goes to school on foot. He ____ to school. Mary goes ____ MTR.", options:["walks / by","walk / by","walks / on"], a:0, why:"He walks; we say by MTR."},
            {q:"Little Bunny: \"I go to grandma's home ____ ferry.\"", options:["by","on","under"], a:0, why:"We say by ferry."},
            {q:"Which one cannot fly?", options:["a plane","a helicopter","a tram"], a:2, why:"A tram runs on rails on the road; it cannot fly."},
            {q:"How ____ Mr Chan go to the market? He ____ by taxi.", options:["do / go","does / goes","does / go"], a:1, why:"Mr Chan (he) → How does...? He goes by taxi."}
          ]
        },
        {
          id: "eng-park",
          title: "At the park",
          questions: [
            {q:"There ____ a slide in the park. There ____ two swings.", options:["is / are","are / is","is / is"], a:0, why:"One slide → there is; two swings → there are."},
            {q:"The children are ____ on the see-saw. Mum is ____ on the bench.", options:["playing / sitting","play / sit","plays / sits"], a:0, why:"Now → present continuous: are playing, is sitting."},
            {q:"The ball is ____ the bench. The bird is ____ the tree.", options:["under / in","in / under","on / under"], a:0, why:"The ball is under the bench; we say a bird is in the tree."},
            {q:"____ is on the swing? It is May. She is ____.", options:["Who / swinging","What / swing","Where / swings"], a:0, why:"Ask Who is on the swing? She is swinging."},
            {q:"Little Bunny: \"I ____ a kite in the park. Look! It is flying ____ the sky.\"", options:["fly / on","am flying / in","flying / under"], a:1, why:"I am flying a kite; a kite flies in the sky."},
            {q:"Which one do we usually find in a park?", options:["a cooker","a slide","a bed"], a:1, why:"A slide is playground equipment; a cooker and a bed are at home."},
            {q:"Tom and I ____ football now. We ____ happy.", options:["play / is","are playing / are","is playing / are"], a:1, why:"Tom and I → we are playing; we are happy."},
            {q:"Don't ____ on the wet grass. Please ____ in the queue for the slide.", options:["run / wait","running / waiting","runs / waits"], a:0, why:"Don't and Please take the base verb: Don't run; Please wait."}
          ]
        },
        {
          id: "eng-hobbies",
          title: "Hobbies",
          questions: [
            {q:"I like ____ stamps in my free time.", options:["collecting","collect","collects"], a:0, why:"After like, we often use verb-ing: like collecting."},
            {q:"Ben ____ playing chess. He plays with Grandpa every Sunday.", options:["like","likes","liking"], a:1, why:"Ben (he) + likes."},
            {q:"____ you like drawing? Yes, I do.", options:["Does","Are","Do"], a:2, why:"We ask Do you like...?"},
            {q:"Little Bunny can ____ a bike, but he ____ swim.", options:["ride / can't","rides / can't","riding / can"], a:0, why:"After can we use the base verb: can ride. can't means cannot."},
            {q:"Panda Pip's hobby is ____ songs.", options:["sing","sings","singing"], a:2, why:"A hobby is often an -ing activity: singing songs."},
            {q:"\"What is your hobby?\" \"I like ____.\"", options:["read stories","reading stories","reads stories"], a:1, why:"like + -ing: reading stories."},
            {q:"She ____ dance, but she cannot play the piano.", options:["cans","canning","can"], a:2, why:"can + base verb. can does not add -s."},
            {q:"Choose the odd one out (not a hobby):", options:["a pencil case","painting","skipping rope"], a:0, why:"Painting and skipping rope can be hobbies. A pencil case is a thing, not a hobby."}
          ]
        },
        {
          id: "eng-feelings",
          title: "Feelings",
          questions: [
            {q:"Amy gets a birthday present from Grandma. She is very ____.", options:["happy","angry","sleepy"], a:0, why:"A birthday present usually makes Amy feel happy."},
            {q:"Tom drops his ice cream on the floor. He is ____.", options:["excited","sad","proud"], a:1, why:"Losing his ice cream makes Tom feel sad."},
            {q:"Momo the cat runs a long way. She is ____ and wants to rest.", options:["hungry","clean","tired"], a:2, why:"After running a long way, Momo feels tired and wants to rest."},
            {q:"Little Bunny cannot find his mum in the big shop. He is ____.", options:["scared","full","tall"], a:0, why:"Being lost makes Little Bunny feel scared."},
            {q:"\"____ are you?\" \"I am fine, thank you.\"", options:["Who","How","Where"], a:1, why:"We ask \"How are you?\" to ask about someone's feelings."},
            {q:"Panda Pip ____ thirsty after playing football. He drinks some water.", options:["am","are","is"], a:2, why:"Panda Pip (he) + is: He is thirsty."},
            {q:"Ben's sister breaks his toy car. Ben is ____.", options:["angry","hungry","windy"], a:0, why:"When someone breaks his toy, Ben may feel angry. Windy is weather, not a feeling."},
            {q:"Choose the odd one out (not a feeling):", options:["a pencil","excited","bored"], a:0, why:"Excited and bored are feelings. A pencil is a thing, not a feeling."}
          ]
        }
      ]
    },
    {
      id: "math",
      name: "數學",
      emoji: "🔢",
      blurb: "加減、乘法、應用題、時間同貨幣",
      quizzes: [
        {
          id: "math-add",
          title: "加減法",
          questions: [
            {q:"12 + 7 = ?", options:["19","17","21"], a:0, why:"12+7=19。"},
            {q:"25 − 8 = ?", options:["15","17","18"], a:1, why:"25−8=17。"},
            {q:"30 + 14 = ?", options:["44","34","40"], a:0, why:"30+14=44。"},
            {q:"48 − 20 = ?", options:["18","38","28"], a:2, why:"48−20=28。"},
            {q:"9 + 9 + 2 = ?", options:["18","20","22"], a:1, why:"9+9=18，再加2是20。"},
            {q:"36 − 6 = ?", options:["30","32","26"], a:0, why:"36−6=30。"},
            {q:"15 + 16 = ?", options:["21","41","31"], a:2, why:"15+16=31。"},
            {q:"50 − 12 = ?", options:["38","42","28"], a:0, why:"50−12=38。"}
          ]
        },
        {
          id: "math-word",
          title: "應用題",
          questions: [
            {q:"小美有 15 粒糖果，給了弟弟 6 粒，還剩幾粒？", options:["9","11","21"], a:0, why:"15−6=9。"},
            {q:"車上有 18 人，又上了 5 人，現在有幾人？", options:["13","23","22"], a:1, why:"18+5=23。"},
            {q:"一盒有 10 枝鉛筆，2 盒一共有幾枝？", options:["12","20","8"], a:1, why:"10×2=20。"},
            {q:"小明看了 12 頁，還有 8 頁未看，這本書有幾頁？", options:["4","16","20"], a:2, why:"12+8=20。"},
            {q:"媽媽買了 16 個蘋果，吃了 4 個，還剩幾個？", options:["12","20","10"], a:0, why:"16−4=12。"},
            {q:"二年級有 20 個男生和 15 個女生，一共有幾個學生？", options:["30","35","25"], a:1, why:"20+15=35。"},
            {q:"一條繩長 30 厘米，剪去 10 厘米，現在多長？", options:["40 厘米","10 厘米","20 厘米"], a:2, why:"30−10=20。"},
            {q:"小恩有 8 元，再得到 5 元，一共有幾元？", options:["13 元","3 元","15 元"], a:0, why:"8+5=13。"}
          ]
        },
        {
          id: "math-time",
          title: "時間與貨幣",
          questions: [
            {q:"1 小時有幾分鐘？", options:["60","30","100"], a:0, why:"1 小時＝60 分鐘。"},
            {q:"3 時整，長針指向哪一個數字？", options:["3","12","6"], a:1, why:"整點时长針指 12。"},
            {q:"下午 2 時的下一小時是？", options:["下午 3 時","下午 1 時","中午 12 時"], a:0, why:"下一小時是下午 3 時。"},
            {q:"$10 + $5 = ?", options:["$15","$5","$50"], a:0, why:"10+5=15。"},
            {q:"一支雪糕 $8，給了 $10，應找回多少？", options:["$18","$2","$8"], a:1, why:"10−8=2。"},
            {q:"$2 硬幣 3 個是多少？", options:["$5","$6","$3"], a:1, why:"2×3=6。"},
            {q:"一本簿 $5，兩本是多少？", options:["$10","$7","$15"], a:0, why:"5×2=10。"},
            {q:"由早上 9 時到 10 時，過了多久？", options:["30 分鐘","2 小時","1 小時"], a:2, why:"9 時到 10 時是 1 小時。"}
          ]
        },
        {
          id: "math-mul",
          title: "乘法（2、5、10）",
          questions: [
            {q:"2 × 4 = ?", options:["6","8","10"], a:1, why:"4 個 2 是 8。"},
            {q:"5 × 3 = ?", options:["15","8","10"], a:0, why:"3 個 5 是 15。"},
            {q:"10 × 5 = ?", options:["15","500","50"], a:2, why:"5 個 10 是 50。"},
            {q:"「4 個 2」等於？", options:["6","8","4"], a:1, why:"4 個 2 = 2×4 = 8。"},
            {q:"一對襪子有 2 隻，5 對一共有幾隻？", options:["10","7","12"], a:0, why:"2×5=10。"},
            {q:"一袋有 5 個橙，3 袋一共有幾個？", options:["8","15","10"], a:1, why:"5×3=15。"},
            {q:"每張貼紙 $5，買 4 張要付多少？", options:["$20","$9","$15"], a:0, why:"5×4=20。"},
            {q:"2、4、6、8，下一個數是？", options:["9","12","10"], a:2, why:"每次加 2，下一個是 10。"}
          ]
        },
        {
          id: "math-shape",
          title: "形狀與數感",
          questions: [
            {q:"哪一個是圓形？想想車輪、皮球～", options:["🔺","⬛","⭕"], a:2, why:"圓形像車輪、皮球；⭕ 是圓形。"},
            {q:"正方形有幾條邊？幾隻角？", options:["3 邊 3 角","4 邊 4 角","5 邊 5 角"], a:1, why:"正方形有 4 條相等的邊和 4 隻直角。"},
            {q:"三角形看起來像小帳篷，它有幾條邊？", options:["3","4","6"], a:0, why:"三角形有 3 條邊。"},
            {q:"比較：48 和 84，哪一個較大？", options:["48","84","一樣大"], a:1, why:"先比十位：8 十 > 4 十，所以 84 較大。"},
            {q:"365 裏面，哪個數字在十位？", options:["3","6","5"], a:1, why:"365：百位是 3，十位是 6，個位是 5。"},
            {q:"5、10、15、20，下一個數是？", options:["21","25","30"], a:1, why:"每次加 5，下一個是 25。"},
            {q:"一把尺量課桌長約 50____。選正確單位：", options:["厘米","公里","噸"], a:0, why:"課桌長度用厘米較合適；公里太長，噸是重量。"},
            {q:"長方形的對邊怎樣？哪一個最像門？", options:["對邊相等；長方形","四邊都不等；圓形","只有三邊；三角形"], a:0, why:"長方形對邊相等，門多是長方形。"}
          ]
        },
        {
          id: "math-carry",
          title: "進位與退位",
          questions: [
            {q:"27 + 15 = ?", options:["32","42","312"], a:1, why:"7+5=12，寫 2 進 1；2+1+1=4，得 42。"},
            {q:"43 − 18 = ?", options:["35","25","31"], a:1, why:"3 不夠減 8，向十位借 1：13−8=5；十位 3−1=2，得 25。"},
            {q:"38 + 46 = ?", options:["84","74","714"], a:0, why:"8+6=14，寫 4 進 1；3+4+1=8，得 84。"},
            {q:"60 − 27 = ?", options:["47","43","33"], a:2, why:"0 不夠減 7，借 1：10−7=3；十位 5−2=3，得 33。"},
            {q:"小明有 35 張貼紙，姐姐再給他 28 張，現在共有幾張？", options:["53","63","73"], a:1, why:"35+28=63。"},
            {q:"圖書角有 52 本書，借出了 26 本，還剩幾本？", options:["26","34","36"], a:0, why:"52−26=26。"},
            {q:"哪一題的答案最大？", options:["19 + 19","45 − 9","28 + 12"], a:2, why:"19+19=38，45−9=36，28+12=40，所以 28+12 最大。"},
            {q:"□ + 17 = 45，□ 是多少？", options:["62","28","32"], a:1, why:"想一想：45−17=28，所以 □ 是 28。"}
          ]
        },
        {
          id: "math-money",
          title: "認識錢幣",
          questions: [
            {q:"1 元等於多少角？", options:["10 角","100 角","5 角"], a:0, why:"1 元 = 10 角。"},
            {q:"3 個 2 元硬幣共值多少？", options:["5 元","6 元","8 元"], a:1, why:"2+2+2=6，即 6 元。"},
            {q:"一張 10 元紙幣可以換多少個 5 元硬幣？", options:["2 個","5 個","10 個"], a:0, why:"5+5=10，所以是 2 個。"},
            {q:"1 個 5 元、2 個 1 元和 1 個 5 角，共值多少？", options:["7 元","7 元 5 角","8 元 5 角"], a:1, why:"5+1+1=7 元，再加 5 角，共 7 元 5 角。"},
            {q:"鉛筆每枝 3 元，買 4 枝要付多少？", options:["7 元","12 元","15 元"], a:1, why:"3×4=12，即 12 元。"},
            {q:"小美有 20 元，買了一本 13 元的故事書，還剩多少？", options:["7 元","13 元","33 元"], a:0, why:"20−13=7，還剩 7 元。"},
            {q:"一個麪包 8 元，一盒牛奶 6 元，兩樣一共多少錢？", options:["2 元","14 元","16 元"], a:1, why:"8+6=14，即 14 元。"},
            {q:"哪一組錢最多？", options:["3 個 5 元","1 張 10 元和 2 個 2 元","1 張 20 元"], a:2, why:"3 個 5 元 = 15 元；10+2+2 = 14 元；20 元最多。"}
          ]
        },
        {
          id: "math-length",
          title: "長度單位",
          questions: [
            {q:"量課室黑板的長度，用哪個單位最合適？", options:["厘米","米","公里"], a:1, why:"黑板大約幾米長，用「米」最合適。"},
            {q:"1 米等於多少厘米？", options:["10 厘米","100 厘米","1000 厘米"], a:1, why:"1 米 = 100 厘米。"},
            {q:"一支鉛筆大約長多少？", options:["15 厘米","15 米","15 公里"], a:0, why:"鉛筆大約十多厘米，不會是米或公里。"},
            {q:"小明身高 130____。應填哪個單位？", options:["厘米","公里","噸"], a:0, why:"小學生身高多用厘米；噸是重量。"},
            {q:"從學校走到附近公園約 800 米，約等於多少公里？", options:["8 公里","0.8 公里","80 公里"], a:1, why:"1000 米 = 1 公里，所以 800 米 = 0.8 公里。"},
            {q:"一條絲帶長 35 厘米，又剪多 20 厘米接上，現在多長？", options:["15 厘米","55 厘米","70 厘米"], a:1, why:"35+20=55 厘米。"},
            {q:"哪一條最長？", options:["90 厘米","1 米","80 厘米"], a:1, why:"1 米 = 100 厘米，比 90 厘米和 80 厘米都長。"},
            {q:"量螞蟻的長度，用哪個單位較合適？", options:["公里","米","毫米"], a:2, why:"螞蟻很短，用毫米更合適。"}
          ]
        },
        {
          id: "math-weight",
          title: "重量單位",
          questions: [
            {q:"量自己的體重，用哪個單位最合適？", options:["克","千克（公斤）","厘米"], a:1, why:"小學生體重大多用千克（公斤）；厘米是長度單位。"},
            {q:"1 千克等於多少克？", options:["10 克","100 克","1000 克"], a:2, why:"1 千克 = 1000 克。"},
            {q:"一包小零食大約重多少？", options:["50 克","50 千克","50 公里"], a:0, why:"一小包零食大約幾十克，不會是千克；公里是長度。"},
            {q:"媽媽買了 2 千克蘋果，又買了 3 千克橙，一共多少千克？", options:["5 千克","6 千克","1 千克"], a:0, why:"2+3=5 千克。"},
            {q:"哪一個最重？", options:["800 克","1 千克","900 克"], a:1, why:"1 千克 = 1000 克，比 800 克和 900 克都重。"},
            {q:"一個西瓜重 4 千克，切走 1 千克，還剩多少？", options:["3 千克","5 千克","4 千克"], a:0, why:"4−1=3 千克。"},
            {q:"量一顆扣子的重量，用哪個單位較合適？", options:["克","噸","公里"], a:0, why:"很小的東西用克；噸太大，公里是長度。"},
            {q:"3 袋米，每袋重 2 千克，一共多重？", options:["5 千克","6 千克","8 千克"], a:1, why:"2×3=6 千克。"}
          ]
        },
        {
          id: "math-capacity",
          title: "容量單位",
          questions: [
            {q:"量一杯水有多少，用哪個單位最合適？", options:["毫升","千米","千克"], a:0, why:"量液體多少用容量單位；一杯水多用毫升。千米是長度，千克是重量。"},
            {q:"1 升等於多少毫升？", options:["10 毫升","100 毫升","1000 毫升"], a:2, why:"1 升 = 1000 毫升。"},
            {q:"一瓶常見的飲用水大約是多少？", options:["500 毫升","500 升","500 千克"], a:0, why:"一小瓶水大約 500 毫升，不會是 500 升；千克是重量。"},
            {q:"媽媽買了 2 升牛奶，又買了 1 升果汁，一共多少升？", options:["3 升","1 升","2 升"], a:0, why:"2+1=3 升。"},
            {q:"哪一瓶最多？", options:["800 毫升","1 升","900 毫升"], a:1, why:"1 升 = 1000 毫升，比 800 毫升和 900 毫升都多。"},
            {q:"一瓶汽水有 1250 毫升，等於多少升又多少毫升？", options:["1 升 250 毫升","12 升 50 毫升","1 升 25 毫升"], a:0, why:"1000 毫升 = 1 升，1250−1000=250，所以是 1 升 250 毫升。"},
            {q:"小恩有 1 升水，倒了 300 毫升給花，還剩多少毫升？", options:["700 毫升","300 毫升","1300 毫升"], a:0, why:"1 升 = 1000 毫升，1000−300=700 毫升。"},
            {q:"3 瓶果汁，每瓶 2 升，一共多少升？", options:["5 升","6 升","8 升"], a:1, why:"2×3=6 升。"}
          ]
        },
        {
          id: "math-place",
          title: "數位與三位數",
          questions: [
            {q:"在 347 中，「4」代表什麼？", options:["4 個一","4 個十，即 40","4 個百，即 400"], a:1, why:"347 的 4 在十位，表示 4 個十，即 40。"},
            {q:"5 個百、2 個十和 8 個一，組成哪個數？", options:["528","258","582"], a:0, why:"5 個百是 500，2 個十是 20，再加 8，就是 528。"},
            {q:"哪個數是「六百零五」？", options:["650","615","605"], a:2, why:"六百零五是 6 個百和 5 個一，十位是 0，寫成 605。"},
            {q:"把 280 寫成數位，哪一項正確？", options:["2 個百、8 個十、0 個一","2 個十、8 個百","28 個一"], a:0, why:"280 = 200 + 80 + 0。"},
            {q:"哪個數最大？", options:["398","409","389"], a:1, why:"先比百位，409 的百位是 4，比 398 和 389 都大。"},
            {q:"419 和 491 相比，哪一句正確？", options:["419 較大，相差 72","419 較小，相差 72","兩個數一樣大"], a:1, why:"十位 1 比 9 小，所以 419 < 491；491−419=72。"},
            {q:"7 個百減去 2 個百，再加 30，等於多少？", options:["530","730","500"], a:0, why:"7 個百是 700，減 2 個百剩 500，再加 30 是 530。"},
            {q:"小恩有 3 張 100 元、4 張 10 元和 6 個 1 元，一共多少元？", options:["346 元","364 元","436 元"], a:0, why:"3 個百、4 個十、6 個一，就是 346 元。"}
          ]
        },
        {
          id: "math-direction",
          title: "方向與位置",
          questions: [
            {q:"小恩面向北方，向右轉，她現在面向哪一方？", options:["西方","東方","南方"], a:1, why:"面向北再向右轉，就是面向東。"},
            {q:"看地圖時，通常地圖的上方代表哪一個方向？", options:["南方","西方","北方"], a:2, why:"地圖上方通常是北，下方是南，左西右東。"},
            {q:"圖書館在課室的左邊。課室在圖書館的哪一邊？", options:["右邊","左邊","上面"], a:0, why:"甲在乙的左邊，乙就在甲的右邊。"},
            {q:"從學校往東走就到公園。要從公園走回學校，應往哪一方？", options:["東","西","南"], a:1, why:"去時往東，回來就要往相反方向，即是西。"},
            {q:"東、南、西、北四個方向，從東方順時針轉，下一個是哪一方？", options:["北方","西方","南方"], a:2, why:"順時針是東→南→西→北。"},
            {q:"小明站在媽媽的前面。媽媽在小明的什麼位置？", options:["前面","後面","左邊"], a:1, why:"小明在媽媽前面，媽媽就在小明後面。"},
            {q:"小恩面向南方，先向後轉，再向左轉，她現在面向哪一方？", options:["東方","西方","北方"], a:1, why:"面向南向後轉變成面向北，再向左轉就面向西。"},
            {q:"美美坐在小恩的右邊。哪一句正確？", options:["小恩坐在美美的右邊。","小恩坐在美美的左邊。","她們一定坐在同一張椅子上。"], a:1, why:"美美在小恩右邊，小恩就在美美左邊。"}
          ]
        },
        {
          id: "math-pattern",
          title: "規律",
          questions: [
            {q:"找出規律：2、4、6、8、____ 下一個數是？", options:["9","10","7"], a:1, why:"每次加 2，8 加 2 是 10。"},
            {q:"5、10、15、20、____ 下一個數是？", options:["25","21","30"], a:0, why:"每次加 5，20 加 5 是 25。"},
            {q:"圖形規律：△○△○△____ 接下來應是？", options:["△","○","□"], a:1, why:"規律是「三角形、圓形」重複出現，下一個是圓形。"},
            {q:"10、20、30、40、____ 下一個數是？", options:["45","50","41"], a:1, why:"每次加 10，40 加 10 是 50。"},
            {q:"1、2、4、8、____ 下一個數是？", options:["10","16","12"], a:1, why:"每個數都是前一個的兩倍，8×2=16。"},
            {q:"顏色規律：紅、藍、紅、藍、紅、____ 接下來是？", options:["紅","藍","黃"], a:1, why:"紅和藍輪流出現，紅的後面是藍。"},
            {q:"99、97、95、93、____ 下一個數是？", options:["92","91","94"], a:1, why:"每次減 2，93 減 2 是 91。"},
            {q:"哪一組數字的規律是「每次加 3」？", options:["3、6、9、12","2、4、6、8","5、7、9、11"], a:0, why:"3 加 3 是 6，再加 3 是 9，再加 3 是 12；另外兩組是每次加 2。"}
          ]
        },
        {
          id: "math-divide",
          title: "平均分與除法",
          questions: [
            {q:"把 8 個橙平均分給 2 個小朋友，每人得到幾個？", options:["2","6","4"], a:2, why:"8 ÷ 2 = 4，平均分就是每份一樣多。"},
            {q:"12 ÷ 3 = ?", options:["4","9","3"], a:0, why:"3 × 4 = 12，所以 12 ÷ 3 = 4。"},
            {q:"「平均分」的意思是？", options:["有人多分一些","每份分得一樣多","全部給一個人"], a:1, why:"平均分就是每一份的數量相同。"},
            {q:"15 枝鉛筆，每 5 枝紮成一紮，可以紮成幾紮？", options:["5","10","3"], a:2, why:"15 ÷ 5 = 3，可以紮成 3 紮。"},
            {q:"20 ÷ 4 = ?", options:["5","4","16"], a:0, why:"4 × 5 = 20，所以 20 ÷ 4 = 5。"},
            {q:"有 18 塊餅乾，平均分給 6 個人，每人幾塊？", options:["6","3","12"], a:1, why:"18 ÷ 6 = 3，每人 3 塊。"},
            {q:"哪一道算式表示「把 24 平均分成 3 份，每份是 8」？", options:["24 − 3 = 21","24 × 3 = 72","24 ÷ 3 = 8"], a:2, why:"平均分成幾份用除法：24 ÷ 3 = 8。"},
            {q:"24 位同學，每 4 人一組，可以分成幾組？還剩幾人？", options:["6 組，沒有剩餘","4 組，剩 4 人","8 組，沒有剩餘"], a:0, why:"24 ÷ 4 = 6，剛好分成 6 組，沒有剩餘。"}
          ]
        },
        {
          id: "math-oddeven",
          title: "單數與雙數",
          questions: [
            {q:"下列哪一個是雙數？", options:["7","9","8"], a:2, why:"8 可以被 2 整除，是雙數。"},
            {q:"下列哪一個是單數？", options:["12","15","20"], a:1, why:"15 的個位是 5，是單數。"},
            {q:"一個數的個位是 0、2、4、6 或 8，這個數是？", options:["單數","雙數","不一定"], a:1, why:"個位是 0、2、4、6、8 的數都是雙數。"},
            {q:"13 個蘋果，兩個兩個一組，結果會怎樣？", options:["剛好分完，沒有剩餘","剩下 2 個","剩下 1 個"], a:2, why:"13 是單數，兩個兩個分會剩下 1 個。"},
            {q:"一個雙數加 1，得到的是？", options:["雙數","單數","0"], a:1, why:"例如 8 + 1 = 9，雙數加 1 會變成單數。"},
            {q:"21、23、24、25 之中，哪一個是雙數？", options:["21","24","25"], a:1, why:"24 的個位是 4，是雙數；其餘個位是 1、3、5，都是單數。"},
            {q:"兩個單數相加，答案是單數還是雙數？", options:["單數","雙數","有時單數，有時雙數"], a:1, why:"例如 3 + 5 = 8，5 + 7 = 12，兩個單數相加是雙數。"},
            {q:"小明有 16 粒波子，每 2 粒放一盒，剛好放完。16 是？", options:["單數","雙數","既不是單數也不是雙數"], a:1, why:"16 可以兩個兩個剛好分完，所以是雙數。"}
          ]
        }
      ]
    },
    {
      id: "gs",
      name: "常識",
      emoji: "🌏",
      blurb: "個人衛生、校園、社區同季節",
      quizzes: [
        {
          id: "gs-hygiene-12",
          title: "個人衛生（第1、2課）",
          questions: [
            {q:"個人衛生主要包括什麼？", options:["只是把書包收好","身體、衣物和日常用品都要清潔","只是把頭髮梳好"], a:1, why:"個人衛生包括身體、衣物和用品的清潔。"},
            {q:"不注意個人衛生，較可能出現什麼情況？", options:["容易生病，外表也不整潔","一定會長得更高","功課會自動完成"], a:0, why:"不清潔會影響健康和儀容。"},
            {q:"哪一組做法都符合良好個人衛生？", options:["早晚刷牙；飯前便後洗手","一個月洗一次澡；用髒毛巾抹面","只用清水漱口當刷牙；不洗手吃飯"], a:0, why:"早晚刷牙、飯前便後洗手都是好習慣。"},
            {q:"刷牙時為什麼要刷牙齒的每一面？", options:["因為這樣牙膏才會用完","為了更徹底清除食物殘渣和牙菌膜","因為一個星期刷一次就夠"], a:1, why:"要清潔每一面，不是只漱口。"},
            {q:"洗澡時哪一項正確？", options:["穿著校服洗澡","只洗手，不洗身體","洗淨身體，並沖走清潔用品"], a:2, why:"要洗淨身體並把清潔用品沖掉。"},
            {q:"洗臉和毛巾的正確做法是？", options:["把面洗乾淨，毛巾要清潔","用地上的毛巾抹面","只抹一下鼻子"], a:0, why:"要用清潔毛巾把面洗乾淨。"},
            {q:"眼鏡、梳子等用品應該怎樣？手帕又有什麼用途？", options:["定期清潔；可抹汗、抹口","掉在地上不管；用來寫字","和食物放一起；拿來拋玩"], a:0, why:"用品要清潔；手帕用來抹汗、抹口。"},
            {q:"穿襪子的好處是？穿完襪子還需要什麼？", options:["使鞋子更重；就不用洗腳","幫助雙腳清潔舒適；仍要每天洗腳","就不用洗腳；可以一星期不換襪"], a:1, why:"襪子幫助保持清潔，但仍要洗腳和換襪。"},
            {q:"食具用完後正確做法是？", options:["放進書包","清洗乾淨才再使用","只用紙巾抹一下就收起"], a:1, why:"食具要洗乾淨才合乎衛生。"},
            {q:"以下哪一項「不符合」良好個人衛生？", options:["飯前洗手","用自己的潔淨手帕","把用過的紙巾丟在地上"], a:2, why:"垃圾應放入垃圾桶，不可隨地丟棄。"}
          ]
        },
        {
          id: "gs-comm",
          title: "校園與社區",
          questions: [
            {q:"在圖書館應該怎樣？為什麼？", options:["保持安靜，方便大家閱讀","大聲唱歌，令氣氛熱鬧","奔跑追逐，鍛鍊身體"], a:0, why:"圖書館要安靜，方便閱讀。"},
            {q:"過馬路時要注意什麼？", options:["只看手機","交通燈和左右來車","閉上眼睛快跑"], a:1, why:"要看燈和來車，確保安全。"},
            {q:"生病時應去哪裡？消防員的工作包括？", options:["診所或醫院；救火和救人","公園玩耍；賣菜","游泳池；教英文"], a:0, why:"生病看醫生；消防員救火救人。"},
            {q:"哪一項不是香港常見的公共交通？", options:["巴士","港鐵","雪橇"], a:2, why:"香港有巴士和港鐵，沒有雪橇。"},
            {q:"學校升降旗時，我們應該？", options:["繼續追逐","站好、安靜、行注目禮","坐下吃東西"], a:1, why:"升降旗要莊重。"},
            {q:"垃圾應該放在哪裡？迷路時可以怎樣？", options:["垃圾桶；找穿制服的工作人員或報警","花槽；跟着陌生人走","水渠；躲起來不說話"], a:0, why:"垃圾入桶；迷路找可信的大人或報警。"},
            {q:"在課室裏，下面哪一項做得對？", options:["把椅子推高阻擋通道","專心聽課，保持課室整潔","把食物碎屑掃到同學座位下"], a:1, why:"要專心並保持整潔。"},
            {q:"社區裏幫助我們送信的是？", options:["郵差","消防員救火時","巴士司機賣票時"], a:0, why:"郵差負責送信。"}
          ]
        },
        {
          id: "gs-health",
          title: "健康與季節",
          questions: [
            {q:"吃飯前應該做什麼？為甚麼？", options:["跑步，增加食慾","洗手，減少細菌進入口中","不睡覺，保持清醒"], a:1, why:"洗手可減少細菌。"},
            {q:"香港夏天通常怎樣？秋天較常見的是？", options:["又熱又潮濕；天氣轉涼，有時乾燥","常常下雪；終日嚴寒","很乾燥又寒冷；每天大雪"], a:0, why:"夏天炎熱潮濕；秋天轉涼。"},
            {q:"多吃蔬菜水果有助？每天還應該？", options:["身體健康；做適量運動","只會口渴；只躺着","不用睡覺；不喝水"], a:0, why:"蔬果和適量運動都對身體好。"},
            {q:"颱風襲港時應該？", options:["去海邊看浪","爬上高處拍照","留在安全的室內"], a:2, why:"留在室內安全地方。"},
            {q:"夜晚小朋友需要足夠的？刷牙最好？", options:["睡眠；早晚都刷","糖果；一個月一次","電視；只在過年刷"], a:0, why:"需要足夠睡眠；早晚刷牙。"},
            {q:"哪一種天氣最適合穿厚外套？", options:["炎熱潮濕的夏天中午","清涼乾燥的冬天早上","溫暖的春天午后"], a:1, why:"冬天清涼時適合穿厚外套。"},
            {q:"運動後覺得很熱，較好的做法是？", options:["立刻喝大量冰水並吹強風","適當休息，補充溫水，抹汗","脫掉所有衣服在室外睡覺"], a:1, why:"適當休息和補水較安全。"},
            {q:"下面哪一組都是健康生活習慣？", options:["偏食、熬夜、不運動","均衡飲食、足夠睡眠、適量運動","只吃甜食、長時間看螢幕"], a:1, why:"均衡飲食、睡眠和運動都重要。"}
          ]
        },
        {
          id: "gs-plants",
          title: "植物與動物",
          questions: [
            {q:"植物生長通常需要什麼？", options:["只有玩具","陽光、空氣和水","只有糖果"], a:1, why:"植物需要陽光、空氣和水。"},
            {q:"哪一部分幫助植物從泥土吸收水分？葉子有什麼重要作用？", options:["花瓣；發出聲音","果皮；讓動物睡覺","根；利用陽光幫助製造養分"], a:2, why:"根吸水；葉子幫助製造養分。"},
            {q:"哪一種是哺乳動物？", options:["麻雀","狗","金魚"], a:1, why:"狗是哺乳動物。"},
            {q:"蝴蝶通常是由什麼變成的？種子發芽後可以長成？", options:["石頭；汽車","毛蟲；新的植物","樹葉；衣服"], a:1, why:"毛蟲變成蝴蝶；種子長成新植物。"},
            {q:"哪一種動物主要住在水裏？", options:["魚","麻雀","兔子"], a:0, why:"魚生活在水中。"},
            {q:"愛護動植物，我們應該？", options:["把垃圾扔到花圃","天天拔花玩","不隨意傷害它們，保持環境清潔"], a:2, why:"要保護動植物和環境。"},
            {q:"為什麼很多植物的葉子是綠色的？", options:["因為葉子含有幫助吸收陽光的物質","因為葉子都是塑料做的","因為動物把葉子塗成綠色"], a:0, why:"綠色葉子含有幫助進行光合作用的物質（小二程度：幫助吸收陽光製造養分）。"},
            {q:"貓、狗、人同屬？金魚較接近？", options:["鳥類；昆蟲","哺乳動物；魚類","昆蟲；哺乳動物"], a:1, why:"貓狗人是哺乳動物；金魚是魚類。"}
          ]
        },
        {
          id: "gs-food",
          title: "飲食與健康",
          questions: [
            {q:"均衡飲食是指什麼？", options:["每天只吃喜歡的甜食","每天適量進食不同種類的食物","整天都不喝水"], a:1, why:"均衡飲食要多樣、適量。"},
            {q:"哪一組食物較能提供成長所需的營養？", options:["蔬菜、水果、五穀、適量肉類或豆類","只有薯片和汽水","只有糖果和蛋糕"], a:0, why:"蔬果、五穀和適量蛋白質較健康。"},
            {q:"飯前應該怎樣？進食時較好的做法是？", options:["洗手；細嚼慢嚥、專心吃飯","不洗手；邊跑邊吃","用髒手拿食物；大聲叫喊"], a:0, why:"飯前洗手；專心細嚼較安全又健康。"},
            {q:"多喝清水有什麼好處？哪一種飲品應少喝？", options:["幫助身體運作；高糖汽水","令牙齒更快蛀壞；白開水","沒有用；只有果汁才健康"], a:0, why:"清水重要；高糖飲品應少喝。"},
            {q:"吃得過鹹、過甜，長遠較可能？", options:["對身體健康較不利","功課會自動變好","一定會長得更高"], a:0, why:"過鹹過甜不利健康。"},
            {q:"哪一項是良好的飲食習慣？", options:["不吃早餐就上學","定時進食，不暴飲暴食","把全部剩菜倒進下水道玩"], a:1, why:"定時、適量進食較好。"},
            {q:"愛惜食物，我們應該？", options:["按需要取餐，能吃完的才拿","故意把飯菜掉滿地","只揀最貴的，其餘丟掉"], a:0, why:"按需要取餐，減少浪費。"},
            {q:"下面哪一組做法都有助健康飲食？", options:["多吃蔬果、少吃油炸零食、充足喝水","只吃炸雞、不吃菜、不喝水","用飲料代替所有正餐"], a:0, why:"蔬果、少油炸和充足喝水都有助健康。"}
          ]
        },
        {
          id: "gs-safety",
          title: "家居安全",
          questions: [
            {q:"小熊看見插蘇冒煙，最適當的做法是？", options:["立即告訴家中大人","用濕手去拔插頭","拿玩具去碰一碰"], a:0, why:"電器有危險時要立即告訴大人，不要自己用手處理。"},
            {q:"為什麼不可以用濕手觸摸電掣？", options:["水會導電，可能觸電","手會變得太乾淨","電掣會變成彩色"], a:0, why:"水會導電，濕手碰電掣容易觸電。"},
            {q:"家中的藥物和清潔劑應該？", options:["放在小朋友拿不到的地方","放在飯桌上當飲品","倒進玩具杯裏玩"], a:0, why:"藥物和清潔劑要妥善存放，避免誤服。"},
            {q:"在家中哪一種行為較安全？", options:["不在濕滑的地上奔跑","站在窗台上看風景","在爐邊玩紙飛機"], a:0, why:"濕滑地面容易滑倒；窗台和爐邊都很危險。"},
            {q:"大人煮食時，小朋友應該？", options:["遠離火爐和熱鍋","伸手去摸熱鍋","在廚房追逐"], a:0, why:"火爐和熱鍋會燙傷人，要保持距離。"},
            {q:"如果陌生人按門鐘，獨自在家的你應該？", options:["不開門，並聯絡家人","立即開門請他入屋","告訴他家中沒有大人"], a:0, why:"獨自在家時不給陌生人開門，並聯絡家人。"},
            {q:"在香港遇到火警或緊急事故，應致電？", options:["999","123","888"], a:0, why:"香港的緊急求助電話是999。"},
            {q:"下面哪一組都是家居安全的好習慣？", options:["用完剪刀放回原處、玩具不亂放在地上","把剪刀放在床上、玩具散滿樓梯","把頭伸出窗外、玩火柴"], a:0, why:"收好利器和玩具，可減少受傷。"}
          ]
        },
        {
          id: "gs-traffic",
          title: "交通安全",
          questions: [
            {q:"過馬路前，應該先？", options:["停一停、望一望、聽一聽","閉上眼睛快跑","邊玩手機邊走"], a:0, why:"過馬路要先停、望、聽，確保安全。"},
            {q:"斑馬線是給誰用的？", options:["行人過馬路","汽車比賽","放風箏"], a:0, why:"斑馬線是行人過馬路的地方。"},
            {q:"紅燈亮起時，行人應該？", options:["停在路邊等候","立刻衝過馬路","跟着車走"], a:0, why:"紅燈要停下，綠燈才可以過。"},
            {q:"坐小巴或巴士時，較安全的做法是？", options:["坐好並抓紧扶手","站在車門邊玩","把頭伸出窗外"], a:0, why:"坐好並抓好扶手，可避免跌倒。"},
            {q:"為什麼不可以在馬路中央追逐？", options:["車輛往來，十分危險","馬路太安靜","會弄髒鞋子"], a:0, why:"馬路上有車輛，追逐很容易發生意外。"},
            {q:"過馬路時，最好怎樣過？", options:["走斑馬線或行人過路處","從停着的車後面突然跑出","在彎位斜走"], a:0, why:"應使用斑馬線或行人過路處。"},
            {q:"看見救護車響着警號駛近，行人應該？", options:["讓路，不要阻礙","站在路中間看熱鬧","跟着跑"], a:0, why:"緊急車輛需要通道，應讓路。"},
            {q:"下面哪一組都是交通安全好習慣？", options:["過路用斑馬線、不在車廂內打鬧","紅燈時衝過、在馬路玩球","抓着車尾、把頭伸出窗外"], a:0, why:"用斑馬線過路、車上安靜坐好，都較安全。"}
          ]
        },
        {
          id: "gs-eco",
          title: "環保與資源",
          questions: [
            {q:"為什麼我們要節約用水？", options:["因為清水是寶貴的資源，不應浪費","因為水永遠用不完，所以不用理會","因為關掉水龍頭會弄壞水管"], a:0, why:"清水有限，節約用水是愛護資源。"},
            {q:"離開課室時，看見燈還亮着，小勇士應該？", options:["把燈關掉，節約電力","讓燈繼續亮一整晚","把燈罩拆下來玩"], a:0, why:"不用燈時關掉，可節約電力。"},
            {q:"哪一種做法最有助減少浪費？", options:["用紙的正反兩面書寫","每寫一個字就換一張新紙","把全新簿子撕來玩"], a:0, why:"雙面書寫可以減少用紙。"},
            {q:"回收箱常見的分類包括？", options:["廢紙、塑膠、金屬等","只有玩具和糖果","只有泥土和石頭"], a:0, why:"香港常見回收紙張、塑膠和金屬等。"},
            {q:"逛街買東西時，較環保的做法是？", options:["帶可重用購物袋，少用即棄膠袋","每次都要很多新膠袋","把膠袋丟進大海"], a:0, why:"可重用袋能減少即棄膠袋。"},
            {q:"為什麼不要亂丟垃圾在郊外或海邊？", options:["會污染環境，傷害動植物","因為垃圾會自己消失","因為動物喜歡吃包裝紙"], a:0, why:"垃圾會污染環境並傷害生物。"},
            {q:"夏天天氣很熱，節約電力又保持涼快，較好的做法是？", options:["適量開冷氣並關好門窗，或先用風扇","把冷氣開到最低又打開所有窗","整天開着所有電器不用管"], a:0, why:"適量用電、關好門窗較節約。"},
            {q:"下面哪一組都是環保好習慣？", options:["節約水電、分類回收、少用即棄物品","長開水龍頭、亂丟垃圾、從不回收","把回收物全部扔進普通垃圾桶再跑開"], a:0, why:"節約、回收和少用即棄物都是環保行為。"}
          ]
        },
        {
          id: "gs-helpers",
          title: "社區工作者",
          questions: [
            {q:"如果看見火警，小勇士應該怎樣做？", options:["立刻告訴大人並報警，讓消防員到場處理","自己衝進火場拿水撲救","先躲起來不要告訴任何人"], a:0, why:"小孩子應先告知大人並報警，由消防員處理，不可自行衝進火場。"},
            {q:"醫生主要的工作是____；護士通常在____幫忙照顧病人。", options:["送郵件／郵局","診症治病／醫院或診所","修理水管／地盤"], a:1, why:"醫生負責診症治病，護士多在醫院或診所協助照顧病人。"},
            {q:"在街上維持秩序、保護市民安全的是？", options:["麵包師傅","警察","售貨員"], a:1, why:"警察的工作包括維持秩序和保護市民安全。"},
            {q:"小勇士在公園拾到一個錢包，較合適的做法是？", options:["交給附近的警察或管理員，不要自己拿走","先放進自己書包裏明天再說","把錢分給朋友"], a:0, why:"拾到他人物品應交給警察或管理員，不能據為己有。"},
            {q:"郵差的主要工作是？", options:["在醫院替病人開藥","在火場救火","把信件和包裹送到市民手上"], a:2, why:"郵差負責派送信件和包裹。"},
            {q:"為什麼我們要尊重清潔工人？", options:["他們保持街道和校園清潔，工作很重要","因為他們不用工作","因為垃圾會自己消失"], a:0, why:"清潔工人讓環境保持衛生，值得尊重和感謝。"},
            {q:"牙齒痛應求醫於____；在學校教導我們的是____。", options:["消防員／郵差","牙醫／教師","廚師／司機"], a:1, why:"牙痛找牙醫；教師在學校教導學生。"},
            {q:"下面哪一組配對全部正確？", options:["教師救火、郵差開刀、警察送餅","教師教書、醫生診症、消防員救火","護士送郵件、廚師抓小偷、牙醫駕駛巴士"], a:1, why:"教師教書、醫生診症、消防員救火都是正確配對。"}
          ]
        },
        {
          id: "gs-senses",
          title: "五官與感覺",
          questions: [
            {q:"我們用哪一個器官來看圖畫？", options:["耳朵","眼睛","鼻子"], a:1, why:"眼睛負責觀看。"},
            {q:"聽到老師說話，主要靠____；分辨食物味道，主要靠____。", options:["眼睛／手","耳朵／舌頭","鼻子／耳朵"], a:1, why:"聽覺靠耳朵，味覺主要靠舌頭。"},
            {q:"哪一項主要是鼻子的功能？", options:["看見顏色","聽見鈴聲","嗅到花香"], a:2, why:"鼻子用來嗅氣味。"},
            {q:"小勇士用手摸冰塊，較可能有什麼感覺？", options:["冰冰涼涼","熱熱辣辣","香香甜甜"], a:0, why:"手和皮膚可以感到冷熱、軟硬；冰塊是涼的。"},
            {q:"過馬路時，為什麼既要看，也要聽？", options:["因為看和聽都能幫助發現來車，更加安全","因為耳朵可以看見汽車","因為不用再看交通燈"], a:0, why:"眼睛看燈和來車，耳朵聽汽車聲，兩種感覺一起用會更安全。"},
            {q:"保護眼睛較合適的做法是？", options:["在很暗的地方長時間看書","看電子屏幕時常常休息，並保持適當距離","用髒手大力揉眼睛"], a:1, why:"用眼要休息和保持距離；不要在過暗的地方長時間看，也不要用髒手揉眼。"},
            {q:"哪一組配對全部正確？", options:["眼睛看、耳朵聽、鼻子嗅、舌頭嚐、皮膚感覺冷熱","眼睛聽、耳朵看、鼻子嚐、舌頭嗅、皮膚唱歌","眼睛嗅、耳朵嚐、鼻子看、舌頭聽、皮膚飛翔"], a:0, why:"視覺靠眼睛，聽覺靠耳朵，嗅覺靠鼻子，味覺靠舌頭，觸覺靠皮膚。"},
            {q:"以下哪一項「不正確」？", options:["用硬物用力挖耳朵是危險的","巨大的聲響可能傷害聽覺","越靠近喇叭大聲聽歌，對耳朵越好"], a:2, why:"過大或過近的聲音會傷害耳朵，並不是越大越好。"}
          ]
        },
        {
          id: "gs-festivals",
          title: "節日與習俗",
          questions: [
            {q:"農曆新年時，小朋友向長輩拜年，長輩常常會派什麼？", options:["利是（紅包）","月餅","粽子"], a:0, why:"新年拜年時，長輩常會派利是；月餅是中秋食品，粽子是端午食品。"},
            {q:"中秋節晚上，我們常會賞____和提____。", options:["月亮／燈籠","太陽／雨傘","星星／書包"], a:0, why:"中秋節有賞月和提燈籠的習俗。"},
            {q:"端午節最常見到的活動和食品是？", options:["舞獅和年糕","划龍舟和吃粽子","賞月和吃湯圓"], a:1, why:"端午節有划龍舟和吃粽子的習俗；湯圓較常在冬至或元宵出現。"},
            {q:"以下哪一項較像「過節時和家人團圓」的做法？", options:["一個人關在房裡整天玩電子遊戲，不跟家人說話","和家人一起吃飯、聊天，分享節日食物","把節日食物全部藏起來，不讓別人吃"], a:1, why:"許多節日都着重家人團聚和互相分享。"},
            {q:"哪一組配對全部正確？", options:["新年吃年糕、中秋吃月餅、端午吃粽子","新年吃月餅、中秋吃粽子、端午吃年糕","新年吃粽子、中秋吃年糕、端午吃月餅"], a:0, why:"年糕多在新年出現，月餅在中秋，粽子在端午。"},
            {q:"過農曆新年時，較合適的做法是？", options:["對長輩說「新年快樂」，並注意禮貌","大聲喧嘩搗亂，不理會家人","把別人的利是搶走"], a:0, why:"新年要有禮貌地向長輩拜年和祝賀。"},
            {q:"聖誕節在香港的學校和商場，常見到什麼佈置？", options:["燈飾、聖誕樹和聖誕卡","划龍舟的場地和粽子攤位","只放月餅和燈籠，沒有其他裝飾"], a:0, why:"聖誕節常見聖誕樹、燈飾和互相送卡；龍舟和粽子屬於端午。"},
            {q:"以下哪一項「不正確」？", options:["不同節日有不同的食物和活動","過節時我們可以感恩、尊敬長輩和關心家人","所有節日都必須放鞭炮，愈吵愈好"], a:2, why:"節日各有習俗，但不是每個節日都放鞭炮；在城市裡更要注意安全和公德。"}
          ]
        },
        {
          id: "gs-grow",
          title: "生長與成長",
          questions: [
            {q:"小朋友會長高、身體會慢慢長大，主要是因為什麼？", options:["有足夠的營養、休息和適當運動","每天只吃糖和很少睡覺","整天坐着不動，又不喝水"], a:0, why:"成長需要均衡飲食、足夠休息和適當運動。"},
            {q:"大約六至七歲時，很多小朋友會開始換牙。較合適的做法是？", options:["早晚刷牙，乳牙鬆動時告訴家長，不要用髒手用力拔牙","用髒手把鬆動的牙硬拔出來","牙齒鬆了就不用再刷牙"], a:0, why:"換牙期間更要保持口腔清潔；乳牙鬆動時應告訴家長，不要用髒手自行用力拔牙。"},
            {q:"為甚麼我們需要足夠的睡眠？", options:["睡眠幫助身體休息和成長","睡眠會令我們長不高","小朋友完全不需要睡覺"], a:0, why:"足夠睡眠讓身體休息，也有助成長。"},
            {q:"哪一組都是幫助身體健康成長的習慣？", options:["均衡飲食、每天適量運動、準時睡覺","通宵玩電子遊戲、不吃早餐、很少喝水","只吃零食、不做運動、很少梳洗"], a:0, why:"均衡飲食、適量運動和充足睡眠，都有助健康成長。"},
            {q:"班上有些同學長得較快，有些較慢。較正確的看法是？", options:["每人成長速度可以不同，不必常常比較高低","一定要比所有同學都高才算正常","長得慢就代表不用吃飯和睡覺"], a:0, why:"每人成長速度不盡相同，不必常常跟別人比較。"},
            {q:"做運動對成長有什麼好處？", options:["有助骨骼和肌肉強壯，也讓身心愉快","做一次運動就會立刻長高十厘米","做完運動後就不用再吃飯和睡覺"], a:0, why:"適量運動有助身體強健，也令人心情愉快；成長仍需要飲食和休息。"},
            {q:"以下哪一項「不正確」？", options:["小朋友會換牙、長高，是成長的一部分","生病或不適時，應告訴家長或老師","為了快快長大，可以不睡覺、只吃很多糖"], a:2, why:"不睡覺和只吃糖並不能幫助健康成長，反而影響身體。"},
            {q:"衣鞋怎樣穿才較合適？", options:["選擇合身的衣鞋，太緊會不舒服，也影響活動","鞋子愈細愈好，緊緊卡住最好","無論天氣如何都只穿一件單衣"], a:0, why:"身體會長大，衣鞋要合身；太緊不舒服，也不方便活動。"}
          ]
        },
        {
          id: "gs-friends",
          title: "朋友與相處",
          questions: [
            {q:"同學在操場跌倒，小勇士較合適的做法是？", options:["取笑他，叫大家來看","扶他起來，並問他有沒有受傷","立刻跑開，假裝沒看見"], a:1, why:"同學跌倒時應關心和幫忙，不應取笑。"},
            {q:"和好朋友一起玩積木，較好的做法是？", options:["輪流玩，大家一起分享","搶走全部積木，不准別人碰","把積木藏起來，自己偷偷玩"], a:0, why:"朋友一起玩時應輪流和分享。"},
            {q:"不小心撞到同學，應該怎樣？", options:["怪同學擋路，大聲責罵","假裝沒有撞到，趕快走開","說「對不起」，表示歉意"], a:2, why:"不小心做錯事，應道歉。"},
            {q:"朋友比賽輸了，樣子很不開心。你可以怎樣？", options:["安慰他，說下次可以再一起努力","笑他輸了，到處告訴別人","叫他以後不要再參加比賽"], a:0, why:"朋友不開心時，安慰和鼓勵較合適。"},
            {q:"排隊時有人插隊，較合適的做法是？", options:["用拳頭推開他","有禮貌地提醒他，或告訴老師","自己也跟着插隊"], a:1, why:"遇到插隊，應有禮貌地處理，或請老師幫忙，不應打架。"},
            {q:"朋友想玩的遊戲和你不同。較好的做法是？", options:["大吵大鬧，一定要對方聽你的","以後都不跟他做朋友","聽一聽對方的想法，再一起商量"], a:2, why:"意見不同時，可以商量，互相尊重。"},
            {q:"以下哪一項「不正確」？", options:["朋友之間要互相尊重","可以給朋友改難聽的花名來取笑他","朋友有困難時，可以互相幫忙"], a:1, why:"給別人改難聽的花名來取笑，會傷害對方，不是好的相處方法。"},
            {q:"看見新同學一個人坐在角落，較合適的做法是？", options:["邀請他一起玩或聊天","叫其他同學不要理他","搶走他的文具"], a:0, why:"主動關心新同學，邀請他一起玩，能幫助他融入大家。"}
          ]
        },
        {
          id: "gs-family",
          title: "家庭與責任",
          questions: [
            {q:"家人一起生活，大家較合適的做法是？", options:["只顧自己，不理會別人","互相關心，有需要時互相幫忙","把所有家務都推給一個人做"], a:1, why:"家人一起生活，應互相關心和幫忙，大家分擔。"},
            {q:"小二的小勇士放學回家後，哪一項是他可以做到的家務？", options:["自己收拾書包和玩具","自己修理壞了的電器","自己煮一鍋湯"], a:0, why:"收拾自己的書包和玩具，是小二小朋友可以做到的家務。修理電器和煮湯要大人處理。"},
            {q:"吃完飯後，爺爺想休息。小勇士較合適的做法是？", options:["大聲叫爺爺洗碗","開大電視，不理爺爺","幫忙收拾碗筷，讓爺爺休息"], a:2, why:"關心長輩，幫忙做力所能及的家務，讓爺爺休息。"},
            {q:"妹妹不小心把水杯倒瀉了。哥哥較好的做法是？", options:["幫忙抹乾，並安慰她","取笑她，到處告訴別人","罵她，叫她以後不准喝水"], a:0, why:"家人出錯時，應幫忙和安慰，不應取笑或責罵。"},
            {q:"一家人商量週末去哪裏玩，較好的做法是？", options:["只聽一個人的意見，其他人不能說話","大家說出想法，再一起決定","為了這件事大吵大鬧"], a:1, why:"家人商量事情時，應互相聆聽，再一起決定。"},
            {q:"媽媽工作了一整天，回家很累。小勇士可以怎樣做？", options:["不停吵着要她買玩具","把房間弄得更亂","安靜地做功課，並幫忙做小事"], a:2, why:"家人累的時候，可以安靜做自己的事，並幫忙做小事。"},
            {q:"以下哪一項「不正確」？", options:["對家人說話可以隨便大叫大罵","家人一起吃飯時可以分享學校的事","長輩說話時應專心聆聽"], a:0, why:"對家人也要有禮貌，不應隨便大叫大罵。"},
            {q:"爸爸生病了，躺在床上休息。較合適的做法是？", options:["在爸爸房外大吵大鬧","保持安靜，讓爸爸好好休息","開大音樂，叫爸爸陪自己玩"], a:1, why:"家人生病時，應保持安靜，讓他好好休息。"}
          ]
        }
      ]
    }

  ],
  specials: [
    {
      id: "times",
      name: "單位乘數樂園",
      tagline: "乘數小勇士 · 星星火箭出發！",
      blurb: "揀一組乘數表，做完有星星貼紙獎",
      tables: [
        {
          id: "times-2",
          title: "2 的乘數",
          badge: "🚀",
          color: "rocket",
          questions: [
            {q:"2 × 1 = ?", options:["2","1","3"], a:0, why:"1 個 2 是 2。"},
            {q:"2 × 3 = ?", options:["5","6","4"], a:1, why:"3 個 2 是 6。"},
            {q:"2 × 5 = ?", options:["7","12","10"], a:2, why:"5 個 2 是 10。"},
            {q:"2 × 7 = ?", options:["14","12","16"], a:0, why:"7 個 2 是 14。"},
            {q:"2 × 8 = ?", options:["18","16","10"], a:1, why:"8 個 2 是 16。"},
            {q:"2 × 9 = ?", options:["18","11","20"], a:0, why:"9 個 2 是 18。"},
            {q:"「6 個 2」等於？", options:["8","12","10"], a:1, why:"6 個 2 = 2×6 = 12。"},
            {q:"每袋有 2 粒糖，4 袋一共有幾粒？", options:["6","8","4"], a:1, why:"2×4=8。"}
          ]
        },
        {
          id: "times-3",
          title: "3 的乘數",
          badge: "🌟",
          color: "star",
          questions: [
            {q:"3 × 2 = ?", options:["5","6","9"], a:1, why:"2 個 3 是 6。"},
            {q:"3 × 4 = ?", options:["12","7","9"], a:0, why:"4 個 3 是 12。"},
            {q:"3 × 5 = ?", options:["8","15","18"], a:1, why:"5 個 3 是 15。"},
            {q:"3 × 6 = ?", options:["9","16","18"], a:2, why:"6 個 3 是 18。"},
            {q:"3 × 7 = ?", options:["21","24","10"], a:0, why:"7 個 3 是 21。"},
            {q:"3 × 8 = ?", options:["11","24","18"], a:1, why:"8 個 3 是 24。"},
            {q:"「3 個 3」等於？", options:["6","9","12"], a:1, why:"3 個 3 = 3×3 = 9。"},
            {q:"每盤有 3 個蘋果，5 盤一共有幾個？", options:["15","8","12"], a:0, why:"3×5=15。"}
          ]
        },
        {
          id: "times-4",
          title: "4 的乘數",
          badge: "🍊",
          color: "fruit",
          questions: [
            {q:"4 × 2 = ?", options:["6","8","4"], a:1, why:"2 個 4 是 8。"},
            {q:"4 × 3 = ?", options:["12","7","16"], a:0, why:"3 個 4 是 12。"},
            {q:"4 × 5 = ?", options:["9","24","20"], a:2, why:"5 個 4 是 20。"},
            {q:"4 × 6 = ?", options:["24","10","20"], a:0, why:"6 個 4 是 24。"},
            {q:"4 × 7 = ?", options:["11","28","24"], a:1, why:"7 個 4 是 28。"},
            {q:"4 × 8 = ?", options:["32","12","28"], a:0, why:"8 個 4 是 32。"},
            {q:"「4 個 4」等於？", options:["8","16","12"], a:1, why:"4 個 4 = 4×4 = 16。"},
            {q:"3 袋橙，每袋 4 個，一共有幾個？", options:["7","12","16"], a:1, why:"4×3=12。"}
          ]
        },
        {
          id: "times-5",
          title: "5 的乘數",
          badge: "✋",
          color: "hand",
          questions: [
            {q:"5 × 2 = ?", options:["10","7","15"], a:0, why:"2 個 5 是 10。"},
            {q:"5 × 3 = ?", options:["8","15","20"], a:1, why:"3 個 5 是 15。"},
            {q:"5 × 4 = ?", options:["9","25","20"], a:2, why:"4 個 5 是 20。"},
            {q:"5 × 6 = ?", options:["30","11","25"], a:0, why:"6 個 5 是 30。"},
            {q:"5 × 7 = ?", options:["12","35","30"], a:1, why:"7 個 5 是 35。"},
            {q:"5 × 8 = ?", options:["40","13","45"], a:0, why:"8 個 5 是 40。"},
            {q:"「5 個 5」等於？", options:["10","25","20"], a:1, why:"5 個 5 = 5×5 = 25。"},
            {q:"每盒有 5 枝筆，4 盒一共有幾枝？", options:["9","20","25"], a:1, why:"5×4=20。"}
          ]
        },

        {
          id: "times-6",
          title: "6 的乘數",
          badge: "🐝",
          color: "bee",
          questions: [
            {q:"6 × 2 = ?", options:["8","12","16"], a:1, why:"2 個 6 是 12。"},
            {q:"6 × 3 = ?", options:["18","9","12"], a:0, why:"3 個 6 是 18。"},
            {q:"6 × 4 = ?", options:["10","20","24"], a:2, why:"4 個 6 是 24。"},
            {q:"6 × 5 = ?", options:["30","11","36"], a:0, why:"5 個 6 是 30。"},
            {q:"6 × 6 = ?", options:["12","36","30"], a:1, why:"6 個 6 是 36。"},
            {q:"6 × 7 = ?", options:["42","13","36"], a:0, why:"7 個 6 是 42。"},
            {q:"「8 個 6」等於？", options:["14","48","42"], a:1, why:"8 個 6 = 6×8 = 48。"},
            {q:"每盒有 6 粒朱古力，3 盒一共有幾粒？", options:["9","18","12"], a:1, why:"6×3=18。"}
          ]
        },
        {
          id: "times-7",
          title: "7 的乘數",
          badge: "🌈",
          color: "rainbow",
          questions: [
            {q:"7 × 2 = ?", options:["9","14","21"], a:1, why:"2 個 7 是 14。"},
            {q:"7 × 3 = ?", options:["21","10","28"], a:0, why:"3 個 7 是 21。"},
            {q:"7 × 4 = ?", options:["11","24","28"], a:2, why:"4 個 7 是 28。"},
            {q:"7 × 5 = ?", options:["35","12","42"], a:0, why:"5 個 7 是 35。"},
            {q:"7 × 6 = ?", options:["13","42","36"], a:1, why:"6 個 7 是 42。"},
            {q:"7 × 7 = ?", options:["49","14","56"], a:0, why:"7 個 7 是 49。"},
            {q:"「8 個 7」等於？", options:["15","56","49"], a:1, why:"8 個 7 = 7×8 = 56。"},
            {q:"每排有 7 個座位，4 排一共有幾個座位？", options:["11","28","21"], a:1, why:"7×4=28。"}
          ]
        },
        {
          id: "times-8",
          title: "8 的乘數",
          badge: "🐙",
          color: "octopus",
          questions: [
            {q:"8 × 2 = ?", options:["10","16","24"], a:1, why:"2 個 8 是 16。"},
            {q:"8 × 3 = ?", options:["24","11","32"], a:0, why:"3 個 8 是 24。"},
            {q:"8 × 4 = ?", options:["12","28","32"], a:2, why:"4 個 8 是 32。"},
            {q:"8 × 5 = ?", options:["40","13","48"], a:0, why:"5 個 8 是 40。"},
            {q:"8 × 6 = ?", options:["14","48","40"], a:1, why:"6 個 8 是 48。"},
            {q:"8 × 7 = ?", options:["56","15","64"], a:0, why:"7 個 8 是 56。"},
            {q:"「8 個 8」等於？", options:["16","64","56"], a:1, why:"8 個 8 = 8×8 = 64。"},
            {q:"每箱有 8 罐汽水，3 箱一共有幾罐？", options:["11","24","16"], a:1, why:"8×3=24。"}
          ]
        },
        {
          id: "times-9",
          title: "9 的乘數",
          badge: "🎈",
          color: "balloon",
          questions: [
            {q:"9 × 2 = ?", options:["11","18","27"], a:1, why:"2 個 9 是 18。"},
            {q:"9 × 3 = ?", options:["27","12","36"], a:0, why:"3 個 9 是 27。"},
            {q:"9 × 4 = ?", options:["13","32","36"], a:2, why:"4 個 9 是 36。"},
            {q:"9 × 5 = ?", options:["45","14","54"], a:0, why:"5 個 9 是 45。"},
            {q:"9 × 6 = ?", options:["15","54","45"], a:1, why:"6 個 9 是 54。"},
            {q:"9 × 7 = ?", options:["63","16","72"], a:0, why:"7 個 9 是 63。"},
            {q:"「8 個 9」等於？", options:["17","72","63"], a:1, why:"8 個 9 = 9×8 = 72。"},
            {q:"每組有 9 個小朋友，2 組一共有幾人？", options:["11","18","27"], a:1, why:"9×2=18。"}
          ]
        },
        {
          id: "times-10",
          title: "10 的乘數",
          badge: "🎯",
          color: "target",
          questions: [
            {q:"10 × 2 = ?", options:["12","20","30"], a:1, why:"2 個 10 是 20。"},
            {q:"10 × 3 = ?", options:["30","13","40"], a:0, why:"3 個 10 是 30。"},
            {q:"10 × 4 = ?", options:["14","50","40"], a:2, why:"4 個 10 是 40。"},
            {q:"10 × 5 = ?", options:["50","15","60"], a:0, why:"5 個 10 是 50。"},
            {q:"10 × 6 = ?", options:["16","60","70"], a:1, why:"6 個 10 是 60。"},
            {q:"10 × 7 = ?", options:["70","17","80"], a:0, why:"7 個 10 是 70。"},
            {q:"「8 個 10」等於？", options:["18","80","100"], a:1, why:"8 個 10 = 10×8 = 80。"},
            {q:"每包有 10 粒貼紙，3 包一共有幾粒？", options:["13","30","20"], a:1, why:"10×3=30。"}
          ]
        },
        {
          id: "times-mix",
          title: "綜合挑戰",
          badge: "🏆",
          color: "trophy",
          pick: 10,
          questions: [
            {q:"2 × 6 = ?", options:["12","8","14"], a:0, why:"6 個 2 是 12。"},
            {q:"2 × 9 = ?", options:["11","18","20"], a:1, why:"9 個 2 是 18。"},
            {q:"3 × 4 = ?", options:["7","12","9"], a:1, why:"4 個 3 是 12。"},
            {q:"3 × 8 = ?", options:["24","11","18"], a:0, why:"8 個 3 是 24。"},
            {q:"4 × 5 = ?", options:["9","20","16"], a:1, why:"5 個 4 是 20。"},
            {q:"4 × 7 = ?", options:["28","11","24"], a:0, why:"7 個 4 是 28。"},
            {q:"5 × 3 = ?", options:["8","15","20"], a:1, why:"3 個 5 是 15。"},
            {q:"5 × 8 = ?", options:["40","13","45"], a:0, why:"8 個 5 是 40。"},
            {q:"6 × 2 = ?", options:["8","12","16"], a:1, why:"2 個 6 是 12。"},
            {q:"6 × 5 = ?", options:["30","11","36"], a:0, why:"5 個 6 是 30。"},
            {q:"6 × 8 = ?", options:["14","48","42"], a:1, why:"8 個 6 是 48。"},
            {q:"7 × 2 = ?", options:["9","14","21"], a:1, why:"2 個 7 是 14。"},
            {q:"7 × 4 = ?", options:["28","11","21"], a:0, why:"4 個 7 是 28。"},
            {q:"7 × 6 = ?", options:["13","42","36"], a:1, why:"6 個 7 是 42。"},
            {q:"8 × 3 = ?", options:["24","11","32"], a:0, why:"3 個 8 是 24。"},
            {q:"8 × 6 = ?", options:["14","48","40"], a:1, why:"6 個 8 是 48。"},
            {q:"8 × 8 = ?", options:["16","64","56"], a:1, why:"8 個 8 是 64。"},
            {q:"9 × 2 = ?", options:["11","18","27"], a:1, why:"2 個 9 是 18。"},
            {q:"9 × 5 = ?", options:["45","14","54"], a:0, why:"5 個 9 是 45。"},
            {q:"9 × 7 = ?", options:["16","63","72"], a:1, why:"7 個 9 是 63。"},
            {q:"10 × 3 = ?", options:["13","30","40"], a:1, why:"3 個 10 是 30。"},
            {q:"10 × 7 = ?", options:["70","17","80"], a:0, why:"7 個 10 是 70。"},
            {q:"「5 個 6」等於？", options:["11","30","36"], a:1, why:"5 個 6 = 6×5 = 30。"},
            {q:"「8 個 7」等於？", options:["15","56","49"], a:1, why:"8 個 7 = 7×8 = 56。"},
            {q:"「9 個 4」等於？", options:["13","36","45"], a:1, why:"9 個 4 = 4×9 = 36。"},
            {q:"每袋有 6 個橙，4 袋一共有幾個？", options:["10","24","18"], a:1, why:"6×4=24。"},
            {q:"每組有 7 人，5 組一共有幾人？", options:["12","35","28"], a:1, why:"7×5=35。"},
            {q:"每箱有 8 罐汽水，3 箱一共有幾罐？", options:["11","24","16"], a:1, why:"8×3=24。"},
            {q:"每包有 9 粒貼紙，2 包一共有幾粒？", options:["11","18","27"], a:1, why:"9×2=18。"},
            {q:"10 × 9 = ?", options:["19","90","100"], a:1, why:"9 個 10 是 90。"}
          ]
        }
      ]
    }
  ]
};
