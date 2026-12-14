// Shared 11-Day Rich Data: Cute Illustrations, Nearby Spots, Specialty Food, Reasons & YT/Article Links
window.TRIP_DAYS = [
  {
    slug: "day01", date: "1/8（五）", dayLabel: "Day 1",
    title: "出發！從高鐵到淺草的冬日序曲",
    summary: "早上高鐵抵達桃園第一航廈，下午搭星宇 JX804 飛往成田 T2，直搭京成 Access 特急到淺草入住 APA Hotel！",
    alert: "Access 特急約 50 分直達淺草不用轉車（¥1,290，6–11 歲半價 ¥650），帶 8 人與大行李最輕鬆。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#dbeafe"/><circle cx="52" cy="40" r="20" fill="#fde047"/><path d="M0 140 Q70 120 140 138 T280 130 L280 185 L0 185 Z" fill="#fff" opacity="0.88"/><g transform="translate(72,48) rotate(-8)"><path d="M14 30 L108 16 Q138 14 144 24 Q138 34 108 38 L18 42 Z" fill="#fff" stroke="#1f3a52" stroke-width="2.5"/><path d="M64 22 L40 2 L56 2 L84 20 Z" fill="#3b82f6"/><path d="M68 39 L46 60 L62 60 L88 38 Z" fill="#3b82f6"/><path d="M12 30 L2 12 L16 12 L26 30 Z" fill="#d95d4c"/></g><text x="140" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#1f3a52">TPE ✈️ 成田 T2 → 淺草</text></svg>`,
    schedule: [
      { time: "10:36 – 11:18", title: "🚄 高鐵 → 桃園 T1", note: "辦理星宇登機與託運" },
      { time: "15:00 – 19:00", title: "✈️ 星宇 JX804 → 成田 T2", note: "入境領行李約 60–90 分" },
      { time: "約 20:30", title: "🚆 Access 特急 → 淺草", note: "約 50 分直達不用轉車" },
      { time: "約 21:30", title: "🏨 淺草 APA 入住", note: "超商買宵夜、看無人雷門夜景" }
    ],
    spots: [
      { name: "🏮 淺草雷門夜景", why: "晚上 9 點後觀光客散去，紅燈籠亮起超好拍大合照，完全不用人擠人！", lat: 35.7118, lng: 139.7964 },
      { name: "🗼 隅田川夜景散步", why: "從淺草步行幾分鐘就能看到點燈的晴空塔倒映在隅田川上，第一晚就有東京實感。", lat: 35.7105, lng: 139.7990 }
    ],
    foods: [
      { name: "🍜 淺草拉麵 / 24H 一蘭淺草店", why: "晚上九點半抵達飯店後，孩子們最需要一碗熱呼呼的拉麵補充體力！" },
      { name: "🍓 便利商店宵夜（Lawson / 7-11）", why: "日本超商炸雞、布丁、草莓三明治與熱玉米濃湯，是第一晚必逛的快樂天堂。" }
    ],
    media: [
      { type: "yt", title: "成田機場到淺草 京成 Access 特急搭乘教學", sub: "YouTube 實拍路線影片搜尋", url: "https://www.youtube.com/results?search_query=成田機場+淺草+Access+特急+搭乘" },
      { type: "article", title: "淺草雷門夜晚散步與周邊深夜美食攻略", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=淺草+雷門+夜景+宵夜+推薦" }
    ],
    photoPrompt: "📷 【Day 1 貼圖框】高鐵出發、星宇飛機窗景或無人雷門夜景大合照"
  },
  {
    slug: "day02", date: "1/9（六）", dayLabel: "Day 2",
    title: "淺草和服大片 ＆ 入住堀切民宿",
    summary: "退房先把行李安頓到堀切民宿，白天在淺草換和服拍美照、逛今戶神社，下午散步到東京晴空塔！",
    alert: "淺草 APA 10:00 退房，出發前務必先問堀切房東上午能否提前放行李；週六和服店熱門，建議先預約。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#ffe4e6"/><polygon points="215,18 200,155 230,155" fill="#94a3b8"/><rect x="202" y="65" width="26" height="8" rx="2" fill="#38bdf8"/><rect x="197" y="102" width="36" height="9" rx="2" fill="#38bdf8"/><rect x="52" y="34" width="60" height="82" rx="24" fill="#e11d48" stroke="#881337" stroke-width="2.5"/><rect x="66" y="25" width="32" height="10" rx="3" fill="#1e293b"/><rect x="66" y="115" width="32" height="10" rx="3" fill="#1e293b"/><text x="82" y="72" text-anchor="middle" font-size="18" font-weight="800" fill="#fef08a">雷</text><text x="82" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="#fef08a">門</text><rect x="0" y="152" width="280" height="33" fill="#fda4af" opacity="0.45"/></svg>`,
    schedule: [
      { time: "10:00 前", title: "🧳 APA 退房 → 堀切民宿", note: "青砥轉乘約 35–40 分" },
      { time: "上午", title: "👘 淺草換和服", note: "姪女心願任務！雷門＋仲見世通" },
      { time: "中午–下午", title: "🐱 今戶神社 → 晴空塔", note: "招財貓發源地＋押上拍照" },
      { time: "傍晚", title: "🏠 押上 → 回堀切民宿", note: "京成押上線轉乘約 25 分" }
    ],
    spots: [
      { name: "🐱 今戶神社（招財貓發源地）", why: "從淺草寺步行約 15 分，滿院可愛招財貓繪馬與石像，人潮比雷門少、穿和服超好拍！", lat: 35.7192, lng: 139.8035 },
      { name: "🗼 東京晴空塔 ＆ 墨田水族館", why: "下午逛晴空街道 Solamachi 超適合小孩，4F 戶外廣場能跟高聳晴空塔拍全身合照。", lat: 35.7101, lng: 139.8107 }
    ],
    foods: [
      { name: "🥐 淺草花月堂（巨無霸菠蘿麵包）", why: "比臉還大的現烤酥脆菠蘿麵包，外酥內軟，小朋友一人拿一顆拍照超可愛！" },
      { name: "🍖 淺草炸肉餅（淺草メンチ）", why: "仲見世通旁排隊名店，咬下去肉汁爆漿，是穿和服散步的最佳熱騰騰小點心。" }
    ],
    media: [
      { type: "yt", title: "淺草和服體驗 ＋ 仲見世通必吃散步美食", sub: "YouTube 影片攻略搜尋", url: "https://www.youtube.com/results?search_query=淺草+和服+仲見世通+美食" },
      { type: "article", title: "淺草今戶神社招財貓 ＆ 晴空塔散步路線", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=淺草+今戶神社+晴空塔+散步" }
    ],
    photoPrompt: "👘 【Day 2 寫真框】女孩們的和服三連拍 ＆ 晴空塔全員合影"
  },
  {
    slug: "day03", date: "1/10（日）", dayLabel: "Day 3",
    title: "霍格華茲魔法日 ＋ 新宿不夜城",
    summary: "最優先訂票的東京哈利波特影城！挑 11:00 前後入場玩 3–4 小時，傍晚搭大江戶線去新宿逛街吃晚餐。",
    alert: "影城採日期＋時段制，改期每次 ¥1,500 不退款！冬季限定活動剛好到 1/11；晚上新宿歌舞伎町較雜，早點帶孩子回民宿。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#312e81"/><circle cx="44" cy="36" r="3" fill="#fde047"/><circle cx="240" cy="40" r="3.5" fill="#fde047"/><path d="M92 114 L134 32 L176 114 Z" fill="#4c1d95" stroke="#c4b5fd" stroke-width="2.5"/><ellipse cx="134" cy="116" rx="58" ry="12" fill="#5b21b6" stroke="#c4b5fd" stroke-width="2.5"/><path d="M110 88 L158 88" stroke="#fbbf24" stroke-width="6"/><line x1="165" y1="154" x2="228" y2="80" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><polygon points="234,62 238,72 248,74 240,81 242,91 234,86 226,91 228,81 220,74 230,72" fill="#fde047"/></svg>`,
    schedule: [
      { time: "約 9:30", title: "🚆 堀切 → 豐島園站", note: "日暮里、池袋轉西武線，約 70 分" },
      { time: "11:00 前後", title: "🪄 哈利波特影城", note: "大廳提前 1 小時開放，逛 3–4 小時" },
      { time: "約 15:30", title: "🚇 豐島園 → 新宿", note: "都營大江戶線直達僅 20 分" },
      { time: "傍晚", title: "🌃 回憶橫丁・歌舞伎町塔", note: "拍哥吉拉／吃晚餐後早點回堀切" }
    ],
    spots: [
      { name: "🪄 東京華納兄弟哈利波特影城", why: "全球最大室內哈利波特片場！斜角巷、9又3/4月台、會動的大禮堂與飛行體驗，孩子絕對玩瘋。", lat: 35.7435, lng: 139.6458 },
      { name: "🌆 東京都廳免費展望室（新宿）", why: "搭大江戶線到新宿就在旁邊！免費看 45 樓東京夜景，比歌舞伎町更適合帶孩子安全看風景。", lat: 35.6896, lng: 139.6917 }
    ],
    foods: [
      { name: "🍺 影城內奶油啤酒（無酒精）", why: "甜甜焦糖香＋綿密奶泡，小朋友也能喝！喝完的紀念啤酒杯還可以洗乾淨帶回家。" },
      { name: "🥩 新宿敘敘苑燒肉 / 回憶橫丁串燒", why: "逛完魔法世界大消耗體力，晚上在新宿吃頓滿足的燒肉或日式串燒剛剛好。" }
    ],
    media: [
      { type: "yt", title: "東京哈利波特影城必拍場景與紀念品攻略", sub: "YouTube 實拍攻略搜尋", url: "https://www.youtube.com/results?search_query=東京+哈利波特影城+攻略+必買" },
      { type: "article", title: "哈利波特影城交通・門票・奶油啤酒全指南", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=東京哈利波特影城+攻略+交通+餐廳" }
    ],
    photoPrompt: "🪄 【Day 3 貼圖框】魔法袍大合照、9又3/4月台或奶油啤酒鬍子照"
  },
  {
    slug: "day04", date: "1/11（一）", dayLabel: "Day 4",
    title: "走進童話雪國：白川鄉合掌村點燈日",
    summary: "參加 KKday 白川鄉二日遊第一天！遇上日本成人之日＋2027 第 1 場點燈，體驗冰天雪地的合掌造村落。",
    alert: "1/11 點燈日白天也限流（遊覽巴士 14:00 後禁入、展望台步道 15:45 關閉）。點燈夜 -10°C 到 0°C，務必穿防水防滑靴、帶手電筒！",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#1e293b"/><path d="M0 135 Q70 120 140 134 T280 128 L280 185 L0 185 Z" fill="#f8fafc"/><g transform="translate(46,66)"><polygon points="48,0 0,72 96,72" fill="#e2e8f0"/><polygon points="48,10 10,68 86,68" fill="#78350f"/><rect x="33" y="42" width="30" height="21" rx="3" fill="#fbbf24"/></g><g transform="translate(152,82)"><polygon points="38,0 0,56 76,56" fill="#f1f5f9"/><polygon points="38,8 8,53 68,53" fill="#92400e"/><rect x="26" y="32" width="24" height="17" rx="2" fill="#fde047"/></g><circle cx="48" cy="34" r="3" fill="#fff"/><circle cx="132" cy="26" r="2.5" fill="#fff"/><circle cx="228" cy="38" r="3" fill="#fff"/><circle cx="246" cy="70" r="2.2" fill="#fff"/></svg>`,
    schedule: [
      { time: "一早", title: "🚌 堀切 → 新宿 / 東京集合", note: "依 KKday 憑證集合時間地點" },
      { time: "下午", title: "❄️ 白川鄉合掌村散策", note: "參觀和田家 / 神田家" },
      { time: "17:30–19:30", title: "🏮 白川鄉點燈（確認團型）", note: "向 KKday 確認是否含點燈入場" },
      { time: "晚上", title: "🍲 含晚餐・雪國住宿", note: "記錄當天最低氣溫與下雪瞬間" }
    ],
    spots: [
      { name: "🏠 和田家 / 神田家合掌造", why: "被指定為重要文化財的百年茅草屋，進屋脫鞋參觀傳統地爐（圍爐裏），感受古早雪國生活。", lat: 36.2591, lng: 136.9068 },
      { name: "🌉 相逢橋（であい橋）", why: "橫跨庄川的長吊橋，是進入合掌村的入口，冬天兩旁雪山配吊橋怎麼拍都像明信片。", lat: 36.2557, lng: 136.9049 }
    ],
    foods: [
      { name: "🥔 飛驒牛可樂餅 ＆ 飛驒牛包子", why: "在零下幾度的雪地裡手捧熱呼呼的現炸飛驒牛可樂餅，酥脆多汁超幸福！" },
      { name: "🍡 五平餅（炭烤味噌米餅）", why: "岐阜飛驒地區傳統點心，炭火烤得微焦刷上甜鹹核桃味噌醬，大人小孩都超愛。" }
    ],
    media: [
      { type: "yt", title: "白川鄉合掌村冬季點燈實拍 ＆ 防寒穿搭", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=白川鄉+合掌村+冬季+點燈+穿搭" },
      { type: "article", title: "白川鄉合掌村必吃美食與散步地圖", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=白川鄉+合掌村+美食+和田家+雪季" }
    ],
    photoPrompt: "❄️ 【Day 4 雪國框】合掌村雪地玩雪、點燈夜景或全員雪地大合照"
  },
  {
    slug: "day05", date: "1/12（二）", dayLabel: "Day 5",
    title: "飛驒高山老街散策 → 返回東京堀切",
    summary: "KKday 二日遊第二天！清晨看雪景、享用早餐與午餐，順遊江戶風情滿滿的飛驒高山老街，傍晚回東京。",
    alert: "1/12 是一般日沒有點燈限流，如果行程有經過展望台就能輕鬆拍照；回程解散後不含晚餐，可在新宿或堀切站吃。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#fef3c7"/><rect x="30" y="54" width="90" height="96" fill="#78350f"/><polygon points="22,56 128,56 116,36 34,36" fill="#334155"/><rect x="44" y="88" width="62" height="62" fill="#92400e"/><rect x="160" y="64" width="90" height="86" fill="#451a03"/><polygon points="152,66 258,66 246,48 164,48" fill="#1e293b"/><circle cx="140" cy="40" r="14" fill="#ef4444"/><rect x="0" y="150" width="280" height="35" fill="#e2e8f0"/></svg>`,
    schedule: [
      { time: "清晨", title: "⛄ 推窗看雪景 ＋ 早餐", note: "飯店內享用溫暖早餐" },
      { time: "上午–中午", title: "🏮 飛驒高山老街（含午餐）", note: "三町古街散步買伴手禮" },
      { time: "下午", title: "🚌 搭巴士返回東京", note: "車上補眠休息" },
      { time: "傍晚", title: "🏠 解散點 → 回堀切民宿", note: "新宿回堀切約 42 分" }
    ],
    spots: [
      { name: "🏮 高山三町古街（上三之町）", why: "保存完好的江戶時代木造町家街道，整條街都是味噌店、酒造與可愛雜貨，被譽為飛驒小京都。", lat: 36.1429, lng: 137.2597 },
      { name: "⛩️ 高山陣屋 / 中橋紅橋", why: "朱紅色的中橋配上白雪與宮川河水，是飛驒高山最經典的四季代表風景。", lat: 36.1398, lng: 137.2579 }
    ],
    foods: [
      { name: "🍣 飛驒牛炙燒握壽司（こって牛）", why: "高山老街排隊冠軍！入口即化的 A5 飛驒牛放在脆仙貝上，吃完連盤子都可以吃掉！" },
      { name: "🥛 飛驒高山布丁 ＆ 飛驒牛奶", why: "濃郁滑順的當地鮮乳布丁，包裝可愛又好吃，小朋友一定搶著喝飛驒玻璃瓶牛奶。" }
    ],
    media: [
      { type: "yt", title: "飛驒高山老街散步 ＆ 飛驒牛握壽司實吃", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=飛驒高山+老街+飛驒牛握壽司" },
      { type: "article", title: "飛驒高山三町古街必吃 8 大美食清單", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=飛驒高山+老街+必吃美食+伴手禮" }
    ],
    photoPrompt: "🏮 【Day 5 貼圖框】飛驒高山老街雪景、中橋紅橋或飛驒牛握壽司乾杯照"
  },
  {
    slug: "day06", date: "1/13（三）", dayLabel: "Day 6",
    title: "築地市場海鮮 ＋ 台場海風與鋼彈",
    summary: "雪國回來後放慢步調！上午去築地場外市場吃早餐，下午搭無人駕駛百合海鷗號看台場海景與鋼彈。",
    alert: "築地 2027 年曆標示 1/13 休市（1/14 開市），建議可把 1/13 與 1/14 對調！另台場獨角獸鋼彈立像已撤展，2F 目前展示頭部、7F 有鋼彈基地。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#e0f2fe"/><g transform="translate(36,92)"><ellipse cx="42" cy="34" rx="36" ry="16" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M10 28 Q42 4 74 28 Q70 40 42 40 Q14 40 10 28 Z" fill="#fb7185"/><line x1="26" y1="18" x2="36" y2="34" stroke="#ffe4e6" stroke-width="3"/><line x1="46" y1="16" x2="56" y2="32" stroke="#ffe4e6" stroke-width="3"/></g><g transform="translate(154,36)"><rect x="16" y="30" width="60" height="54" rx="12" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/><polygon points="46,30 18,4 38,26" fill="#facc15"/><polygon points="46,30 74,4 54,26" fill="#facc15"/><rect x="26" y="48" width="14" height="8" rx="2" fill="#38bdf8"/><rect x="52" y="48" width="14" height="8" rx="2" fill="#38bdf8"/><rect x="38" y="66" width="16" height="8" rx="2" fill="#ef4444"/></g><path d="M0 154 Q140 138 280 154 L280 185 L0 185 Z" fill="#38bdf8" opacity="0.45"/></svg>`,
    schedule: [
      { time: "上午", title: "🍣 築地場外市場", note: "1/13 休市日建議與 1/14 對調" },
      { time: "中午", title: "🚝 百合海鷗號 → 台場", note: "坐最前排看跨海彩虹大橋" },
      { time: "下午", title: "🤖 DiverCity 鋼彈基地", note: "2F 看鋼彈頭部、7F 鋼彈基地" },
      { time: "傍晚", title: "🌉 台場海濱公園夜景", note: "自由女神像＋彩虹大橋後回堀切" }
    ],
    spots: [
      { name: "🗽 台場海濱公園 ＆ 自由女神像", why: "吹海風散步超舒服，能同時把自由女神像、彩虹大橋與東京鐵塔一起拍進畫面！", lat: 35.6276, lng: 139.7711 },
      { name: "🤖 DiverCity 7F THE GUNDAM BASE", why: "鋼彈迷聖地！就算等身大立像撤展，2F 還有頭部展區，7F 模型牆與限定版超壯觀。", lat: 35.6251, lng: 139.7755 }
    ],
    foods: [
      { name: "🥚 築地山長 / 丸武玉子燒", why: "現煎熱騰騰、香甜多汁的厚切玉子燒插在竹籤上，價格親民又是小朋友的最愛！" },
      { name: "🍓 築地草莓大福 ＆ 海鮮丼", why: "築地外場必吃超大顆甜美草莓大福，大人則可以大啖海膽鮪魚海鮮丼。" }
    ],
    media: [
      { type: "yt", title: "築地場外市場必吃美食 ＋ 台場一日遊路線", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=築地市場+美食+台場+一日遊" },
      { type: "article", title: "築地市場 2027 休市日查詢 ＆ 台場親子景點", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=築地場外市場+美食+台場+DiverCity" }
    ],
    photoPrompt: "🍣 【Day 6 貼圖框】築地玉子燒／草莓大福吃貨照 ＆ 台場自由女神合照"
  },
  {
    slug: "day07", date: "1/14（四）", dayLabel: "Day 7",
    title: "湘南海岸線：江之島・鎌倉一日遊",
    summary: "在新宿買小田急紙本江之島·鎌倉周遊券，搭浪漫江之電穿梭湘南海岸，打卡灌籃高手平交道與海蠟燭燈塔！",
    alert: "手機版周遊券一台最多買 6 張，8 人直接到新宿小田急旅遊服務中心買紙本券（大人 ¥1,640、6–11 歲 ¥430）。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#bae6fd"/><path d="M0 132 Q140 120 280 132 L280 185 L0 185 Z" fill="#0284c7"/><g transform="translate(36,68)"><rect x="0" y="12" width="150" height="60" rx="12" fill="#15803d" stroke="#14532d" stroke-width="2.5"/><rect x="0" y="44" width="150" height="12" fill="#facc15"/><rect x="16" y="22" width="26" height="18" rx="3" fill="#e0f2fe"/><rect x="52" y="22" width="26" height="18" rx="3" fill="#e0f2fe"/><rect x="88" y="22" width="26" height="18" rx="3" fill="#e0f2fe"/><circle cx="132" cy="31" r="6" fill="#fef08a"/><circle cx="34" cy="75" r="8" fill="#1e293b"/><circle cx="116" cy="75" r="8" fill="#1e293b"/></g><rect x="218" y="38" width="18" height="92" rx="4" fill="#fff" stroke="#64748b" stroke-width="2"/><polygon points="212,38 242,38 227,18" fill="#ef4444"/></svg>`,
    schedule: [
      { time: "約 8:30", title: "🎫 堀切 → 新宿買周遊券", note: "小田急旅遊中心買 8 張紙本券" },
      { time: "約 10:00", title: "🏝️ 小田急 → 片瀨江之島", note: "江島神社・弁財天仲見世通" },
      { time: "下午", title: "🚃 江之電 → 鎌倉高校前", note: "灌籃高手平交道＋鎌倉老街" },
      { time: "約 17:00", title: "🚆 小田急回新宿 → 堀切", note: "周遊券含小田急往返" }
    ],
    spots: [
      { name: "🚃 鎌倉高校前平交道", why: "《灌籃高手》片頭曲經典平交道！綠色江之電列車經過閃亮湘南大海的瞬間，全家必拍！", lat: 35.3067, lng: 139.5005 },
      { name: "🕯️ 江之島海蠟燭展望燈塔", why: "江之島最高點，天氣好時能看到富士山剪影浮在海上，傍晚點燈也很浪漫。", lat: 35.2998, lng: 139.4785 }
    ],
    foods: [
      { name: "🐙 朝日堂本店「現壓整隻章魚仙貝」", why: "江之島超人氣排隊美食！把整隻章魚高壓壓成比臉還大的薄脆仙貝，喀滋喀滋超香！" },
      { name: "🐟 湘南名物「吻仔魚丼（しらす丼）」", why: "來江之島一定要吃的當地漁港料理，不敢吃生食也有熟吻仔魚＋蛋絲雙拼丼喔！" }
    ],
    media: [
      { type: "yt", title: "江之島鎌倉一日遊攻略 ＋ 江之電美食推薦", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=江之島+鎌倉+一日遊+攻略" },
      { type: "article", title: "小田急江之島周遊券購買教學 ＆ 鎌倉高校前攻略", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=江之島+鎌倉+周遊券+章魚仙貝+吻仔魚丼" }
    ],
    photoPrompt: "🚃 【Day 7 貼圖框】鎌倉高校前平交道、整隻章魚仙貝或江之島海景"
  },
  {
    slug: "day08", date: "1/15（五）", dayLabel: "Day 8",
    title: "聖山巡禮：KKday 富士山打卡一日遊",
    summary: "參加 KKday 富士山一日團，一次收集新倉山淺間公園五重塔、河口湖大石公園與忍野八海的富士山絕景！",
    alert: "一月河口湖山區體感溫度低、風大，務必多層穿搭，手套、毛帽、暖暖包都要準備好！",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#ffedd5"/><circle cx="222" cy="44" r="20" fill="#fb7185" opacity="0.88"/><polygon points="140,34 40,148 240,148" fill="#2563eb"/><polygon points="140,34 102,79 122,73 140,86 158,73 178,79" fill="#ffffff"/><rect x="0" y="146" width="280" height="39" fill="#60a5fa"/><rect x="34" y="84" width="22" height="62" fill="#dc2626"/><polygon points="24,87 66,87 45,72" fill="#1e293b"/><polygon points="27,108 63,108 45,95" fill="#1e293b"/></svg>`,
    schedule: [
      { time: "早上集合", title: "🚌 堀切 → 新宿 / 東京集合", note: "依 KKday 憑證集合時間地點" },
      { time: "上午", title: "⛩️ 新倉山淺間公園五重塔", note: "世界級明信片角度拍富士山" },
      { time: "下午", title: "🗻 河口湖大石公園・忍野八海", note: "清澈湧泉池＋湖畔富士山" },
      { time: "傍晚", title: "🏠 解散點 → 回堀切民宿", note: "新宿回堀切約 42 分" }
    ],
    spots: [
      { name: "⛩️ 新倉山淺間公園（忠靈塔）", why: "朱紅色五重塔與白雪覆頂的富士山同框，是外國人票選日本最美風景之一！", lat: 35.5011, lng: 138.8012 },
      { name: "💧 忍野八海", why: "富士山雪水過濾而成的八個清澈湧泉池，水質透明到像藍寶石，池畔烤草餅也超好吃。", lat: 35.4601, lng: 138.8328 }
    ],
    foods: [
      { name: "🍲 河口湖「餺飥不動（ほうとう）」", why: "山梨縣必吃鄉土美食！超厚實寬麵條配上香甜南瓜、菇類與味噌湯頭，用鑄鐵鍋端上桌暖到心底。" },
      { name: "🍡 忍野八海現烤草餅 ＆ 富士山造型布丁", why: "在八海商店街邊逛邊吃熱騰騰的艾草紅豆麻糬，還有超可愛藍白色富士山奶酪布丁！" }
    ],
    media: [
      { type: "yt", title: "河口湖富士山一日遊 ＆ 新倉山淺間公園實拍", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=河口湖+富士山+一日遊+新倉山淺間公園" },
      { type: "article", title: "富士山河口湖冬季穿搭 ＆ 餺飥不動美食攻略", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=河口湖+大石公園+忍野八海+餺飥不動" }
    ],
    photoPrompt: "🗻 【Day 8 貼圖框】八個人在富士山腳下的創意跳躍／比愛心大合照"
  },
  {
    slug: "day09", date: "1/16（六）", dayLabel: "Day 9",
    title: "明治神宮・原宿竹下通・SHIBUYA SKY",
    summary: "上午在明治神宮大樹林呼吸芬多精，接著帶年輕人衝竹下通與表參道，下午 15:30 登上澀谷展望台看日落！",
    alert: "SHIBUYA SKY 大人票（15:00 後 ¥3,400）1/2 才開賣！小學生（¥1,200）僅限當天現場窗口買；屋頂禁帶包包、帽子、自拍棒需寄放。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#fef3c7"/><g transform="translate(28,46)"><rect x="16" y="22" width="12" height="92" fill="#92400e"/><rect x="74" y="22" width="12" height="92" fill="#92400e"/><rect x="4" y="16" width="94" height="11" rx="3" fill="#78350f"/><rect x="10" y="38" width="82" height="8" fill="#78350f"/></g><g transform="translate(154,28)"><rect x="8" y="18" width="84" height="116" rx="10" fill="#334155"/><rect x="14" y="24" width="72" height="104" rx="6" fill="#fb923c" opacity="0.88"/><circle cx="50" cy="64" r="18" fill="#fde047"/></g><rect x="0" y="156" width="280" height="29" fill="#fde68a"/></svg>`,
    schedule: [
      { time: "約 9:30", title: "⛩️ 堀切 → 明治神宮", note: "日暮里轉山手線到原宿，約 45 分" },
      { time: "上午", title: "🛍️ 竹下通 → 表參道", note: "週六人潮多，隨身包包輕便" },
      { time: "下午", title: "🚶 原宿 → 澀谷十字路口", note: "山手線僅 1 站，逛街吃午餐" },
      { time: "約 15:30", title: "🌇 SHIBUYA SKY 看日落", note: "1 月日落約 16:50，約 18:30 回堀切" }
    ],
    spots: [
      { name: "⛩️ 明治神宮", why: "市中心竟然有這麼大一片森林！走過超大木造鳥居，幫家人求個學業與健康御守。", lat: 35.6764, lng: 139.6993 },
      { name: "🌇 SHIBUYA SKY 澀谷展望台", why: "360 度全透明露天頂樓！15:30 上去一次看遍白天東京、橘紅夕陽、富士山剪影與藍色夜景。", lat: 35.6584, lng: 139.7022 }
    ],
    foods: [
      { name: "🥞 原宿竹下通可麗餅（Marion Crepes）", why: "來竹下通必拿在手上的少女心甜點！滿滿草莓鮮奶油加冰淇淋，6 個孩子絕對一人一支。" },
      { name: "🍜 AFURI 柚子鹽拉麵 / 澀谷挽肉與米", why: "原宿有清爽迷人的柚子鹽拉麵，澀谷還有超夯現烤漢堡排，大人小孩都能找到愛店。" }
    ],
    media: [
      { type: "yt", title: "SHIBUYA SKY 日落時段搶票 ＆ 寄物攻略", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=SHIBUYA+SKY+預約+日落+攻略" },
      { type: "article", title: "原宿竹下通必吃美食 ＋ 明治神宮散步路線", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=明治神宮+原宿竹下通+SHIBUYA+SKY+攻略" }
    ],
    photoPrompt: "🌇 【Day 9 貼圖框】明治神宮大鳥居、竹下通可麗餅或 SHIBUYA SKY 夕陽照"
  },
  {
    slug: "day10", date: "1/17（日）", dayLabel: "Day 10",
    title: "上野動物園・女兒的喜三郎農場・銀座・東京鐵塔",
    summary: "9:30 衝上野動物園，11:30 前去文京區「喜三郎農場」解鎖女兒最期待的生雞蛋拌飯與親子丼，下午逛銀座、晚上看東京鐵塔！",
    alert: "喜三郎農場假日午餐不能訂位（僅 32 席），建議 10:45 離開動物園、11:30 前到店；銀座步行者天國冬季 12:00–17:00。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#dcfce7"/><g transform="translate(36,44)"><circle cx="24" cy="22" r="14" fill="#1e293b"/><circle cx="76" cy="22" r="14" fill="#1e293b"/><circle cx="50" cy="54" r="34" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/><ellipse cx="37" cy="51" rx="9" ry="11" transform="rotate(-15 37 51)" fill="#1e293b"/><ellipse cx="63" cy="51" rx="9" ry="11" transform="rotate(15 63 51)" fill="#1e293b"/><circle cx="38" cy="49" r="3" fill="#fff"/><circle cx="62" cy="49" r="3" fill="#fff"/><ellipse cx="50" cy="62" rx="5" ry="3.5" fill="#1e293b"/><circle cx="28" cy="66" r="5" fill="#fda4af" opacity="0.7"/><circle cx="72" cy="66" r="5" fill="#fda4af" opacity="0.7"/></g><g transform="translate(178,22)"><polygon points="36,0 10,136 62,136" fill="#ef4444"/><rect x="23" y="52" width="26" height="10" fill="#fff"/><rect x="17" y="88" width="38" height="10" fill="#fff"/></g></svg>`,
    schedule: [
      { time: "9:30 – 10:45", title: "🐼 上野動物園", note: "小學生以下免費！大人 ¥600" },
      { time: "約 11:30", title: "🍚 喜三郎農場午餐", note: "千石站 A2 走 2 分（女兒指定！）" },
      { time: "14:00 – 16:00", title: "🚶 銀座步行者天國", note: "週日封街大馬路逛街超氣派" },
      { time: "約 16:30", title: "🗼 東京鐵塔看夜景", note: "赤羽橋 / 芝公園 4 號地拍照" }
    ],
    spots: [
      { name: "🐼 上野動物園 ＆ 上野恩賜公園", why: "日本歷史最悠久的動物園，門票超佛心（小學生以下免費！），離堀切搭京成電車只要 15 分鐘。", lat: 35.7165, lng: 139.7713 },
      { name: "🗼 芝公園 4 號地 / 赤羽橋東京鐵塔", why: "拍東京鐵塔最經典不敗的夜景視角，為東京最後一個完整夜晚畫下溫暖浪漫句點。", lat: 35.6586, lng: 139.7454 }
    ],
    foods: [
      { name: "🍳 文京區千石「喜三郎農場」（TKG ＆ 親子丼）", why: "女兒指定的夢幻美食任務！嚴選日本各地特色雞蛋（還能選蛋的顏色與風味），滑嫩親子丼超銷魂。" },
      { name: "🍞 銀座木村家紅豆麵包 / 煉瓦亭", why: "逛銀座步行者天國時，順手買百年老店木村家的酒種紅豆麵包當下午茶點心。" }
    ],
    media: [
      { type: "yt", title: "文京區「喜三郎農場」生雞蛋拌飯 TKG 實吃", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=喜三郎農場+東京+親子丼" },
      { type: "article", title: "芝公園拍東京鐵塔最佳機位 ＆ 銀座步行者天國", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=喜三郎農場+上野動物園+東京鐵塔+芝公園" }
    ],
    photoPrompt: "🍳 【Day 10 心願框】喜三郎農場選蛋戰果、銀座封街照與東京鐵塔夜景"
  },
  {
    slug: "day11", date: "1/18（一）", dayLabel: "Day 11",
    title: "寄放行李 → 成田山新勝寺 → 滿載回家",
    summary: "早上堀切退房直奔成田機場 T2 人工櫃台寄放 8 件大行李，輕鬆搭電車去成田山新勝寺吃現烤鰻魚飯，晚上搭星宇 JX805 回台灣！",
    alert: "8 件大行李塞不進 T2 一般置物櫃！請找 1F JAL ABC（¥1,000/件）或 3F 振興協會（¥700/件），出發前先電話確認能否一次收 8 件。",
    art: `<svg viewBox="0 0 280 185" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="185" fill="#fef9c3"/><g transform="translate(34,72)"><path d="M8 26 Q54 78 100 26 Z" fill="#1e293b"/><ellipse cx="54" cy="26" rx="46" ry="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><rect x="24" y="16" width="60" height="16" rx="6" fill="#92400e"/><line x1="38" y1="16" x2="38" y2="32" stroke="#451a03" stroke-width="2.5"/><line x1="58" y1="16" x2="58" y2="32" stroke="#451a03" stroke-width="2.5"/></g><g transform="translate(172,42)"><rect x="20" y="0" width="24" height="18" rx="4" fill="none" stroke="#475569" stroke-width="3"/><rect x="6" y="18" width="52" height="72" rx="9" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/><line x1="20" y1="28" x2="20" y2="80" stroke="#0284c7" stroke-width="2.5"/><line x1="44" y1="28" x2="44" y2="80" stroke="#0284c7" stroke-width="2.5"/><circle cx="16" cy="94" r="5" fill="#1e293b"/><circle cx="48" cy="94" r="5" fill="#1e293b"/></g></svg>`,
    schedule: [
      { time: "約 9:30", title: "🚆 堀切退房 → 成田 T2", note: "Access 特急約 1 hr 04 分" },
      { time: "約 10:45", title: "🧳 T2 人工櫃台寄 8 件行李", note: "1F JAL ABC 或 3F 振興協會" },
      { time: "約 11:15", title: "🏮 成田山新勝寺・鰻魚飯", note: "搭京成約 10 分，空檔 4 小時" },
      { time: "17:00 / 20:10", title: "✈️ 星宇報到 → JX805 回家", note: "23:20 平安抵達桃園 T1" }
    ],
    spots: [
      { name: "🏮 成田山新勝寺 ＆ 成田山表參道", why: "離機場只有 10 分鐘車程的千年古寺！古色古香的木造表參道超好逛，回國前不浪費最後一天。", lat: 35.7860, lng: 140.3183 },
      { name: "🛍️ 成田機場 T2 伴手禮免稅店", why: "15:15 回機場領完行李，還有充裕時間買 Tokyo Banana、薯條三兄弟、ROYCE 生巧克力！", lat: 35.7730, lng: 140.3880 }
    ],
    foods: [
      { name: "🍱 成田山表參道「川豐 / 駿河屋 現烤鰻魚飯」", why: "成田山表參道百年名物！師傅在店門口現殺現烤炭香鰻魚，醬汁鹹甜入味，為日本之旅完美收尾。" },
      { name: "🍡 成田表參道現烤仙貝 ＆ 甘酒", why: "邊走回車站邊吃一片現烤醬油仙貝或熱呼呼甘酒，滿滿日本傳統街道風情。" }
    ],
    media: [
      { type: "yt", title: "成田山新勝寺表參道 ＋ 川豐百年鰻魚飯", sub: "YouTube 影片搜尋", url: "https://www.youtube.com/results?search_query=成田山新勝寺+表參道+川豐+鰻魚飯" },
      { type: "article", title: "成田機場 T2 行李寄放櫃台 ＋ 成田山半日遊攻略", sub: "Google 精選旅遊文章", url: "https://www.google.com/search?q=成田機場+T2+行李寄放+成田山新勝寺" }
    ],
    photoPrompt: "🍱 【Day 11 貼圖框】成田山表參道大合照、現烤鰻魚飯與戰利品大集合"
  }
];
