// Memory aids for the kanji page's "Remember it" card (v6.8, user's request 2026-11-28: "replace the content with
// something that will help make it easy to remember kanji"). Read by js/study.js (built()).
// STORY: one short scene per kanji built from the parts shown above it (the part meanings in js/kanji-origin.js
// PARTS), so the picture in your head matches the pieces on screen. These are memory tricks, not history: the history
// stays in the "Where it comes from" fold. All written for Hanasu; not copied from any kanji book.
// LOOKALIKES: groups of app kanji people mix up, with how to tell them apart. Sound families are not here: study.js
// works them out from the parts marked as giving the sound.

const STORY_TEXT = `
一|Hold one finger out flat: one.
二|Two chopsticks lying side by side: two.
三|Three stripes on a sports shirt: three.
四|A mouth 囗 so out of breath that the breath shows inside it, after running four laps.
五|A sandwich: a slice of bread on top, one below, and a twisted filling between them. Five bites.
六|A little hut: a roof 亠 on two walls 八. Six people squeeze inside.
七|A line slashed through by a blade with a curled tail. Turn it over and it looks like a 7.
八|Two slopes of a roof spreading apart, like the top of a figure 8.
九|An arm bent at the elbow, doing bicep curls: nine reps.
十|A plus sign: add up all ten fingers.
百|One 一 white 白 sheet with "100" written on it.
千|One line 一 slashed across a person: a queue of a thousand people.
万|A scorpion with ten thousand legs scuttling off.
円|A coin purse frame with one coin inside: yen.
日|A window with one bar across it, and the sun shining through.
月|A crescent moon with two craters drawn inside.
火|A campfire: two sparks fly off, two flames leap up.
水|A stream rushing down the middle, splashing to both sides.
木|Branches across the top, the trunk down the middle, roots spreading at the bottom: a tree.
金|Under a roof 今, two nuggets glitter in the earth 土: gold, and so money.
土|A lump of earth 十 sitting on the flat ground: soil.
年|A farmer bent under a huge bundle of grain: one harvest, one year.
時|The sun 日 moves over the temple 寺, and the temple bell rings the time.
分|Parting 八 a cake with a knife 刀: everyone gets a part, and a minute is a part of an hour.
半|Parting 八 a cow straight down the middle: half.
今|Lift the lid 人 and look: it's happening right now.
午|A pestle standing straight up, like the sun at noon. (No horn on top: that's the cow 牛.)
前|A foot at the front of a boat 月, a knife 刂 cutting through the waves ahead: in front.
後|You step 彳 forward, but a thread 幺 is tied to your dragging feet 夂: you end up behind.
毎|Mother 母 waters the sprout on her head every single day.
週|Walk ⻌ all the way round 周 the calendar: one week.
何|A person 亻 points at something odd and asks: what?
人|Two legs walking: a person.
男|Strength 力 in the rice field 田: the man doing the heavy work.
女|A woman sitting with her legs crossed.
子|A baby: round head on top, arms out, body wrapped in a blanket.
父|Father with two flicks of moustache 八 and arms crossed 乂.
母|A woman 女 with two dots: mother feeding her baby.
友|Two hands reaching for each other: friends.
名|In the evening 夕 dark nobody can see you, so you open your mouth 口 and shout your name.
先|A foot rushing out in front of the person 儿: go first.
生|A sprout pushing up out of the ground: life, birth.
学|A child 子 under a roof 冖 with lessons sparkling over its head: study.
会|People gather under one roof 人 to share the food 云 piled in the pot: meet.
社|People pray at the altar 礻 to the earth 土 god together, and a group becomes a company.
語|The words 言 that I 吾 say: my language.
上|A stick standing on the ground, pointing up.
下|A stick hanging under the line, pointing down.
中|An arrow shot straight through the middle of a box.
外|A fortune-teller 卜 sits outside in the evening 夕.
右|Your right hand brings food to your mouth 口.
左|Your left hand holds the tool 工 steady.
東|The sun 日 rising behind a tree 木: east.
西|A suitcase with a handle on top: pack it and head west, into the sunset.
南|A big bell hangs under a cross 十, ringing in the warm south.
北|Two people sit back to back, turning away from the cold north wind.
国|A king's jewel 玉 locked inside the borders 囗: a country.
駅|Horses 馬 rest at the station while you measure 尺 the road ahead.
店|Under a shelter 广 a fortune-teller 占 sets up shop.
道|Head 首 first, walk ⻌ along the road.
口|An open mouth saying "aah".
山|Three peaks, the middle one tallest: a mountain.
川|Water flowing between two banks: a river.
天|One line 一 above a big person 大: the sky over your head.
気|Steam 气 rising off the rice pot: you can feel it in the air.
雨|Under the sky, a cloud lets the raindrops fall.
花|A plant 艹 that changes 化 into a flower.
電|Rain 雨 and a lightning bolt crashing down: electricity.
車|A cart seen from above: two wheels, the axle through the middle, the body in between.
本|A tree 木 with a line at its roots: books are the root of what you know.
手|Fingers spread over a long arm: a hand.
目|An eye stood on its end.
耳|An ear with folds inside.
行|The two halves of a crossroads: go.
来|A wheat plant growing toward you: the harvest comes every year.
食|A lid on a bowl of good food: eat.
飲|Food 飠 and a mouth wide open 欠: gulp it down, drink.
見|An eye 目 walking around on legs 儿: see.
聞|Press your ear 耳 to the gate 門 and listen.
読|Words 言 shouted by a newspaper seller 売: read them aloud.
書|A hand with a brush 聿 over a sheet of paper 日: write.
話|Words 言 rolling off the tongue 舌: talk.
言|Words floating up out of a mouth 口: say.
買|Drop your shells 貝 (money) into the seller's net 罒: buy.
休|A person 亻 leaning against a tree 木: rest.
出|A foot stepping up out of a pit: go out.
入|One leg stepping in through the door: enter.
立|A person standing tall on the ground.
大|A person stretching arms and legs as wide as they go: big.
小|Three small crumbs: small.
長|An old man with long, flowing hair: long, and the elder in charge.
高|A tall tower with two floors 口 stacked up: tall, and so expensive.
安|A woman 女 safe under her own roof 宀: peaceful. Cheap = easy on the wallet.
新|Stand 立 on a tree 木 and chop it with an axe 斤: fresh, new wood.
古|Ten 十 mouths 口 have retold this story: it's old.
多|Two pieces of meat 夕 piled on the plate: many.
少|Small 小 with one more piece taken away: few.
白|The sun 日 with a drop of light on top: white.
間|The sun 日 peeks through the gap in the gate 門: between.
校|Kids cross 交 the road under the trees 木 on their way to school.
仕|A person 亻 who is a man in service 士: serve, do the work.
事|A hand holding a tally stick, counting the jobs: thing, matter.
働|A person 亻 who keeps moving 動: works. (Made in Japan, for the hard-working Japanese.)
員|A mouth 口 over a pot 貝: every member gets a bowl.
議|Words 言 about what's right 義: a discussion.
料|Rice 米 measured out with a ladle 斗: the fee for the ingredients.
用|A bucket with a handle, ready to use.
意|The sound 音 that comes from your heart 心: what you mean.
発|Legs spread 癶, the bow pulled back, and off it goes: depart.
送|Two hands hold up a parcel, then walk ⻌ it off: send.
勉|Escape 免 laziness with pure strength 力: effort.
強|A bow 弓 so strong it can hit an insect 虫.
試|Words 言 spoken at a ceremony 式: try it, a test.
験|Test the horse 馬 before you buy it.
問|A mouth 口 at the gate 門, asking questions.
題|This 是 goes at the head 頁 of the page: the title, the topic.
答|Bamboo 竹 sticks that fit 合 together: the answer that fits.
教|A teacher with a stick 攵 and a child 子 with lessons over its head: teach.
習|A young bird flaps its wings 羽 again and again until the feathers turn white 白: learn.
家|A pig 豕 snoozing under the roof 宀: home.
住|A person 亻 who is master 主 of the place: lives there.
所|A door 戸 with an axe 斤 beside it: this is the place.
方|A flag pointing the way to go: direction.
洗|Water 氵 first 先, before anything else: wash.
服|Pack a change of clothes before the boat 月 trip.
着|A sheep 羊 puts its eye 目 on your new wool coat: wear it.
色|One person bends over another: their faces change colour.
音|Stand 立 under the sun 日 and listen: sound.
楽|Drums on a wooden stand 木: music is fun.
歌|Your elder brother 哥 opens his mouth wide 欠: he sings.
物|A cow 牛 and lots of other things on the farm.
朝|The sun rises through the grass while the moon 月 is still out: morning.
昼|A brush paints the sun high over the horizon 旦: noon.
夜|A person 亻 under a roof 亠 in the evening 夕: night.
春|Three shoots push up under the sun 日: spring.
夏|A dancer in a huge mask, dragging slow feet 夂 at the summer festival.
秋|Grain 禾 and fire 火: burning the fields after the autumn harvest.
冬|The thread runs out 夂 and the ice 冫 comes: winter.
走|Feet pounding the earth 土: run.
歩|One foot 止, then a little 少 step: walk.
動|Heavy 重 things need strength 力 to move.
止|A footprint planted still: stop.
乗|A person climbing up on top of a tree: ride.
降|Two feet stepping down the hill ⻖: get off, come down.
通|Walk ⻌ through the passage 甬: pass through, commute.
運|An army 軍 on the march ⻌ carries its loads: carry, and luck.
転|A cart 車 tumbling over the clouds 云: roll, turn.
急|Your heart 心 racing to catch up: hurry.
思|A rice field 田 on your heart 心: you keep thinking about the harvest.
考|An old person 耂 bent over, thinking it through.
知|Words fly from the mouth 口 as straight as an arrow 矢: you know it.
体|A person 亻 with roots 本: the body.
頭|A bean 豆 balanced on a head 頁: head.
顔|A handsome 彦 head 頁: face.
病|Lying sick in bed 疒: illness.
院|A building 完 up on a hill ⻖: a hospital, an institution.
医|An arrow 矢 stuck in a box 匸: the doctor pulls it out.
薬|Plants 艹 that make you feel good 楽: medicine.
海|Water 氵 every 毎 way you look: the sea.
空|Out of a hole 穴, a craft 工 flies up into the empty sky.
町|Rice fields 田 along one street 丁: a town.
世|Three tens joined together: thirty years, a generation, the world.
界|A field 田 squeezed between 介 the others: the boundary.
地|Earth 土 stretching 也 out: the ground.
図|Inside a frame 囗, a plan of the land: a map.
明|Sun 日 and moon 月 shining together: bright.
重|A thousand 千 villages 里 on one person's back: heavy.
軽|A cart 車 with a tiny load 圣: light.
弱|Two bows 弓 with droopy feathers: weak.
近|Walk ⻌ with an axe 斤: the woods are near.
遠|Walk ⻌ in a long robe 袁: it takes ages, it's far.
広|A shelter 广 with private 厶 space to spare: wide.
悪|A twisted 亜 heart 心: bad.
早|The sun 日 over a cross 十: early-morning prayers.
自|Point at your nose: me, myself.
者|An old 耂 person sitting in the sun 日: someone who does something.
私|The grain 禾 I keep for myself 厶: I, private.
主|A lamp with its flame: the master of the house.
親|Stand 立 on a tree 木 to see 見 your child coming home: a parent.
族|A flag over an arrow 矢: one clan, one family.
兄|A big mouth 口 on legs 儿: the older brother bossing everyone.
弟|A cord wound round and round: the younger brother tagging along.
姉|A woman 女 going to the market 市: the older sister in charge of shopping.
妹|A woman 女 not yet 未 grown up: the younger sister.
力|An arm flexing its muscle: power.
心|A heart with drops of feeling around it.
元|Two lines on a pair of legs: where it all started, the origin.
牛|A cow's face with one horn poking up through the top.
魚|A fish: head, scaly body, and a flapping tail.
鳥|A bird with its tail feathers fanned out.
犬|A big 大 dog with one ear up 丶.
肉|A slab of meat with marbled fat.
茶|A plant 艹 between a person 人 and a tree 木: picking tea leaves.
飯|Food 飠 turned over 反 in the pan: a meal.
味|The mouth 口 isn't sure yet 未: taste it again.
野|Village 里 land handed out 予 as fields.
田|A rice field cut into squares by paths.
赤|A big 大 fire 火: glowing red.
青|A young shoot under the moon 月: fresh blue-green.
黒|A sooty chimney above the fire 灬: black.
真|Ten 十 eyes 目 checking the table: it's true.
同|One 一 mouth 口 under one cover 冂: everyone says the same.
不|One line 一 blocking the way: not.
特|A bull 牛 at the temple 寺: a special offering.
別|Bones and a knife 刂: cut them apart, separate.
有|A hand holding a piece of meat 月: have.
開|Two hands lift the bar 开 off the gate 門: open.
閉|A bar 才 across the gate 門: closed.
始|A woman 女 steps onto the stage 台: let's begin.
終|The thread 糸 runs out in winter 冬: the end.
起|Run 走 and get yourself 己 up: wake up.
帰|Grab the broom 帚: you're back home, time to sweep.
待|Step 彳 up to the temple 寺 and wait your turn.
持|Your hand 扌 at the temple 寺, holding the offering.
借|A person 亻 from long ago 昔 borrowed it and never gave it back.
貸|Money 貝 in place of 代 yours: lend.
売|A gentleman 士 under a roof 冖 on legs 儿, walking round to sell.
使|A person 亻 sent as an official 吏: use them.
作|A person 亻 sawing away 乍: make.
集|Birds 隹 all landing on one tree 木: gather.
写|Under a cover 冖, pass 与 out the copies.
映|The sun 日 in the centre 央 of the lake: a reflection.
去|Earth 土 left behind as you go out the door 厶: leave.
死|Bones 歹 and a kneeling person 匕: death.
切|Seven 七 swings of the knife 刀: cut.
注|Water 氵 from the master's 主 jug: pour.
計|Words 言 counting up to ten 十: measure.
建|A brush 聿 drawing the plan, long strides 廴 pacing it out: build.
研|Rub it on a stone 石 until it shines: polish, study hard.
究|Dig a hole 穴 nine 九 times deeper: investigate.
京|A tall building on a high base: the capital.
場|Earth 土 in the sun 昜: an open place.
屋|A roof 尸 where you arrive 至: a house, a shop.
館|Food 飠 for the officials 官: a grand hall.
室|Under the roof 宀 you arrive 至: a room.
堂|A grand 尚 hall on the earth 土.
台|A private 厶 mouth 口 on a little stand: a platform.
工|A carpenter's tool: craft.
業|A rack full of drums: business is booming.
公|Open up 八 what's private 厶: public.
代|A person 亻 swapping in with a stake 弋: replace, and what you pay for it.
度|A hand 又 measuring under a roof 广: degree, times.
以|A plough pulled by a person 人: by means of.
文|A pattern tattooed on someone's chest: writing.
字|A child 子 under the roof 宀 practising letters.
英|A plant 艹 in the centre 央 of the garden: excellent. エイ sounds like "Ei-ngland".
漢|Water 氵 and the Han river: Chinese.
画|A brush over a field 田 with a border 凵 round it: a picture.
品|Three boxes 口 stacked: goods.
紙|Thread 糸 from a family 氏 workshop, pressed into paper.
曜|The sun 日 and a bird's feathers: the days of the week fly by.
夕|A crescent moon at dusk: evening.
風|An insect 虫 blown under a sail 几: wind.
質|Two axes 斤 on a pile of money 貝: weigh up the quality.
足|A knee 口 above a foot: foot.
理|A jewel 王 in the village 里, cut along its natural lines: reason.
銀|A metal 金 that stops 艮 just short of gold: silver.
森|Three trees: a whole forest.
林|Two trees: a small wood.
池|Water 氵 that stretches 也 out: a pond.
光|A fire held up over a person: light.
暑|The sun 日 beating down on a person 者: hot.
寒|A roof 宀 with ice 冫 on the floor: cold even indoors.
暗|The sun 日 has gone and there's only sound 音: dark.
区|A box 匸 with an X marked inside: one ward of the city.
県|An eye 目 on a small 小 base, watching over the prefecture.
市|Cloth 巾 hung up at a market stall: market, city.
村|A tree 木 and a hand 寸: a farming village.
都|Someone 者 at the big village ⻏: the capital.
門|Two swinging doors: a gate.
太|Big 大 with an extra dot: fat, thick.
短|An arrow 矢 and a bean 豆: both short.
低|A person 亻 at the bottom 氐: low.
正|Stop 止 exactly at the line 一: correct.
好|A woman 女 hugging her child 子: love, like.
洋|Water 氵 and sheep 羊 on the far shore: the ocean, the West.
引|A bow 弓 and its string 丨: pull.
回|A box spinning inside a box: go round.
合|The lid fits the pot 口: they match.
進|A bird 隹 walking ⻌ forward (birds can't walk backwards): advance.
説|Words 言 that make it clear 兌: explain.
産|Stand up 立 and it's born 生: produce.
旅|A flag with people marching under it: travel.
菜|Plants 艹 picked 采 by hand: vegetables.
首|Hair on top of a head 自: the neck, the head.
声|A samurai 士 shouts: voice.
`;

