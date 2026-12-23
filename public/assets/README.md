# 正式美術素材放置說明（Drop-in Ready）

本專案採用「**零改碼熱替換（Drop-in Ready）**」架構。  
目前資料夾為空白狀態，遊戲會自動以協調的 CSS 佔位卡／剪影框渲染，**不顯示破圖圖示、不產生 Console JS 報錯**。

只要將正式 `.png` 圖檔依照下列**精確路徑與檔名**放入對應資料夾，重新整理頁面即可立即生效，無須修改任何程式碼。

- **背景（Backgrounds）**：建議 16:9 橫幅（如 `1920x1080`），容器套用 `object-cover`
- **角色立繪（Sprites）**：建議透明去背 PNG（如 `1024x1536`），容器套用 `object-contain object-bottom`（人物貼齊底部、不裁頭）
- **專屬 CG（CGs）**：建議 16:9 橫幅（如 `1920x1080`），容器套用 `object-cover`

---

## 一、背景（共 16 張）

| 預期路徑 | 場景名稱 | 氛圍與建議畫面 | 建議尺寸 |
| --- | --- | --- | --- |
| `public/assets/bg/bg_noodle_shop.png` | 復興牛肉麵 | 校門口包廂（暖色日間） | 1920x1080 |
| `public/assets/bg/bg_office_night.png` | 深夜學生會長室 | 月光深藍、紅木辦公桌與日記 | 1920x1080 |
| `public/assets/bg/bg_huaqing_banquet.png` | 華清池五間廳 | 豪華宴會廳（微雪和風） | 1920x1080 |
| `public/assets/bg/bg_huaqing_rockery.png` | 溫泉後院積雪假山 | 清晨冷色、雪地假山 | 1920x1080 |
| `public/assets/bg/bg_diplomat_room.png` | 外交部長室 | 法式沙龍、咖啡壺與馬卡龍 | 1920x1080 |
| `public/assets/bg/bg_chongqing_cafe.png` | 重慶閣咖啡廳 | 老字號洋風咖啡廳（陰雨暖黃） | 1920x1080 |
| `public/assets/bg/bg_tea_room.png` | 風紀暗部約談室 | 地下一樓、搖晃吊燈與茶具 | 1920x1080 |
| `public/assets/bg/bg_mountain_stream.png` | 後山林間溪谷 | 午後陽光、清澈溪水與青石 | 1920x1080 |
| `public/assets/bg/bg_courtyard_dusk.png` | 黃昏中庭廣場 | 夕陽長影與歷代校長銅像 | 1920x1080 |
| `public/assets/bg/bg_festival_day.png` | 雙十校慶主大道 | 熱鬧彩旗與紅燈籠交錯 | 1920x1080 |
| `public/assets/bg/bg_courtyard_midnight.png` | 午夜中庭廣場 | 月光／煙火與校長銅像 | 1920x1080 |
| `public/assets/bg/bg_ending_office.png` | 結局・午後會長室 | 陽光白紗窗簾與牛肉麵 | 1920x1080 |
| `public/assets/bg/bg_ending_yangmingshan.png` | 結局・陽明山別館 | 秋楓溫泉露台與圍棋 | 1920x1080 |
| `public/assets/bg/bg_ending_pavilion.png` | 結局・延安後山涼亭 | 紅楓古風涼亭與紅燒肉 | 1920x1080 |
| `public/assets/bg/bg_ending_rooftop.png` | 結局・學園頂樓天台 | 晴朗午後陽光與茶杯 | 1920x1080 |
| `public/assets/bg/bg_ending_plane.png` | 結局・私人專機頭等艙 | 萬尺高空金色雲海 | 1920x1080 |

---

## 二、角色立繪（全員娘化版，共 17 張）

