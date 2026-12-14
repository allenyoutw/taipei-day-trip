/* ==========================================================================
   Allen & Josh Taipei Weekend Catch-Up — Bilingual Photo Data
   Tailored for Josh (staying near MRT Ximen, plus his old NTU/Gongguan turf).
   Every English string includes a Traditional Chinese (zh-Hant) pairing,
   photo path, weekend hours, and typical wait times.
   ========================================================================== */

window.TAIPEI_DATA = {
  friendName: "Josh",
  hostName: "Allen",
  hostEmail: "allenyou1217@gmail.com",

  meetingTimeOptions: [
    {
      id: "sat-morning-night",
      letter: "A",
      en: "Sat morning to night",
      subEn: "Full Saturday hang — morning museum, lunch, afternoon walk & dinner/night market",
      zh: "週六早上到晚上（整天慢慢逛、一路吃到晚上）"
    },
    {
      id: "sat-noon",
      letter: "B",
      en: "Sat noon",
      subEn: "Saturday lunch & easy catch-up — good food and a chill walk nearby",
      zh: "週六中午（一起吃頓好料、輕鬆敘舊散步）"
    },
    {
      id: "sat-noon-night",
      letter: "C",
      en: "Sat noon to night",
      subEn: "Sleep in Sat morning, then lunch, afternoon hangout & dinner/drinks",
      zh: "週六中午到晚上（睡飽再碰面，午餐一路玩到晚上）"
    },
    {
      id: "sun-morning",
      letter: "D",
      en: "Sun morning",
      subEn: "Laid-back Sunday morning — breakfast, coffee, museum or an NTU/Gongguan stroll",
      zh: "週日上午（悠閒吃早餐喝咖啡、去故宮或回台大附近走走）"
    }
  ],

  sections: {
    ntu: [
      {
        id: "ntu-eats",
        badge: "OLD TURF · EAT",
        badgeZh: "台大公館 · 懷舊美食",
        title: "Eating Around NTU & Gongguan",
        titleZh: "台大與公館周邊：記憶裡的經典老味道",
        note: [
          {
            en: "Since you lived near NTU back in the day, I had to put your old neighborhood right on the list! It's just 5 direct stops (~10 min) from Ximen on the Green Line.",
            zh: "想到你年輕時曾經住在台大附近，一定要把公館跟溫州街這些老地方加進來！從西門搭綠線直達只要 5 站（約 10 分鐘）。"
          },
          {
            en: "Check anything you're craving or want to revisit—I noted both Saturday and Sunday hours (heads-up: Wenzhou St. radish cake is closed Sunday).",
            zh: "看到懷念或想吃的直接勾起來——我連週六、週日營業時間都先查好了（特別提醒：溫州街蘿蔔絲餅週日公休喔）。"
          }
        ],
        items: [
          {
            id: "ntu-lanjia",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Eats",
            blockLabelZh: "台大公館 · 美食",
            name: "Lan Jia Gua Bao & Corn-Rib Soup",
            nameZh: "藍家割包＆玉米排骨湯（公館老字號）",
            image: "./images/ntu-lanjia.jpg",
            category: "snack",
            categoryLabel: "Gongguan Legend",
            categoryLabelZh: "公館必吃老店",
            weather: "indoor",
            weatherLabel: "Indoor Seating",
            weatherLabelZh: "室內座位不怕雨",
            waitShort: "10–20 min",
            waitShortZh: "排隊 10–20 分",
            hours: {
              en: "Sat & Sun 11:00–22:00 (Closed Mon)",
              zh: "週六、週日 11:00–22:00（週一公休）"
            },
            wait: {
              en: "Avg. Weekend Wait: 10–20 min at meal peaks (quick takeaway counter & brisk dine-in turnover).",
              zh: "週末平均排隊：用餐尖峰約 10–20 分鐘（外帶速度很快、內用翻桌也快）。"
            },
            mapQuery: "Lan Jia Traditional Taiwanese Snack Gongguan Taipei",
            sentences: [
              {
                en: "The legendary Gongguan institution on Roosevelt Rd Alley 316—soft steamed gua bao where you pick your exact pork belly ratio (lean, fatty, or half-and-half).",
                zh: "羅斯福路 316 巷的公館必吃老店——熱呼呼割包可以客製肥瘦比例（全瘦、全肥、半肥半瘦、綜合偏肥／偏瘦）。"
              },
              {
                en: "Always pair it with their comforting sweet corn-and-pork-rib soup or four-herb soup—pure NTU-era comfort food!",
                zh: "一定要配一碗清甜暖胃的玉米排骨湯或四神湯，完全是台大人記憶裡最經典的組合！"
              }
            ],
            transport: {
              en: "🚇 MRT Green Line direct from Ximen to Gongguan Exit 4 (5 stops, ~10 min) + 2 min walk.",
              zh: "🚇 西門搭綠線直達公館站 4 號出口（5 站約 10 分鐘）再走 2 分鐘。"
            },
            budget: {
              en: "NT$130–160 (US$4–5) for a gua bao + soup combo.",
              zh: "割包加湯約 NT$130–160（約 4–5 美元）。"
            },
            tip: {
              en: "Half-and-half (bàn féi bàn shòu) is the crowd favorite—juicy without feeling heavy!",
              zh: "最推點「綜合（半肥半瘦）」，滷肉油香化口又不會太膩！"
            }
          },
          {
            id: "ntu-taiyi",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Eats",
            blockLabelZh: "台大公館 · 冰品甜湯",
            name: "Tai-Yi Milk King (Right Across from NTU, Since 1956)",
            nameZh: "臺一牛奶大王（1956 台大對面老字號冰品湯圓）",
            image: "./images/ntu-taiyi.jpg",
            category: "dessert",
            categoryLabel: "NTU Classic Since 1956",
            categoryLabelZh: "台大對面懷舊冰店",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "全室內座位",
            waitShort: "5–15 min",
            waitShortZh: "排隊 5–15 分",
            hours: {
              en: "Sat & Sun 11:00–23:00 (Open daily)",
              zh: "週六、週日 11:00–23:00（天天營業）"
            },
            wait: {
              en: "Avg. Weekend Wait: 5–15 min (plenty of casual tables inside and fast service).",
              zh: "週末平均排隊：約 5–15 分鐘（室內座位多、出冰速度很快）。"
            },
            mapQuery: "Tai Yi Milk King Xinsheng South Road Taipei",
            sentences: [
              {
                en: "Standing across from NTU on Xinsheng S. Rd since 1956—guaranteed to unlock old neighborhood memories the moment you see the red sign!",
                zh: "1956 年就開在台大側門對面新生南路上的老字號——看到招牌應該馬上會勾起當年住這附近滿滿的回憶！"
              },
              {
                en: "Go for their classic red-bean condensed-milk shaved ice, papaya milk, or warm sesame tangyuan (glutinous rice balls) in sweet rice-wine soup if it's chilly.",
                zh: "招牌紅豆牛奶冰、木瓜牛奶都超經典；如果天氣微涼，來碗熱呼呼的酒釀加蛋芝麻湯圓超讚。"
              }
            ],
            transport: {
              en: "🚇 MRT Gongguan Exit 3 (4 min walk along Xinsheng S. Rd, right across from NTU Gym).",
              zh: "🚇 捷運公館站 3 號出口沿新生南路走 4 分鐘（就在台大綜合體育館對面）。"
            },
            budget: {
              en: "NT$85–130 (US$2.70–4) · Easy 25-min nostalgia stop.",
              zh: "約 NT$85–130（約 2.7–4 美元）· 坐下來聊天吃冰約 25 分鐘。"
            },
            tip: {
              en: "Awesome dessert stop right after walking down NTU's Royal Palm Boulevard!",
              zh: "逛完台大校園過個馬路就到，當散步後的甜點站超順路！"
            }
          },
          {
            id: "ntu-fengcheng",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Eats",
            blockLabelZh: "台大公館 · 美食",
            name: "Feng Cheng Cantonese Roast Meats (NTU Icon)",
            nameZh: "鳳城燒臘粵菜（台大人的青春三寶飯）",
            image: "./images/ntu-fengcheng.jpg",
            category: "restaurant",
            categoryLabel: "NTU Neighborhood Staple",
            categoryLabelZh: "台大經典燒臘老店",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "全室內餐廳",
            waitShort: "10–15 min",
            waitShortZh: "排隊 10–15 分",
            hours: {
              en: "Sat & Sun 11:00–20:30 (No afternoon break)",
              zh: "週六、週日 11:00–20:30（下午無休）"
            },
            wait: {
              en: "Avg. Weekend Wait: 10–15 min at noon; barely any wait before 11:45 or after 13:30.",
              zh: "週末平均排隊：中午約 10–15 分鐘，11:45 前或 13:30 後幾乎免等。"
            },
            mapQuery: "Feng Cheng Cantonese Restaurant Xinsheng South Road Taipei",
            sentences: [
              {
                en: "Another Xinsheng S. Rd icon across from NTU—generations of NTU students and locals grew up eating their roast duck, honey char siu, and soy chicken.",
                zh: "同樣在台大對面新生南路上飄香幾十年的老店，是無數台大人與周邊住戶從小吃到大的口袋名單。"
              },
              {
                en: "Order the signature Three-Treasure Rice (sān bǎo fàn) drenched in their unmistakably glossy, slightly sweet dark roast gravy—still hits the exact same spot!",
                zh: "必點招牌三寶飯或鴨腿飯，淋上他們家獨門微甜濃郁的深色靈魂醬汁，吃起來還是當年的感動！"
              }
            ],
            transport: {
              en: "🚇 MRT Gongguan Exit 3 (6 min walk) or MRT Taipower Building Exit 2 (7 min walk).",
              zh: "🚇 捷運公館站 3 號出口走 6 分鐘（或台電大樓站 2 號出口走 7 分鐘）。"
            },
            budget: {
              en: "NT$130–170 (US$4–5.50) · Free hot soup & tea inside.",
              zh: "約 NT$130–170（約 4–5.5 美元）· 內用附免費熱湯與茶水。"
            },
            tip: {
              en: "Right down the block from Tai-Yi Milk King—makes a ridiculously nostalgic NTU lunch + dessert combo!",
              zh: "跟臺一牛奶大王就在同一條街走兩分鐘，搭成「鳳城＋臺一」簡直最強台大懷舊套餐！"
            }
          },
          {
            id: "ntu-radishcake",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Eats",
            blockLabelZh: "台大公館 · 排隊小吃",
            name: "Wenzhou Street Crispy Radish Pancake",
            nameZh: "溫州街蘿蔔絲餅達人（現炸爆餡排隊老攤）",
            image: "./images/ntu-radishcake.jpg",
            category: "snack",
            categoryLabel: "Legendary Street Stall",
            categoryLabelZh: "溫州街人氣古早味",
            weather: "semi",
            weatherLabel: "Covered / Takeaway",
            weatherLabelZh: "騎樓排隊外帶",
            waitShort: "15–25m · Sat only",
            waitShortZh: "週六 15–25 分",
            hours: {
              en: "Sat 07:00–20:00 · CLOSED Sundays!",
              zh: "週六 07:00–20:00（⚠️ 週日固定公休！）"
            },
            wait: {
              en: "Avg. Sat Wait: 15–25 min (they fry big golden batches continuously—worth every minute!).",
              zh: "週六平均排隊：約 15–25 分鐘（大油鍋不斷起鍋，剛炸好熱騰騰超值得！）。"
            },
            mapQuery: "Wenzhou Street Radish Cake Taipei",
            sentences: [
              {
                en: "Right on the edge of the NTU / Shida neighborhood (Heping E. Rd & Wenzhou St), this humble walk-up stall draws loyal locals all day long.",
                zh: "位在和平東路與溫州街口一帶（台大與師大之間），小小攤位從早到晚總是排著懂吃的在地人。"
              },
              {
                en: "Bite through the shatteringly crisp, puffed golden crust into a steaming mountain of juicy, lightly peppered shredded white radish—plus their egg pancake and red bean cakes are killer too.",
                zh: "咬開金黃酥脆的外皮，裡面塞滿清甜多汁的新鮮白蘿蔔絲，加點辣醬超銷魂，蔥油餅加蛋跟豆沙餅也很強！"
              }
            ],
            transport: {
              en: "🚇 MRT Guting Exit 5 (6 min walk) or easy 10-min stroll from NTU / Wenluoting.",
              zh: "🚇 捷運古亭站 5 號出口走 6 分鐘，或從台大溫羅汀巷弄散步約 10 分鐘。"
            },
            budget: {
              en: "NT$45–50 (US$1.50) each · Cash only.",
              zh: "每顆約 NT$45–50（約 1.5 美元）· 現金付款。"
            },
            tip: {
              en: "Open as early as 07:00 on Saturday (great Saturday morning snack!), just note it's closed on Sundays.",
              zh: "週六早上 7 點就開賣，很適合週六上午當點心；不過記得它週日沒開喔！"
            }
          },
          {
            id: "ntu-longtan",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Eats",
            blockLabelZh: "台大公館 · 古早味甜品",
            name: "Longtan Charcoal-Aroma Peanut Tofu Pudding",
            nameZh: "龍潭豆花（公館在地炭燒味花生豆花）",
            image: "./images/ntu-longtan.jpg",
            category: "dessert",
            categoryLabel: "One-Dish Cult Classic",
            categoryLabelZh: "只賣一樣的公館名店",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "室內老店座位",
            waitShort: "5–10 min",
            waitShortZh: "排隊 5–10 分",
            hours: {
              en: "Sat & Sun 12:00–22:00 (Closed Mon)",
              zh: "週六、週日 12:00–22:00（週一公休）"
            },
            wait: {
              en: "Avg. Weekend Wait: 5–10 min (they only serve one dish, so bowls fly out!).",
              zh: "週末平均排隊：5–10 分鐘（全店只賣花生豆花一種，出餐超快！）。"
            },
            mapQuery: "Longtan Douhua Gongguan Taipei",
            sentences: [
              {
                en: "Zero menu confusion: this tiny Tingzhou Rd classic sells literally ONE thing—silky handmade tofu pudding with a subtle nostalgic charcoal-roasted soy aroma and melt-in-your-mouth stewed peanuts.",
                zh: "汀州路上完全不用看菜單的老店——整間店只賣一樣：帶著迷人古早焦香味的手工綿密豆花配軟爛花生。"
              },
              {
                en: "Served cold with crushed ice or warm on breezy days—simple, unpretentious, and right in the heart of Gongguan.",
                zh: "可選冰的配細碎冰或溫熱吃，樸實不花俏卻讓人一吃難忘，就在公館鬧區巷口。"
              }
            ],
            transport: {
              en: "🚇 MRT Gongguan Exit 1 (2 min walk onto Tingzhou Rd Sec. 3, right by Shuiyuan Market).",
              zh: "🚇 捷運公館站 1 號出口步行 2 分鐘（汀州路三段，水源市場旁）。"
            },
            budget: {
              en: "NT$45 (US$1.40) per bowl · 15 min stop.",
              zh: "每碗只要 NT$45（約 1.4 美元）· 15 分鐘解饞小憩。"
            },
            tip: {
              en: "Literally steps from Lan Jia Gua Bao and Shuiyuan Market—super easy add-on if we swing through Gongguan!",
              zh: "離藍家割包跟水源市場都只要走兩分鐘，來公館一定要順道吃一碗！"
            }
          }
        ]
      },
      {
        id: "ntu-explore",
        badge: "OLD TURF · STROLL",
        badgeZh: "台大公館 · 懷舊散步",
        title: "Strolls & Hangouts Around NTU & Gongguan",
        titleZh: "台大校園、溫羅汀書店咖啡與公館散步去處",
        note: [
          {
            en: "Great ways to wander your old stomping grounds, catch up over good coffee, and see what's stayed timeless (and what's brand new!)—works wonderfully for Saturday afternoon OR Sunday morning!",
            zh: "很適合我們邊散步邊敘舊，看看哪些老風景都還在、哪些變了新模樣——不管是週六下午或週日上午來走都很舒服！"
          }
        ],
        items: [
          {
            id: "ntu-campus",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Stroll",
            blockLabelZh: "台大公館 · 散步",
            name: "NTU Royal Palm Boulevard, Fu Bell & Drunken Moon Lake",
            nameZh: "台大校園椰林大道、傅鐘與醉月湖散步",
            image: "./images/ntu-campus.jpg",
            category: "sight",
            categoryLabel: "Nostalgic Campus Walk",
            categoryLabelZh: "經典校園懷舊散策",
            weather: "semi",
            weatherLabel: "Leafy + Cafés",
            weatherLabelZh: "林蔭＋咖啡廳",
            waitShort: "No wait",
            waitShortZh: "免排隊散步",
            hours: {
              en: "Sat & Sun Open All Day (NTU Farm milk & ice cream shop 08:00–17:30)",
              zh: "週六、週日全天開放（台大農產品展示中心鮮奶／冰淇淋 08:00–17:30）"
            },
            wait: {
              en: "Wait: None — peaceful weekend stroll (Xiao Mu Wu campus waffles ~10 min on Sat).",
              zh: "排隊情況：散步免排隊（想順道吃小木屋鬆餅週末約等 10 分鐘）。"
            },
            mapQuery: "National Taiwan University Royal Palm Boulevard Taipei",
            sentences: [
              {
                en: "Take a nostalgic walk straight down Royal Palm Boulevard past the 1928 red-brick halls, Fu Bell, the Main Library, and quiet Drunken Moon Lake.",
                zh: "沿著筆直的椰林大道散步，看看經典十三溝面磚老校舍、傅鐘、總圖書館，再去清幽的醉月湖畔晃一圈。"
              },
              {
                en: "We can grab fresh NTU Farm ice cream sandwiches or milk right near the main gate, or warm crispy waffles from Xiao Mu Wu—super relaxing on a Sunday morning too!",
                zh: "大門口旁邊就能買台大農場鮮奶跟三明治冰淇淋，或順路吃個小木屋鬆餅——週日上午來散步聊天特別愜意！"
              }
            ],
            transport: {
              en: "🚇 MRT Green Line direct from Ximen to Gongguan Exit 3 (5 stops, ~10 min) · 🚗 Uber ~14 min.",
              zh: "🚇 西門搭綠線直達公館站 3 號出口即到校門口（約 10 分鐘）· 🚗 Uber 約 14 分鐘。"
            },
            budget: {
              en: "Free walk · Campus ice cream / waffles NT$40–90 · 45–60 min.",
              zh: "免費散步 · 校園點心約 NT$40–90 · 輕鬆走約 45–60 分鐘。"
            },
            tip: {
              en: "If you're free Sunday morning, pairing NTU campus + a Wenluoting coffee shop is one of the chillest mornings in Taipei!",
              zh: "如果你選週日上午碰面，「台大散步＋溫羅汀喝咖啡」絕對是台北最舒服的週末早場組合！"
            }
          },
          {
            id: "ntu-wenluoting",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Stroll",
            blockLabelZh: "台大公館 · 書店＆咖啡",
            name: "Wenluoting Indie Bookstores & Back-Alley Cafés",
            nameZh: "溫羅汀獨立書店、老宅咖啡與巷弄散步（唐山書店等）",
            image: "./images/ntu-wenluoting.jpg",
            category: "sight",
            categoryLabel: "Indie Books & Coffee",
            categoryLabelZh: "獨立書店與質感咖啡",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "全室內書店＆咖啡廳",
            waitShort: "0–15 min (cafés)",
            waitShortZh: "逛書店免等／咖啡 0–15 分",
            hours: {
              en: "Sat & Sun ~11:00–21:30 (Neighborhood cafés open from 09:00–10:00!)",
              zh: "週六、週日約 11:00–21:30（巷弄咖啡廳多半 09:00–10:00 就開門！）"
            },
            wait: {
              en: "Avg. Weekend Wait: No wait at indie bookshops (Tonsan Books, Fembooks); 0–15 min for cozy café seats.",
              zh: "週末平均排隊：逛唐山書店、女書店等免排隊；人氣咖啡廳（如野餐咖啡等）約 0–15 分鐘。"
            },
            mapQuery: "Tonsan Books Wenzhou Street Taipei",
            sentences: [
              {
                en: "The leafy lanes tucked between Wenzhou St, Roosevelt Rd, and Tingzhou Rd ('Wen-Luo-Ting') remain Taipei's most soulful pocket of underground bookstores, vinyl shops, and indie cafés.",
                zh: "溫州街、羅斯福路與汀州路之間的「溫羅汀」巷弄，至今仍是台北最有靈魂的獨立書店、黑膠與咖啡廳聚落。"
              },
              {
                en: "Peek down the famous basement stairs of Tonsan Books (since 1982!), browse Fembooks or used bookshops, then settle into a cozy neighborhood café to catch up properly!",
                zh: "可以走進 1982 年就在的地下室「唐山書店」、逛逛女書店或二手書店，再找間安靜巷弄老宅咖啡廳坐下來好好敘舊！"
              }
            ],
            transport: {
              en: "🚇 MRT Gongguan Exit 3 or Taipower Bldg Exit 2 (3–5 min walk right next to NTU).",
              zh: "🚇 捷運公館站 3 號出口或台電大樓站 2 號出口步行 3–5 分鐘，緊鄰台大。"
            },
            budget: {
              en: "Free to browse · Pour-over coffee & scones NT$160–280 (US$5–9).",
              zh: "逛書店免費 · 手沖咖啡加司康約 NT$160–280（約 5–9 美元）。"
            },
            tip: {
              en: "Zero rain worries—hopping between old bookstores and warm coffee shops in Wenluoting is peak rainy-day Taipei!",
              zh: "下雨天超推來溫羅汀——躲進老書店跟手沖咖啡館裡聊天，完全不會被雨打亂興致！"
            }
          },
          {
            id: "ntu-treasurehill",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Stroll",
            blockLabelZh: "台大公館 · 秘境散策",
            name: "Treasure Hill Artist Village",
            nameZh: "寶藏巖國際藝術村（公館山城聚落與河畔秘境）",
            image: "./images/ntu-treasurehill.jpg",
            category: "sight",
            categoryLabel: "Hillside Art Village",
            categoryLabelZh: "山坡聚落與藝文秘境",
            weather: "semi",
            weatherLabel: "Alleys + Studios",
            weatherLabelZh: "山城＋展間",
            waitShort: "No wait",
            waitShortZh: "免費免排隊",
            hours: {
              en: "Sat & Sun 11:00–22:00 (Indoor art galleries 11:00–18:00)",
              zh: "週六、週日 11:00–22:00（室內展覽空間 11:00–18:00）"
            },
            wait: {
              en: "Wait: None — breezy hillside wandering with open studios and tiny cafés.",
              zh: "排隊情況：免排隊，山坡巷弄與藝術家工作室可悠閒自由探索。"
            },
            mapQuery: "Treasure Hill Artist Village Taipei",
            sentences: [
              {
                en: "Tucked right behind Gongguan overlooking the Xindian River, this historic hillside veterans' settlement was preserved and reborn as a charming labyrinth of artist studios and hidden cafés.",
                zh: "藏在公館汀州路後方、面向新店溪的歷史聚落，保留了依山而建的紅磚階梯與老屋，現在變身成迷人的藝術家進駐聚落。"
              },
              {
                en: "If you haven't been back in years, seeing how Treasure Hill transformed into a vibrant little hillside village right beside your old neighborhood is super cool!",
                zh: "如果你好幾年沒回來，看看以前的老聚落蛻變成這麼有味道的山城藝術村，一定會覺得很有趣！"
              }
            ],
            transport: {
              en: "🚇 MRT Gongguan Exit 1 (7 min walk down Tingzhou Rd Sec. 3 Lane 230).",
              zh: "🚇 捷運公館站 1 號出口沿汀州路三段 230 巷步行約 7 分鐘。"
            },
            budget: {
              en: "Free admission · 45–60 min slow wander.",
              zh: "免費入園參觀 · 慢逛拍照約 45–60 分鐘。"
            },
            tip: {
              en: "Wear comfy walking shoes for the narrow stone stairways—great golden-hour riverside view!",
              zh: "村內有不少階梯小巷建議穿好走的鞋，傍晚看新店溪河景超美！"
            }
          },
          {
            id: "ntu-gongguan",
            group: "ntu",
            blockLabel: "NTU & Gongguan · Stroll",
            blockLabelZh: "台大公館 · 市場＆夜市",
            name: "Gongguan Night Market & Shuiyuan Market",
            nameZh: "公館夜市與水源市場（青春回憶一條街）",
            image: "./images/ntu-gongguan.jpg",
            category: "snack",
            categoryLabel: "Student Market & Food Hall",
            categoryLabelZh: "室內傳統市場＆商圈夜市",
            weather: "semi",
            weatherLabel: "Market + Lanes",
            weatherLabelZh: "室內市場＋巷弄",
            waitShort: "5–15 min",
            waitShortZh: "人氣攤 5–15 分",
            hours: {
              en: "Shuiyuan Market Sat–Sun 07:00–20:00 · Gongguan Night Market Sat–Sun 15:00–23:30",
              zh: "水源市場週六日 07:00–20:00 · 公館夜市週六日 15:00–23:30"
            },
            wait: {
              en: "Avg. Weekend Wait: 5–15 min at popular Shuiyuan Market food stalls & Roosevelt Alley snacks.",
              zh: "週末平均排隊：水源市場人氣熱食攤與羅斯福路巷弄小吃約 5–15 分鐘。"
            },
            mapQuery: "Shuiyuan Market Gongguan Night Market Taipei",
            sentences: [
              {
                en: "Duck inside colorful Shuiyuan Market (100% rain-proof!) for beloved local food stalls like stir-fried rice, handmade dumplings, and braised bites—great even on a weekend morning or lunch.",
                zh: "走進色彩繽紛的水源市場（100% 室內不怕雨！），裡頭藏著祥記炒燴、手工水餃與各式在地熱食，連週末上午或中午都很好吃。"
              },
              {
                en: "From late afternoon into the night, the surrounding lanes light up as Gongguan Night Market—packed with scallion pancakes, sweet potato balls, braised snacks, and lively student-quarter energy.",
                zh: "下午到晚上周邊巷弄就變身熱鬧的公館夜市，蔥抓餅、地瓜球、滷味跟手搖飲滿滿都是青春回憶！"
              }
            ],
            transport: {
              en: "🚇 MRT Green Line Gongguan Exit 1 (literally 1 min walk from the station!).",
              zh: "🚇 捷運綠線公館站 1 號出口出站步行 1 分鐘即達！"
            },
            budget: {
              en: "NT$150–350/person (US$5–11) to graze several spots.",
              zh: "每人約 NT$150–350（約 5–11 美元）就能吃好幾攤。"
            },
            tip: {
              en: "Quickest night-market run back to Ximen too—just hop straight onto the Green Line for 10 minutes!",
              zh: "逛完搭綠線回西門飯店只要 10 分鐘直達免轉車，超方便！"
            }
          }
        ]
      }
    ],

    ximen: [
      {
        id: "ximen-eats",
        badge: "WALKING DISTANCE · EAT",
        badgeZh: "步行可達 · 西門必吃",
        title: "Ximending Classic Diners & Local Eats",
        titleZh: "西門町步行就到的經典老店與餐廳",
        note: [
          {
            en: "All of these spots are a 2 to 7 minute walk from MRT Ximen Station—perfect for solo breakfasts, quick meals, or jet-lag midnight cravings.",
            zh: "這些店全部都在捷運西門站步行 2 到 7 分鐘的範圍內，超適合你一個人吃早餐、輕鬆解決一餐或半夜找宵夜。"
          },
          {
            en: "Saturday hours and typical weekend wait times are listed on every card so there are zero surprises!",
            zh: "每張卡片都幫你查好了週六營業時間與平均排隊時間，自己去也不怕撲空或等太久！"
          }
        ],
        items: [
          {
            id: "xm-aychung",
            group: "ximen",
            blockLabel: "Ximending Solo · Eats",
            blockLabelZh: "西門町自逛 · 美食",
            name: "Ay-Chung Flour-Rice Noodle",
            nameZh: "阿宗麵線",
            image: "./images/xm-aychung.jpg",
            category: "snack",
            categoryLabel: "Street Classic",
            categoryLabelZh: "經典排隊小吃",
            weather: "semi",
            weatherLabel: "Semi-Covered",
            weatherLabelZh: "騎樓半遮雨",
            waitShort: "5–10 min",
            waitShortZh: "排隊 5–10 分",
            hours: {
              en: "Sat 08:30–22:30",
              zh: "週六 08:30–22:30"
            },
            wait: {
              en: "Avg. Sat Wait: 5–10 min (line looks long but moves super fast!).",
              zh: "週六平均排隊：5–10 分鐘（隊伍看起來長但舀麵線超快！）。"
            },
            mapQuery: "Ay-Chung Flour-Rice Noodle Ximending Taipei",
            sentences: [
              {
                en: "Silky hand-pulled wheat vermicelli simmered in a rich, smoky bonito broth with tender braised pork intestines.",
                zh: "滑順的手工麵線搭配濃郁柴魚湯頭與滷得軟嫩入味的大腸。"
              },
              {
                en: "There are no tables—you stand right on the bustling corner with locals and add garlic, black vinegar, or fiery chili sauce to taste.",
                zh: "店外沒有座位，跟在地人一起站在熱鬧街角捧著吃，還能依喜好自加蒜泥、烏醋或夠味辣椒。"
              }
            ],
            transport: {
              en: "3 min walk from MRT Ximen Exit 6 (Emei St).",
              zh: "捷運西門站 6 號出口步行 3 分鐘（峨眉街）。"
            },
            budget: {
              en: "NT$65–80 (US$2–2.50) · 15 min quick stop.",
              zh: "約 NT$65–80（約 2–2.5 美元）· 快速解饞約 15 分鐘。"
            },
            tip: {
              en: "Not a cilantro fan? Just say 'no cilantro' (bú yào xiāng cài) when ordering!",
              zh: "如果不吃香菜，點餐時直接說「不要香菜」就好！"
            }
          },
          {
            id: "xm-tiantianli",
            group: "ximen",
            blockLabel: "Ximending Solo · Eats",
            blockLabelZh: "西門町自逛 · 美食",
            name: "Tian Tian Li Gourmet",
            nameZh: "天天利美食坊",
            image: "./images/xm-tiantianli.jpg",
            category: "restaurant",
            categoryLabel: "Local Diner",
            categoryLabelZh: "人氣小吃餐館",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "全室內防雨",
            waitShort: "15–25 min",
            waitShortZh: "排隊 15–25 分",
            hours: {
              en: "Sat 10:30–22:30",
              zh: "週六 10:30–22:30"
            },
            wait: {
              en: "Avg. Sat Wait: 15–25 min at meal peaks (5–10 min off-peak at 14:30–16:30).",
              zh: "週六平均排隊：用餐尖峰約 15–25 分鐘（下午 14:30–16:30 離峰僅 5–10 分鐘）。"
            },
            mapQuery: "Tian Tian Li Gourmet Ximending Taipei",
            sentences: [
              {
                en: "A beloved old-school Ximending diner famous for savory braised pork rice (lu rou fan) crowned with a golden runny fried egg.",
                zh: "西門町超人氣老字號小吃店，必吃香氣撲鼻的滷肉飯加上一顆半熟荷包蛋。"
              },
              {
                en: "Pair it with their crispy oyster omelet and golden pan-fried radish cake for a quintessential Taiwanese comfort meal.",
                zh: "搭配外酥內嫩的蚵仔煎與金黃香煎蘿蔔糕，就是最道地的台式滿足一餐。"
              }
            ],
            transport: {
              en: "4 min walk from MRT Ximen Exit 6 (Hanzhong St).",
              zh: "捷運西門站 6 號出口步行 4 分鐘（漢中街）。"
            },
            budget: {
              en: "NT$120–200 (US$4–6) · 30–40 min.",
              zh: "約 NT$120–200（約 4–6 美元）· 用餐約 30–40 分鐘。"
            },
            tip: {
              en: "They have a super easy picture menu with English labels—fast turnover and very solo-diner friendly!",
              zh: "店內有附圖文與英文的菜單，翻桌很快而且對一個人用餐非常友善！"
            }
          },
          {
            id: "xm-fongda",
            group: "ximen",
            blockLabel: "Ximending Solo · Eats",
            blockLabelZh: "西門町自逛 · 美食",
            name: "Fong Da Coffee (1956 Retro Breakfast)",
            nameZh: "蜂大咖啡（1956 老派早午餐咖啡館）",
            image: "./images/xm-fongda.jpg",
            category: "restaurant",
            categoryLabel: "Retro Café & Breakfast",
            categoryLabelZh: "老派咖啡與早餐店",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "全室內防雨",
            waitShort: "10–20 min",
            waitShortZh: "排隊 10–20 分",
            hours: {
              en: "Sat 08:00–22:00 (Breakfast set served 08:00–11:00)",
              zh: "週六 08:00–22:00（早餐套餐 08:00–11:00 供應）"
            },
            wait: {
              en: "Avg. Sat Wait: 10–20 min on Saturday morning (shortest right at 08:00!).",
              zh: "週六平均排隊：週六早上約 10–20 分鐘（08:00 剛開門幾乎免等！）。"
            },
            mapQuery: "Fong Da Coffee Ximending Taipei",
            sentences: [
              {
                en: "Step into a time-capsule 1956 Taipei coffee house lined with vintage glass jars of traditional walnut cookies and almond biscuits.",
                zh: "走進 1956 年開業的懷舊老派咖啡館，門口整排玻璃罐擺滿傳統合桃酥、杏仁餅與鮑魚酥。"
              },
              {
                en: "Order their famous chilled water-drip coffee and a classic Taiwanese-style ham, toast, and fried-egg breakfast right near your hotel.",
                zh: "就在你飯店附近，必點招牌冰滴咖啡配上老台北風味火腿蛋吐司早餐。"
              }
            ],
            transport: {
              en: "4 min walk from MRT Ximen Exit 6 (Chengdu Rd).",
              zh: "捷運西門站 6 號出口步行 4 分鐘（成都路）。"
            },
            budget: {
              en: "NT$150–250 (US$5–8) · Cash preferred.",
              zh: "約 NT$150–250（約 5–8 美元）· 以現金結帳為主。"
            },
            tip: {
              en: "Grab a couple of walnut cookies (hé táo sū) from the front jars to snack on later!",
              zh: "結帳前別忘了順手買兩塊門口的傳統合桃酥帶著當零嘴！"
            }
          },
          {
            id: "xm-laotianlu",
            group: "ximen",
            blockLabel: "Ximending Solo · Eats",
            blockLabelZh: "西門町自逛 · 美食",
            name: "Lao Tian Lu Braised Delicacies",
            nameZh: "老天祿滷味（武昌街七十年老店）",
            image: "./images/xm-laotianlu.jpg",
            category: "snack",
            categoryLabel: "Heritage Takeaway",
            categoryLabelZh: "老字號冷滷外帶",
            weather: "semi",
            weatherLabel: "Covered Arcade",
            weatherLabelZh: "騎樓可避雨",
            waitShort: "5–15 min",
            waitShortZh: "排隊 5–15 分",
            hours: {
              en: "Sat 09:30–22:00",
              zh: "週六 09:30–22:00"
            },
            wait: {
              en: "Avg. Sat Wait: 5–15 min (quick counter takeaway).",
              zh: "週六平均排隊：5–15 分鐘（櫃檯現夾打包速度很快）。"
            },
            mapQuery: "Lao Tian Lu Wuchang Street Ximending Taipei",
            sentences: [
              {
                en: "A 70-year-old Taipei institution renowned for aromatic soy-and-five-spice braised snacks served cool at room temperature.",
                zh: "飄香超過七十年的台北經典滷味老店，以獨門醬油與五香滷汁聞名的冷滷點心。"
              },
              {
                en: "Pick up a bag of braised duck wings, spiced tofu, or crispy bean curd sheets for a savory hotel late-night snack with a cold beer.",
                zh: "非常適合外帶一袋招牌鴨翅、百頁豆腐或豆干回飯店，配冰啤酒當宵夜超享受。"
              }
            ],
            transport: {
              en: "5 min walk from MRT Ximen Exit 6 (Wuchang St Sec. 2).",
              zh: "捷運西門站 6 號出口步行 5 分鐘（武昌街二段）。"
            },
            budget: {
              en: "NT$100–220 (US$3–7) · Quick takeaway.",
              zh: "約 NT$100–220（約 3–7 美元）· 快速外帶。"
            },
            tip: {
              en: "Everything sits cleanly behind glass—just point to what looks good! Duck tongue is a classic local dare if you're feeling adventurous.",
              zh: "櫥窗內全部擺放得乾乾淨淨，直接指著點就可以！如果想挑戰在地招牌，鴨舌很有名喔。"
            }
          },
          {
            id: "xm-fuhong",
            group: "ximen",
            blockLabel: "Ximending Solo · Eats",
            blockLabelZh: "西門町自逛 · 美食",
            name: "Fuhong Beef Noodles (Open 24 Hours)",
            nameZh: "富宏牛肉麵（24 小時在地老店）",
            image: "./images/xm-fuhong.jpg",
            category: "restaurant",
            categoryLabel: "24/7 Local Classic",
            categoryLabelZh: "24 小時牛肉麵店",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "全室內防雨",
            waitShort: "5–10 min",
            waitShortZh: "排隊 5–10 分",
            hours: {
              en: "Sat Open 24 Hours (00:00–24:00)",
              zh: "週六 24 小時全天候營業"
            },
            wait: {
              en: "Avg. Sat Wait: 5–10 min at lunch/dinner; 0 min late at night!",
              zh: "週六平均排隊：午晚餐尖峰約 5–10 分鐘，宵夜或清晨幾乎免排！"
            },
            mapQuery: "Fuhong Beef Noodles Taipei",
            sentences: [
              {
                en: "Open 24 hours a day, this no-frills local staple serves deeply satisfying Taiwanese beef noodle soup at unbeatable neighborhood prices.",
                zh: "全天候 24 小時營業的樸實在地名店，能用超親民價格吃到道地紅燒台灣牛肉麵。"
              },
              {
                en: "It is an absolute lifesaver if jet lag wakes you up hungry at 2 a.m. or after a late evening flight.",
                zh: "如果你剛抵台或是半夜兩點調時差肚子餓，這裡絕對是西門町最強宵夜救星。"
              }
            ],
            transport: {
              en: "7 min walk from MRT Ximen Exit 6 (Luoyang St).",
              zh: "捷運西門站 6 號出口步行 7 分鐘（洛陽街）。"
            },
            budget: {
              en: "NT$110–140 (US$3.50–4.50) · Free small soda/juice included!",
              zh: "約 NT$110–140（約 3.5–4.5 美元）· 內用還附贈免費小飲料！"
            },
            tip: {
              en: "Spoon a tiny bit of the orange-red beef tallow chili paste on the table into your broth—it levels up the flavor instantly!",
              zh: "桌上附有招牌辣牛油與橘色牛油，舀一小匙融進湯裡，香氣瞬間大升級！"
            }
          },
          {
            id: "xm-yongfu",
            group: "ximen",
            blockLabel: "Ximending Solo · Eats",
            blockLabelZh: "西門町自逛 · 美食",
            name: "Yong Fu Old-School Ice Cream (Since 1945)",
            nameZh: "永富冰淇淋（1945 古早味叭噗）",
            image: "./images/xm-yongfu.jpg",
            category: "dessert",
            categoryLabel: "Retro Sweet",
            categoryLabelZh: "古早味冰品店",
            weather: "semi",
            weatherLabel: "Quick Covered Stop",
            weatherLabelZh: "騎樓快速外帶",
            waitShort: "5 min",
            waitShortZh: "排隊約 5 分",
            hours: {
              en: "Sat 10:00–22:00",
              zh: "週六 10:00–22:00"
            },
            wait: {
              en: "Avg. Sat Wait: 3–8 min (super fast scooping).",
              zh: "週六平均排隊：約 3–8 分鐘（挖冰結帳非常快）。"
            },
            mapQuery: "Yong Fu Ice Cream Taipei",
            sentences: [
              {
                en: "Family-run since 1945, scooping nostalgic Taiwanese 'ba-bu' ice cream that is lighter, cleaner, and fruitier than Western gelato.",
                zh: "1945 年創立的老字號冰店，專賣比歐美冰淇淋更清爽綿密的台灣古早味「叭噗」。"
              },
              {
                en: "Mix three scoops in a cup—taro, red bean, passionfruit, and smoky dried-longan (gui yuan) are beloved local favorites.",
                zh: "一杯可以任選三球口味——芋頭、紅豆、百香果與帶香氣的桂圓都是在地人必點。"
              }
            ],
            transport: {
              en: "5 min walk from MRT Ximen Exit 1 (Guiyang St Sec. 2).",
              zh: "捷運西門站 1 號出口步行 5 分鐘（貴陽街二段）。"
            },
            budget: {
              en: "NT$60 (US$2) for 3 scoops · 10 min stop.",
              zh: "三球約 NT$60（約 2 美元）· 散步順路 10 分鐘。"
            },
            tip: {
              en: "Great afternoon or post-dinner sweet stroll right past The Red House.",
              zh: "從西門紅樓往南散步幾分鐘就到，超適合下午或晚餐後順道來一杯。"
            }
          }
        ]
      },
      {
        id: "ximen-explore",
        badge: "WALKING DISTANCE · EXPLORE",
        badgeZh: "步行可達 · 西門散策",
        title: "Ximending Strolls, Culture & Rainy-Day Indoor Spots",
        titleZh: "西門町自逛景點、老建築與雨天室內備案",
        note: [
          {
            en: "Easy neighborhood wandering right around your hotel—and on Saturdays, The Red House even hosts its lively weekend artisan craft market!",
            zh: "飯店周邊隨手就能逛的好地方——而且週六下午西門紅樓廣場剛好有超熱鬧的週末文創手作市集！"
          }
        ],
        items: [
          {
            id: "xm-redhouse",
            group: "ximen",
            blockLabel: "Ximending Solo · Explore",
            blockLabelZh: "西門町自逛 · 景點",
            name: "The Red House & Saturday Craft Market",
            nameZh: "西門紅樓、16 工房與週六創意市集",
            image: "./images/xm-redhouse.jpg",
            category: "sight",
            categoryLabel: "Heritage & Indie Crafts",
            categoryLabelZh: "百年古蹟與週末市集",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "室內古蹟與選物館",
            waitShort: "No wait",
            waitShortZh: "免排隊入場",
            hours: {
              en: "Sat 11:00–22:00 (Weekend Outdoor Craft Market: Sat 14:00–21:30)",
              zh: "週六 11:00–22:00（週末戶外創意市集：週六 14:00–21:30）"
            },
            wait: {
              en: "Entry Wait: None — walk right in and browse at your own pace!",
              zh: "入場排隊：免排隊，隨時可以輕鬆走進去逛！"
            },
            mapQuery: "The Red House Ximending Taipei",
            sentences: [
              {
                en: "A striking 1908 octagonal red-brick market hall—one of Taipei's best-preserved Japanese-era landmarks right beside Exit 1.",
                zh: "建於 1908 年的八角造型紅磚古蹟，是台北保存最完整的日治時期建築地標之一，就在 1 號出口旁。"
              },
              {
                en: "Saturday is the best day to visit: browse local Taiwanese indie craft booths in the courtyard, explore the indoor 16 Workshops shops, or grab a drink at the back plaza after dark.",
                zh: "週六來逛最剛好：前廣場有熱鬧的手作創意市集、室內有 16 工房原創設計館，入夜後後方則是露天酒吧區。"
              }
            ],
            transport: {
              en: "1 min walk from MRT Ximen Exit 1.",
              zh: "捷運西門站 1 號出口步行 1 分鐘。"
            },
            budget: {
              en: "Free entry · 30–45 min browse.",
              zh: "免費參觀 · 約逛 30–45 分鐘。"
            },
            tip: {
              en: "Even if Saturday turns rainy, the indoor octagonal hall and 16 Workshops boutiques stay completely dry!",
              zh: "就算週六飄雨，室內八角樓古蹟展區與 16 工房設計選物一樣完全乾爽好逛！"
            }
          },
          {
            id: "xm-pedestrian",
            group: "ximen",
            blockLabel: "Ximending Solo · Explore",
            blockLabelZh: "西門町自逛 · 景點",
            name: "Ximending Neon Walking District & Rainbow Crosswalk",
            nameZh: "西門徒步區、霓虹街景與六號彩虹地景",
            image: "./images/xm-pedestrian.jpg",
            category: "sight",
            categoryLabel: "City Vibe & Neon",
            categoryLabelZh: "街頭文化與夜色散策",
            weather: "semi",
            weatherLabel: "Semi-Covered Arcades",
            weatherLabelZh: "多數街道有騎樓",
            waitShort: "No wait",
            waitShortZh: "自由散步",
            hours: {
              en: "Sat Open 24/7 (Shops & street energy peak 12:00–22:30)",
              zh: "週六全天開放（店家與街頭表演 12:00–22:30 最熱鬧）"
            },
            wait: {
              en: "Wait: None — just lively Saturday pedestrian energy!",
              zh: "排隊情況：免排隊，週六下午到晚間街頭藝人表演特別豐富！"
            },
            mapQuery: "Ximending Walking District Exit 6 Taipei",
            sentences: [
              {
                en: "Think of Ximending as Taipei's playful blend of Tokyo's Harajuku and Times Square—glowing billboards, Saturday street buskers, sneaker alleys, and boba stands.",
                zh: "西門徒步區就像台北版的原宿加上時代廣場——滿街霓虹招牌、週六街頭藝人、潮鞋巷弄與手搖飲店。"
              },
              {
                en: "Snap a quick photo at the Rainbow Six crosswalk outside Exit 6, then drift down Tattoo Street and Cinema Street.",
                zh: "從 6 號出口出來就能看到著名的「六號彩虹」地景，接著隨興逛進紋身街與武昌電影街。"
              }
            ],
            transport: {
              en: "Right outside MRT Ximen Exit 6.",
              zh: "捷運西門站 6 號出口正前方即達。"
            },
            budget: {
              en: "Free to roam · Best energy Saturday 16:00–22:30.",
              zh: "免費散步 · 週六 16:00–22:30 最有活力。"
            },
            tip: {
              en: "Most streets have deep covered arcades (qi lou), so even in light Taipei drizzle you can stroll comfortably.",
              zh: "主要街道幾乎都有騎樓遮蔽，就算台北飄小雨也能輕鬆漫步。"
            }
          },
          {
            id: "xm-wannian",
            group: "ximen",
            blockLabel: "Ximending Solo · Explore",
            blockLabelZh: "西門町自逛 · 景點",
            name: "Wannian Commercial Building",
            nameZh: "萬年商業大樓",
            image: "./images/xm-wannian.jpg",
            category: "sight",
            categoryLabel: "Retro Indoor Mall",
            categoryLabelZh: "復古商場與模型聖地",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "No wait",
            waitShortZh: "免排隊逛街",
            hours: {
              en: "Sat 11:30–22:30",
              zh: "週六 11:30–22:30"
            },
            wait: {
              en: "Mall Entry: None (B1 food court stalls like Lao Shandong noodles avg. 10–15 min wait on Sat).",
              zh: "商場免排隊（B1 美食街人氣老店如老山東牛肉麵週六約等 10–15 分鐘）。"
            },
            mapQuery: "Wannian Commercial Building Ximending Taipei",
            sentences: [
              {
                en: "A wonderfully nostalgic 1973 indoor shopping maze filled with Gundam model kits, anime collectibles, retro watches, and sneaker boutiques.",
                zh: "1973 年開業的超懷舊多層室內商場，裡頭藏著滿滿鋼彈模型、動漫公仔、老錶店與球鞋選物店。"
              },
              {
                en: "Head down to the basement food court (B1) for legendary local eats like Jin Yuan pork chop rice or Michelin Bib Gourmand Lao Shandong handmade noodles.",
                zh: "別忘了下到 B1 地下美食街，有金園排骨與米其林必比登推薦的老山東牛肉麵等老牌好味道。"
              }
            ],
            transport: {
              en: "4 min walk from MRT Ximen Exit 6 (Xining S. Rd).",
              zh: "捷運西門站 6 號出口步行 4 分鐘（西寧南路）。"
            },
            budget: {
              en: "Free to browse · B1 meals NT$150–220 (US$5–7).",
              zh: "免費逛街 · B1 美食街餐點約 NT$150–220（約 5–7 美元）。"
            },
            tip: {
              en: "One of the best 100% dry places in Ximending to explore if a sudden Saturday shower hits.",
              zh: "如果在西門町突然遇到大雨，鑽進萬年大樓逛一小時完全不會淋濕！"
            }
          },
          {
            id: "xm-zhongshanhall",
            group: "ximen",
            blockLabel: "Ximending Solo · Explore",
            blockLabelZh: "西門町自逛 · 景點",
            name: "Taipei Zhongshan Hall & Heritage Café",
            nameZh: "臺北市中山堂與古蹟咖啡廳",
            image: "./images/xm-zhongshanhall.jpg",
            category: "sight",
            categoryLabel: "Quiet Architecture",
            categoryLabelZh: "靜謐古蹟與老城散步",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "全室內防雨",
            waitShort: "0–10 min",
            waitShortZh: "免等或 10 分內",
            hours: {
              en: "Sat 09:30–17:00 (2F/4F Cafés ~10:30–20:00)",
              zh: "週六 09:30–17:00（二樓／四樓古蹟咖啡廳約 10:30–20:00）"
            },
            wait: {
              en: "Avg. Sat Wait: Hall free entry (no wait); heritage cafés 0–10 min.",
              zh: "週六平均排隊：古蹟大廳免排隊；樓上咖啡廳約 0–10 分鐘。"
            },
            mapQuery: "Taipei Zhongshan Hall",
            sentences: [
              {
                en: "Just five minutes east of Ximending's neon buzz stands this graceful 1936 civic hall with Moorish-inspired arched windows and historic balconies.",
                zh: "離西門町熱鬧霓虹區往東走只要五分鐘，就能遇見這座 1936 年落成、擁有優美拱窗與歷史迴廊的古蹟建築。"
              },
              {
                en: "Climb up to the 2nd or 4th-floor heritage café for a tranquil coffee break away from the weekend crowds.",
                zh: "走上二樓或四樓的古蹟咖啡廳坐坐，是遠離週末人潮、享受老台北慢步調的秘密基地。"
              }
            ],
            transport: {
              en: "5 min walk from MRT Ximen Exit 4 or 5.",
              zh: "捷運西門站 4 號或 5 號出口步行 5 分鐘。"
            },
            budget: {
              en: "Free entry to public halls; coffee ~NT$160 (US$5).",
              zh: "公共空間免費參觀；咖啡茶飲約 NT$160（約 5 美元）。"
            },
            tip: {
              en: "On your stroll back, peek at historic Chongqing South Road—Taipei's classic old 'Bookstore Street'.",
              zh: "回程可以順道經過重慶南路老書街，感受老台北的書卷氣息。"
            }
          },
          {
            id: "xm-carrefour",
            group: "ximen",
            blockLabel: "Ximending Solo · Explore",
            blockLabelZh: "西門町自逛 · 採買",
            name: "Carrefour Guilin 24H (Taiwanese Souvenir Run)",
            nameZh: "家樂福桂林店（24 小時伴手禮大採購）",
            image: "./images/xm-carrefour.jpg",
            category: "sight",
            categoryLabel: "24/7 Local Supermarket",
            categoryLabelZh: "24 小時在地量販店",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "全室內防雨",
            waitShort: "5–10 min",
            waitShortZh: "結帳約 5–10 分",
            hours: {
              en: "Sat Open 24 Hours (00:00–24:00)",
              zh: "週六 24 小時營業"
            },
            wait: {
              en: "Checkout Wait: 5–10 min Saturday evening; 0–3 min early morning or late night.",
              zh: "結帳排隊：週六晚間約 5–10 分鐘，清晨或深夜幾乎免排隊。"
            },
            mapQuery: "Carrefour Guilin Store Taipei",
            sentences: [
              {
                en: "Want tasty Taiwanese snacks to bring home to the U.S.? This huge 24-hour hypermarket is a beloved traveler hack right near Ximen.",
                zh: "想帶台灣伴手禮回美國送親友嗎？這間就在西門附近的 24 小時大賣場是旅人最愛的採買密技。"
              },
              {
                en: "Stock up on Taiwanese pineapple cakes, nougat crackers, oolong tea bags, milk tea packets, and local chips at fair supermarket prices.",
                zh: "鳳梨酥、牛軋餅、高山烏龍茶包、即溶奶茶與台灣限定零食一應俱全，價格實在又不怕買貴。"
              }
            ],
            transport: {
              en: "7 min walk from MRT Ximen Exit 1 (Guilin Rd).",
              zh: "捷運西門站 1 號出口步行 7 分鐘（桂林路）。"
            },
            budget: {
              en: "Accepts U.S. credit cards & Apple Pay · Tax refund counter on site!",
              zh: "可刷美國信用卡與 Apple Pay · 滿額還能現場辦理外籍旅客退稅！"
            },
            tip: {
              en: "Head straight to their dedicated 'Taiwanese Souvenirs' aisle near the snacks—super fast for last-minute packing!",
              zh: "賣場內設有專屬「台灣伴手禮專區」，要買禮盒跟特色零食一次搞定！"
            }
          }
        ]
      }
    ],

    /* =====================================================================
       NEW DEDICATED SECTION: 12 ICONIC TAIWANESE STREET SNACKS
       (Right around Ximending + Along Our Saturday Route!)
       ===================================================================== */
    snacks: [
      {
        id: "sn-popcorn",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Taiwanese Popcorn Chicken (Yan Su Ji)",
        nameZh: "台灣鹹酥雞（師園鹽酥雞 西門店）",
        image: "./images/sn-popcorn.jpg",
        category: "snack",
        categoryLabel: "Ximending Walk · 4 min",
        categoryLabelZh: "西門町步行 4 分鐘",
        weather: "semi",
        weatherLabel: "Covered / Takeaway",
        weatherLabelZh: "騎樓／外帶",
        waitShort: "10–15 min",
        waitShortZh: "排隊 10–15 分",
        hours: {
          en: "Sat 12:00–00:00 (Midnight!)",
          zh: "週六 12:00–00:00（開到半夜！）"
        },
        wait: {
          en: "Avg. Sat Wait: 10–15 min (fresh-fried to order; garlic & fried basil overload!).",
          zh: "週六平均排隊：10–15 分鐘（現點現炸，蒜香與炸九層塔超誘人！）。"
        },
        mapQuery: "Shi Yuan Salted Crispy Chicken Ximending Taipei",
        sentences: [
          {
            en: "Taiwan's undisputed late-night king: juicy bite-sized five-spice chicken tossed hot with crispy fried Thai basil, fresh minced garlic, and white pepper salt.",
            zh: "台灣宵夜界無庸置疑的霸主：鮮嫩酥脆的五香鹹酥雞，現炸出鍋拌入炸九層塔、滿滿蒜末與胡椒鹽。"
          },
          {
            en: "Toss in crispy sweet-potato fries with plum powder, fried fish cake (tian bu la), and baby corn—best eaten hot on the street or with a cold beer!",
            zh: "強烈建議加點梅粉地瓜條、澎澎甜不辣與炸玉米筍——熱騰騰邊走邊吃或配啤酒都無敵！"
          }
        ],
        transport: {
          en: "4 min walk from MRT Ximen Exit 6 (Chengdu Rd / Xining S. Rd).",
          zh: "捷運西門站 6 號出口步行 4 分鐘（成都路／西寧南路周邊）。"
        },
        budget: {
          en: "NT$120–200 (US$4–6) for a generous shareable bag.",
          zh: "約 NT$120–200（約 4–6 美元）就能點滿豐盛一大袋。"
        },
        tip: {
          en: "Shi Yuan has an easy English order sheet where you choose your exact garlic and spice level!",
          zh: "師園鹽酥雞有附英文的點餐單，蒜味、辣度跟要不要九層塔都能自由勾選！"
        }
      },
      {
        id: "sn-boba",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Brown Sugar Boba Pearl Milk Tea",
        nameZh: "黑糖珍珠鮮奶／經典珍珠奶茶（幸福堂西門旗艦店）",
        image: "./images/sn-boba.jpg",
        category: "dessert",
        categoryLabel: "Ximending Walk · 2 min",
        categoryLabelZh: "西門町步行 2 分鐘",
        weather: "semi",
        weatherLabel: "Quick Grab & Go",
        weatherLabelZh: "快速外帶飲品",
        waitShort: "5–15 min",
        waitShortZh: "排隊 5–15 分",
        hours: {
          en: "Sat 10:00–22:30",
          zh: "週六 10:00–22:30"
        },
        wait: {
          en: "Avg. Sat Wait: 5–15 min on Saturday afternoon (watch them stir-fry the pearls live!).",
          zh: "週六平均排隊：週六下午約 5–15 分鐘（現場可看大銅鍋現炒黑糖珍珠！）。"
        },
        mapQuery: "Xing Fu Tang Ximending Flagship Taipei",
        sentences: [
          {
            en: "You cannot visit Taiwan—the birthplace of boba—without trying warm, caramelized brown-sugar tapioca pearls stir-fried in a giant copper wok right in front of you.",
            zh: "來到珍珠奶茶發源地台灣，一定要試試現場大鍋現炒、溫熱 Q 彈的焦香黑糖珍珠鮮奶！"
          },
          {
            en: "Topped with silky fresh Taiwanese milk and a torched crème brûlée sugar crust—or if you prefer classic iced oolong milk tea, Ximending also has 50 Lan and Chun Shui Tang nearby!",
            zh: "上層還會炙燒出香脆焦糖布蕾奶蓋——若喜歡經典茶香珍奶，西門旁邊也有 50 嵐與春水堂可選！"
          }
        ],
        transport: {
          en: "2 min walk from MRT Ximen Exit 6 (Hanzhong St).",
          zh: "捷運西門站 6 號出口步行 2 分鐘（漢中街）。"
        },
        budget: {
          en: "NT$65–120 (US$2–3.80) per cup.",
          zh: "每杯約 NT$65–120（約 2–3.8 美元）。"
        },
        tip: {
          en: "Stir 18 times with your wide straw before sipping so the warm pearls mix into the cold milk! Ask for 'less ice, 50% sugar' at classic tea shops.",
          zh: "黑糖鮮奶喝之前記得用粗吸管攪拌均勻，讓溫熱珍珠與冰牛奶完美融合！一般手搖店推薦點「微糖少冰」。"
        }
      },
      {
        id: "sn-chickencutlet",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Giant Taiwanese Fried Chicken Cutlet (Ji Pai)",
        nameZh: "台式脆皮大雞排（艋舺雞排／豪大大雞排 西門店）",
        image: "./images/sn-chickencutlet.jpg",
        category: "snack",
        categoryLabel: "Ximending Walk · 3 min",
        categoryLabelZh: "西門町步行 3 分鐘",
        weather: "semi",
        weatherLabel: "Covered / Takeaway",
        weatherLabelZh: "騎樓外帶",
        waitShort: "10–15 min",
        waitShortZh: "排隊 10–15 分",
        hours: {
          en: "Sat 13:00–22:30 (Monga Ximen / Hot-Star)",
          zh: "週六 13:00–22:30（艋舺雞排／豪大大雞排西門店）"
        },
        wait: {
          en: "Avg. Sat Wait: 10–15 min (each giant cutlet is fried fresh to order).",
          zh: "週六平均排隊：10–15 分鐘（每片大雞排皆現點現炸鎖住肉汁）。"
        },
        mapQuery: "Monga Fried Chicken Ximending Taipei",
        sentences: [
          {
            en: "A massive, face-sized Taiwanese chicken breast fillet fried to a shatteringly crisp golden crust and dusted in fragrant five-spice pepper salt or seaweed powder.",
            zh: "比臉還大的厚實台灣雞排，外皮炸得金黃酥脆、咬下去噴汁，灑上經典五香胡椒鹽或海苔粉超銷魂。"
          },
          {
            en: "Monga's thick-cut honey-marinated version stays ridiculously juicy inside—easily big enough for us to split!",
            zh: "厚切多汁的台式雞排份量驚人，外酥內嫩，一片兩個人分著吃剛剛好！"
          }
        ],
        transport: {
          en: "3 min walk from MRT Ximen Exit 6 (Zhonghua Rd / Hanzhong St).",
          zh: "捷運西門站 6 號出口步行 3 分鐘（中華路／漢中街周邊）。"
        },
        budget: {
          en: "NT$95–105 (US$3–3.30) per giant cutlet.",
          zh: "每片約 NT$95–105（約 3–3.3 美元）。"
        },
        tip: {
          en: "Local pro tip: Do NOT ask them to cut it—keeping it whole traps all the steaming juices inside!",
          zh: "在地老饕秘訣：記得選「不要切」，整片直接咬才能鎖住最滾燙飽滿的肉汁！"
        }
      },
      {
        id: "sn-wheelcake",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Golden Wheel Cakes (Red Bean & Custard)",
        nameZh: "古早味紅豆餅／爆漿車輪餅（西門／晴光紅豆餅）",
        image: "./images/sn-wheelcake.jpg",
        category: "dessert",
        categoryLabel: "Ximending & Route · 4 min",
        categoryLabelZh: "西門町＆沿途皆有",
        weather: "semi",
        weatherLabel: "Covered Street Stall",
        weatherLabelZh: "騎樓現烤攤位",
        waitShort: "5–10 min",
        waitShortZh: "排隊 5–10 分",
        hours: {
          en: "Sat 12:00–21:00 (until sold out)",
          zh: "週六 12:00–21:00（售完為止）"
        },
        wait: {
          en: "Avg. Sat Wait: 5–10 min (piping hot straight off the cast-iron griddle!).",
          zh: "週六平均排隊：5–10 分鐘（鐵盤剛出爐熱呼呼現買現吃！）。"
        },
        mapQuery: "Wheel Cake Red Bean Cake Ximending Taipei",
        sentences: [
          {
            en: "Taiwan's favorite afternoon pocket snack: thin, crispy-edged griddle cakes packed to bursting with velvety vanilla cream custard, sweet red bean paste, or savory radish.",
            zh: "台灣人從小吃到大的下午茶點心：外皮烤得薄脆帶焦香，裡頭塞滿爆漿香草奶油、綿密紅豆或古早味菜脯餡。"
          },
          {
            en: "At less than a dollar each, they are warm, comforting, and impossible to stop at just one.",
            zh: "一顆不到一美元，暖呼呼又香濃，咬一口就會忍不住想再買一顆。"
          }
        ],
        transport: {
          en: "3–5 min walk in Ximending (Wuchang St / Hanzhong St) & along Yongkang / Dihua St.",
          zh: "西門町步行 3–5 分鐘（武昌街／漢中街），永康街與迪化街沿途也有名攤。"
        },
        budget: {
          en: "NT$20–30 (US$0.65–1.00) each!",
          zh: "每顆約 NT$20–30（不到 1 美元！）。"
        },
        tip: {
          en: "Careful on the very first bite—the molten custard cream inside stays lava-hot for a few minutes!",
          zh: "第一口小心燙口——剛烤好的奶油餡會整個爆漿喔！"
        }
      },
      {
        id: "sn-sweetpotato",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Crispy Hollow Sweet Potato Balls (QQ Balls)",
        nameZh: "夜市現炸 QQ 地瓜球（西門徒步區／夜市必買）",
        image: "./images/sn-sweetpotato.jpg",
        category: "snack",
        categoryLabel: "Ximending & Night Markets",
        categoryLabelZh: "西門町＆各大夜市",
        weather: "semi",
        weatherLabel: "Street Stall",
        weatherLabelZh: "街頭現炸攤",
        waitShort: "5–10 min",
        waitShortZh: "排隊 5–10 分",
        hours: {
          en: "Sat 15:00–22:30 (Ximending) · 17:00–23:30 (Night Markets)",
          zh: "週六 15:00–22:30（西門攤位）· 17:00–23:30（各大夜市）"
        },
        wait: {
          en: "Avg. Sat Wait: 5–10 min (vendors fry big batches every few minutes).",
          zh: "週六平均排隊：5–10 分鐘（老闆每幾分鐘就起一大鍋現炸！）。"
        },
        mapQuery: "Sweet Potato Balls Ximending Taipei",
        sentences: [
          {
            en: "Watch the vendor rhythmically press sweet-potato dough balls in sizzling oil until they puff up into airy, hollow golden spheres.",
            zh: "看老闆在油鍋裡反覆擠壓地瓜麵糰，一顆顆瞬間膨脹成金黃圓滾滾的空心酥球超療癒！"
          },
          {
            en: "They capture Taiwan's beloved 'Q' texture perfectly: paper-thin crunch outside, lightly sweet and pleasantly chewy inside.",
            zh: "完美展現台灣人最愛的「Q」口感：外殼薄酥卡滋、裡面微甜帶彈性，越嚼越香。"
          }
        ],
        transport: {
          en: "4 min walk in Ximending (Emei St / Wuchang St) & at Ningxia / Raohe Night Markets.",
          zh: "西門町步行 4 分鐘（峨眉街／武昌街），寧夏與饒河夜市也有超夯攤位。"
        },
        budget: {
          en: "NT$40–50 (US$1.30–1.60) per bag.",
          zh: "每袋約 NT$40–50（約 1.3–1.6 美元）。"
        },
        tip: {
          en: "Try them plain first to taste the natural sweet potato aroma, or sprinkle a dash of sweet-tart plum powder (méi fěn)!",
          zh: "原味就能吃到濃濃地瓜香，也可以請老闆撒一點酸甜梅子粉提味！"
        }
      },
      {
        id: "sn-papayamilk",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Fresh-Blended Taiwanese Papaya Milk",
        nameZh: "現打台灣木瓜牛奶（西門成都路／寧夏夜市）",
        image: "./images/sn-papayamilk.jpg",
        category: "dessert",
        categoryLabel: "Ximending & Night Markets",
        categoryLabelZh: "西門町＆夜市果汁攤",
        weather: "semi",
        weatherLabel: "Covered / Takeaway",
        weatherLabelZh: "騎樓現打外帶",
        waitShort: "3–8 min",
        waitShortZh: "排隊 3–8 分",
        hours: {
          en: "Sat 11:30–22:30 (Ximen) · 17:00–23:30 (Ningxia)",
          zh: "週六 11:30–22:30（西門果汁老店）· 17:00–23:30（寧夏夜市）"
        },
        wait: {
          en: "Avg. Sat Wait: 3–8 min (blended fresh to order in 60 seconds!).",
          zh: "週六平均排隊：3–8 分鐘（新鮮木瓜加鮮奶現打，1 分鐘就好！）。"
        },
        mapQuery: "Papaya Milk Ximending Taipei",
        sentences: [
          {
            en: "Taiwan grows extraordinarily sweet, velvety red papayas—blended ice-cold with creamy local milk, it tastes like a lighter, tropical milkshake.",
            zh: "台灣盛產極度香甜綿密的紅肉木瓜，加上濃純鮮奶現打成冰涼滑順的熱帶奶昔。"
          },
          {
            en: "It is the ultimate cool, refreshing chaser right after crispy fried snacks or spicy noodles!",
            zh: "吃完鹹酥雞、雞排或辣牛肉麵後來一杯，冰涼解膩又超有台灣味！"
          }
        ],
        transport: {
          en: "4 min walk from MRT Ximen Exit 6 (Chengdu Rd / Emei St) & at Ningxia Night Market.",
          zh: "捷運西門站 6 號出口步行 4 分鐘（成都路／峨眉街），寧夏夜市也有人氣名攤。"
        },
        budget: {
          en: "NT$65–85 (US$2–2.70) per cup.",
          zh: "每杯約 NT$65–85（約 2–2.7 美元）。"
        },
        tip: {
          en: "Drink it within 20 minutes—fresh papaya naturally thickens milk if it sits too long!",
          zh: "記得 20 分鐘內趁新鮮喝完，因為天然木瓜酵素放太久會讓牛奶變稠帶微苦喔！"
        }
      },
      {
        id: "sn-pepperbun",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Charcoal-Oven Black Pepper Pork Bun (Hu Jiao Bing)",
        nameZh: "炭烤福州世祖胡椒餅（重慶南路近西門／饒河夜市）",
        image: "./images/sn-pepperbun.jpg",
        category: "snack",
        categoryLabel: "Near Ximen & Raohe Route",
        categoryLabelZh: "近西門步行 8 分／饒河必吃",
        weather: "semi",
        weatherLabel: "Covered / Grab & Go",
        weatherLabelZh: "騎樓排隊外帶",
        waitShort: "10–20 min",
        waitShortZh: "排隊 10–20 分",
        hours: {
          en: "Sat 11:30–19:00 (Chongqing S. Rd near Ximen) · Sat 17:00–23:00 (Raohe Entrance)",
          zh: "週六 11:30–19:00（重慶南路店近西門）· 週六 17:00–23:00（饒河夜市口）"
        },
        wait: {
          en: "Avg. Sat Wait: 10–20 min on Saturday (worth every second when a fresh clay oven batch pops out!).",
          zh: "週六平均排隊：10–20 分鐘（炭爐剛出爐那一刻香氣四溢，完全值得等！）。"
        },
        mapQuery: "Fuzhou Shizu Pepper Bun Chongqing South Road Taipei",
        sentences: [
          {
            en: "Bakers slap sesame-crusted dough buns directly onto the blazing clay wall of a charcoal tandoor oven until blistered, smoky, and crunchy.",
            zh: "師傅把裹滿白芝麻的麵糰直接貼在炙熱炭烤陶爐內壁烘烤，出爐時餅皮焦香酥脆。"
          },
          {
            en: "Inside is a piping-hot pocket of coarse-chopped black-pepper pork swimming with sweet caramelized green scallions—one of Taipei's greatest bites!",
            zh: "裡面包著滿滿粗切黑胡椒醃肉與鮮甜三星蔥，一口咬下湯汁四溢，是台北最頂尖的街頭美食之一！"
          }
        ],
        transport: {
          en: "8 min walk east of Ximen (Chongqing S. Rd Sec. 1) OR right at Raohe Night Market archway!",
          zh: "從西門往東步行 8 分鐘（重慶南路一段），或晚上直接去饒河夜市入口吃最經典總店！"
        },
        budget: {
          en: "NT$60–65 (US$2) per bun.",
          zh: "每顆約 NT$60–65（約 2 美元）。"
        },
        tip: {
          en: "Let it cool for 2 minutes and hold it over the paper bag—the steaming peppery pork broth will burst out!",
          zh: "拿在紙袋上方稍微吹涼 2 分鐘再咬，小心滾燙鮮美的胡椒肉汁噴出來！"
        }
      },
      {
        id: "sn-scallion",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Flaky Taiwanese Scallion Pancake (Cong Zhua Bing)",
        nameZh: "酥脆手抓蔥抓餅（永康街天津蔥抓餅／西門街攤）",
        image: "./images/sn-scallion.jpg",
        category: "snack",
        categoryLabel: "Along Route · Yongkang",
        categoryLabelZh: "沿途永康街排隊名攤",
        weather: "semi",
        weatherLabel: "Covered Curbside",
        weatherLabelZh: "遮雨小攤外帶",
        waitShort: "10–15 min",
        waitShortZh: "排隊 10–15 分",
        hours: {
          en: "Sat 08:00–22:00 (Tianjin Scallion Pancake, Yongkang St)",
          zh: "週六 08:00–22:00（永康街天津蔥抓餅）"
        },
        wait: {
          en: "Avg. Sat Wait: 10–15 min (the team griddles dozens non-stop so the line flies!).",
          zh: "週六平均排隊：10–15 分鐘（攤位多人同時現煎，隊伍消化超快！）。"
        },
        mapQuery: "Tianjin Flaky Scallion Pancake Yongkang Street Taipei",
        sentences: [
          {
            en: "Not your ordinary flatbread—vendors vigorously scrunch and fluff the sizzling dough with spatulas until it shatters into dozens of flaky, airy scallion-studded layers.",
            zh: "師傅在鐵板上用雙鏟不斷拍打抓鬆麵皮，煎出層層酥鬆又帶著焦香蔥花的黃金外皮。"
          },
          {
            en: "Get the 'Total Combo' with egg, fresh Thai basil, ham, and melted cheese brushed with sweet-savory soy glaze.",
            zh: "必點「總匯」或「九層塔加蛋加起司」，刷上微甜油膏與辣椒醬簡直人間美味。"
          }
        ],
        transport: {
          en: "Right on Yongkang Street (2 min walk from MRT Dongmen Exit 5) — also easy to spot in Ximen!",
          zh: "就在永康街口（捷運東門站 5 號出口步行 2 分鐘），西門巷弄內也隨處可見。"
        },
        budget: {
          en: "NT$40–65 (US$1.30–2.10).",
          zh: "約 NT$40–65（約 1.3–2.1 美元）。"
        },
        tip: {
          en: "Even if we eat a big lunch nearby, sharing one hot egg-and-basil pancake right off the griddle is pure joy.",
          zh: "就算剛吃飽正餐，兩個人合吃一片剛起鍋的九層塔加蛋蔥抓餅也完全不會太撐！"
        }
      },
      {
        id: "sn-guabao",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Taiwanese Gua Bao ('Pork Belly Burger')",
        nameZh: "米其林必比登刈包（源芳刈包 華西街 — 離西門 1 站）",
        image: "./images/sn-guabao.jpg",
        category: "snack",
        categoryLabel: "1 MRT Stop from Ximen",
        categoryLabelZh: "西門搭藍線 1 站／夜市",
        weather: "indoor",
        weatherLabel: "Covered Arcade / Indoor",
        weatherLabelZh: "華西街有遮棚／室內座",
        waitShort: "10–15 min",
        waitShortZh: "排隊 10–15 分",
        hours: {
          en: "Sat 11:30–20:00 (Yuan Fang Gua Bao, Huaxi St — Covered Arcade!)",
          zh: "週六 11:30–20:00（華西街源芳刈包 — 整條街有遮雨棚！）"
        },
        wait: {
          en: "Avg. Sat Wait: 10–15 min (super fast steamed-bun assembly).",
          zh: "週六平均排隊：10–15 分鐘（現夾現包出餐非常迅速）。"
        },
        mapQuery: "Yuan Fang Guabao Huaxi Street Taipei",
        sentences: [
          {
            en: "Often called the 'Taiwanese hamburger'—a cloud-soft steamed white lotus bun stuffed with melt-in-your-mouth soy-braised pork belly.",
            zh: "外國旅人最愛的「台灣漢堡」：鬆軟白嫩的蒸割包皮，夾進入口即化的秘製滷五花肉。"
          },
          {
            en: "Tangy pickled mustard greens, crunchy sweet roasted peanut powder, and fresh cilantro create an unbeatable sweet-savory-rich harmony.",
            zh: "搭配微酸爽脆酸菜、香甜花生糖粉與香菜，鹹甜肥瘦交織出絕妙層次！"
          }
        ],
        transport: {
          en: "1 MRT Blue Line stop from Ximen to Longshan Temple (5 min Uber ~NT$110) — also at Ningxia/Raohe!",
          zh: "西門搭藍線 1 站到龍山寺站即達（搭 Uber 只要 5 分鐘約 NT$110），夜市也能吃到。"
        },
        budget: {
          en: "NT$65 (US$2.10) each · Pair with their comforting four-herb pork soup (NT$70)!",
          zh: "每個約 NT$65（約 2.1 美元）· 強烈推薦配一碗暖胃四神湯（NT$70）！"
        },
        tip: {
          en: "You can pick 'lean', 'fatty', or 'half-and-half' (bàn féi bàn shòu—the juiciest classic choice!).",
          zh: "肥瘦可以客製化選擇——最推「半肥半瘦」，油香化口又完全不膩！"
        }
      },
      {
        id: "sn-oysteromelet",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Sizzling Taiwanese Oyster Omelet (O-A-Jian)",
        nameZh: "現煎古早味蚵仔煎（西門天天利／寧夏圓環邊）",
        image: "./images/sn-oysteromelet.jpg",
        category: "snack",
        categoryLabel: "Ximending & Ningxia",
        categoryLabelZh: "西門町＆寧夏夜市名店",
        weather: "indoor",
        weatherLabel: "Indoor Seating",
        weatherLabelZh: "室內座位不怕雨",
        waitShort: "15–25 min",
        waitShortZh: "排隊 15–25 分",
        hours: {
          en: "Sat 10:30–22:30 (Tian Tian Li Ximen) · Sat 12:00–00:30 (Yuan Huan Bian, Ningxia)",
          zh: "週六 10:30–22:30（西門天天利）· 週六 12:00–00:30（寧夏圓環邊蚵仔煎）"
        },
        wait: {
          en: "Avg. Sat Wait: 15–25 min at peak dinner (fast turnover; indoor AC seating).",
          zh: "週六平均排隊：晚餐尖峰約 15–25 分鐘（有室內座位且翻桌快）。"
        },
        mapQuery: "Yuan Huan Bian Oyster Omelette Ningxia Night Market Taipei",
        sentences: [
          {
            en: "Plump, sweet coastal Taiwanese oysters pan-seared with egg, crisp leafy greens, and a signature chewy-crispy sweet-potato starch batter.",
            zh: "飽滿鮮甜的台灣鮮蚵與土雞蛋、脆綠青菜在鐵板滋滋作響，煎出外酥內 Q 的地瓜粉漿。"
          },
          {
            en: "Finished with a generous ladle of nostalgic sweet-savory pink tomato-miso sauce—unmistakably Taiwanese comfort food.",
            zh: "淋上一大匙古早味微甜粉紅海山醬，是外國人第一次吃就會記住的台灣經典味道。"
          }
        ],
        transport: {
          en: "4 min walk in Ximending (Tian Tian Li) OR right at Ningxia Night Market!",
          zh: "西門町步行 4 分鐘（天天利），或晚上在寧夏夜市吃米其林入選的圓環邊蚵仔煎！"
        },
        budget: {
          en: "NT$80–90 (US$2.50–2.90).",
          zh: "每份約 NT$80–90（約 2.5–2.9 美元）。"
        },
        tip: {
          en: "Not into oysters? Almost every stall makes an equally crispy shrimp omelet or plain egg-and-veggie omelet!",
          zh: "如果不吃蚵仔，幾乎每家店都可以換成蝦仁煎或純蛋煎，一樣酥香好吃！"
        }
      },
      {
        id: "sn-peanuticecream",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Peanut Brittle Ice Cream Roll",
        nameZh: "古早味花生捲冰淇淋（大稻埕／夜市必吃甜品）",
        image: "./images/sn-peanuticecream.jpg",
        category: "dessert",
        categoryLabel: "Dihua St & Night Markets",
        categoryLabelZh: "迪化街＆各大夜市沿途",
        weather: "semi",
        weatherLabel: "Covered / Grab & Go",
        weatherLabelZh: "騎樓／外帶甜點",
        waitShort: "5–10 min",
        waitShortZh: "排隊 5–10 分",
        hours: {
          en: "Sat 12:30–20:00 (Dihua St / Ximen) · Sat 17:00–23:30 (Ningxia / Raohe)",
          zh: "週六 12:30–20:00（迪化街／西門）· 週六 17:00–23:30（寧夏／饒河夜市）"
        },
        wait: {
          en: "Avg. Sat Wait: 5–10 min (fun to watch them shave the giant peanut-brittle block!).",
          zh: "週六平均排隊：5–10 分鐘（看老闆現場刨大塊花生麥芽糖磚超有趣！）。"
        },
        mapQuery: "Peanut Ice Cream Roll Dihua Street Taipei",
        sentences: [
          {
            en: "A whisper-thin spring-roll crepe piled high with freshly planed shavings of caramelized peanut brittle and two scoops of traditional taro & pineapple ice cream.",
            zh: "薄透Q彈的潤餅皮鋪上滿滿現刨花生麥芽糖粉，再加上兩球古早味芋頭與鳳梨叭噗冰淇淋。"
          },
          {
            en: "Traditionally topped with a sprig of fresh cilantro—which sounds wild to Americans at first, yet somehow tastes magically refreshing!",
            zh: "傳統還會放上一點新鮮香菜提香——聽起來很不可思議，但吃起來居然意外清爽迷人！"
          }
        ],
        transport: {
          en: "Along our Saturday route at Dihua Street, Ningxia, or Raohe Night Market (and weekend Ximen stalls).",
          zh: "週六走訪迪化街、寧夏或饒河夜市沿途隨手可得（西門週末攤位也常出現）。"
        },
        budget: {
          en: "NT$55–65 (US$1.80–2.10).",
          zh: "每捲約 NT$55–65（約 1.8–2.1 美元）。"
        },
        tip: {
          en: "Of course we can skip the cilantro if you prefer—either way it's crunchy, creamy, nutty heaven!",
          zh: "當然如果不愛香菜完全可以請老闆不要加，單純花生酥配冰淇淋就超級好吃！"
        }
      },
      {
        id: "sn-stinkytofu",
        group: "snacks",
        blockLabel: "Taiwanese Street Snacks",
        blockLabelZh: "台灣特色小吃清單",
        name: "Crispy Taiwanese Stinky Tofu (Chou Dou Fu)",
        nameZh: "台式酥炸臭豆腐配泡菜（夜市經典挑戰）",
        image: "./images/sn-stinkytofu.jpg",
        category: "snack",
        categoryLabel: "Night Markets & Wanhua",
        categoryLabelZh: "寧夏／饒河夜市必試",
        weather: "semi",
        weatherLabel: "Night Market Stall",
        weatherLabelZh: "夜市人氣攤位",
        waitShort: "10–15 min",
        waitShortZh: "排隊 10–15 分",
        hours: {
          en: "Sat 17:00–23:30 (Ningxia & Raohe Night Markets / Wanhua stalls)",
          zh: "週六 17:00–23:30（寧夏／饒河夜市與萬華老攤）"
        },
        wait: {
          en: "Avg. Sat Wait: 10–15 min on Saturday night (fried golden and crispy to order).",
          zh: "週六平均排隊：週六晚間約 10–15 分鐘（現炸外酥內嫩）。"
        },
        mapQuery: "Stinky Tofu Raohe Street Night Market Taipei",
        sentences: [
          {
            en: "Taiwan's ultimate foodie badge of honor: fermented tofu deep-fried until puffy and crisp like a savory crouton, poked open and filled with garlic soy sauce.",
            zh: "來台灣最具代表性的吃貨勳章：發酵豆腐炸得金黃蓬鬆酥脆，中間戳洞灌入滿滿蒜蓉醬油。"
          },
          {
            en: "Think of it like a funky French blue cheese—the aroma announces itself from half a block away, yet one crunchy bite with sweet-tangy pickled cabbage tastes shockingly mild and addictive!",
            zh: "就像法國藍紋起司一樣聞起來強烈，但夾著脆甜台式泡菜一口咬下，其實外酥內嫩、完全不恐怖反而超涮嘴！"
          }
        ],
        transport: {
          en: "Easy to grab together at Ningxia or Raohe Night Market (or 10 min walk from Ximen toward Wanhua).",
          zh: "週六晚上逛寧夏或饒河夜市時一起點一份分食最剛好（西門往萬華步行 10 分鐘也有名店）。"
        },
        budget: {
          en: "NT$65–75 (US$2.10–2.40) per plate.",
          zh: "每份約 NT$65–75（約 2.1–2.4 美元）。"
        },
        tip: {
          en: "We can split a single plate so you get the full Taipei rite-of-passage experience with zero commitment!",
          zh: "我們可以合點一份就好，一人吃一兩塊，輕鬆解鎖台北必試體驗零負擔！"
        }
      }
    ],

    guidedBlocks: [
      {
        id: "block-morning",
        time: "MORNING · 09:00 – 12:00",
        title: "Morning: National Palace Museum & Taipei Breakfast",
        titleZh: "上午場（週六／週日皆適合）：故宮看國寶與台式早餐",
        note: [
          {
            en: "Works great whether we hang out Saturday morning or Sunday morning! Arriving near 09:00 at the National Palace Museum lets us breeze past the later crowds.",
            zh: "不管我們約週六早上或週日上午都很適合！早上九點開館就到故宮最舒服，可以避開十點半之後的團客人潮。"
          },
          {
            en: "Plus the museum is 100% indoors, so rain won't slow us down one bit.",
            zh: "而且故宮全室內，就算台北飄雨也完全不受影響。"
          }
        ],
        items: [
          {
            id: "gd-npm",
            group: "guided",
            blockId: "block-morning",
            blockLabel: "Morning (09:00–12:00)",
            blockLabelZh: "上午（09:00–12:00）",
            anchor: true,
            name: "National Palace Museum (Core Highlight)",
            nameZh: "國立故宮博物院（經典必看）",
            image: "./images/gd-npm.jpg",
            category: "sight",
            categoryLabel: "World-Class Museum",
            categoryLabelZh: "世界級博物館",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "5–10 min at 09:00",
            waitShortZh: "9點入場 5–10 分",
            hours: {
              en: "Sat & Sun 09:00–17:00 (Open both weekend days!)",
              zh: "週六、週日 09:00–17:00（週末兩天都全天開放！）"
            },
            wait: {
              en: "Avg. Sat Entry Wait: 5–10 min at 09:00 (increases to 15–25 min after 10:30).",
              zh: "週六平均排隊：09:00 購票入場僅約 5–10 分鐘（10:30 後人潮增至 15–25 分鐘）。"
            },
            mapQuery: "National Palace Museum Taipei",
            sentences: [
              {
                en: "One of the finest museums on Earth, safeguarding nearly 700,000 imperial Chinese artifacts spanning millennia of dynasties.",
                zh: "世界四大博物館之一，典藏近七十萬件橫跨數千年歷代皇室的珍貴藝術文物。"
              },
              {
                en: "We will hit the showstoppers—intricate Qing jade carvings (like the Jadeite Cabbage), the Meat-Shaped Stone, ancient bronze vessels, and microscopic ivory & olive-pit carvings.",
                zh: "我們會精選精華展品——包括翠玉白菜、肉形石、毛公鼎，以及令人嘆為觀止的清代象牙球與橄欖核舟微雕。"
              },
              {
                en: "English audio guides are crisp and fascinating; we can keep it to a punchy 2-hour highlights loop or linger for 2.5–3 hours.",
                zh: "館內英文語音導覽生動好懂，我們可以走精實 2 小時精華路線，或依你的興趣慢逛 2.5–3 小時。"
              }
            ],
            transport: {
              en: "From Ximen: 🚗 Uber ~25 min (~NT$320 / US$10, recommended!) · 🚇 MRT Red Line to Shilin + Bus R30 (~45 min).",
              zh: "從西門出發：🚗 Uber 約 25 分鐘（約 NT$320 / 10 美元，最推！）· 🚇 捷運淡水信義線至士林站轉紅 30 公車（約 45 分鐘）。"
            },
            budget: {
              en: "Admission NT$350 (~US$11) · English audio guide NT$150.",
              zh: "門票 NT$350（約 11 美元）· 英文語音導覽 NT$150。"
            },
            tip: {
              en: "Bring a light layer—the museum AC is kept refreshingly cool, and backpacks can be stowed free in lockers!",
              zh: "館內冷氣偏涼建議帶件薄外套，大背包可免費寄放置物櫃，逛起來超輕鬆！"
            }
          },
          {
            id: "gd-zhishan",
            group: "guided",
            blockId: "block-morning",
            blockLabel: "Sat Morning (09:00–12:00)",
            blockLabelZh: "週六上午（09:00–12:00）",
            name: "Zhishan Garden Add-On (Next to Museum)",
            nameZh: "故宮旁「至善園」古典庭園散步（晴天加碼）",
            image: "./images/gd-zhishan.jpg",
            category: "sight",
            categoryLabel: "Classical Garden",
            categoryLabelZh: "中式古典庭園",
            weather: "sunny",
            weatherLabel: "Best Sunny",
            weatherLabelZh: "晴天限定佳",
            waitShort: "No wait",
            waitShortZh: "免排隊入園",
            hours: {
              en: "Sat 08:30–17:00",
              zh: "週六 08:30–17:00"
            },
            wait: {
              en: "Avg. Sat Wait: None — peaceful stroll right beside the museum.",
              zh: "週六平均排隊：免排隊，就在故宮旁非常清幽好走。"
            },
            mapQuery: "Zhishan Garden National Palace Museum Taipei",
            sentences: [
              {
                en: "Right beside the museum sits this serene Song-dynasty style garden with arched wooden bridges, lotus ponds, and friendly koi fish.",
                zh: "就在故宮主館旁邊，是一座仿宋代風格打造的清幽中式庭園，有拱橋、荷花池與成群錦鯉。"
              },
              {
                en: "It makes a refreshing 20-minute outdoor breather after the galleries—and we simply skip it if Saturday rains.",
                zh: "逛完室內展廳後到這裡散步 20 分鐘非常放鬆；如果週六下雨就直接略過，改逛故宮文創店！"
              }
            ],
            transport: {
              en: "2 min walk right beside the National Palace Museum entrance.",
              zh: "就在故宮大門旁步行 2 分鐘即達。"
            },
            budget: {
              en: "Free with your National Palace Museum ticket · 20 min.",
              zh: "憑當日故宮門票免費入園 · 約 20 分鐘。"
            },
            tip: {
              en: "Rainy-day swap: Spend these 20 minutes browsing the museum's awesome design gift shop instead!",
              zh: "雨天替換：把這 20 分鐘改成逛故宮文創禮品店，有很多設計超棒的文物周邊！"
            }
          },
          {
            id: "gd-breakfast",
            group: "guided",
            blockId: "block-morning",
            blockLabel: "Sat Morning (09:00–12:00)",
            blockLabelZh: "週六上午（09:00–12:00）",
            name: "Early Taipei Breakfast Warm-Up (Dan Bing & Soy Milk)",
            nameZh: "行前台北在地早餐暖身（酥脆蛋餅＆現磨豆漿）",
            image: "./images/gd-breakfast.jpg",
            category: "restaurant",
            categoryLabel: "Taiwanese Breakfast",
            categoryLabelZh: "台式傳統早餐店",
            weather: "indoor",
            weatherLabel: "Rain-Proof Indoor",
            weatherLabelZh: "全室內防雨",
            waitShort: "5 min (local) / 35–50 min (Fuhang)",
            waitShortZh: "在地店 5 分／阜杭 35–50 分",
            hours: {
              en: "Sat 05:30–12:30 (Fuhang Soy Milk) · Sat 06:00–11:30 (Local Ximen shops)",
              zh: "週六 05:30–12:30（阜杭豆漿）· 週六 06:00–11:30（西門在地早餐老店）"
            },
            wait: {
              en: "Avg. Sat Wait: 35–50 min on Sat morning at Fuhang Soy Milk, OR just 0–5 min at a beloved local shop near Ximen!",
              zh: "週六平均排隊：阜杭豆漿週六早上約 35–50 分鐘；改吃西門在地老店則只要 0–5 分鐘！"
            },
            mapQuery: "Fuhang Soy Milk Taipei",
            sentences: [
              {
                en: "If you wake up early on Saturday (around 08:00), we can grab Taiwan's iconic crispy egg crepe (dan bing), flaky sesame flatbread, and warm or iced soy milk.",
                zh: "如果週六早上起得早（約 08:00），去故宮前可以先吃最經典的台式酥皮蛋餅、燒餅油條與香濃豆漿。"
              },
              {
                en: "We can either brave the famous Saturday queue at Fuhang Soy Milk (1 MRT stop from Ximen) or hit a fantastic zero-wait neighborhood breakfast shop!",
                zh: "我們可以挑戰名聞遐邇的阜杭豆漿（西門搭藍線 1 站即達），或選你飯店旁免排隊的在地人氣早餐店！"
              }
            ],
            transport: {
              en: "🚇 MRT Blue Line 1 stop from Ximen to Shandao Temple (Fuhang) · or 3 min walk in Ximen.",
              zh: "🚇 西門搭板南線 1 站到善導寺站（阜杭豆漿）· 或直接在西門周邊步行 3 分鐘。"
            },
            budget: {
              en: "NT$80–150 (US$2.50–5) · 30–45 min.",
              zh: "約 NT$80–150（約 2.5–5 美元）· 約 30–45 分鐘。"
            },
            tip: {
              en: "Want to sleep in a bit? Leave this unchecked and grab a quick coffee before we meet for the museum!",
              zh: "想多睡一點的話這項可以不勾，喝杯咖啡後我們九點直接出發去故宮！"
            }
          }
        ]
      },
      {
        id: "block-lunch",
        time: "LUNCH · 12:15 – 13:45",
        title: "Lunch: Soup Dumplings, Imperial Bites or Temple Street Food",
        titleZh: "午餐候選：名店餐廳＆道地小吃（附週末排隊預估）",
        note: [
          {
            en: "Weekend lunch gets lively around Taipei—I noted realistic wait times below, and if you pick a sit-down spot I'll grab a reservation or check the queue app for us!",
            zh: "週末中午熱門店家比較熱鬧——下面幫你寫好了大概的排隊時間，想吃餐廳的話我先幫我們訂位或盯叫號！"
          }
        ],
        items: [
          {
            id: "gd-dtf",
            group: "guided",
            blockId: "block-lunch",
            blockLabel: "Sat Lunch (12:15–13:45)",
            blockLabelZh: "週六午餐（12:15–13:45）",
            name: "Din Tai Fung (Original Yongkang / Xinsheng Area)",
            nameZh: "鼎泰豐（新生店／信義區）",
            image: "./images/gd-dtf.jpg",
            category: "restaurant",
            categoryLabel: "Iconic Restaurant",
            categoryLabelZh: "世界必吃名店餐廳",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "40–60 min Sat peak",
            waitShortZh: "週六尖峰 40–60 分",
            hours: {
              en: "Sat 10:30–20:30 (continuous all day)",
              zh: "週六 10:30–20:30（下午無午休）"
            },
            wait: {
              en: "Avg. Sat Wait: 40–60 min at 12:30 peak (drops to 20–30 min around 14:00; I'll track live wait times via their app!).",
              zh: "週六平均排隊：12:30 尖峰約 40–60 分鐘（14:00 後降至 20–30 分；我會用 App 即時看叫號，抽完號碼牌剛好去永康街晃一圈！）。"
            },
            mapQuery: "Din Tai Fung Xinsheng Branch Taipei",
            sentences: [
              {
                en: "Even if you have tried Din Tai Fung back in the U.S., eating at the original Taipei flagship neighborhood tastes fresher, livelier, and roughly half the price.",
                zh: "就算你在美國吃過鼎泰豐，在台北發源地吃到的現捏小籠包依然更鮮嫩道地，而且價格親民約一半。"
              },
              {
                en: "Must-orders include 18-fold pork xiaolongbao, truffle soup dumplings, golden shrimp fried rice, spicy wontons, and molten chocolate dumplings for dessert.",
                zh: "必點 18 摺原味小籠包、松露小籠包、排骨蛋炒飯、紅油抄手，最後再用熱騰騰巧克力小籠包收尾。"
              }
            ],
            transport: {
              en: "From Palace Museum: 🚗 Uber ~25 min (~NT$320 / US$10) · 🚇 Bus + Red Line to Dongmen (~45 min).",
              zh: "從故宮出發：🚗 Uber 約 25 分鐘（約 NT$320 / 10 美元）· 🚇 公車轉紅線至東門站（約 45 分鐘）。"
            },
            budget: {
              en: "NT$650–950/person (US$20–30) · 60–75 min.",
              zh: "每人約 NT$650–950（約 20–30 美元）· 用餐約 60–75 分鐘。"
            },
            tip: {
              en: "Smart Saturday move: Grab a ticket right when we arrive, stroll Yongkang Street for tea/souvenirs while waiting, and walk right in when called!",
              zh: "週六聰明玩法：一到先抽號碼牌，等待時間順便逛永康街買茶或吃冰，快到號再優雅入座！"
            }
          },
          {
            id: "gd-silkspalace",
            group: "guided",
            blockId: "block-lunch",
            blockLabel: "Sat Lunch (12:15–13:45)",
            blockLabelZh: "週六午餐（12:15–13:45）",
            name: "Silks Palace at the Museum",
            nameZh: "故宮晶華（零交通雨天首選餐廳）",
            image: "./images/gd-silkspalace.jpg",
            category: "restaurant",
            categoryLabel: "Refined Restaurant",
            categoryLabelZh: "精緻創意中菜餐廳",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內免淋雨",
            waitShort: "0 min w/ booking",
            waitShortZh: "訂位免排／現場 25 分",
            hours: {
              en: "Sat Lunch 11:30–14:30 · Dinner 17:30–21:00",
              zh: "週六午餐 11:30–14:30 · 晚餐 17:30–21:00"
            },
            wait: {
              en: "Avg. Sat Wait: 0 min if I reserve ahead for us (walk-in on Sat lunch is ~20–30 min).",
              zh: "週六平均排隊：我先訂位就 0 分鐘直接入座（週六現場候位約 20–30 分鐘）。"
            },
            mapQuery: "Silks Palace National Palace Museum Taipei",
            sentences: [
              {
                en: "Located right beside the museum galleries, Silks Palace turns the imperial treasures you just saw into delicious, whimsical dishes.",
                zh: "就在故宮展館正旁邊，最大特色是把剛看完的國寶文物變成一道道精緻又有趣的美味佳餚。"
              },
              {
                en: "Think tender braised pork styled after the Meat-Shaped Stone, crisp baby bok choy styled like the Jadeite Cabbage, plus top-notch dim sum and beef noodles.",
                zh: "包含造型維妙維肖的「翠玉白菜」與「肉形石」東坡肉，還有水準極高的港式點心與冠軍牛肉麵。"
              }
            ],
            transport: {
              en: "🚶 2-minute sheltered walk directly from the National Palace Museum!",
              zh: "🚶 從故宮主館走遮雨通道 2 分鐘直達，完全不用搭車！"
            },
            budget: {
              en: "NT$750–1,200/person (US$24–38) · Let me know if you pick this so I book a Saturday table!",
              zh: "每人約 NT$750–1,200（約 24–38 美元）· 如果你勾這家我馬上幫你訂週六位子！"
            },
            tip: {
              en: "Our #1 seamless Rainy-Day Lunch pick—zero commute between the museum and lunch!",
              zh: "這是最無縫的雨天午餐王牌——逛完故宮直接吃，一滴雨都淋不到！"
            }
          },
          {
            id: "gd-yongkangbeef",
            group: "guided",
            blockId: "block-lunch",
            blockLabel: "Sat Lunch (12:15–13:45)",
            blockLabelZh: "週六午餐（12:15–13:45）",
            name: "Yongkang Beef Noodle + Flaky Scallion Pancake",
            nameZh: "永康牛肉麵 ＋ 天津蔥抓餅（名店＋小吃雙享受）",
            image: "./images/gd-yongkangbeef.jpg",
            category: "restaurant",
            categoryLabel: "Local Restaurant + Snack",
            categoryLabelZh: "經典名店＋排隊小吃",
            weather: "indoor",
            weatherLabel: "Mostly Indoor",
            weatherLabelZh: "餐廳室內＋外帶小吃",
            waitShort: "20–35 min",
            waitShortZh: "排隊 20–35 分",
            hours: {
              en: "Sat 11:00–20:50 (continuous all day)",
              zh: "週六 11:00–20:50（下午無休）"
            },
            wait: {
              en: "Avg. Sat Wait: 20–35 min at Saturday lunch peak (10–15 min after 13:30; brisk turnover).",
              zh: "週六平均排隊：週六午餐尖峰約 20–35 分鐘（13:30 後縮短至 10–15 分，翻桌快）。"
            },
            mapQuery: "Yongkang Beef Noodle Taipei",
            sentences: [
              {
                en: "Dive into a steaming bowl of Taipei's most celebrated slow-braised beef & tendon noodle soup (rich Sichuan-style spicy red broth or clear aromatic broth).",
                zh: "品嚐台北最具代表性的慢燉半筋半肉牛肉麵，有濃郁川味紅燒或清甜清燉兩種湯頭可選。"
              },
              {
                en: "Right around the corner, we grab a piping-hot, flaky pan-fried scallion pancake (with egg and basil!) from the iconic Tianjin stall.",
                zh: "吃完走幾步路，順道來一片剛起鍋外酥內軟、加蛋加九層塔的天津蔥抓餅。"
              }
            ],
            transport: {
              en: "From Palace Museum: 🚗 Uber ~25 min (~NT$320 / US$10) · 🚇 MRT Red Line to Dongmen Exit 5.",
              zh: "從故宮出發：🚗 Uber 約 25 分鐘（約 NT$320 / 10 美元）· 🚇 捷運紅線至東門站 5 號出口。"
            },
            budget: {
              en: "NT$350–450/person (US$11–14) · Pairs seamlessly with Yongkang afternoon stroll!",
              zh: "每人約 NT$350–450（約 11–14 美元）· 吃飽剛好接著逛永康街！"
            },
            tip: {
              en: "Try their steamed pork ribs coated in sweet rice powder (fěn zhēng pái gǔ) on the side—it's a hidden local favorite!",
              zh: "小菜跟「粉蒸排骨」是老饕必加點的隱藏招牌！"
            }
          },
          {
            id: "gd-cisheng",
            group: "guided",
            blockId: "block-lunch",
            blockLabel: "Sat Lunch (12:15–13:45)",
            blockLabelZh: "週六午餐（12:15–13:45）",
            name: "Dadaocheng Cisheng Temple Street-Food Courtyard",
            nameZh: "大稻埕慈聖宮廟口老味道小吃街",
            image: "./images/gd-cisheng.jpg",
            category: "snack",
            categoryLabel: "Authentic Street Food",
            categoryLabelZh: "最道地廟口小吃群",
            weather: "sunny",
            weatherLabel: "Best Sunny",
            weatherLabelZh: "晴天超有氣氛",
            waitShort: "10–20 min",
            waitShortZh: "排隊 10–20 分",
            hours: {
              en: "Sat ~09:00–15:30 (stalls close mid-afternoon!)",
              zh: "週六約 09:00–15:30（下午三點半後陸續收攤，午餐吃最剛好！）"
            },
            wait: {
              en: "Avg. Sat Wait: 10–20 min at popular stalls (e.g., pork-rib soup & fried pork); finding a banyan-tree table takes ~5–10 min.",
              zh: "週六平均排隊：熱門原汁排骨湯與紅燒肉約排 10–20 分鐘，榕樹下找桌約 5–10 分鐘。"
            },
            mapQuery: "Dadaocheng Cisheng Temple Food Stalls Taipei",
            sentences: [
              {
                en: "Eat like a third-generation Taipei local at open-air tables under giant banyan trees right in front of an 1866 historic temple.",
                zh: "像三代老台北人一樣，坐在 1866 年古蹟廟宇前的大榕樹下吃辦桌感古早味小吃。"
              },
              {
                en: "We can order a mini feast from multiple family stalls—radish pork-rib soup, braised pork rice, crispy fried pork belly, and savory chicken rolls.",
                zh: "我們可以一次點好幾攤經典老店分著吃——原汁排骨湯、滷肉飯、炸紅燒肉與古早味雞捲。"
              }
            ],
            transport: {
              en: "From Palace Museum: 🚗 Uber ~20 min (~NT$260 / US$8) · 🚇 Red Line to Daqiaotou + 8 min walk.",
              zh: "從故宮出發：🚗 Uber 約 20 分鐘（約 NT$260 / 8 美元）· 🚇 捷運大橋頭站步行 8 分鐘。"
            },
            budget: {
              en: "NT$200–350/person (US$6–11) · Cash stalls (I've got you covered!).",
              zh: "每人約 NT$200–350（約 6–11 美元）· 攤販收現金為主（我先幫你處理就好！）。"
            },
            tip: {
              en: "Rainy-day backup: If Saturday pours, we duck 5 minutes over to indoor Yongle Market for classic rice noodles and oil rice!",
              zh: "雨天備案：如果週六下大雨，我們直接移師 5 分鐘外的「永樂市場」室內吃旗魚米粉與林合發油飯！"
            }
          }
        ]
      },
      {
        id: "block-afternoon",
        time: "AFTERNOON · 14:00 – 17:30",
        title: "Afternoon: Old Streets, Tea & Ice, Creative Parks or Taipei 101",
        titleZh: "下午行程：老街散步、喝茶吃冰、文創園區或台北 101",
        note: [
          {
            en: "Usually 1–2 spots in the afternoon feels super chill without rushing (plus you can always pair this with your old NTU/Gongguan turf above!).",
            zh: "下午排 1–2 個地方邊走邊聊最舒服不趕場（也很歡迎跟上面的台大公館行程搭在一起喔！）。"
          }
        ],
        items: [
          {
            id: "gd-dihua",
            group: "guided",
            blockId: "block-afternoon",
            blockLabel: "Sat Afternoon (14:00–17:30)",
            blockLabelZh: "週六下午（14:00–17:30）",
            name: "Dadaocheng & Dihua Old Street",
            nameZh: "大稻埕與迪化街百年老街",
            image: "./images/gd-dihua.jpg",
            category: "sight",
            categoryLabel: "Historic Walk & Tea",
            categoryLabelZh: "歷史老街與茶香選物",
            weather: "semi",
            weatherLabel: "Covered Arcades",
            weatherLabelZh: "紅磚騎樓可遮雨",
            waitShort: "0–15 min (cafés)",
            waitShortZh: "散步免排／老宅咖啡 15 分",
            hours: {
              en: "Sat ~10:00–19:00 (Tea cafés & boutiques peak 11:00–18:30)",
              zh: "週六約 10:00–19:00（老宅茶館與選物店 11:00–18:30 最齊全）"
            },
            wait: {
              en: "Avg. Sat Wait: Free street walk (no wait); popular heritage cafés avg. 10–15 min wait on Sat afternoon.",
              zh: "週六平均排隊：老街散步免排隊；人氣二樓老宅咖啡廳週六下午約等 10–15 分鐘。"
            },
            mapQuery: "Dihua Street Dadaocheng Taipei",
            sentences: [
              {
                en: "Taipei's oldest merchant quarter blends ornate 1920s red-brick shophouses with aromatic herbal apothecaries, oolong tea merchants, and modern craft studios.",
                zh: "台北最具韻味的老商街，結合 1920 年代巴洛克紅磚街屋、傳統中藥茶行與質感現代工藝選物店。"
              },
              {
                en: "We can duck into a hidden second-floor heritage café, browse hand-woven bamboo crafts, and visit historic Xiahai City God Temple.",
                zh: "我們可以鑽進二樓老宅咖啡茶館喝杯台灣烏龍、逛職人竹編陶器，還能順道參訪靈驗的霞海城隍廟。"
              }
            ],
            transport: {
              en: "🚗 Uber ~10 min from Ximen/Yongkang (~NT$140 / US$4.50) · 🚇 MRT Green Line Beimen Station (1 stop from Ximen!).",
              zh: "🚗 Uber 從西門或永康街約 10 分鐘（約 NT$140 / 4.5 美元）· 🚇 捷運綠線北門站（離西門僅 1 站！）。"
            },
            budget: {
              en: "Free to explore · Tea & treats ~NT$200–350 · 1.5–2 hrs.",
              zh: "免費散步 · 老宅茶飲點心約 NT$200–350 · 約 1.5–2 小時。"
            },
            tip: {
              en: "Because almost the entire street has deep covered arcades (qi lou), Dihua Street is surprisingly pleasant even in light rain!",
              zh: "整條迪化街幾乎都有連貫的復古騎樓，就算下點小雨依然很浪漫好逛！"
            }
          },
          {
            id: "gd-yongkang",
            group: "guided",
            blockId: "block-afternoon",
            blockLabel: "Sat Afternoon (14:00–17:30)",
            blockLabelZh: "週六下午（14:00–17:30）",
            name: "Yongkang Street Tea House & Mango Shaved Ice",
            nameZh: "永康街品茶、文青小店與招牌芒果冰",
            image: "./images/gd-yongkang.jpg",
            category: "dessert",
            categoryLabel: "Tea, Crafts & Sweets",
            categoryLabelZh: "茶藝、小店與台式冰品",
            weather: "indoor",
            weatherLabel: "Rain-Friendly Cafés",
            weatherLabelZh: "室內茶館與冰店為主",
            waitShort: "10–15 min",
            waitShortZh: "排隊 10–15 分",
            hours: {
              en: "Sat 10:30–22:00 (Smoothie House & Tea Shops)",
              zh: "週六 10:30–22:00（思慕昔芒果冰與周邊茶館）"
            },
            wait: {
              en: "Avg. Sat Wait: 10–15 min at Smoothie House shaved ice; 0–10 min at cozy gongfu tea salons.",
              zh: "週六平均排隊：思慕昔芒果冰約排 10–15 分鐘；傳統品茶茶館約 0–10 分鐘。"
            },
            mapQuery: "Yongkang Street Taipei",
            sentences: [
              {
                en: "One of Asia's coolest neighborhood streets—leafy alleys packed with authentic Taiwanese oolong tea houses, stationery boutiques, and cozy dessert shops.",
                zh: "曾入選全球最酷街道之一——綠意盎然的巷弄裡藏著正宗台灣高山茶館、設計文具選物與人氣甜點店。"
              },
              {
                en: "Sit down for a traditional gongfu oolong tea tasting or share a towering bowl of velvety Taiwanese mango snow ice (Smoothie House).",
                zh: "我們可以坐下來體驗一壺道地工夫烏龍茶，或合吃一碗澎湃的台式芒果雪花冰（思慕昔）。"
              }
            ],
            transport: {
              en: "🚇 MRT Red/Orange Line Dongmen Station Exit 5 · 🚗 Uber ~12 min from Ximen (~NT$150 / US$5).",
              zh: "🚇 捷運東門站 5 號出口即達 · 🚗 Uber 從西門約 12 分鐘（約 NT$150 / 5 美元）。"
            },
            budget: {
              en: "NT$200–400/person (US$6–13) · 1–1.5 hrs.",
              zh: "每人約 NT$200–400（約 6–13 美元）· 約 1–1.5 小時。"
            },
            tip: {
              en: "Pairs effortlessly right after lunch at Din Tai Fung or Yongkang Beef Noodle—zero extra transit needed!",
              zh: "如果午餐選鼎泰豐或永康牛肉麵，走路 1 分鐘就能無縫銜接永康街散步！"
            }
          },
          {
            id: "gd-cksmemorial",
            group: "guided",
            blockId: "block-afternoon",
            blockLabel: "Sat Afternoon (14:00–17:30)",
            blockLabelZh: "週六下午（14:00–17:30）",
            name: "Chiang Kai-shek Memorial Hall & Liberty Square",
            nameZh: "中正紀念堂與自由廣場",
            image: "./images/gd-cksmemorial.jpg",
            category: "sight",
            categoryLabel: "Landmark & History",
            categoryLabelZh: "經典地標與歷史展館",
            weather: "semi",
            weatherLabel: "Plaza + Indoor Hall",
            weatherLabelZh: "廣場拍照＋室內展廳",
            waitShort: "No wait",
            waitShortZh: "免排隊參觀",
            hours: {
              en: "Sat 09:00–18:00 (Indoor Hall) · Liberty Square open 24/7",
              zh: "週六 09:00–18:00（室內展廳）· 自由廣場全天開放"
            },
            wait: {
              en: "Avg. Sat Wait: None — spacious open monument and free indoor exhibitions.",
              zh: "週六平均排隊：免排隊，廣場開闊、室內歷史展廳免費自由進出。"
            },
            mapQuery: "Chiang Kai-shek Memorial Hall Taipei",
            sentences: [
              {
                en: "A dramatic expanse of gleaming white marble, cobalt-blue roofs, and twin traditional opera halls framing Liberty Square.",
                zh: "氣勢恢宏的白牆藍瓦建築與兩側傳統宮殿式國家戲劇院、音樂廳，共同圍繞著開闊的自由廣場。"
              },
              {
                en: "Beyond the classic photo op, the free ground-floor museum tells the fascinating story of Taiwan's modern history and journey to democracy.",
                zh: "除了經典建築地標拍照，一樓免費展廳也能深入了解台灣近代歷史與民主發展歷程。"
              }
            ],
            transport: {
              en: "🚇 MRT Green Line direct from Ximen (2 stops, 5 min!) · 🚗 Uber ~8 min (~NT$120 / US$4).",
              zh: "🚇 捷運綠線從西門直達僅 2 站（5 分鐘！）· 🚗 Uber 約 8 分鐘（約 NT$120 / 4 美元）。"
            },
            budget: {
              en: "Free admission · 45–60 min.",
              zh: "免費參觀 · 約 45–60 分鐘。"
            },
            tip: {
              en: "If rain rolls in, we can head straight into the spacious ground-floor museum exhibitions to stay dry.",
              zh: "如果剛好下雨，走進一樓免費歷史展廳即可輕鬆躲雨看展。"
            }
          },
          {
            id: "gd-101",
            group: "guided",
            blockId: "block-afternoon",
            blockLabel: "Sat Afternoon (14:00–17:30)",
            blockLabelZh: "週六下午（14:00–17:30）",
            name: "Taipei 101 Observatory & Xinyi Skywalk District",
            nameZh: "台北 101 觀景台與信義區空中連通道",
            image: "./images/gd-101.jpg",
            category: "sight",
            categoryLabel: "Skyline Icon & Mall",
            categoryLabelZh: "地標高空景觀與現代商圈",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內與遮雨連通道",
            waitShort: "15–30 min Sat elevator",
            waitShortZh: "週六觀景台排 15–30 分",
            hours: {
              en: "Sat 10:00–21:00 (Observatory) · Mall Sat 11:00–22:00",
              zh: "週六 10:00–21:00（觀景台）· 商場週六 11:00–22:00"
            },
            wait: {
              en: "Avg. Sat Wait: 15–30 min for Observatory elevator on Saturday afternoon (0–10 min if we pre-book a timed slot!).",
              zh: "週六平均排隊：週六下午觀景台電梯約排 15–30 分鐘（線上先預約時段票可縮短至 0–10 分鐘！）。"
            },
            mapQuery: "Taipei 101 Observatory",
            sentences: [
              {
                en: "Zip up to the 89th floor in 37 seconds for sweeping 360-degree views of Taipei's basin, lush mountains, and the famous 660-ton golden wind damper.",
                zh: "搭乘超高速電梯 37 秒直達 89 樓，飽覽台北盆地與翠綠群山 360 度全景，還能近距離觀賞壯觀的 660 噸金色阻尼器。"
              },
              {
                en: "Downstairs, covered elevated walkways link Taipei's sleekest department stores, specialty coffee bars, and designer boutiques.",
                zh: "樓下則有連貫的信義區遮雨空中步道，串聯台北最時髦的百貨、精品咖啡與設計品牌。"
              }
            ],
            transport: {
              en: "🚇 MRT Red Line Taipei 101/World Trade Center Exit 4 · 🚗 Uber ~20 min from Ximen (~NT$240 / US$7.50).",
              zh: "🚇 捷運紅線台北 101／世貿站 4 號出口直通 · 🚗 Uber 從西門約 20 分鐘（約 NT$240 / 7.5 美元）。"
            },
            budget: {
              en: "Observatory NT$600 (~US$19); Mall & Skywalks free · 1.5 hrs.",
              zh: "觀景台門票 NT$600（約 19 美元）；商場與空中步道免費 · 約 1.5 小時。"
            },
            tip: {
              en: "Weather check: If Saturday clouds are super low, we skip the paid 89F deck and enjoy the indoor mall + covered skywalks instead!",
              zh: "天氣小提醒：如果週六雲層太厚霧茫茫，就省下觀景台門票，改逛室內商場與信義區遮雨空橋！"
            }
          },
          {
            id: "gd-songyan",
            group: "guided",
            blockId: "block-afternoon",
            blockLabel: "Sat Afternoon (14:00–17:30)",
            blockLabelZh: "週六下午（14:00–17:30）",
            name: "Songshan Cultural Park & Eslite Spectrum (or Huashan 1914)",
            nameZh: "松山文創園區與誠品生活（或華山 1914 文創園區）",
            image: "./images/gd-songyan.jpg",
            category: "sight",
            categoryLabel: "Design, Books & Coffee",
            categoryLabelZh: "文創設計、24H 書店與咖啡",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內雨天首選",
            waitShort: "No wait",
            waitShortZh: "免排隊逛展＆誠品",
            hours: {
              en: "Sat 11:00–22:00 (Eslite Spectrum Mall; 3F Bookstore is Open 24 Hours!)",
              zh: "週六 11:00–22:00（誠品生活商場；三樓書店 24 小時不打烊！）"
            },
            wait: {
              en: "Avg. Sat Wait: None to explore park & Eslite (popular café seats ~10–15 min on Sat afternoon).",
              zh: "週六平均排隊：逛園區與誠品皆免排隊（人氣咖啡廳週六下午候位約 10–15 分鐘）。"
            },
            mapQuery: "Songshan Cultural and Creative Park Eslite Spectrum Taipei",
            sentences: [
              {
                en: "A handsome 1937 tobacco factory complex reborn as Taipei's design playground—buzzing on Saturdays with indie exhibitions, pop-up craft markets, and artisan studios.",
                zh: "由 1937 年日治時期菸廠改建的風格文創聚落，週六充滿獨立設計展、市集與台灣職人品牌。"
              },
              {
                en: "Right next door sits Eslite Spectrum Songyan, home to Taiwan's iconic 24-hour bookstore, vinyl music room, glass-blowing workshops, and serene tea bars.",
                zh: "緊鄰的「誠品生活松菸」擁有台灣招牌的 24 小時書店、黑膠音樂館、吹玻璃工藝坊與質感茶沙龍。"
              }
            ],
            transport: {
              en: "🚇 MRT Blue Line direct from Ximen (5 stops to Sun Yat-sen Memorial Hall, or 3 stops for Huashan 1914) · 🚗 Uber ~15 min.",
              zh: "🚇 捷運板南線從西門直達免轉車（5 站至國父紀念館站；若去華山 1914 僅 3 站）· 🚗 Uber 約 15 分鐘。"
            },
            budget: {
              en: "Free entry to park & Eslite · 1.5–2 hrs.",
              zh: "園區與誠品免費入場 · 約 1.5–2 小時。"
            },
            tip: {
              en: "Hands-down Taipei's single best rainy-afternoon sanctuary—tons of local gifts, great coffee, and zero umbrellas needed inside!",
              zh: "這絕對是台北下雨天下午的最強避風港——滿滿在地設計伴手禮與好喝咖啡，在室內完全不用撐傘！"
            }
          }
        ]
      },
      {
        id: "block-dinner",
        time: "DINNER · 18:00 – 20:45",
        title: "Dinner & Night Market: Street Grazing or Sizzling Local Feast",
        titleZh: "晚餐與夜市：逛夜市吃小吃，或台式熱炒／老牌台菜",
        note: [
          {
            en: "If we're hanging out through Saturday night, pick whatever dinner vibe sounds best—feel free to check an indoor backup too in case it rains!",
            zh: "如果我們週六一路玩到晚上，挑一種你最想吃的晚餐吧——也可以順便多勾一家室內餐廳當雨天備案！"
          }
        ],
        items: [
          {
            id: "gd-ningxia",
            group: "guided",
            blockId: "block-dinner",
            blockLabel: "Sat Dinner (18:00–20:45)",
            blockLabelZh: "週六晚餐（18:00–20:45）",
            name: "Ningxia Night Market (Foodie's Favorite)",
            nameZh: "寧夏夜市（台北美食家最愛）",
            image: "./images/gd-ningxia.jpg",
            category: "snack",
            categoryLabel: "Classic Night Market",
            categoryLabelZh: "必逛美食夜市",
            weather: "sunny",
            weatherLabel: "Open-Air (Best Dry)",
            weatherLabelZh: "露天夜市（晴天佳）",
            waitShort: "10–20 min/stall",
            waitShortZh: "名攤排 10–20 分",
            hours: {
              en: "Sat 17:00–00:00 (Best to arrive ~17:45–18:15!)",
              zh: "週六 17:00–00:00（建議 17:45–18:15 抵達最剛好！）"
            },
            wait: {
              en: "Avg. Sat Wait: 10–20 min at Michelin Bib Gourmand stalls (like Liu Yu Zi taro balls); 5 min at smaller stands.",
              zh: "週六平均排隊：米其林必比登名攤（如劉芋仔蛋黃芋餅）週六晚約排 10–20 分鐘，一般攤位約 5 分鐘。"
            },
            mapQuery: "Ningxia Night Market Taipei",
            sentences: [
              {
                en: "Compact, walkable, and 100% devoted to food—this is the night market Taipei locals actually take their out-of-town friends to.",
                zh: "動線集中、好逛又專注在吃——這裡是台北在地人帶外地朋友體驗夜市的首選。"
              },
              {
                en: "We will graze on Michelin Bib Gourmand fried taro balls (Liu Yu Zi), crispy oyster omelets, smoky squid, papaya milk, and warm peanut mochi shaved ice.",
                zh: "我們可以一路掃街：米其林必比登劉芋仔蛋黃芋餅、圓環邊蚵仔煎、現打木瓜牛奶與熱呼呼燒麻糬冰。"
              }
            ],
            transport: {
              en: "🚗 Uber ~10 min from Ximen (~NT$140 / US$4.50) · 🚇 MRT Red Line Shuanglian / Zhongshan + 8 min walk.",
              zh: "🚗 Uber 從西門約 10 分鐘（約 NT$140 / 4.5 美元）· 🚇 捷運雙連站或中山站步行 8 分鐘。"
            },
            budget: {
              en: "NT$300–500/person (US$10–16) to sample 5–7 stalls · 1.5 hrs.",
              zh: "每人約 NT$300–500（約 10–16 美元）就能狂吃 5–7 攤 · 約 1.5 小時。"
            },
            tip: {
              en: "If Saturday evening pours, we seamlessly pivot straight to an indoor Taiwanese Re-Chao stir-fry dinner!",
              zh: "如果週六傍晚下大雨，我們可以無縫切換去室內台式熱炒店！"
            }
          },
          {
            id: "gd-raohe",
            group: "guided",
            blockId: "block-dinner",
            blockLabel: "Sat Dinner (18:00–20:45)",
            blockLabelZh: "週六晚餐（18:00–20:45）",
            name: "Raohe Street Night Market & Songshan Ciyou Temple",
            nameZh: "饒河街觀光夜市與松山慈祐宮",
            image: "./images/gd-raohe.jpg",
            category: "snack",
            categoryLabel: "Iconic Night Market",
            categoryLabelZh: "經典華麗廟口夜市",
            weather: "sunny",
            weatherLabel: "Open-Air (Best Dry)",
            weatherLabelZh: "露天夜市（晴天佳）",
            waitShort: "10–20 min/stall",
            waitShortZh: "胡椒餅排 15–20 分",
            hours: {
              en: "Sat 17:00–23:30",
              zh: "週六 17:00–23:30"
            },
            wait: {
              en: "Avg. Sat Wait: 15–20 min at the famous entrance Pepper Bun stall; 5–10 min at herbal rib soup & skewers.",
              zh: "週六平均排隊：入口炭烤胡椒餅週六晚約排 15–20 分鐘（出爐很快），藥燉排骨與烤串約 5–10 分鐘。"
            },
            mapQuery: "Raohe Street Night Market Taipei",
            sentences: [
              {
                en: "Enter beneath a dazzling illuminated archway next to the ornate, glowing Songshan Ciyou Temple—one of the most photogenic night scenes in Taipei.",
                zh: "走進金碧輝煌的松山慈祐宮旁大牌樓，整條燈火通明的夜市景象超級震撼好拍。"
              },
              {
                en: "First stop right at the gate: the legendary charcoal-oven Fuzhou Black Pepper Pork Bun, followed by herbal pork rib soup, grilled king oyster mushrooms, and stinky tofu.",
                zh: "入口第一攤必吃炭烤福州世祖胡椒餅，接著一路品嚐藥燉排骨、烤杏鮑菇與酥炸臭豆腐！"
              }
            ],
            transport: {
              en: "🚇 MRT Green Line DIRECT from Songshan Station back to Ximen (~18 min, zero transfers!) · 🚗 Uber ~20 min.",
              zh: "🚇 捷運綠線松山站 5 號出口即達，搭回西門站直達免轉車（約 18 分鐘！）· 🚗 Uber 約 20 分鐘。"
            },
            budget: {
              en: "NT$300–500/person (US$10–16) · 1.5–2 hrs.",
              zh: "每人約 NT$300–500（約 10–16 美元）· 約 1.5–2 小時。"
            },
            tip: {
              en: "Super easy combo if we spend the afternoon at Taipei 101 or Songshan Cultural Park (only 10 min away by Uber!).",
              zh: "如果下午選台北 101 或松菸，搭 Uber 只要 10 分鐘就能順路直奔饒河夜市！"
            }
          },
          {
            id: "gd-rechao",
            group: "guided",
            blockId: "block-dinner",
            blockLabel: "Sat Dinner (18:00–20:45)",
            blockLabelZh: "週六晚餐（18:00–20:45）",
            name: "Classic Taiwanese Re-Chao Stir-Fry Tavern (18-Day Draft Beer!)",
            nameZh: "台式百元熱炒店 ＋ 18 天台灣生啤酒（雨天最強晚餐）",
            image: "./images/gd-rechao.jpg",
            category: "restaurant",
            categoryLabel: "Local Stir-Fry Restaurant",
            categoryLabelZh: "超嗨在地熱炒餐廳",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "0 min w/ booking",
            waitShortZh: "訂位免排／現場 15–30 分",
            hours: {
              en: "Sat 17:00–01:00 (Chang'an E. Rd / Ximen nearby)",
              zh: "週六 17:00–01:00（長安東路熱炒街／市區人氣熱炒）"
            },
            wait: {
              en: "Avg. Sat Wait: 0 min if I book a Saturday table ahead (walk-in on Saturday 19:00 peaks at 15–30 min).",
              zh: "週六平均排隊：我先幫你訂位就免排隊（週六 19:00 現場候位約 15–30 分鐘）。"
            },
            mapQuery: "Chang'an East Road Stir Fry Restaurants Taipei",
            sentences: [
              {
                en: "The ultimate Taipei local night out: bustling, warm, neon-lit stir-fry taverns where sizzling wok dishes arrive in minutes alongside ice-cold 18-Day draft Taiwan Beer.",
                zh: "最道地的台北週末聚餐文化：熱鬧喧騰、鑊氣十足的台式熱炒店，幾分鐘菜就上齊，配上超冰涼的 18 天台灣生啤！"
              },
              {
                en: "We will share iconic plates like three-cup chicken, stir-fried basil clams, pineapple shrimp balls, crispy salted-egg tofu, and smoky dragon-beard greens.",
                zh: "我們可以點滿一桌經典下酒菜：三杯雞、塔香炒海瓜子、鳳梨蝦球、金沙豆腐與蒜炒水蓮。"
              }
            ],
            transport: {
              en: "🚗 Uber ~10 min from Ximen (~NT$140 / US$4.50) · 🚇 MRT Songjiang Nanjing or Shandao Temple.",
              zh: "🚗 Uber 從西門約 10 分鐘（約 NT$140 / 4.5 美元）· 🚇 捷運松江南京站或善導寺站。"
            },
            budget: {
              en: "NT$450–650/person (US$14–20) including beers · 1.5 hrs.",
              zh: "每人約 NT$450–650（約 14–20 美元，含生啤）· 約 1.5 小時。"
            },
            tip: {
              en: "My personal #1 recommendation for Rainy-Day Dinner—pure Taiwanese hospitality, zero rain stress, unforgettable vibe!",
              zh: "這是我私心最推的雨天晚餐備案——百分百台灣熱情氛圍、不怕淋雨、絕對難忘！"
            }
          },
          {
            id: "gd-shinyeh",
            group: "guided",
            blockId: "block-dinner",
            blockLabel: "Sat Dinner (18:00–20:45)",
            blockLabelZh: "週六晚餐（18:00–20:45）",
            name: "Shin Yeh Taiwanese Cuisine (Classic Sit-Down Banquet)",
            nameZh: "欣葉台菜（經典老字號台菜餐廳）",
            image: "./images/gd-shinyeh.jpg",
            category: "restaurant",
            categoryLabel: "Elevated Taiwanese Restaurant",
            categoryLabelZh: "經典優雅台菜餐廳",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "0 min w/ booking",
            waitShortZh: "訂位免排／現場 30–45 分",
            hours: {
              en: "Sat Lunch 11:00–15:00 · Dinner 17:00–21:30",
              zh: "週六午餐 11:00–15:00 · 晚餐 17:00–21:30"
            },
            wait: {
              en: "Avg. Sat Wait: 0 min with advance reservation (Saturday dinner walk-ins wait 30–45 min or book out—let me reserve early!).",
              zh: "週六平均排隊：提前訂位免排隊（週六晚餐現場常需等 30–45 分或客滿，選這家我會提早訂！）。"
            },
            mapQuery: "Shin Yeh Taiwanese Cuisine Founder Restaurant Taipei",
            sentences: [
              {
                en: "If you prefer a calm, polished sit-down dinner after a full day on your feet, Shin Yeh has been Taipei's gold standard for home-style Taiwanese cuisine since 1977.",
                zh: "如果走了一整天想坐下來安靜舒適用餐，1977 年創立的欣葉台菜是台北最具代表性的經典款待餐廳。"
              },
              {
                en: "Signature dishes include fluffy pan-fried preserved-radish omelet (cai pu dan), tender braised pork belly, pan-seared pork liver, and comforting sweet-potato congee.",
                zh: "必吃蓬鬆金黃的菜脯蛋、香嫩煎豬肝、三杯中卷、古早味滷肉與溫潤甘甜的地瓜稀飯。"
              }
            ],
            transport: {
              en: "🚗 Uber ~15 min from Ximen (~NT$190 / US$6) · 🚇 MRT Zhongshan Elementary School or Xinyi.",
              zh: "🚗 Uber 從西門約 15 分鐘（約 NT$190 / 6 美元）· 🚇 捷運中山國小站或信義區分店。"
            },
            budget: {
              en: "NT$850–1,200/person (US$27–38) · Advance Saturday booking recommended.",
              zh: "每人約 NT$850–1,200（約 27–38 美元）· 週六建議提前訂位。"
            },
            tip: {
              en: "They finish every meal with complimentary warm handmade peanut mochi—a lovely classic touch.",
              zh: "餐後常招待手工花生麻糬或杏仁豆腐，充滿老台北的人情味。"
            }
          }
        ]
      },
      {
        id: "block-nightcap",
        time: "LATE NIGHT · 21:00+",
        title: "Optional Late-Night Hang: Drinks, Dessert or Foot Massage",
        titleZh: "晚間加碼續攤：河畔小酌、酒吧、豆花或腳底按摩",
        note: [
          {
            en: "Totally optional depending on jet lag and energy—check anything that sounds fun to wrap up the night!",
            zh: "這段完全看當天體力跟時差隨興決定，有想續攤的就先勾起來！"
          }
        ],
        items: [
          {
            id: "gd-wharf",
            group: "guided",
            blockId: "block-nightcap",
            blockLabel: "Sat Nightcap (21:00+)",
            blockLabelZh: "週六晚間收尾（21:00+）",
            name: "Dadaocheng Wharf Riverside Container Bar",
            nameZh: "大稻埕碼頭貨櫃市集（河畔夜景微醺）",
            image: "./images/gd-wharf.jpg",
            category: "nightlife",
            categoryLabel: "Riverside Drinks",
            categoryLabelZh: "河岸露天微醺",
            weather: "sunny",
            weatherLabel: "Open-Air (Best Dry)",
            weatherLabelZh: "露天河畔（晴天佳）",
            waitShort: "5–10 min",
            waitShortZh: "點酒 5–10 分",
            hours: {
              en: "Sat 12:00–22:00 (Best vibe 17:30–21:30!)",
              zh: "週六 12:00–22:00（傍晚 17:30–21:30 氣氛最棒！）"
            },
            wait: {
              en: "Avg. Sat Wait: 5–10 min at container bar counters (note: closes at 22:00!).",
              zh: "週六平均排隊：各貨櫃吧台點餐約等 5–10 分鐘（留意週六營業至 22:00！）。"
            },
            mapQuery: "Dadaocheng Wharf Container Market Taipei",
            sentences: [
              {
                en: "Grab a cold Taiwanese craft beer or cocktail from colorful shipping-container bars right along the breezy Tamsui River.",
                zh: "在淡水河畔彩色貨櫃市集點杯台灣精釀啤酒或調酒，吹著晚風欣賞河岸燈火。"
              },
              {
                en: "Saturday sunset and early evening are lively and festive, and it's just an easy 10-minute Uber back to your hotel in Ximen.",
                zh: "週六日落到晚間氣氛特別熱鬧 chill，搭 Uber 回西門飯店只要短短 10 分鐘。"
              }
            ],
            transport: {
              en: "🚗 Uber ~10 min back to Ximen (~NT$130 / US$4) · 10 min walk from Dihua Street.",
              zh: "🚗 Uber 回西門約 10 分鐘（約 NT$130 / 4 美元）· 從迪化街步行約 10 分鐘。"
            },
            budget: {
              en: "NT$200–350/drink (US$6–11) · Breezy outdoor seating.",
              zh: "每杯飲品約 NT$200–350（約 6–11 美元）· 戶外座位區。"
            },
            tip: {
              en: "Best on clear evenings—if Saturday rains, we head straight indoors to a craft beer taproom or speakeasy instead!",
              zh: "晴朗夜晚氣氛滿分；若遇下雨直接改去室內精釀啤酒吧或調酒吧！"
            }
          },
          {
            id: "gd-bar",
            group: "guided",
            blockId: "block-nightcap",
            blockLabel: "Sat Nightcap (21:00+)",
            blockLabelZh: "週六晚間收尾（21:00+）",
            name: "Taipei Craft Beer Taproom or Tea-Infused Cocktail Bar",
            nameZh: "台北精釀啤酒吧（臺虎精釀西門）或茶香調酒吧",
            image: "./images/gd-bar.jpg",
            category: "nightlife",
            categoryLabel: "Craft Beer / Speakeasy",
            categoryLabelZh: "精釀啤酒／特色調酒",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "0–15 min",
            waitShortZh: "週六夜 0–15 分（訂位免等）",
            hours: {
              en: "Sat 15:00–00:30 (Driftwood by Taihu Brewing Ximen) · Speakeasies until 02:00",
              zh: "週六 15:00–00:30（臺虎精釀啜飲室西門）· 調酒吧多開至 02:00"
            },
            wait: {
              en: "Avg. Sat Wait: 0–15 min at Taihu Ximen; 0 min at speakeasies if I reserve two Saturday seats!",
              zh: "週六平均排隊：臺虎西門店約 0–15 分鐘；特色調酒吧我先訂位就免排！"
            },
            mapQuery: "Taihu Brewing Driftwood Ximending Taipei",
            sentences: [
              {
                en: "Taipei has quietly become one of Asia's top cocktail and craft-beer capitals—featuring inventive flavors like oolong gin, kumquat IPA, and guava sours.",
                zh: "台北近年是亞洲超強的調酒與精釀啤酒之都——能喝到烏龍茶琴酒、金桔 IPA 或紅心芭樂酸啤等台灣限定風味。"
              },
              {
                en: "Driftwood by Taihu Brewing sits right inside Ximending itself, or we can visit a cozy speakeasy before dropping you back at your hotel.",
                zh: "「臺虎精釀啜飲室西門」就在西門町裡頭，或是我們也能去大安區的秘密調酒吧小酌再送你回飯店。"
              }
            ],
            transport: {
              en: "🚶 Driftwood Ximen: 4 min walk to your hotel · or 🚗 Uber ~15 min from Da'an bars.",
              zh: "🚶 臺虎西門店步行 4 分鐘回飯店 · 或大安區酒吧搭 Uber 回西門約 15 分鐘。"
            },
            budget: {
              en: "NT$250–450/drink (US$8–14) · Relaxed nightcap.",
              zh: "每杯約 NT$250–450（約 8–14 美元）· 輕鬆微醺收尾。"
            },
            tip: {
              en: "Zero pressure to drink alcohol—most Taipei cocktail bars craft incredible oolong & tropical-fruit mocktails too!",
              zh: "不喝酒也完全沒問題，台北厲害的調酒吧都有超好喝的台灣茶與水果無酒精特調！"
            }
          },
          {
            id: "gd-massage",
            group: "guided",
            blockId: "block-nightcap",
            blockLabel: "Sat Nightcap (21:00+)",
            blockLabelZh: "週六晚間收尾（21:00+）",
            name: "Taiwanese Foot Reflexology & Shoulder Massage",
            nameZh: "正宗台式腳底與肩頸按摩（放鬆回血）",
            image: "./images/gd-massage.jpg",
            category: "nightlife",
            categoryLabel: "Traveler Recovery",
            categoryLabelZh: "走累必備紓壓體驗",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "0–15 min",
            waitShortZh: "預約免等／現場 15 分",
            hours: {
              en: "Sat 10:00–02:00 (Late-night parlors right around Ximen!)",
              zh: "週六 10:00–02:00（西門周邊開到凌晨兩點！）"
            },
            wait: {
              en: "Avg. Sat Wait: 0 min if we call 30 min ahead; 10–15 min walk-in on Saturday night.",
              zh: "週六平均排隊：提前半小時打電話預約免排隊，週六晚直接走進去約等 10–15 分鐘。"
            },
            mapQuery: "Foot Massage Ximending Taipei",
            sentences: [
              {
                en: "After 12,000+ Saturday steps across Taipei, sink into a plush recliner for a warm herbal foot soak followed by a rejuvenating 50-minute foot and shoulder massage.",
                zh: "在台北走了一萬多步之後，窩進寬大沙發裡先泡熱呼呼草本足浴，再享受 50 分鐘超舒壓的腳底與肩頸按摩。"
              },
              {
                en: "We have clean, reputable, late-night spots right near Ximen so you can stroll straight back to bed feeling brand new.",
                zh: "西門站周邊就有乾淨又專業、營業到深夜的優質養生館，按完走路幾分鐘回飯店保證一夜好眠。"
              }
            ],
            transport: {
              en: "🚶 3–5 min walk right near MRT Ximen Station.",
              zh: "🚶 捷運西門站周邊步行 3–5 分鐘即達。"
            },
            budget: {
              en: "NT$700–1,000 (~US$22–32) for 50–60 min · No awkward tipping!",
              zh: "50–60 分鐘約 NT$700–1,000（約 22–32 美元）· 台灣免給小費！"
            },
            tip: {
              en: "Pressure is totally customizable—say 'qīng yī diǎn' (lighter!) anytime if the reflexologist gets too enthusiastic!",
              zh: "力道都可以隨時調整，如果師傅按太重，直接笑著說「輕一點」就好！"
            }
          },
          {
            id: "gd-douhua",
            group: "guided",
            blockId: "block-nightcap",
            blockLabel: "Sat Nightcap (21:00+)",
            blockLabelZh: "週六晚間收尾（21:00+）",
            name: "Late-Night Silky Tofu Pudding (Douhua) Dessert",
            nameZh: "古早味台式豆花甜湯（溫潤收尾）",
            image: "./images/gd-douhua.jpg",
            category: "dessert",
            categoryLabel: "Taiwanese Dessert",
            categoryLabelZh: "台式傳統甜品店",
            weather: "indoor",
            weatherLabel: "100% Rain-Proof",
            weatherLabelZh: "100% 室內防雨",
            waitShort: "5–10 min",
            waitShortZh: "排隊 5–10 分",
            hours: {
              en: "Sat 11:30–23:30 (Douhua Zhuang near Ningxia / Ximen sweet shops)",
              zh: "週六 11:30–23:30（寧夏旁豆花莊／西門甜湯老店）"
            },
            wait: {
              en: "Avg. Sat Wait: 5–10 min (super fast counter service, cozy indoor seats).",
              zh: "週六平均排隊：5–10 分鐘（櫃檯點料超快，有室內座位）。"
            },
            mapQuery: "Douhua Zhuang Ningxia Road Taipei",
            sentences: [
              {
                en: "Wrap up Saturday with Taiwan's lightest, coziest dessert: hand-set silky tofu pudding swimming in fragrant brown-sugar syrup (chilled with crushed ice or warm with ginger).",
                zh: "用台灣最清爽療癒的甜點替週六劃下句點：手工綿密豆花淋上香氣濃郁的黑糖水（可選清涼碎冰或暖胃薑汁）。"
              },
              {
                en: "Choose three toppings like chewy handmade taro balls, soft stewed peanuts, red beans, or brown-sugar boba.",
                zh: "自選三種配料：Q 彈手工芋圓、軟綿燉花生、蜜紅豆或黑糖粉圓，甜度剛好不膩口。"
              }
            ],
            transport: {
              en: "Right beside Ningxia Night Market (Douhua Zhuang), Yongkang, or in Ximen.",
              zh: "寧夏夜市旁（豆花莊老店）、永康街或西門町都有超讚的手工豆花店。"
            },
            budget: {
              en: "NT$60–80 (US$2–2.50) · 20 min sweet finish.",
              zh: "約 NT$60–80（約 2–2.5 美元）· 20 分鐘甜蜜收尾。"
            },
            tip: {
              en: "Warm ginger-syrup douhua on a cool or rainy Saturday night is pure comfort in a bowl.",
              zh: "如果週六晚上微涼或下雨，來一碗熱薑汁豆花真的超級暖心！"
            }
          }
        ]
      }
    ]
  },

  presets: {
    ntu: {
      name: "NTU Nostalgia + Taipei Classics",
      nameZh: "台大公館懷舊＋經典路線",
      ids: [
        "ntu-campus",
        "ntu-lanjia",
        "ntu-taiyi",
        "ntu-wenluoting",
        "ntu-treasurehill",
        "xm-fongda",
        "sn-boba",
        "sn-popcorn",
        "gd-npm",
        "gd-rechao"
      ]
    },
    sunny: {
      name: "Classic Sunny Hangout",
      nameZh: "經典晴天散步吃喝",
      ids: [
        "xm-aychung",
        "xm-fongda",
        "xm-redhouse",
        "ntu-campus",
        "ntu-lanjia",
        "sn-popcorn",
        "sn-boba",
        "sn-pepperbun",
        "sn-peanuticecream",
        "gd-npm",
        "gd-zhishan",
        "gd-dtf",
        "gd-dihua",
        "gd-101",
        "gd-ningxia",
        "gd-massage"
      ]
    },
    rainy: {
      name: "100% Rain-Proof Plan",
      nameZh: "100% 全室內雨天備案",
      ids: [
        "xm-tiantianli",
        "xm-fongda",
        "xm-redhouse",
        "xm-wannian",
        "ntu-wenluoting",
        "ntu-taiyi",
        "sn-boba",
        "sn-guabao",
        "sn-oysteromelet",
        "gd-npm",
        "gd-silkspalace",
        "gd-songyan",
        "gd-101",
        "gd-rechao",
        "gd-bar"
      ]
    },
    foodie: {
      name: "All-Out Taiwanese Foodie",
      nameZh: "吃貨爆吃台灣小吃精華版",
      ids: [
        "xm-aychung",
        "xm-tiantianli",
        "xm-laotianlu",
        "ntu-lanjia",
        "ntu-fengcheng",
        "ntu-radishcake",
        "ntu-longtan",
        "sn-popcorn",
        "sn-boba",
        "sn-chickencutlet",
        "sn-scallion",
        "sn-pepperbun",
        "sn-sweetpotato",
        "gd-npm",
        "gd-yongkangbeef",
        "gd-ningxia",
        "gd-douhua"
      ]
    }
  },

  preferenceOptions: {
    pace: [
      { id: "relaxed", en: "Relaxed & Unhurried", zh: "悠閒慢逛不趕場" },
      { id: "balanced", en: "Balanced Classic", zh: "均衡經典節奏" },
      { id: "packed", en: "Pack It All In!", zh: "充實走透透！" }
    ],
    transport: [
      { id: "mix", en: "MRT + Uber Mix (Recommended)", zh: "捷運＋Uber 彈性混搭（推薦）" },
      { id: "mrt", en: "Mostly MRT (Local Experience)", zh: "以捷運為主（體驗在地通勤）" },
      { id: "uber", en: "Mostly Uber (Max Comfort)", zh: "以 Uber 為主（輕鬆省體力）" }
    ],
    rain: [
      { id: "indoor", en: "Switch to Indoor Plan B", zh: "下雨就改全室內備案" },
      { id: "umbrella", en: "Grab Umbrellas & Still Explore!", zh: "撐傘照樣逛夜市也 OK！" }
    ],
    dietary: [
      { id: "none", en: "No Restrictions — I Eat Everything!", zh: "完全不忌口，什麼都想試！" },
      { id: "adventurous", en: "Adventurous (Intestines / Stinky Tofu OK)", zh: "勇於挑戰（大腸／臭豆腐都敢吃）" },
      { id: "mild", en: "Mild Spice Only", zh: "微辣或不辣為主" },
      { id: "no-cilantro", en: "No Cilantro", zh: "不要香菜" },
      { id: "no-pork", en: "No Pork", zh: "不吃豬肉" },
      { id: "no-seafood", en: "No Shellfish / Seafood", zh: "不吃海鮮／貝類" },
      { id: "veg", en: "Vegetarian-Friendly", zh: "偏蔬食／素食友善" }
    ]
  }
};
