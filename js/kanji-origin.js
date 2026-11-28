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