### 介石醬（`jieshi`）
| 預期路徑 | 表情／服裝 | 建議尺寸 |
| --- | --- | --- |
| `public/assets/sprites/jieshi/uniform_stern.png` | 制服・抱胸冷峻 | 1024x1536（透明 PNG） |
| `public/assets/sprites/jieshi/uniform_intense.png` | 制服・眼神熾熱／微操發令 | 1024x1536（透明 PNG） |
| `public/assets/sprites/jieshi/uniform_angry.png` | 制服・炸毛怒吼／呆毛豎起 | 1024x1536（透明 PNG） |
| `public/assets/sprites/jieshi/uniform_blush.png` | 制服・爆紅傲嬌／害羞別眼 | 1024x1536（透明 PNG） |
| `public/assets/sprites/jieshi/pajama_panic.png` | 條紋睡衣＋睡帽・驚慌握直尺 | 1024x1536（透明 PNG） |
| `public/assets/sprites/jieshi/yukata_cap.png` | 白底藍紋浴衣＋大盤帽 | 1024x1536（透明 PNG） |
| `public/assets/sprites/jieshi/no_cap_soft.png` | 無帽差分・溫柔淺笑 | 1024x1536（透明 PNG） |

### 少帥學良（`xueliang`）
| 預期路徑 | 表情／服裝 | 建議尺寸 |
| --- | --- | --- |
| `public/assets/sprites/xueliang/yukata_smirk.png` | 墨綠浴衣・玩味壞笑 | 1024x1536（透明 PNG） |
| `public/assets/sprites/xueliang/coat_yandere.png` | 東北虎大衣・病嬌微笑 | 1024x1536（透明 PNG） |
| `public/assets/sprites/xueliang/suit_confident.png` | 墨綠西裝・自信桀驁 | 1024x1536（透明 PNG） |

### 美齡學姊（`meiling`）
| 預期路徑 | 表情／服裝 | 建議尺寸 |
| --- | --- | --- |
| `public/assets/sprites/meiling/trench_cool.png` | 駝色風衣＋墨鏡・帥氣登場 | 1024x1536（透明 PNG） |
| `public/assets/sprites/meiling/qipao_smile.png` | 改良旗袍風水手服・優雅微笑 | 1024x1536（透明 PNG） |

### 毛潤之（`runzhi`）
| 預期路徑 | 表情／服裝 | 建議尺寸 |
| --- | --- | --- |
| `public/assets/sprites/runzhi/casual_fox.png` | 灰藍洋裝＋暗紅圍巾・狐狸笑眼 | 1024x1536（透明 PNG） |
| `public/assets/sprites/runzhi/apron_mic.png` | 圍裙＋無線麥克風・得意廣播 | 1024x1536（透明 PNG） |

### 雨農（`yunong`）
| 預期路徑 | 表情／服裝 | 建議尺寸 |
| --- | --- | --- |
| `public/assets/sprites/yunong/dark_glasses.png` | 墨藍風紀服・反光眼鏡冷峻 | 1024x1536（透明 PNG） |
| `public/assets/sprites/yunong/glasses_blush.png` | 鏡片起霧・措手不及緋紅 | 1024x1536（透明 PNG） |
| `public/assets/sprites/yunong/no_glasses_soft.png` | 卸下眼鏡與手套・溫柔微笑 | 1024x1536（透明 PNG） |

---

## 三、專屬 CG（共 6 張）

| 預期路徑 | CG 標題 | 登場位置 | 建議尺寸 |
| --- | --- | --- | --- |
| `public/assets/cg/cg_upstream_fish.png` | 《逆流而上的午後微風》 | 第 4 章（撐滿 30 秒看小魚） | 1920x1080 |
| `public/assets/cg/cg_end_jieshi.png` | 《反攻你的心成功》 | 介石醬 True End | 1920x1080 |
| `public/assets/cg/cg_end_xueliang.png` | 《陽明山五十年》 | 少帥學良 End | 1920x1080 |
| `public/assets/cg/cg_end_runzhi.png` | 《星星之火，可以撩原》 | 毛潤之 End | 1920x1080 |
| `public/assets/cg/cg_end_yunong.png` | 《全校唯你一人免審》 | 雨農 End | 1920x1080 |
| `public/assets/cg/cg_end_meiling.png` | 《飛虎銀翼與無期限美援》 | 美齡學姊 End | 1920x1080 |
