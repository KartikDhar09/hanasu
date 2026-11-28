// How each kanji is built: its radical (部首) and why it is written the way it is (成り立ち), for the kanji page.
// Read by js/study.js (kanjiOne) together with the generated js/kanji-radicals.js (which radical, in which shape).
// All text here was written for Hanasu in plain words; it is not copied from any kanji book.
// RISK: kanji origins are history, and for many kanji scholars disagree. Lines start with "Origin debated" where the
// common explanation is uncertain; check.mjs makes every kanji have exactly one line and every radical a name.

// Kangxi radical number → [standard shape, Japanese name, meaning, {other shape: its own name}].
// The other shapes are the squeezed forms a radical takes inside a kanji (水 → 氵 さんずい).
export const RADICALS = {
  1: ['一', 'いち', 'one'], 2: ['丨', 'ぼう', 'line'], 3: ['丶', 'てん', 'dot'], 4: ['丿', 'の', 'slash'],
  5: ['乙', 'おつ', 'hook'], 6: ['亅', 'はねぼう', 'hooked line'], 7: ['二', 'に', 'two'], 8: ['亠', 'なべぶた', 'lid'],
  9: ['人', 'ひと', 'person', { '亻': 'にんべん' }], 10: ['儿', 'ひとあし', 'legs'], 11: ['入', 'いる', 'enter'],
  12: ['八', 'はち', 'eight, parting'], 13: ['冂', 'けいがまえ', 'frame'], 14: ['冖', 'わかんむり', 'cover'],
  15: ['冫', 'にすい', 'ice'], 17: ['凵', 'うけばこ', 'open box'], 18: ['刀', 'かたな', 'knife', { '刂': 'りっとう' }],
  19: ['力', 'ちから', 'power'], 21: ['匕', 'さじ', 'spoon'], 23: ['匸', 'かくしがまえ', 'hiding box'],
  24: ['十', 'じゅう', 'ten'], 28: ['厶', 'む', 'private'], 29: ['又', 'また', 'right hand'], 30: ['口', 'くち', 'mouth'],
  31: ['囗', 'くにがまえ', 'enclosure'], 32: ['土', 'つち', 'earth'], 33: ['士', 'さむらい', 'gentleman'],
  35: ['夂', 'ふゆがしら', 'slow feet'], 36: ['夕', 'ゆうべ', 'evening'], 37: ['大', 'だい', 'big'],
  38: ['女', 'おんな', 'woman'], 39: ['子', 'こ', 'child'], 40: ['宀', 'うかんむり', 'roof'], 42: ['小', 'しょう', 'small'],
  44: ['尸', 'しかばね', 'body'], 46: ['山', 'やま', 'mountain'], 47: ['巛', 'かわ', 'river', { '川': 'かわ' }],
  48: ['工', 'たくみ', 'craft'], 50: ['巾', 'はば', 'cloth'], 51: ['干', 'いちじゅう', 'dry, shield'],
  53: ['广', 'まだれ', 'shelter'], 54: ['廴', 'えんにょう', 'long stride'], 57: ['弓', 'ゆみ', 'bow'],
  60: ['彳', 'ぎょうにんべん', 'step'], 61: ['心', 'こころ', 'heart', { '忄': 'りっしんべん' }], 63: ['戸', 'と', 'door'],
  64: ['手', 'て', 'hand', { '扌': 'てへん' }], 66: ['攴', 'ぼくにょう', 'strike', { '攵': 'のぶん' }], 67: ['文', 'ぶん', 'pattern, writing'],
  68: ['斗', 'とます', 'ladle'], 69: ['斤', 'おの', 'axe'], 70: ['方', 'ほう', 'direction, flag'], 72: ['日', 'ひ', 'sun'],
  73: ['曰', 'ひらび', 'say', { '日': 'ひらび' }], 74: ['月', 'つき', 'moon'], 75: ['木', 'き', 'tree'], 76: ['欠', 'あくび', 'yawn, open mouth'],
  77: ['止', 'とめる', 'stop, foot'], 78: ['歹', 'がつへん', 'bones'], 80: ['毋', 'なかれ', 'mother, do not'],
  84: ['气', 'きがまえ', 'steam'], 85: ['水', 'みず', 'water', { '氵': 'さんずい' }], 86: ['火', 'ひ', 'fire', { '灬': 'れっか' }],
  88: ['父', 'ちち', 'father'], 93: ['牛', 'うし', 'cow'], 94: ['犬', 'いぬ', 'dog'], 96: ['玉', 'たま', 'jewel', { '王': 'おうへん' }],
  100: ['生', 'うまれる', 'life'], 101: ['用', 'もちいる', 'use'], 102: ['田', 'た', 'rice field'], 104: ['疒', 'やまいだれ', 'sickness'],
  105: ['癶', 'はつがしら', 'spread legs'], 106: ['白', 'しろ', 'white'], 109: ['目', 'め', 'eye'], 111: ['矢', 'や', 'arrow'],
  112: ['石', 'いし', 'stone'], 113: ['示', 'しめす', 'altar', { '礻': 'しめすへん' }], 115: ['禾', 'のぎ', 'grain'],
  116: ['穴', 'あなかんむり', 'hole'], 117: ['立', 'たつ', 'stand'], 118: ['竹', 'たけかんむり', 'bamboo'], 120: ['糸', 'いと', 'thread'],
  124: ['羽', 'はね', 'wings'], 125: ['老', 'おい', 'old', { '耂': 'おいかんむり' }], 128: ['耳', 'みみ', 'ear'], 130: ['肉', 'にく', 'meat'],
  132: ['自', 'みずから', 'self, nose'], 139: ['色', 'いろ', 'colour'], 140: ['艸', 'くさ', 'grass', { '艹': 'くさかんむり' }],
  144: ['行', 'ぎょうがまえ', 'go, crossroads'], 146: ['襾', 'おおいかんむり', 'cover', { '西': 'にし' }], 147: ['見', 'みる', 'see'],
  149: ['言', 'げん', 'words'], 154: ['貝', 'かい', 'shell, money'], 155: ['赤', 'あか', 'red'], 156: ['走', 'はしる', 'run'],
  157: ['足', 'あし', 'foot'], 159: ['車', 'くるま', 'cart'], 162: ['辵', 'しんにょう', 'walk', { '⻌': 'しんにょう', '辶': 'しんにょう' }],
  163: ['邑', 'むら', 'village', { '⻏': 'おおざと' }], 166: ['里', 'さと', 'village'], 167: ['金', 'かね', 'metal, gold'],
  168: ['長', 'ながい', 'long'], 169: ['門', 'もんがまえ', 'gate'], 170: ['阜', 'おか', 'hill', { '⻖': 'こざとへん' }],
  172: ['隹', 'ふるとり', 'small bird'], 173: ['雨', 'あめ', 'rain'], 174: ['青', 'あお', 'blue-green'], 180: ['音', 'おと', 'sound'],
  181: ['頁', 'おおがい', 'head'], 182: ['風', 'かぜ', 'wind'], 184: ['食', 'しょく', 'food', { '飠': 'しょくへん' }],
  185: ['首', 'くび', 'neck, head'], 187: ['馬', 'うま', 'horse'], 189: ['高', 'たかい', 'tall'], 195: ['魚', 'うお', 'fish'],
  196: ['鳥', 'とり', 'bird'], 203: ['黑', 'くろ', 'black', { '黒': 'くろ' }],
};