// Kanji (all in the app) | how to tell them apart. Shown on every member's page.
const LOOKALIKE_TEXT = `
日目白自百|日 has one line inside, 目 two (an eye is taller). A drop on top: 白 white (on 日), 自 self (on 目). 百 is 白 with a lid 一.
人入|人 person: the long stroke is on the left (a body leaning forward). 入 enter: the long stroke is on the right, stepping in.
大犬太天|大 big. Dot top right = 犬 dog (its ear). Dot between the legs = 太 fat. Extra line on top = 天 sky.
土士|土 earth: the bottom line is longer (the ground is wide). 士 gentleman: the top line is longer.
午牛|牛 cow: the middle line pokes through the top like a horn. 午 noon: it doesn't.
右左|右 right has 口 (food to the mouth) and starts with the slash. 左 left has 工 (a tool) and starts with the flat line.
時待持特|All have 寺 on the right; the left tells you which: 日 sun = 時 time, 彳 step = 待 wait, 扌 hand = 持 hold, 牛 cow = 特 special.
休体|Both a person 亻: by a tree 木 = 休 rest; with a root 本 = 体 body.
買貸|Both have money 貝 at the bottom: a net 罒 on top = 買 buy; 代 on top = 貸 lend.
問間聞開閉|What's inside the gate 門: mouth 口 = 問 ask, sun 日 = 間 between, ear 耳 = 聞 hear, hands 开 = 開 open, bar 才 = 閉 close.
今会合|All start with the lid 人: + 一 and フ = 今 now, + 云 = 会 meet, + 一 and 口 = 合 fit.
夕多名外|夕 evening. Two stacked = 多 many. With 口 = 名 name. With 卜 = 外 outside.
木本林森|木 tree. Line at the root = 本. Two trees = 林 woods. Three = 森 forest.
見貝目|目 eye. On legs 儿 = 見 see. On two little feet ハ = 貝 shell.
少小|小 small: three strokes. 少 few: a fourth slash takes some away.
東車|車 cart: the box 日 has a line straight through and no feet. 東 east: the sun 日 inside a tree 木, with feet.
母毎海|母 mother. A sprout on top = 毎 every. Water 氵 beside 毎 = 海 sea.
主住注|主 master. Person 亻 + 主 = 住 live. Water 氵 + 主 = 注 pour.
京高|Both tall buildings: 高 tall has two boxes 口 stacked; 京 capital has one 口 on a 小 base.
魚鳥黒|Four dots at the bottom: the fish's tail 魚, the bird's tail feathers 鳥, the fire under the soot 黒.
千十|十 ten: a plain cross. 千 thousand: a slash on top.
力男|力 power. In a rice field 田 on top: 男 man.
`;

export const STORY = Object.fromEntries(STORY_TEXT.trim().split('\n').map(l => l.split('|')));
export const LOOKALIKES = LOOKALIKE_TEXT.trim().split('\n').map(l => { const [set, tip] = l.split('|'); return { set: [...set], tip }; });

// Parts whose meaning says the shape is only a leftover of the real sound part (書's 日 is what's left of 者) are not
// real sound families, so they are left out.
const NOT_REAL = /what's left of|\(once |^from /;
// shape → kanji sharing that sound part (plus the shape itself when it is a kanji in the app). Only groups of 2+.
export function soundFamilies(kanji, parts) {
  const fam = {};
  for (const k of kanji) for (const p of parts[k.ch] || []) {
    if ((p.role === 's' || p.role === 'ms') && p.shape && !NOT_REAL.test(p.en)) (fam[p.shape] ||= new Set()).add(k.ch);
  }
  for (const k of kanji) fam[k.ch]?.add(k.ch);
  return Object.fromEntries(Object.entries(fam).filter(([, s]) => s.size > 1).map(([sh, s]) => [sh, [...s]]));
}
