export interface HistoryTip {
  id: string;
  term: string;
  keywords: string[];
  eraNote: string;
  jokeNote: string;
}

export interface TipMatch {
  start: number;
  end: number;
  tipId: string;
}

export const HISTORY_TIPS: HistoryTip[] = [
  {
    id: 'whampoa_academy',
    term: '黃埔軍校',
    keywords: ['黃埔綜合學園', '黃埔學園', '黃埔'],
    eraNote: '全稱陸軍軍官學校，1924 年由孫中山創辦於廣州黃埔，首任校長為蔣中正。',
    jokeNote: '在本作中被魔改成充滿軍事化社團與傲嬌會長的戀愛學園。',
  },
  {
    id: 'attendant_office',
    term: '委員長侍從室',
    keywords: ['學生會侍從室', '侍從室'],
    eraNote: '國民政府時期直屬蔣中正的機要幕僚機構，掌管情報、人事與密電呈遞。',
    jokeNote: '你入學第一天就因為字跡工整被抓進這個全校最操勞的貼身助理辦公室。',
  },
  {
    id: 'handwritten_orders',
    term: '越級微操與手諭',
    keywords: ['越級微操', '微操', '手諭'],
    eraNote: '蔣中正以親筆下達手諭、甚至越過將領直接電話指揮前線部隊聞名。',
    jokeNote: '到了學園版連你吃牛肉麵要撈幾根麵、吹幾秒氣都要連發編號手諭干涉。',
  },
  {
    id: 'niang_xi_pi',
    term: '娘希匹',
    keywords: ['娘希匹'],
    eraNote: '浙江奉化一帶的傳統粗口方言，常在影視與史料回憶中被用來刻畫蔣中正發怒時的口頭禪。',
    jokeNote: '介石醬每次被你氣到破防、羞惱拍桌時就會脫口而出的傲嬌限定詞。',
  },
  {
    id: 'diary_xuechi',
    term: '日記寫「雪恥」',
    keywords: ['雪恥'],
    eraNote: '蔣中正數十年堅持寫日記，每遇挫折或國恥常在篇尾連寫「雪恥」二字自我勉勵。',
    jokeNote: '本劇變成她嘴巴罵完你、深夜卻在極機密日記裡臉紅寫下滿滿雪恥的反差萌紀錄。',
  },
  {
    id: 'advantage_is_mine',
    term: '優勢在我',
    keywords: ['優勢在我'],
    eraNote: '源自網路迷因對國共內戰期間樂觀戰報與影視劇經典台詞「優勢在我」的戲謔二創。',
    jokeNote: '只要好感度崩盤，介石醬就會啟動戀愛腦號外濾鏡，把所有吐槽自動翻譯成告白。',
  },
  {
    id: 'map_expansion',
    term: '地圖開疆',
    keywords: ['地圖開疆'],
    eraNote: '台灣社群常見歷史諷刺梗，指現實戰局吃緊或失去控制區，卻只在紙面地圖上標註廣大版圖。',
    jokeNote: '連校園戀愛 Bad End 都能用紅藍鉛筆把全校操場圈進戰情圖裡宣告大獲全勝。',
  },
  {
    id: 'strategic_retreat',
    term: '戰略轉進',
    keywords: ['戰略轉進'],
    eraNote: '軍事宣傳中對「撤退」的委婉說法，常被用來把退守台灣或敗退包裝成主動調整部署。',
    jokeNote: '本作的「回溯上一句」與 Bad End 讀檔功能全被正經八百地稱為戰略轉進。',
  },
  {
    id: 'huaqing_xian',
    term: '華清池與五間廳（西安事變）',
    keywords: ['華清池', '五間廳', '兵諫'],
    eraNote: '1936 年 12 月張學良與楊虎城在西安發動兵諫，蔣中正清晨從五間廳驚醒避入後山假山。',
    jokeNote: '在本劇中變成少帥把全棟溫泉會館鎖門、上演「物理軟禁式談心」的修羅場。',
  },
  {
    id: 'eight_demands',
    term: '八項主張',
    keywords: ['八項約會主張', '八項約會'],
    eraNote: '西安事變中張學良、楊虎城向蔣中正提出的八項抗日救國政治主張。',
    jokeNote: '少帥版本直接改造成要求陪她去東北滑雪、不准獨占會長的約會協議書。',
  },
  {
    id: 'yangmingshan_custody',
    term: '陽明山幽禁五十年',
    keywords: ['陽明山別館', '陽明山', '物理軟禁', '軟禁', '五十年'],
    eraNote: '西安事變後張學良被蔣中正長期軟禁長達半世紀，晚年曾居於台北陽明山北投一帶。',
    jokeNote: '結果你在第二章也差點被反過來鎖著下圍棋寫檢討書、關上整整五十年。',
  },
  {
    id: 'us_aid_flying_tigers',
    term: '美援與飛虎隊',
    keywords: ['美援', '飛虎隊', '飛虎'],
    eraNote: '抗戰與戰後中華民國仰賴美國軍事經濟援助，美籍志願大隊「飛虎隊」亦由美齡協助推動。',
    jokeNote: '美齡學姊的專屬外掛氣場——只要她出場，經費、專機與高級茶點通通無限供應。',
  },
  {
    id: 'stilwell_peanut',
    term: '史迪威、Peanut 與常凱申',
    keywords: ['史迪威', 'Peanut', '花生米', '常凱申'],
    eraNote: '美國將軍史迪威私下稱蔣中正為 Peanut（花生米），「常凱申」則是學術界誤譯蔣氏英文名留下的網路名梗。',
    jokeNote: '被寫進介石醬雙十日記裡塗黑的禁忌詞，唸出來會瞬間觸發會長血壓警報。',
  },
  {
    id: 'chongqing_talks',
    term: '重慶談判與雙十協定',
    keywords: ['重慶閣', '雙十協定', '雙十校慶協定'],
    eraNote: '1945 年毛澤東親赴重慶與蔣中正談判，於 10 月 10 日簽署《政府與中共代表會談紀要》（雙十協定）。',
    jokeNote: '兩位校長級人物在雨夜咖啡廳裡優雅互嗆，順便簽下決定校慶擺攤的停戰協定。',
  },
  {
    id: 'paper_tiger',
    term: '紙老虎',
    keywords: ['紙老虎'],
    eraNote: '毛澤東 1946 年著名比喻，指看似強大可怕的對手實則外強中乾，後成經典政治語彙。',
    jokeNote: '被毛潤之拿來當面調侃介石醬那疊五公分厚的微操規範書，殺傷力滿點。',
  },
  {
    id: 'qinyuanchun_snow',
    term: '《沁園春・雪》略輸文采',
    keywords: ['略輸文采', '風流人物'],
    eraNote: '毛澤東在重慶期間公開《沁園春・雪》，詞中「略輸文采」「數風流人物，還看今朝」引發巨大轟動。',
    jokeNote: '潤之邊幫你夾方糖邊吟詩撩人，順便精準戳中會長大人的文學勝負欲。',
  },
  {
    id: 'braised_pork',
    term: '毛氏紅燒肉',
    keywords: ['毛氏紅燒肉', '紅燒肉'],
    eraNote: '毛澤東最喜愛的湖南家常名菜，以冰糖炒色、肥而不膩著稱。',
    jokeNote: '校慶園遊會上毛潤之拿來挖角貼身書記、對決介石醬牛肉麵的終極美食兵器。',
  },
  {
    id: 'guerrilla_tactics',
    term: '游擊戰十六字訣',
    keywords: ['敵進我退', '游擊戰'],
    eraNote: '「敵進我退，敵駐我擾，敵疲我打，敵退我追」為早期紅軍游擊戰術的核心口訣。',
    jokeNote: '連毛潤之的戀愛結局告白都能把游擊戰口訣拿來改寫成心動情話。',
  },
  {
    id: 'transport_captain',
    term: '運輸大隊長',
    keywords: ['運輸大隊長'],
    eraNote: '國共內戰時中共陣營對國軍的調侃稱號，諷刺大批美式裝備在戰役中被繳獲轉用。',
    jokeNote: '校慶搬運音響時介石醬手諭寫錯地址，直接免費贊助了對手全套頂級舞台燈光。',
  },
  {
    id: 'dai_li_juntong',
    term: '軍統局與戴笠（字雨農）',
    keywords: ['風紀暗部', '戴笠', '匪諜'],
    eraNote: '戴笠（字雨農）為軍統局核心領導人，擅長情報蒐集與特務監控，被視為蔣中正最倚重的心腹。',
    jokeNote: '學園版化身黑手套偷拍狂魔，對你動輒啟動「匪諜嫌疑度」監視錶。',
  },
  {
    id: 'drink_tea',
    term: '請喝茶',
    keywords: ['特製紅茶', '喝茶審訊', '請喝茶', '喝茶'],
    eraNote: '華語語境中對情報／治安單位「約談問話」的委婉代稱，亦混搭日本網路「昏睡紅茶」迷因。',
    jokeNote: '雨農笑咪咪端出的茶到底能不能喝，成為第四章最讓人背後發涼的生死選項。',
  },
  {
    id: 'upstream_fish',
    term: '課本裡的「看小魚逆流而上」',
    keywords: ['逆流而上', '看小魚', '小魚'],
    eraNote: '早期台灣國小國語課文曾記載蔣公幼時看小魚逆流而上、因而立下奮發向上志向的勵志故事。',
    jokeNote: '第四章強制開啟 30 秒看魚小遊戲，還附上「忍不住吐槽生物課本趨流性」的叛逆選項。',
  },
  {
    id: 'statue_switch_legs',
    term: '校園傳說：銅像半夜換腳',
    keywords: ['銅像換腳', '換腳', '銅像'],
    eraNote: '台灣許多中小學與大學流傳的共同都市傳說：校園裡的蔣公銅像會在午夜悄悄換腳站立。',
    jokeNote: '到了第五章校慶午夜，這尊都市傳說銅像居然成為全劇最鬧的最終壓軸危機。',
  },
  {
    id: 'yanan_base',
    term: '延安根據地',
    keywords: ['延安農校', '延安'],
    eraNote: '抗戰至戰後初期中共中央與紅軍的主要根據地，位於陝北黃土高原。',
    jokeNote: '被改造成黃埔綜合學園隔壁的頭號競爭姊妹校，專門搶學生、搶經費還搶書記。',
  },
];