// The six ways kanji were made (六書, simplified). Shown as a label above each explanation.
export const KINDS = {
  p: ['Picture', '象形', 'A drawing of the thing itself, simplified over time.'],
  s: ['Sign', '指事', 'Lines or dots that point at an idea, like above or below.'],
  c: ['Combined meaning', '会意', 'Two or more meanings put together make a new one.'],
  m: ['Meaning + sound', '形声', 'One part gives the meaning, the other gives the sound. Most kanji are made this way.'],
  b: ['Borrowed', '仮借', 'An older character borrowed for a word that sounded the same.'],
  j: ['Made in Japan', '国字', 'Created in Japan, not China.'],
};

// kanji|kind|why. In "meaning + sound" lines, a reading in brackets is given only when it still matches in Japanese
// (時 and 寺 are both ジ), because that is the part that helps you guess readings.
const TEXT = `
一|s|One stroke for one, like a tally mark.
二|s|Two strokes for two.
三|s|Three strokes for three.
四|b|Four was first written as four lines (亖), which was easy to misread. A shape for breath coming out of the mouth was borrowed for its sound instead.
五|s|An X between two lines: an old counting mark for five.
六|b|Origin debated: often explained as a small hut, borrowed for its sound to write six.
七|s|Originally a cross: a line cut through the middle (the old meaning of 切, cut). The tail was bent later so it wouldn't look like 十.
八|s|Two strokes moving apart: dividing. The shape was used for eight, a number that splits easily.
九|b|Originally a bent arm or hook, borrowed for its sound to write nine.
十|s|First a single upright line for ten; the crossbar was added later.
百|m|One 一 on top of white 白 (ハク), which gives the sound: one hundred.
千|m|A line 一 across person 人, which gave the sound in old Chinese: one thousand.
万|b|A simple form of 萬, which was a drawing of a scorpion borrowed for its sound to mean ten thousand.
円|m|Simplified from 圓: an enclosure 囗 for "round" plus 員 for the sound. Round, then the round coin: yen.
日|p|A drawing of the sun: a circle with a dot inside, squared off by the brush.
月|p|A drawing of a crescent moon.
火|p|A drawing of flames leaping up.
水|p|A drawing of flowing water: the main stream in the middle and ripples on each side.
木|p|A drawing of a tree: trunk, branches above and roots below.
金|m|Earth 土 with two nuggets of metal in it, and 今 (キン) on top for the sound.
土|p|A drawing of a lump of earth standing on the ground.
年|c|In the old form, a person 人 carrying ripe grain 禾: one harvest marks one year.
時|m|Sun 日 for the meaning (time is read from the sun) and 寺 (ジ) for the sound.
分|c|Parting 八 above a knife 刀: cutting into parts. A small part of an hour is a minute.
半|c|Parting 八 above an ox 牛: an ox cut down the middle. The shape was simplified later.
今|b|Origin debated: usually explained as a lid closing over something, borrowed to mean now.
午|b|A drawing of a pestle for pounding grain, borrowed for the 7th of the 12 old time periods, which is centred on noon.
前|c|The old form was a foot 止 on a boat 舟: moving forward. A knife 刂 was added later and the top got squashed.
後|c|Step 彳 + a small thread 幺 + dragging feet 夂: walking slowly, held back, so you end up behind.
毎|m|A sprout on top + mother 母 for the sound. Plants sprouting again and again: every.
週|m|Walk ⻌ for the meaning + 周 (シュウ, all the way round) for the sound: going all the way round, a week.
何|m|Person 亻 + 可 (カ) for the sound. Originally a person carrying a load on the shoulder; borrowed to mean what.
人|p|A person seen from the side, walking.
男|c|Rice field 田 + strength 力: the one who works the field.
女|p|A woman kneeling with her hands crossed in front.
子|p|A baby wrapped up, with its head and arms out.
父|p|A hand holding a stone axe or stick: the one who leads the work.
母|p|A woman 女 with two dots for breasts: a mother feeding her baby.
友|c|Two right hands side by side: friends helping each other.
名|c|Evening 夕 + mouth 口: in the dark nobody can see you, so you call out your name.
先|c|A foot (the top part) out in front of a person 儿: going ahead.
生|p|A plant sprouting up out of the ground: grow, be born, live.
学|c|Simplified from 學: two hands passing on lessons above a roof, with a child 子 inside learning.
会|c|Simplified from 會: a lid on a pot with food stacked inside: things coming together, meeting.
社|c|Altar 礻 + earth 土: a shrine to the local earth god. People gathered there, so it came to mean a group, then a company.
語|m|Words 言 for the meaning + 吾 (ゴ) for the sound.
上|s|A short line above a base line: above, up.
下|s|A short line below a base line: below, down.
中|s|A line through the middle of a box (an old picture of a flagpole in the centre of a camp): middle, inside.
外|c|Evening 夕 + a crack on a fortune-telling bone 卜: fortunes told in the evening, outside the usual time: outside.
右|c|A right hand (the top part) + mouth 口: the hand you eat with.
左|c|A left hand (the top part) + a tool 工: the hand that holds the work steady.
東|b|Originally a sack tied at both ends, borrowed for its sound to mean east. "The sun behind a tree" is a later memory trick.
西|b|Origin debated: often explained as a bird's nest. Birds go to the nest when the sun sets in the west, and the shape was borrowed for west.
南|b|Originally a hanging bell or drum, borrowed for its sound to mean south.
北|c|Two people back to back: turning your back. Old Chinese houses faced south, so your back was to the north.
国|c|The full form is 國. This popular form puts a jewel 玉, a king's treasure, inside borders 囗: a country.
駅|m|Horse 馬 for the meaning (a relay post where horses were changed) + 尺 (from 睪) for the sound.
店|m|Shelter 广 for a building + 占 (テン) for the sound: a shop.
道|c|Walk ⻌ + head 首: the path you follow head first. 首 also helped give the sound.
口|p|A drawing of an open mouth.
山|p|A drawing of three mountain peaks.
川|p|A drawing of water flowing between two banks.
天|s|A big person 大 with a line above the head: the sky above us.
気|m|Simplified from 氣: steam 气 rising, with rice 米 cooking underneath (now written 乂). Steam, air, then spirit and feeling.
雨|p|Drops of rain falling from clouds under the sky.
花|m|Plant 艹 for the meaning + 化 (カ) for the sound. 化 also means change: a bud changing into a flower.
電|c|Rain 雨 + a lightning bolt (the bottom part was once a picture of lightning): electricity.
車|p|A cart seen from above: the body on an axle between two wheels.
本|s|Tree 木 with a mark at the bottom: the root. From root came origin, then book.
手|p|A drawing of a hand with the fingers spread.
目|p|A drawing of an eye, turned upright.
耳|p|A drawing of an ear.
行|p|A crossroads seen from above: where people go.
来|b|Originally a drawing of a wheat plant. Wheat was said to have come from heaven, so it was borrowed for come.
食|c|A lid on top of a bowl of food: eat.
飲|c|Food 飠 + a person with the mouth wide open 欠: drinking.
見|c|A big eye 目 on top of a person 儿: someone looking.
聞|m|Ear 耳 for the meaning + gate 門 (モン, ブン) for the sound: listening at the gate.
読|m|Words 言 for the meaning + 売 (from 賣) for the sound: reading aloud.
書|m|A hand holding a brush 聿 + 者 (ショ, now squashed to 日) for the sound: write.
話|c|Words 言 + tongue 舌: talking.
言|c|A mouth 口 with words coming out above it: say.
買|c|A net 罒 + a shell 貝 (shells were once money): getting goods with money.
休|c|A person 亻 leaning against a tree 木: resting.
出|p|A foot stepping out of a pit or doorway: go out.
入|p|A wedge or arrowhead pointing in: go in.
立|p|A person 大 standing on the ground (the bottom line).
大|p|A person standing with arms and legs spread wide: big.
小|s|Three small dots: little bits, small.
長|p|An old person with long flowing hair: long, and the elder, the chief.
高|p|A tall tower or gatehouse on a raised base.
安|c|A woman 女 under a roof 宀: a home at peace. "Cheap" came later, from "easy".
新|m|Axe 斤 for the meaning (freshly cut wood) + 亲 (シン) for the sound: new.
古|c|Ten 十 + mouth 口: a story told through ten generations: old.
多|c|Two pieces of meat stacked up (the same shape as evening 夕): plenty, many.
少|s|Small 小 with a stroke taking some away: few.
白|p|Origin debated: an acorn, a thumbnail, or the white light of the sun.
間|c|Sun 日 seen through a gap in a gate 門: a gap, between. The old form had the moon 月 instead.
校|m|Tree 木 for the meaning (a wooden fence) + 交 (コウ) for the sound. Later: the place for teaching.
仕|m|Person 亻 + 士 (シ, a man in service) for the sound and the sense: serve.
事|p|A hand holding a tool or tally stick: doing a job, a matter.
働|j|Made in Japan: person 亻 + move 動 (ドウ): a person moving to work.
員|c|A round mouth 口 over a pot 貝 (not a shell here): roundness, then a fixed number of people, members.
議|m|Words 言 for the meaning + 義 (ギ) for the sound: discussion.
料|c|Rice 米 + a measuring ladle 斗: measuring grain. Later: fees and ingredients.
用|p|Origin debated: often explained as a wooden fence or a bucket, something put to use.
意|c|Sound 音 + heart 心: the thought behind what is said: meaning, mind.
発|c|Simplified from 發: spread legs 癶 setting off, and a bow 弓 shooting: start out, send out.
送|c|Walk ⻌ + two hands holding something up (the top part): carrying it off: send.
勉|m|Strength 力 for the meaning + 免 (メン, ベン) for the sound: straining hard.
強|b|Bow 弓 + an insect 虫 (now partly hidden). Originally the name of an insect, borrowed to mean strong.
試|m|Words 言 for the meaning + 式 (シキ) for the sound: try.
験|m|Horse 馬 for the meaning (testing a horse) + 㑒 (ケン) for the sound.
問|m|Mouth 口 for the meaning + gate 門 (モン) for the sound: asking at the gate.
題|m|Head 頁 for the meaning (the forehead, the front) + 是 for the sound: the title at the front.
答|m|Bamboo 竹 for the meaning + 合 for the sound and "fit": a reply that fits the question.
教|c|A hand with a stick 攵 + a child 子 with lessons over its head: teach.
習|c|Wings 羽 + 白 (once 自, self): a young bird flapping again and again to learn to fly.
家|c|Roof 宀 + pig 豕: in ancient China, pigs were kept under the house: home.
住|m|Person 亻 + 主 (シュ, ジュウ) for the sound: a person staying in one place.
所|m|Axe 斤 + door 戸 for the sound: first the sound of chopping wood, later borrowed for place.
方|p|Origin debated: a plough, or two boats tied side by side: direction, way.
洗|m|Water 氵 for the meaning + 先 (セン) for the sound: wash.
服|m|The 月 was once a boat 舟, + 𠬝 (フク) for the sound: at first "to follow, serve", later clothes.
着|m|A form of 著: plant 艹 + 者 for the sound. The top became a squashed 羊 shape. Put on, arrive.
色|c|A person standing over another kneeling person 巴: first the look on someone's face, then colour.
音|s|Words 言 with a line inside the mouth: a sound coming out.
楽|p|Simplified from 樂: drums on a wooden stand 木: music, and so fun and ease.
歌|m|Open mouth 欠 for the meaning + 哥 (カ) for the sound: singing.
物|m|Ox 牛 for the meaning (cattle of many kinds) + 勿 (ブツ) for the sound: things.
朝|c|The sun rising among the grass (the left part) while the moon 月 still shows: morning.
昼|c|Simplified from 晝: a brush 聿 marking off the sun 日: the bright part of the day, noon.
夜|m|Evening 夕 for the meaning + 亦 for the sound: night.
春|m|Sun 日 + plants pushing up (the top part, with 屯 for the sound): spring.
夏|p|A person dancing in a big mask: head 頁 on top, feet 夂 below, for the great summer festival.
秋|c|Grain 禾 + fire 火: burning the stubble after the harvest.
冬|c|A thread tied off at the end 夂 + ice 冫: the end of the year, winter.
走|c|A person running with arms swinging (the top, once 夭) above a foot 止.
歩|c|Two footprints, one ahead of the other (止 on top, a turned foot below): walking.
動|m|Strength 力 for the meaning + 重 (ジュウ, ドウ) for the sound: move.
止|p|A drawing of a footprint: a foot planted in place: stop.
乗|c|A person standing on top of a tree: climbing on: ride.
降|c|Hill ⻖ + two feet pointing down (the right part): coming down a hill.
通|m|Walk ⻌ for the meaning + 甬 for the sound: passing through.
運|m|Walk ⻌ for the meaning + 軍 for the sound: carrying something along.
転|m|Cart 車 for the meaning + 云 (simplified from 專, テン) for the sound: rolling, turning.
急|m|Heart 心 for the meaning + 及 (キュウ, now changed at the top) for the sound: a heart rushing to catch up.
思|c|The top 田 was once a picture of the soft top of a baby's head, + heart 心: head and heart together: think.
考|m|Old person 耂 for the meaning + 丂 (コウ) for the sound: thinking things over like an elder.
知|c|Arrow 矢 + mouth 口: words that go straight to the point like an arrow: know.
体|c|A popular form: person 亻 + root 本. The full form 體 was bones 骨 + 豊 for the sound.
頭|m|Head 頁 for the meaning + 豆 (トウ, ズ) for the sound.
顔|m|Head 頁 for the meaning + 彦 for the sound: the face.
病|m|Sickness 疒 (a person lying on a bed) + 丙 (ヘイ, ビョウ) for the sound.
院|m|Hill ⻖ (walls on raised ground) for the meaning + 完 for the sound: a walled building.
医|c|Simplified from 醫. Only the top-left part is left: an arrow 矢 in a box 匸, a quiver for the doctor's tools.
薬|m|Plant 艹 for the meaning + 楽 for the sound: healing herbs.
海|m|Water 氵 for the meaning + 毎 for the sound: the sea.
空|m|Hole 穴 for the meaning + 工 (コウ, クウ) for the sound: hollow, empty, the sky.
町|m|Rice field 田 for the meaning + 丁 (チョウ) for the sound: the paths between fields, then a town.
世|s|Three tens 十 joined: thirty years, one generation, and so the world.
界|m|Rice field 田 for the meaning + 介 (カイ) for the sound: the border between fields.
地|m|Earth 土 for the meaning + 也 for the sound: ground.
図|c|Simplified from 圖: a plan of land inside a frame 囗: a map, a drawing.
明|c|Sun 日 + moon 月: bright. One old form had a window in place of the sun.
重|m|A person carrying a heavy sack, with 東 inside for the sound: heavy.
軽|m|Cart 車 for the meaning + 圣 (from 巠, ケイ) for the sound: a light cart.
弱|p|Origin debated: two bent, decorated bows 弓 that are too soft to shoot: weak.
近|m|Walk ⻌ for the meaning + 斤 (キン) for the sound: near.
遠|m|Walk ⻌ for the meaning + 袁 (エン) for the sound: far.
広|m|Shelter 广 for the meaning + 黄 (コウ, now shortened to 厶) for the sound: a wide hall.
悪|m|Heart 心 for the meaning + 亜 (ア, アク) for the sound: a bad feeling, bad.
早|p|Origin debated: often explained as the sun 日 just above a helmet or a plant: early morning.
自|p|A drawing of a nose. People point at their nose to mean me, so it came to mean self.
者|b|Origin debated: often explained as firewood burning in a stove, borrowed to mean "the person who".
私|m|Grain 禾 + ム (シ, an arm pulling something close: my own) for the sound and the sense: my share, private.
主|p|A lamp stand with its flame on top: the light at the centre of the house, the master.
親|m|See 見 for the meaning + 亲 (シン) for the sound: the people who watch over you closely, parents.
族|c|A flag (方 and the top right) over an arrow 矢: a clan gathered under one banner.
兄|c|A big mouth 口 on a kneeling person 儿: the one who speaks or prays for the family: the older brother.
弟|p|A cord wound in order round a stick: order, and so the one who comes after: younger brother.
姉|m|Woman 女 for the meaning + 市 (シ) for the sound: older sister.
妹|m|Woman 女 for the meaning + 未 (ミ, マイ) for the sound: younger sister.
力|p|A drawing of a plough, or of a strong arm: strength.
心|p|A drawing of a heart.
元|s|A person 儿 with marks for the head on top: the head, the start, the origin.
牛|p|A cow's head with two horns, seen from the front.
魚|p|A drawing of a fish: head, scaly body, and the tail (now the four dots).
鳥|p|A drawing of a bird: head, eye, body and tail feathers (now the four dots).
犬|p|A drawing of a dog standing on its back legs. The dot is its ear.
肉|p|A drawing of a slab of meat with lines of fat.
茶|m|Plant 艹 for the meaning + 余 (the lower part) for the sound: the tea plant.
飯|m|Food 飠 for the meaning + 反 (ハン) for the sound: cooked rice, a meal.
味|m|Mouth 口 for the meaning + 未 (ミ) for the sound: taste.
野|m|Village 里 for the meaning + 予 (ヨ, ヤ) for the sound: the open land past the village.
田|p|A drawing of rice paddies divided by paths.
赤|c|Big 大 (now 土 on top) + fire 火 (below): a big fire, glowing red.
青|m|A plant shoot 生 (the top) + 丹, red ore (now 月), for the colour and the sound: the colour of fresh plants, blue-green.
黒|c|A chimney or window blackened by soot above a fire 灬: black.
真|c|Origin debated: one explanation is a spoon 匕 over a pot (now 具) filled to the brim: complete, true.
同|c|A cover 冂 + one 一 + mouth 口: everyone under one roof speaking as one: the same.
不|b|Origin debated: often explained as the base of a flower, borrowed to mean not.
特|m|Bull 牛 for the meaning + 寺 for the sound: first a fine bull, then special.
別|c|Bones (the left part, now 口 and 力) + knife 刂: cutting meat off the bone: separate.
有|c|A hand (the top part) holding meat 月: having.
開|c|Gate 門 + two hands lifting the bar 开: open.
閉|c|Gate 門 + a bar 才 locking it: close.
始|m|Woman 女 for the meaning + 台 for the sound: beginning.
終|m|Thread 糸 for the meaning + 冬 for the sound and the sense of an end: the tied-off end of a thread.
起|m|Run 走 for the meaning + 己 (キ) for the sound: getting up.
帰|c|Simplified from 歸: a woman with a broom 帚 going to her new home, with a foot 止: return home.
待|m|Step 彳 for the meaning + 寺 for the sound: wait.
持|m|Hand 扌 for the meaning + 寺 (ジ) for the sound: hold.
借|m|Person 亻 for the meaning + 昔 (セキ, シャク) for the sound: borrow.
貸|m|Money 貝 for the meaning + 代 (ダイ, タイ) for the sound and "in place of": lend.
売|c|Simplified from 賣: go out 出 (now 士) + buy 買: sending goods out to be bought: sell.
使|m|Person 亻 + 吏 (an official) for the sound and the sense: someone sent to do a job, then use.
作|m|Person 亻 for the meaning + 乍 (サ) for the sound: make.
集|c|A bird 隹 on a tree 木 (one old form had three birds): gather.
写|m|Simplified from 寫: roof (now 冖) + 舄 (シャ) for the sound: moving something to another place, copy.
映|m|Sun 日 for the meaning + 央 (オウ, エイ) for the sound: reflect, shine.
去|c|A person (now 土 on top) leaving a doorway (now 厶): go away.
死|c|Bones 歹 + a kneeling person 匕: someone mourning by the remains: death.
切|m|Knife 刀 for the meaning + 七 (シチ, セツ) for the sound: cut.
注|m|Water 氵 for the meaning + 主 (シュ, チュウ) for the sound: pour.
計|c|Words 言 + ten 十: counting out loud in tens: measure.
建|c|A brush 聿 + a long stride 廴: laying out the plan and pacing it out: build.
研|m|Stone 石 for the meaning + 开 (ケン) for the sound: grinding on a stone, polish.
究|m|Hole 穴 for the meaning + 九 (キュウ) for the sound: digging to the very end: investigate.
京|p|A drawing of a tall building on a high base: the capital.
場|m|Earth 土 for the meaning + 昜 for the sound: open ground, a place.
屋|c|Body 尸 (here a roof) + arrive 至: the place where you arrive and stay: a house.
館|m|Food 飠 for the meaning + 官 (カン) for the sound: a hall where guests are fed.
室|m|Roof 宀 for the meaning + 至 (シ) for the sound and "arrive": the room at the back of the house.
堂|m|Earth 土 for the meaning + 尚 for the sound: a hall built on a raised base.
台|b|Used for 臺, a raised platform. The shape 台 (厶 + 口) was a different word, borrowed because it was simpler.
工|p|A drawing of a carpenter's square or tool: craft.
業|p|A drawing of a wooden rack for hanging bells and drums: work, business.
公|c|Opening up 八 + private 厶: opening what is private: public.
代|m|Person 亻 for the meaning + 弋 for the sound: taking someone's place.
度|m|Hand 又 for the meaning + the top part (from 庶) for the sound: measuring with the hand.
以|p|A drawing of a plough or tool (left) and a person 人 (right): using it: by means of.
文|p|A person with a pattern tattooed on the chest: patterns, then writing.
字|m|Roof 宀 + child 子 (シ, ジ) for the sound: children born in the house multiply, as written characters do.
英|m|Plant 艹 for the meaning + 央 (オウ, エイ) for the sound: a fine flower, excellent. Used for England because of the sound エイ.
漢|m|Water 氵 for the meaning + the right part for the sound: the Han river, then the Han dynasty, then China.
画|c|Simplified from 畫: a hand with a brush 聿 drawing the borders of a field 田: a picture.
品|c|Three mouths or boxes 口: many items, goods.
紙|m|Thread 糸 for the meaning + 氏 (シ) for the sound: paper made of fibres.
曜|m|Sun 日 for the meaning + 翟 for the sound: shining. Used for the seven shining bodies in the sky, and so the days of the week.
夕|p|A drawing of a crescent moon at dusk (月 without its inside line).
風|m|An insect 虫 inside 凡 for the sound: an old belief that the wind brings insects.
質|c|Two axes 斤 + money 貝: something of value left as a pledge: quality.
足|p|A drawing of a leg: the knee (口) and the foot below.
理|m|Jewel 王 for the meaning + 里 (リ) for the sound: the lines in polished jade, and so reason and order.
銀|m|Metal 金 for the meaning + 艮 for the sound: silver.
森|c|Three trees 木: a thick forest.
林|c|Two trees 木: a grove.
池|m|Water 氵 for the meaning + 也 for the sound: a pond.
光|c|Fire (the top, squashed) above a person 儿: light carried over the head.
暑|m|Sun 日 for the meaning + 者 (シャ, ショ) for the sound: hot weather.
寒|c|Roof 宀 + a person wrapped in straw (the middle) + ice 冫 (the two dots): cold even indoors.
暗|m|Sun 日 for the meaning + 音 (オン, アン) for the sound: dark.
区|c|Simplified from 區: many items 品 inside a box 匸: separate sections, a district.
県|b|Simplified from 縣: a head hanging upside down, meaning hang. Borrowed for a district that "hangs" from the capital, now a prefecture.
市|m|Cloth 巾 for the meaning + the top part (from 之, シ) for the sound: a market place, then a city.
村|m|Tree 木 for the meaning + 寸 for the sound: a village.
都|m|Village ⻏ for the meaning + 者 (シャ, ト) for the sound: a big town, the capital.
門|p|A drawing of a gate with two swinging doors.
太|s|Big 大 with an extra dot: even bigger, thick.
短|c|Arrow 矢 (used to measure) + 豆, a small bowl on a stand: short.
低|m|Person 亻 for the meaning + 氐 (テイ) for the sound: low.
正|c|A line 一 for the goal above a foot 止: walking straight to the goal: correct.
好|c|Woman 女 + child 子: a mother loving her child: like.
洋|m|Water 氵 for the meaning + 羊 (ヨウ) for the sound: the ocean, and so things from overseas: Western.
引|c|Bow 弓 + its string 丨: pulling.
回|p|A drawing of a whirlpool going round and round.
合|p|A lid on a pot 口: they fit together.
進|c|A bird 隹 + walk ⻌: birds only move forward, never backward: advance.
説|m|Words 言 for the meaning + 兌 for the sound: explain.
産|m|Born 生 for the meaning + the top part (from 彦) for the sound: give birth, produce.
旅|c|A flag (方 and the top right) with people below: soldiers marching out together: travel.
菜|m|Plant 艹 for the meaning + 采 (サイ, pick by hand) for the sound and the sense: vegetables.
首|p|A drawing of a head with hair on top: the head, the neck.
声|c|Simplified from 聲: a stone chime being struck, heard by the ear 耳: voice.
`;

