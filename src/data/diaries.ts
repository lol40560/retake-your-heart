import type { DiaryId, GameFlags } from '../types/game';

export interface DiaryEntryContent {
  id: DiaryId;
  theme: 'parchment' | 'dark_leather';
  stampText: string;
  bookTitle: string;
  dateLabel: string;
  weatherLabel: string;
  paragraphs: string[];
  closing: string;
  xuechiDelta: number;
  stickerNote?: string;
}

export function buildDiaryEntry(id: DiaryId, flags: GameFlags): DiaryEntryContent {
  switch (id) {
    case 'diary_ch1': {
      const obey = flags.ch1_noodleChoice !== 'rebel';
      return {
        id,
        theme: 'parchment',
        stampText: '極機密',
        bookTitle: '介石日記',
        dateLabel: '十月十日',
        weatherLabel: '晴',
        paragraphs: obey
          ? [
              '今日約新任書記共進午膳，欲考其儀態。余苦心手諭數道，指示其食麵之法，孰料此子愚鈍異常，竟將湯汁潑及余之披風。余大怒斥之，實為恨鐵不成鋼。',
              '然歸途細思，此子雖笨手笨腳，卻對余之言聽計從，毫無怨言，雙眼瞪大專注讀諭之模樣……倒也有幾分憨厚可愛。披風既已送洗，明日且放其一馬罷。',
            ]
          : [
              '奇恥大辱！今日新任書記竟敢無視余之連環手諭，公然抗命！更甚者，彼竟擅將碗中最大塊牛肉夾予余，還言余嘴角沾有辣油！',
              '堂堂學生會長，豈容下屬如此戲弄？余當場怒斥其滾蛋，以正視聽。',
              '……然牛肉甚嫩。且其為余夾肉時眉眼彎彎，溫柔異常，害余心頭小鹿亂撞，幾欲失態，只得倉皇撤退。此等妖孽，決不可留……決不可放過也！',
            ],
        closing: obey ? '雪恥。' : '雪恥。雪恥。雪恥。',
        xuechiDelta: obey ? 1 : 3,
        stickerNote: obey ? '披風送洗中・小金魚貼紙' : '用力到快劃破紙背！',
      };
    }

    case 'diary_ch2': {
      const protectedJieshi = flags.ch2_xianChoice !== 'sign_xueliang';
      return {
        id,
        theme: 'parchment',
        stampText: '極機密',
        bookTitle: '介石日記',
        dateLabel: '十二月十二日',
        weatherLabel: '大雪',
        paragraphs: [
          '奇恥大辱！余一生戎馬，竟遭張學良這小丫頭片子鎖於華清池中，還敢當眾呼余為『牢蔣』，迫不得已翻窗轉進至後山假山，更遺落右腳兔耳棉拖一隻，實乃平生未有之窘迫！',
          '幸得美齡及時空降調停，否則余之顏面何存？',
          protectedJieshi
            ? '……唯今晨天寒地凍之際，侍從書記並未嘲笑余之睡衣模樣，反將溫熱外套相贈，更親手替余穿上拖鞋。此等忠心……勉強算他通過華清池之考驗。'
            : '……唯侍從書記竟敢當面簽下那小丫頭之荒唐約會書，氣煞余也！然彼要求其速備薑湯予余暖身之舉，倒也還算有幾分良心……',
          '哼。張學良既自願隨行返校負荊請罪，余便罰她去陽明山別館好好反省！至於那書記……回校後，定要讓他加倍領教余之手諭威嚴！',
        ],
        closing: '雪恥。雪恥。今日份的雪恥加倍。',
        xuechiDelta: 2,
        stickerNote: '右腳兔耳拖鞋遺失紀念',
      };
    }

    case 'diary_ch3': {
      const splitJieshi = flags.ch3_cakeChoice !== 'poem_runzhi';
      return {
        id,
        theme: 'parchment',
        stampText: '極機密',
        bookTitle: '介石日記',
        dateLabel: '十月十日（雙十特別篇）',
        weatherLabel: '陰雨',
        paragraphs: [
          '奇哉怪哉！余連發三函，本料毛潤之這隻老狐狸必不敢親赴重慶閣，孰料彼竟單刀赴會，席間更以歪詞暗諷余『略輸文采』，還公然稱余精心擬定之手諭為『紙老虎』！實乃平生大敵，陰險狡詐，不可小覷！外加史迪威那洋人竟敢喚余為『花生米』與『常凱申』，今日真是諸事不順！',
          '幸得美齡早有準備，助余穩住陣腳，否則險些失態破口大罵。',
          splitJieshi
            ? '……唯今日席間，彼竟妄圖以紅燒肉與甜言蜜語拐騙余之侍從書記，居心叵測！所幸書記機靈過人，不僅巧分蛋糕化解僵局，更將最甜之糖漬栗子獨獻予余！栗子甚甜，余心甚慰，總算在毛氏面前扳回一城！'
            : '……更可恨者，那書記竟真被狐狸精迷了心竅，不僅和詩相贈，還把整塊蛋糕拱手讓人！氣得余手抖捏斷鋼筆！明日定要命雨農嚴密監控，絕不准彼踏入延安農校半步！',
          '哼。協定雖簽，然此戰方始。來日方長，余定要讓毛潤之瞧瞧，究竟誰才配得上那句『風流人物』！',
        ],
        closing: '雪恥。今日之恥，與毛氏、史迪威共記之。',
        xuechiDelta: 1,
        stickerNote: '附註：花生米三個字已塗黑',
      };
    }

    case 'diary_ch4_yunong': {
      const drank = flags.ch4_teaChoice === 'drink_care';
      return {
        id,
        theme: 'dark_leather',
        stampText: '暗部封存',
        bookTitle: '雨農監控日誌・編號 0417',
        dateLabel: '十月十二日',
        weatherLabel: '地下室・微濕',
        paragraphs: [
          '【檔案對象】：黃埔學生會侍從室・新任書記',
          '今日午休例行約談侍從書記。',
          drank
            ? '彼竟一口飲盡卑職所泡特製濃紅茶，不但面不改色，更關心卑職睡眠不足，實屬異類。心跳異常加速三秒，極危險，需列入長期貼身觀察名單。'
            : '彼雖試圖逃跑，然隨後與會長在後山溪畔相處甚歡，會長久違地摘下大盤帽露出笑容。',
          '附註：已將後山溪谷高畫質偷拍照洗出三份。一份存檔，一份悄悄塞進會長辦公桌抽屜，最後一份……卑職自行妥善保管。',
        ],
        closing: '紀錄完畢。底片已鎖入暗部三號保險櫃。',
        xuechiDelta: 0,
        stickerNote: '茶葉配方：雙倍洋甘菊紅茶',
      };
    }

    case 'diary_ch4_jieshi': {
      const watched = flags.ch4_fishChoice !== 'biology_roast';
      return {
        id,
        theme: 'parchment',
        stampText: '極機密',
        bookTitle: '介石日記',
        dateLabel: '十月十二日',
        weatherLabel: '晴轉微風',
        paragraphs: [
          '午間驚聞雨農竟擅自將余之侍從書記請至暗部喝特製紅茶，余大怒，親赴地下室提人！雨農忠心可嘉，然過猶不及，日後須嚴格規範暗部權限，免得把余好不容易調教順手之書記嚇跑。',
          '午後因心緒煩雜，破例攜書記至後山溪谷散心，並觀賞小魚逆流而上之奇景。',
          watched
            ? '孰料彼竟如此深明大義，不僅全程目不轉睛與余同觀，更言願作余之礁石，替余分擔逆流之苦！余一時心軟，竟險些將頭靠於其肩上……實乃大失體統！然午後陽光甚暖，其肩頭似乎……亦頗為可靠。'
            : '孰料此子煞風景至極，竟在余滿腔熱血之際大談生物課本之趨流性！氣煞余也！余當即潑水懲之，二人於溪畔追逐濕透衣衫，雖成何體統，然余已許久未曾如此開懷大笑矣。',
          '……哼。無論如何，今日之事絕不可載入公開校史！至於下週之「雙十合辦校慶」與中庭那尊越發詭異之銅像……總覺得一場大風暴即將來臨。',
        ],
        closing: '雪恥。……今日份的雪恥，字跡好像寫得太溫柔了些，重寫！雪恥！！',
        xuechiDelta: 2,
        stickerNote: '角落貼著三張小魚貼紙',
      };
    }

    case 'diary_final_jieshi':
    default: {
      return {
        id: 'diary_final_jieshi',
        theme: 'parchment',
        stampText: '永久典藏',
        bookTitle: '介石日記・最終頁',
        dateLabel: '三個月後的午後',
        weatherLabel: '晴空萬里',
        paragraphs: [
          '今日與書記共食紅燒牛肉麵，麵甚Q，肉甚嫩，其人甚笨，然甚合余意。',
          '委員長最新一道手諭：以後余的日記，每天都要留一半空白，讓你一起寫完！不准抗命！',
        ],
        closing: '（已劃掉「雪恥。」）今日無恥可雪，唯心甚悅。',
        xuechiDelta: 0,
        stickerNote: '兩人並排的牛肉麵印記',
      };
    }
  }
}