export const TIPS_MAP: Record<string, HistoryTip> = HISTORY_TIPS.reduce(
  (acc, tip) => {
    acc[tip.id] = tip;
    return acc;
  },
  {} as Record<string, HistoryTip>
);

interface KeywordEntry {
  keyword: string;
  tipId: string;
}

const SORTED_KEYWORDS: KeywordEntry[] = HISTORY_TIPS.flatMap((tip) =>
  tip.keywords.map((keyword) => ({ keyword, tipId: tip.id }))
).sort((a, b) => b.keyword.length - a.keyword.length);

/**
 * Find non-overlapping keyword matches in text (longest keyword wins first).
 */
export function findTipMatches(text: string): TipMatch[] {
  if (!text) return [];
  const matches: TipMatch[] = [];
  const occupied = new Uint8Array(text.length);

  for (const entry of SORTED_KEYWORDS) {
    let from = 0;
    while (from < text.length) {
      const idx = text.indexOf(entry.keyword, from);
      if (idx === -1) break;
      const end = idx + entry.keyword.length;
      let overlaps = false;
      for (let i = idx; i < end; i++) {
        if (occupied[i]) {
          overlaps = true;
          break;
        }
      }
      if (!overlaps) {
        for (let i = idx; i < end; i++) occupied[i] = 1;
        matches.push({ start: idx, end, tipId: entry.tipId });
      }
      from = idx + entry.keyword.length;
    }
  }

  matches.sort((a, b) => a.start - b.start);
  return matches;
}

export function extractTipIdsFromText(text: string): string[] {
  if (!text) return [];
  const ids = new Set<string>();
  for (const m of findTipMatches(text)) {
    ids.add(m.tipId);
  }
  return Array.from(ids);
}