export const ORIGIN = Object.fromEntries(TEXT.trim().split('\n').map(l => { const [ch, kind, why] = l.split('|'); return [ch, { kind, why }]; }));

// The radical's name and meaning for the shape it takes inside a kanji.
export function radicalInfo(num, shape) {
  const r = RADICALS[num];
  if (!r) return null;
  const [base, name, en, alt = {}] = r;
  return { num, shape, base, name: alt[shape] || name, en, other: shape !== base };
}

// The parts of each kanji, in stroke order: shape:strokes:meaning:role, separated by ";".
// shape = the part as written (empty when it is just some strokes of a picture); strokes = 1-based stroke numbers
// ("1-3,8"), which must cover every stroke exactly once (check.mjs counts them against /strokes); role =
// m meaning · s sound · ms both · p piece of a picture · x leftover shape that no longer means anything on its own.
// Stroke numbers follow KanjiVG, so a part lights up exactly where it sits on the kanji page.
const PARTS_TEXT = `
一|一:1:one line:p
二|二:1-2:two lines:p
三|三:1-3:three lines:p
四|囗:1-2,5:a mouth:p;儿:3-4:breath coming out:p
五|二:1,4:a line at the top and bottom:p;:2-3:the cross between them:p
六|亠:1-2:the roof of a hut:p;八:3-4:its walls:p
七|一:1:the line:p;乙:2:the line cutting through it, its tail bent later:p
八|八:1-2:two strokes moving apart:p
九|九:1-2:a bent arm:p
十|:2:the original upright line:p;:1:the crossbar, added later:p
百|一:1:one:m;白:2-6:white:s
千|:1,3:a person 人, squeezed:s;:2:one line for one thousand:m
万|万:1-3:a short form of 萬 (a scorpion):x
円|円:1-4:a short form of 圓 (round):x
日|:1-2,4:the round sun, squared off:p;:3:the dot in the middle, now a line:p
月|:1-2:the curve of the crescent:p;:3-4:the marks inside it:p
火|:1-2:sparks:p;:3-4:the flames:p
水|:1:the main stream:p;:2-4:the ripples on both sides:p
木|:1:the branches:p;:2:the trunk:p;:3-4:the roots:p
金|今:1-3:now:s;土:4-5,8:earth:m;:6-7:two nuggets of metal:p
土|:1-2:the lump of earth:p;:3:the ground:p
年|年:1-6:a person carrying grain, squeezed into one shape:x
時|日:1-4:sun:m;寺:5-10:temple:s
分|八:1-2:parting:m;刀:3-4:knife:m
半|八:1-2:parting:m;:3-5:an ox 牛, simplified:m
今|人:1-2:a lid:p;:3-4:what the lid covers:p
午|午:1-4:a pestle:p
前|:1-3:a foot (once 止):m;月:4-7:a boat (once 舟):m;刂:8-9:knife:m
後|彳:1-3:step:m;幺:4-6:a small thread:m;夂:7-9:dragging feet:m
毎|:1-2:a sprout:m;母:3-6:mother:s
週|周:1-8:all the way round:ms;⻌:9-11:walk:m
何|亻:1-2:person:m;可:3-7:can:s
人|:1:head, back and one leg:p;:2:the other leg:p
男|田:1-5:rice field:m;力:6-7:strength:m
女|女:1-3:a woman kneeling, hands crossed:p
子|:1:the head:p;:2:the body, wrapped up:p;:3:the arms:p
父|父:1-4:a hand holding an axe or stick:p
母|:1-2,4:a woman 女:p;:3,5:two dots for breasts:p
友|:1-2:a hand:m;又:3-4:another hand:m
名|夕:1-3:evening:m;口:4-6:mouth:m
先|:1-4:a foot, squeezed:m;儿:5-6:person:m
生|:1-4:the sprout and its leaves:p;:5:the ground:p
学|⺍:1-3:hands passing on lessons, simplified:m;冖:4-5:roof:m;子:6-8:child:m
会|人:1-2:a lid:p;:3-6:food stacked in the pot, simplified:p
社|礻:1-4:altar:m;土:5-7:earth:m
語|言:1-7:words:m;吾:8-14:I, me:s
上|:1-2:the mark pointing up:p;:3:the base line:p
下|:1:the base line:p;:2-3:the mark pointing down:p
中|口:1-3:the box (a camp):p;:4:the line through the middle:p
外|夕:1-3:evening:m;卜:4-5:a fortune-telling crack:m
右|:1-2:right hand:m;口:3-5:mouth:m
左|:1-2:left hand:m;工:3-5:tool:m
東|東:1-8:a sack tied at both ends:p
西|西:1-6:a nest or basket:p
南|南:1-9:a hanging bell or drum:p
北|:1-3:one person, facing left:p;匕:4-5:another person, facing right:p
国|囗:1-2,8:borders:m;玉:3-7:jewel:m
駅|馬:1-10:horse:m;尺:11-14:from 睪:s
店|广:1-3:shelter:m;占:4-8:fortune-telling:s
道|首:1-9:head:ms;⻌:10-12:walk:m
口|口:1-3:an open mouth:p
山|:1:the tall middle peak:p;:2-3:the lower peaks either side:p
川|:1,3:the two banks:p;:2:the water between them:p
天|一:1:the sky above the head:m;大:2-4:a big person:m
気|气:1-4:steam:m;乂:5-6:stands in for rice 米:x
雨|:1:the sky:p;:2-4:the cloud:p;:5-8:raindrops:p
花|艹:1-3:plant:m;化:4-7:change:ms
電|雨:1-8:rain:m;:9-13:a lightning bolt:m
車|:1,6:the two wheels, seen from above:p;:2-5:the body of the cart:p;:7:the axle:p
本|木:1-4:tree:m;:5:a mark at the root:m
手|:1-3:the fingers:p;:4:the arm:p
目|:1-2,5:the outline of the eye:p;:3-4:the lines inside it:p
耳|耳:1-6:an ear:p
行|彳:1-3:the left half of a crossroads:p;:4-6:the right half:p
来|来:1-7:a wheat plant:p
食|:1-2:the lid:p;:3-9:the bowl of food:p
飲|飠:1-8:food:m;欠:9-12:a wide-open mouth:m
見|目:1-5:eye:m;儿:6-7:person:m
聞|門:1-8:gate:s;耳:9-14:ear:m
読|言:1-7:words:m;売:8-14:sell (from 賣):s
書|聿:1-6:a hand holding a brush:m;日:7-10:what's left of 者:s
話|言:1-7:words:m;舌:8-13:tongue:m
言|:1-4:the words coming out:p;口:5-7:mouth:p
買|罒:1-5:net:m;貝:6-12:shell (money):m
休|亻:1-2:person:m;木:3-6:tree:m
出|出:1-5:a foot stepping out of a pit:p
入|入:1-2:a wedge pointing in:p
立|:1-4:a person standing (once 大):p;:5:the ground:p
大|:1:the arms:p;:2-3:the body and legs:p
小|小:1-3:three small bits:p
長|長:1-8:an old person with long hair:p
高|高:1-10:a tall tower on a raised base:p
安|宀:1-3:roof:m;女:4-6:woman:m
新|:1-9:亲:s;斤:10-13:axe:m
古|十:1-2:ten:m;口:3-5:mouth:m
多|夕:1-3:a piece of meat:m;夕:4-6:another piece:m
少|小:1-3:small:m;:4:a stroke taking some away:m
白|白:1-5:origin debated (an acorn, a thumbnail or sunlight):p
間|門:1-8:gate:m;日:9-12:sun:m
校|木:1-4:tree, wood:m;交:5-10:cross:s
仕|亻:1-2:person:m;士:3-5:a man in service:ms
事|事:1-8:a hand holding a tool or tally stick:p
働|亻:1-2:person:m;動:3-13:move:ms
員|口:1-3:a round mouth:m;貝:4-10:a pot (not a shell here):m
議|言:1-7:words:m;義:8-20:right conduct:s
料|米:1-6:rice:m;斗:7-10:ladle:m
用|用:1-5:origin debated (a fence or a bucket):p
意|音:1-9:sound:m;心:10-13:heart:m
発|癶:1-5:spread legs:m;:6-9:a bow shooting, simplified:m
送|:1-6:two hands holding something up:m;⻌:7-9:walk:m
勉|免:1-8:escape:s;力:9-10:strength:m
強|弓:1-3:bow:m;厶:4-5:part of the old shape:x;虫:6-11:insect:m
試|言:1-7:words:m;式:8-13:ceremony:s
験|馬:1-10:horse:m;:11-18:㑒:s
問|門:1-8:gate:s;口:9-11:mouth:m
題|是:1-9:this, right:s;頁:10-18:head:m
答|竹:1-6:bamboo:m;合:7-12:fit:ms
教|:1-7:a child 子 with lessons over its head:m;攵:8-11:a hand with a stick:m
習|羽:1-6:wings:m;白:7-11:once 自, self:m
家|宀:1-3:roof:m;豕:4-10:pig:m
住|亻:1-2:person:m;主:3-7:master:s
所|戸:1-4:door:s;斤:5-8:axe:m
方|方:1-4:origin debated (a plough, or two boats tied together):p
洗|氵:1-3:water:m;先:4-9:ahead:s
服|月:1-4:once a boat 舟:m;:5-8:𠬝:s
着|着:1-12:a form of 著 (plant 艹 + 者):x
色|:1-2:a person standing over:m;巴:3-6:a kneeling person:m
音|立:1-5:words 言, squeezed:m;日:6-9:a mouth with a line in it:m
楽|:1-9:drums, simplified:p;木:10-13:the wooden stand:p
歌|哥:1-10:elder brother:s;欠:11-14:a wide-open mouth:m
物|牛:1-4:ox:m;勿:5-8:do not:s
朝|:1-8:the sun rising in the grass:m;月:9-12:moon:m
昼|:1-4:once a brush 聿:m;旦:5-9:the sun above the horizon:m
夜|:1-4,8:from 亦:s;夕:5-7:evening:m
春|:1-5:plants pushing up:m;日:6-9:sun:m
夏|:1-7:a head in a big mask:p;夂:8-10:feet:p
秋|禾:1-5:grain:m;火:6-9:fire:m
冬|夂:1-3:a thread tied off at the end:m;冫:4-5:ice:m
走|:1-3:a person swinging their arms (now 土):m;:4-7:a foot (once 止):m
歩|止:1-4:a foot:m;:5-8:another foot, turned round:m
動|重:1-9:heavy:s;力:10-11:strength:m
止|止:1-4:a footprint:p
乗|乗:1-9:a person standing on top of a tree:p
降|⻖:1-3:hill:m;夅:4-10:two feet pointing down:m
通|甬:1-7:甬:s;⻌:8-10:walk:m
運|軍:1-9:army:s;⻌:10-12:walk:m
転|車:1-7:cart:m;云:8-11:from 專:s
急|:1-5:catch up (once 及):s;心:6-9:heart:m
思|田:1-5:once the soft top of a baby's head:m;心:6-9:heart:m
考|耂:1-4:old person:m;丂:5-6:丂:s
知|矢:1-5:arrow:m;口:6-8:mouth:m
体|亻:1-2:person:m;本:3-7:root:m
頭|豆:1-7:bean:s;頁:8-16:head:m
顔|彦:1-9:彦:s;頁:10-18:head:m
病|疒:1-5:a person sick in bed:m;丙:6-10:丙:s
院|⻖:1-3:hill:m;完:4-10:complete:s
医|匸:1,7:a box:m;矢:2-6:arrow:m
薬|艹:1-3:plant:m;楽:4-16:music:s
海|氵:1-3:water:m;毎:4-9:every:s
空|穴:1-5:hole:m;工:6-8:craft:s
町|田:1-5:rice field:m;丁:6-7:丁:s
世|世:1-5:three tens joined:p
界|田:1-5:rice field:m;介:6-9:between:s
地|土:1-3:earth:m;也:4-6:也:s
図|囗:1-2,7:frame:m;:3-6:the plan inside:m
明|日:1-4:sun:m;月:5-8:moon:m
重|重:1-9:a person carrying a heavy sack:p
軽|車:1-7:cart:m;圣:8-12:from 巠:s
弱|弓:1-3,6-8:two bows:p;冫:4-5,9-10:their decorations:p
近|斤:1-4:axe:s;⻌:5-7:walk:m
遠|袁:1-10:袁:s;⻌:11-13:walk:m
広|广:1-3:shelter:m;厶:4-5:what's left of 黄:s
悪|亜:1-7:亜:s;心:8-11:heart:m
早|日:1-4:sun:m;十:5-6:origin debated (a helmet or a plant):p
自|自:1-6:a nose:p
者|者:1-8:origin debated (firewood in a stove):p
私|禾:1-5:grain:m;厶:6-7:my own:ms
主|:1:the flame:p;王:2-5:the lamp stand:p
親|:1-9:亲:s;見:10-16:see:m
族|:1-6:a flag:m;矢:7-11:arrow:m
兄|口:1-3:a big mouth:m;儿:4-5:a kneeling person:m
弟|弟:1-7:a cord wound round a stick:p
姉|女:1-3:woman:m;市:4-8:market:s
妹|女:1-3:woman:m;未:4-8:not yet:s
力|力:1-2:a plough or a strong arm:p
心|心:1-4:a heart:p
元|二:1-2:the head:m;儿:3-4:person:m
牛|牛:1-4:a cow's head with horns:p
魚|:1-2:the head:p;田:3-7:the scaly body:p;灬:8-11:the tail:p
鳥|:1-7:the head, eye and body:p;灬:8-11:the tail feathers:p
犬|大:1-3:the dog standing up:p;:4:its ear:p
肉|肉:1-6:a slab of meat:p
茶|艹:1-3:plant:m;:4-9:from 余:s
飯|飠:1-8:food:m;反:9-12:against:s
味|口:1-3:mouth:m;未:4-8:not yet:s
野|里:1-7:village:m;予:8-11:in advance:s
田|:1-2,5:the edge of the paddies:p;:3-4:the paths between them:p
赤|:1-3:big (once 大):m;:4-7:fire (once 火):m
青|:1-4:a plant shoot:m;月:5-8:red ore (once 丹):s
黒|:1-7:a chimney black with soot:m;灬:8-11:fire:m
真|真:1-10:origin debated (a spoon over a full pot):p
同|冂:1-2:a cover:m;一:3:one:m;口:4-6:mouth:m
不|不:1-4:origin debated (the base of a flower):p
特|牛:1-4:bull:m;寺:5-10:temple:s
別|:1-5:bones:m;刂:6-7:knife:m
有|:1-2:a hand:m;月:3-6:meat:m
開|門:1-8:gate:m;开:9-12:two hands lifting the bar:m
閉|門:1-8:gate:m;才:9-11:a bar:m
始|女:1-3:woman:m;台:4-8:stand:s
終|糸:1-6:thread:m;冬:7-11:winter, the end:ms
起|走:1-7:run:m;己:8-10:self:s
帰|:1-2:the left side of 歸, simplified:x;帚:3-10:broom:m
待|彳:1-3:step:m;寺:4-9:temple:s
持|扌:1-3:hand:m;寺:4-9:temple:s
借|亻:1-2:person:m;昔:3-10:long ago:s
貸|代:1-5:in place of:ms;貝:6-12:money:m
売|:1-3:go out (once 出):m;:4-7:buy (once 買):m
使|亻:1-2:person:m;吏:3-8:an official:ms
作|亻:1-2:person:m;乍:3-7:乍:s
集|隹:1-8:bird:m;木:9-12:tree:m
写|冖:1-2:roof:m;与:3-5:from 舄:s
映|日:1-4:sun:m;央:5-9:centre:s
去|:1-3:a person (once 大):m;厶:4-5:a doorway:m
死|歹:1-4:bones:m;匕:5-6:a kneeling person:m
切|七:1-2:seven:s;刀:3-4:knife:m
注|氵:1-3:water:m;主:4-8:master:s
計|言:1-7:words:m;十:8-9:ten:m
建|聿:1-6:brush:m;廴:7-9:long stride:m
研|石:1-5:stone:m;开:6-9:开:s
究|穴:1-5:hole:m;九:6-7:nine:s
京|亠:1-2:the roof:p;口:3-5:the building:p;小:6-8:the high base:p
場|土:1-3:earth:m;昜:4-12:昜:s
屋|尸:1-3:a roof:m;至:4-9:arrive:m
館|飠:1-8:food:m;官:9-16:official:s
室|宀:1-3:roof:m;至:4-9:arrive:ms
堂|尚:1-8:尚:s;土:9-11:earth:m
台|台:1-5:a different word, borrowed:x
工|工:1-3:a carpenter's tool:p
業|業:1-13:a rack for bells and drums:p
公|八:1-2:opening up:m;厶:3-4:private:m
代|亻:1-2:person:m;弋:3-5:弋:s
度|:1-7:from 庶:s;又:8-9:hand:m
以|:1-3:a plough:p;人:4-5:person:p
文|文:1-4:a person with a tattoo on the chest:p
字|宀:1-3:roof:m;子:4-6:child:ms
英|艹:1-3:plant:m;央:4-8:centre:s
漢|氵:1-3:water:m;:4-13:𦰩:s
画|:1:what's left of the brush 聿:x;田:2-6:field:m;凵:7-8:the border drawn round it:m
品|口:1-3:an item:m;口:4-6:an item:m;口:7-9:an item:m
紙|糸:1-6:thread:m;氏:7-10:family:s
曜|日:1-4:sun:m;翟:5-18:翟:s
夕|夕:1-3:a crescent moon at dusk:p
風|:1-3:凡:s;虫:4-9:insect:m
質|:1-8:two axes 斤:m;貝:9-15:money:m
足|口:1-3:the knee:p;:4-7:the foot:p
理|王:1-4:jewel:m;里:5-11:village:s
銀|金:1-8:metal:m;艮:9-14:艮:s
森|木:1-4:tree:m;木:5-8:tree:m;木:9-12:tree:m
林|木:1-4:tree:m;木:5-8:tree:m
池|氵:1-3:water:m;也:4-6:也:s
光|:1-3:fire, squashed:m;:4-6:a person 儿:m
暑|日:1-4:sun:m;者:5-12:person:s
寒|宀:1-3:roof:m;:4-10:a person wrapped in straw:m;冫:11-12:ice:m
暗|日:1-4:sun:m;音:5-13:sound:s
区|匸:1,4:a box:m;:2-3:the items inside (once 品):m
県|県:1-9:a head hanging upside down:p
市|:1-2:from 之:s;巾:3-5:cloth:m
村|木:1-4:tree:m;寸:5-7:寸:s
都|者:1-8:person:s;⻏:9-11:village:m
門|:1-4:the left door:p;:5-8:the right door:p
太|大:1-3:big:m;:4:an extra dot:m
短|矢:1-5:arrow:m;豆:6-12:a small bowl on a stand:m
低|亻:1-2:person:m;氐:3-7:氐:s
正|一:1:the goal:m;止:2-5:foot:m
好|女:1-3:woman:m;子:4-6:child:m
洋|氵:1-3:water:m;羊:4-9:sheep:s
引|弓:1-3:bow:m;丨:4:its string:m
回|回:1-6:a whirlpool:p
合|:1-3:the lid:p;口:4-6:the pot:p
進|隹:1-8:bird:m;⻌:9-11:walk:m
説|言:1-7:words:m;兌:8-14:兌:s
産|:1-6:from 彦:s;生:7-11:born:m
旅|:1-6:a flag:m;:7-10:people marching:m
菜|艹:1-3:plant:m;采:4-11:pick by hand:ms
首|:1-3:the hair:p;自:4-9:the head:p
声|声:1-7:a stone chime being struck (the ear 耳 was dropped):x
`;

// Role labels shown under each part. Meaning parts need no label: that is the default.
export const ROLES = { m: '', s: 'sound', ms: 'meaning + sound', p: '', x: 'shape only' };

const strokeList = s => s.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
export const PARTS = Object.fromEntries(PARTS_TEXT.trim().split('\n').map(l => {
  const [ch, list] = l.split('|');
  return [ch, list.split(';').map(p => { const [shape, strokes, en, role] = p.split(':'); return { shape, strokes: strokeList(strokes), en, role }; })];
}));
