window.__QUIZ__ = window.__QUIZ__ || {};
window.__QUIZ__.en = {

love: {
  title:"Your Love Rhythm", sub:"Who you become in a relationship",
  lead:'Who are you<br><em>when you\'re in love</em>?',
  matchTitle:"How the two of you work",
  types:{
    planner:{name:"The Planner",en:"always one step ahead",tag:"Puts \u201Cus\u201D in the calendar",
      charge:"Getting things sorted out together", saying:"\u201CI already looked it up for you\u201D",
      love:"A weekend with a plan, hearing \u201Cwhat would I do without you\u201D, a table booked in advance",
      hate:"Last-minute changes, \u201Cwhatever you want\u201D, being left on read",
      secret:"It was never about control. They're scared that if nobody plans, the day gets ruined \u2014 and they check the weather before every date without telling you."},
    clingy:{name:"The Hugger",en:"closer is better",tag:"If we're together, it counts as a date",
      charge:"Being next to each other, even on separate phones", saying:"\u201CWhat are you doing right now?\u201D",
      love:"Hugs for no reason, a surprise \u201CI'm coming over\u201D, lying around doing nothing together",
      hate:"The silent treatment, being left on read, \u201CI need some space\u201D",
      secret:"When they say \u201Cit's fine,\u201D it is usually not fine. They're waiting for you to ask one more time."},
    timer:{name:"The Timekeeper",en:"on time, every time",tag:"Shows up on time, then goes home to recharge",
      charge:"A few hours alone, then showing up properly", saying:"\u201CI'll be there around seven\u201D",
      love:"Plans that hold, quiet time together, not having to explain themselves",
      hate:"Ten missed calls, spur-of-the-moment plans, talking while emotions are still hot",
      secret:"Quiet doesn't mean they don't care. They've usually thought about it more than anyone \u2014 they just haven't finished sorting it out."},
    kite:{name:"The Kite",en:"the string is still yours",tag:"Flies far, but you're still holding the string",
      charge:"Time alone, doing whatever they feel like", saying:"\u201CLet's see how it goes\u201D",
      love:"Spontaneous trips, an afternoon nobody has to know about, just the right amount of distance",
      hate:"Being asked where they are, too much closeness, having to agree on everything first",
      secret:"They look like the one who cares least. If you actually walked away, they'd take it the hardest."}
  },
  questions:[
    {q:"The whole weekend just opened up. First thought?",o:[
      ["Start planning \u2014 both days, together","planner"],
      ["Sleep in first, figure out the rest later","kite"],
      ["Who cares, let's just go out and decide on the way","clingy"],
      ["See what's on, then decide whether to make plans","timer"]]},
    {q:"They've been swamped for three days. Every reply is just \u201Ck\u201D",o:[
      ["Call them \u2014 hearing their voice is the only thing that helps","clingy"],
      ["Let them finish. This was always going to be their crunch week","timer"],
      ["Work out when they're likely free, then message at that time","planner"],
      ["Fine by me, I've got my own things going on","kite"]]},
    {q:"Date night. They say \u201Cwhatever you want\u201D",o:[
      ["Then let's just wander and eat whatever we walk past","kite"],
      ["Three options ready. Pulls them out immediately","planner"],
      ["Asks what kind of food they're in the mood for first","timer"],
      ["Great! Let's head out and work it out there","clingy"]]},
    {q:"The night after a fight, you —",o:[
      ["Work out what to say, then go and say it","planner"],
      ["Let it cool off. It usually sorts itself out in a few days","kite"],
      ["Can't stand the silence. Just want a hug, right now","clingy"],
      ["Think it through alone, talk properly tomorrow","timer"]]},
    {q:"Their friends made last-minute plans. You weren't invited",o:[
      ["Good \u2014 that frees me up to do my own thing","timer"],
      ["Want to know what time it ends, so I can plan around it","planner"],
      ["Doesn't bother me. Let them go have fun","kite"],
      ["Feels a bit left out, wants to ask if they can come","clingy"]]},
    {q:"One week before a trip, you are —",o:[
      ["Haven't thought about it. Will pack the night before","kite"],
      ["Itinerary done, meals included","planner"],
      ["Too excited to sleep, nothing packed","clingy"],
      ["My part is handled, the rest is up to them","timer"]]},
    {q:"What you're actually afraid of",o:[
      ["Everything I planned falling apart","planner"],
      ["Them suddenly not needing me","clingy"],
      ["Saying it and being told I'm overreacting","timer"],
      ["Being tied down. Reporting in just to breathe","kite"]]},
    {q:"What you most want from them",o:[
      ["To plan it for me, just once","planner"],
      ["To come closer without me having to ask","clingy"],
      ["To give me time, but not leave","timer"],
      ["To trust that I come back","kite"]]}
  ],
  pairs:{
    "planner|planner":{s:74,g:"You both put each other in the calendar, so neither of you ever gets forgotten. What you agree on actually happens \u2014 rarer in a relationship than it sounds.",r:"When your plans collide, neither of you wants to be the one who moves. And you spiral together: one starts worrying and the other picks it straight up.",t:"Keep one weekend a month with nothing planned at all. Make yourselves sit in it."},
    "planner|clingy":{s:84,g:"One handles the plan, one handles the mood, and the split happens by itself. The Hugger reminds the Planner that just being together was always enough.",r:"One is sorting out the itinerary while the other just wants to lie down and cuddle. Over time the Planner starts to feel like the only one putting effort in.",t:"Hugger, plan something yourself once in a while \u2014 even just booking a table. What the Planner wants isn't help, it's proof you were thinking about the two of you too."},
    "planner|timer":{s:66,g:"You're both on time, so you never waste energy waiting or wondering. \u201CWhere are you?\u201D barely exists between you.",r:"The Planner wants to plan together; the Timekeeper just wants their own part sorted. The Planner ends up feeling shut out, like you're on parallel tracks.",t:"Timekeeper, just say your plan out loud. You don't have to change it \u2014 the Planner wants to be in the loop, not in charge."},
    "planner|kite":{s:56,g:"One draws the map, the other walks you off it. The most surprising fit of the four \u2014 the Kite shows the Planner everything that wasn't in the plan.",r:"The Planner booked the restaurant; the Kite says \u201Clet's just wander\u201D at the door. One feels their effort was wasted, the other feels tied down.",t:"Kite, it's fine to want to change the plan \u2014 just say it before you leave the house, not outside the restaurant. Timing matters more than the content."},
    "clingy|clingy":{s:78,g:"You can be glued together all day without getting bored, and neither of you is the first to say it's time to go. The kind of sweet that makes other people wince.",r:"Nobody hits the brakes, so your world shrinks down to just the two of you. And when you fight, you both fall apart \u2014 neither of you is the calm one.",t:"Take turns being the one who says \u201Clet's do our own thing today.\u201D Not because the love faded, but because missing each other needs somewhere to grow."},
    "clingy|timer":{s:54,g:"One says the feelings out loud, the other quietly gets things done. What's missing between you isn't love, it's translation.",r:"The Hugger wants to settle it now; the Timekeeper needs to go quiet first. That gap gets read as \u201Cthey don't care about me\u201D almost every time.",t:"Timekeeper, try \u201Cgive me two hours and I promise I'll come back to this.\u201D Silence with a deadline is something the Hugger can actually wait through."},
    "clingy|kite":{s:44,g:"Neither of you performs. When one wants to be close they get very close, and when one wants to go they don't pretend otherwise. There are almost no hidden signals between you.",r:"One wants to get closer, one wants room. The more you chase, the more they drift \u2014 your only loop, but the big one.",t:"Kite, telling them where you are once does more than being asked ten times. One message breaks the whole cycle."},
    "timer|timer":{s:80,g:"You both understand why people need to be alone, so nothing needs explaining and nothing gets misread. The quiet between you is comfortable, not awkward.",r:"You're both too good at handling things internally. Small things stack up into big ones, and neither of you opens the conversation.",t:"Set a regular time just for \u201Chere's what's been on my mind.\u201D Don't wait until something's wrong."},
    "timer|kite":{s:72,g:"You both need space and neither of you pushes. A lot of couples never get that kind of breathing room.",r:"One wants a time agreed on, the other says \u201Cwe'll see.\u201D The number of plans that never happen slowly adds up, and then becomes the norm.",t:"Timekeeper, ask \u201Cwhat time\u201D one less time. Kite, give a rough answer one more time. Half a step each is enough."},
    "kite|kite":{s:64,g:"The freest pair of the four. Neither of you ties the other down, and you both stay whole people on your own.",r:"Free enough to forget to make plans at all. You're unlikely to argue your way out of this \u2014 but very likely to drift out of it, which is much harder to notice.",t:"Pick one ritual and keep it. Once a month is fine. Just don't leave all of it to chance."}
  }
},

inner: {
  title:"Map of Your Inner World", sub:"Where your energy comes from, and what drains it",
  lead:'Where does<br>your <em>energy</em> come from?',
  matchTitle:"How the two of you work",
  types:{
    otter:{name:"Sunny Otter",en:"says it out loud",tag:"Saying it out loud is the fix",
      charge:"After a long talk, or a good laugh with someone", saying:"\u201COkay so listen to this\u201D",
      love:"Someone who listens, a loud dinner table, being needed",
      hate:"Nobody replying, too long on their own, being told \u201Cyou're a lot\u201D",
      secret:"They're great at cheering everyone else up. When they're the one hurting, they often don't know who to go to."},
    bee:{name:"Busy Bee",en:"keeps moving",tag:"When it hurts, go finish something",
      charge:"Clearing the to-do list, doing one thing properly", saying:"\u201CI'm fine, let me just finish this\u201D",
      love:"Visible progress, being told they did well, things under control",
      hate:"Stopping, an empty day, \u201Cyou're overthinking it\u201D",
      secret:"They stay busy because the moment they stop, the thinking starts."},
    cat:{name:"Quiet Cat",en:"sees everything",tag:"Sees it clearly. Doesn't always say it",
      charge:"Walking around alone, taking photos, writing something down", saying:"\u201CIt's fine, really\u201D",
      love:"The right amount of distance, people who just get it, an afternoon nobody interrupts",
      hate:"Being pushed to take a side, over-enthusiastic rooms, \u201Cwhat are you actually thinking\u201D",
      secret:"Not saying it isn't not feeling it. They've decided nobody would fully get it anyway."},
    owl:{name:"Night Owl",en:"thinks it through",tag:"Every answer is already inside",
      charge:"Late at night, alone, the moment something finally clicks", saying:"\u201CLet me think about it\u201D",
      love:"Quiet, long stretches of being alone, the second a thing makes sense",
      hate:"Snap decisions, being rushed, rooms that are too loud",
      secret:"They overthink so much that they've already played the whole thing out in their head \u2014 and it never actually happened."}
  },
  questions:[
    {q:"Rough day. First thing you do when you get home?",o:[
      ["Call a friend and talk through the whole thing","otter"],
      ["Lights off, lie down, say nothing","owl"],
      ["Tidy up, do something, get out of my head","bee"],
      ["Headphones on, go walk somewhere","cat"]]},
    {q:"When you're feeling low, what you need most is",o:[
      ["Something to do. Don't leave me idle","bee"],
      ["Someone to talk to. No advice needed","otter"],
      ["To be left alone. Nobody reach out","owl"],
      ["To go somewhere else for a bit","cat"]]},
    {q:"A big group hangout just ended",o:[
      ["Not done yet \u2014 where are we going next?","otter"],
      ["Finally. The walk home is the best part","cat"],
      ["Wrecked. Going to need a whole day to recover","owl"],
      ["Already replaying everything I said wrong","bee"]]},
    {q:"A friend messages to say they're struggling",o:[
      ["Call them straight away and stay on until they laugh","otter"],
      ["Try to fix it \u2014 get them out of the house, do something","bee"],
      ["Think hard first, then send one long, careful reply","owl"],
      ["Send them a song, or just \u201CI'm here\u201D","cat"]]},
    {q:"A weekend to yourself. You usually —",o:[
      ["Stay home and do nothing. Staring at the wall counts","owl"],
      ["Go out alone and wander, take some photos","cat"],
      ["Find someone, anyone. Not spending it alone","otter"],
      ["Clear everything that's been piling up","bee"]]},
    {q:"When you've been misunderstood",o:[
      ["Explain immediately. Can't leave it like that","otter"],
      ["Let it go. The right people will get it","owl"],
      ["Prove it by doing, not by talking","bee"],
      ["It bothers me, but I won't chase them to explain","cat"]]},
    {q:"What you most fear people think of you",o:[
      ["Too emotional. Too much","otter"],
      ["Worthless the moment I stop","bee"],
      ["Cold. Hard to get close to","cat"],
      ["Overthinking everything. Hard to follow","owl"]]},
    {q:"What you actually need",o:[
      ["One person I don't have to cheer up","otter"],
      ["Someone saying \u201Cit's okay to stop\u201D","bee"],
      ["Someone who doesn't push, but stays","cat"],
      ["Someone who hears the whole thing without cutting in","owl"]]}
  ],
  pairs:{
    "otter|otter":{s:76,g:"You both recharge by talking, so everything gets laid out. Very little gets left to sit overnight.",r:"You both want to talk and nobody's listening. On a bad day you both need comforting at the same time, and neither of you has the energy to be the listener.",t:"Take turns being the listener. Ask \u201Cdo you have the energy right now?\u201D before you start."},
    "otter|bee":{s:80,g:"One gets the feelings out, the other gets the thing done. You work well side by side and it never gets heavy.",r:"The Otter wants to talk about how it felt; the Bee jumps straight to the fix. The Otter ends up feeling skipped over.",t:"Bee, listen all the way through before offering the solution. Even three more minutes changes it."},
    "otter|cat":{s:54,g:"One warm, one still. Both of you are a bit more yourselves around the other.",r:"The Otter wants to share, the Cat wants quiet. The Otter reads the silence as anger; the Cat finds the Otter a lot.",t:"Cat, when you go quiet, say \u201CI'm just tired, not upset.\u201D That one line stops the Otter spiralling."},
    "otter|owl":{s:60,g:"The biggest contrast of the four. The Otter pulls the Owl out of the house; the Owl slows the Otter down.",r:"The Otter wants it resolved now; the Owl can't speak until they've finished thinking. That gap gets read as coldness.",t:"Owl, just say \u201CI need time, but I am thinking about it.\u201D The Otter can wait through that."},
    "bee|bee":{s:68,g:"You both act instead of announce. You work together almost wordlessly \u2014 nothing needs assigning.",r:"Neither of you says how you feel. The task gets done and you call it closed, so none of it has anywhere to go.",t:"Book one hour a week where nothing gets done. Feelings only, no to-do list."},
    "bee|cat":{s:58,g:"Neither of you wants feelings laid out on the table, so being together costs very little energy.",r:"You both assume the other is fine. Neither of you is. Everything gets stuck on \u201CI thought you knew.\u201D",t:"Replace \u201CI thought you knew\u201D with one direct sentence. Short is fine."},
    "bee|owl":{s:46,g:"One finishes things, one thinks them through. On decisions that actually matter, the two of you together rarely get it wrong.",r:"The Bee uses doing to avoid thinking; the Owl uses thinking to avoid doing. The Bee reads it as stalling; the Owl reads it as acting without thought. You are both using the thing you're best at to dodge the thing you least want to face — of the four combinations, this is the lowest.",t:"Agree on a deadline to think until. When it's up, move even if it isn't resolved — but hear the Owl's last sentence before you do."},
    "cat|cat":{s:78,g:"You both understand distance, neither of you pushes, and being together is easy to breathe in.",r:"You're both so careful. This can last a very long time without ever getting closer.",t:"Once in a while, say the thing that's slightly too much. That's the only way it moves forward."},
    "cat|owl":{s:84,g:"The quietest pair. You can sit together saying nothing and it isn't awkward \u2014 that's rare.",r:"You're both running a lot internally and neither of you says it. Small misreadings turn into long-term distance.",t:"Set a standing time to say what's been on your mind. Don't wait for something to be wrong."},
    "owl|owl":{s:72,g:"You both go deep, so conversations skip the surface and land somewhere real almost immediately.",r:"You're both waiting for the other to start. Two people who think this much often end up with nothing happening at all.",t:"Whoever thinks of it first, say it. Don't wait for the right moment."}
  }
},

fight: {
  title:"How You Argue", sub:"Who you turn into when things get tense",
  lead:'Who do you become<br>when you <em>fight</em>?',
  matchTitle:"How you two fight",
  types:{
    hedgehog:{name:"The Firecracker",en:"burns out fast",tag:"Goes off at a touch, then it's over",
      charge:"Saying it, loudly, and then it's gone", saying:"\u201CThat is literally what I'm saying!\u201D",
      love:"You getting why they're upset, no dodging, sorting it out right now",
      hate:"\u201CCalm down\u201D, \u201Clet's talk later\u201D, silence",
      secret:"The one who comes in hottest is usually the one most afraid of being misread. The anger goes fast \u2014 the regret arrives just as fast."},
    puppy:{name:"Puppy Eyes",en:"can't find the words",tag:"Can't say what's wrong, only that it aches",
      charge:"One hug fixes half of it", saying:"\u201CNothing\u2026 it's nothing\u201D",
      love:"A hug, hearing \u201CI'm here\u201D, you coming over first",
      hate:"\u201CSo what do you want from me\u201D, being left standing there, you walking off",
      secret:"It isn't that they won't talk. It's that the tears come out before the words do, so they give up on talking."},
    turtle:{name:"The Shell",en:"back in a minute",tag:"Pulls in first, comes out once it's clear",
      charge:"Time alone, running the whole thing through again", saying:"\u201CI can't explain it right now\u201D",
      love:"Time, space, an afternoon with no follow-up questions",
      hate:"Being chased for an answer, forced to take a side on the spot, \u201Ctell me right now\u201D",
      secret:"Going quiet isn't not caring. It's the fear that whatever comes out will hurt you. Inside the shell, they're thinking about you the whole time."},
    penguin:{name:"The Cold Shoulder",en:"remembers everything",tag:"Says nothing, remembers everything",
      charge:"It fades with time, but never fully", saying:"\u201CSure.\u201D",
      love:"You reaching out first, you backing down first, you getting it without being told",
      hate:"\u201CJust say something\u201D, being pushed to react, pretending it never happened",
      secret:"When they say it's fine, it is not fine. They just don't want to explain it a second time."}
  },
  questions:[
    {q:"They just said something that really stung. First reaction?",o:[
      ["Fire back something worse, immediately","hedgehog"],
      ["Freeze, and feel your eyes go hot","puppy"],
      ["Say nothing. Leave the room","turtle"],
      ["Short laugh, \u201Cokay\u201D, then silence for the rest of the night","penguin"]]},
    {q:"Mid-fight, they say \u201Cso what do you actually want from me\u201D",o:[
      ["\u201CI want you to hear what I'm saying!\u201D","hedgehog"],
      ["\u201CWhatever you want\u201D","penguin"],
      ["\u201CI just wanted you to hold me\u201D","puppy"],
      ["\u201CI can't do this right now. Tomorrow\u201D","turtle"]]},
    {q:"Day two of not speaking",o:[
      ["Still angry, but waiting for them to go first","hedgehog"],
      ["Already cracked. Starting a random conversation","puppy"],
      ["Mostly thought it through. Getting ready to talk","turtle"],
      ["Could keep this up for a week","penguin"]]},
    {q:"They text an apology, but they've missed the point",o:[
      ["Reply \u201Cyou don't even know what I'm upset about\u201D","hedgehog"],
      ["Reply \u201Cit's fine\u201D and stay annoyed","penguin"],
      ["Let it go. At least they apologised","puppy"],
      ["Work out how to explain it, then send one long careful reply","turtle"]]},
    {q:"In a fight, the thing you hear most is \u2014",o:[
      ["\u201CYou're being too harsh\u201D","hedgehog"],
      ["\u201CYou never say anything\u201D","penguin"],
      ["\u201CI can't talk to you when you're crying\u201D","puppy"],
      ["\u201CYou always walk away\u201D","turtle"]]},
    {q:"After making up",o:[
      ["Needs one last dig to feel even","hedgehog"],
      ["Clings straight away, like nothing happened","puppy"],
      ["Wants to go over it once, so it doesn't repeat","turtle"],
      ["Fine on the surface. Filed away underneath","penguin"]]},
    {q:"What you're actually afraid of",o:[
      ["That they think I'm being unreasonable","hedgehog"],
      ["That they'll stop wanting me","puppy"],
      ["That I'll say something I can't take back","turtle"],
      ["That saying it wouldn't change anything","penguin"]]},
    {q:"If you could hit pause right before a fight",o:[
      ["I'd slow my voice down","hedgehog"],
      ["I'd get the crying under control first, then talk","puppy"],
      ["I'd say \u201Cgive me ten minutes\u201D before walking off","turtle"],
      ["I'd try to actually say it","penguin"]]}
  ],
  pairs:{
    "hedgehog|hedgehog":{s:74,g:"You're both direct, so everything lands on the table and neither of you keeps a private tally. It flares up fast and burns out fast.",r:"Two fires feeding each other. Neither will cool down first, each line gets sharper, and you both say things you don't actually mean.",t:"Agree on a pause signal. Whoever makes it, you both stop talking for ten minutes. No last word."},
    "hedgehog|puppy":{s:56,g:"One says it out loud, one wears it on their face. There's no hidden undertow between you.",r:"The Firecracker opens their mouth and Puppy Eyes is already crying. Then one gets more frantic and the other shuts down further \u2014 nobody's at fault, the tempos just don't match.",t:"Firecracker, halve the volume. Puppy, say the words \u201CI don't know how to explain it.\u201D Half a step each."},
    "hedgehog|turtle":{s:62,g:"One needs it now, one needs it thought through. What the Shell comes back with usually wins the Firecracker over.",r:"One wants now, one wants later. The Firecracker feels left hanging; the Shell feels cornered.",t:"Shell, say \u201Cgive me an hour and I will come back to this.\u201D With a deadline on it, the Firecracker can wait."},
    "hedgehog|penguin":{s:48,g:"One says all of it, one stores all of it. Neither of you actually lacks understanding of the other.",r:"The Firecracker gets louder, the Cold Shoulder gets quieter. One thinks they're still communicating; the other shut down a while ago. Of the four combinations, this is the one that most easily arrives at \u201Cforget it.\u201D",t:"Cold Shoulder, you don't have to answer now \u2014 but give them \u201CI heard you, I need time.\u201D What the Firecracker fears isn't fighting. It's talking into empty air."},
    "puppy|puppy":{s:80,g:"You both feel for each other so fast that fights barely start. One set of eyes goes red and the other folds.",r:"You're both waiting to be comforted first. The actual issue gets washed away by the tears, and afterwards neither of you remembers what it was about.",t:"After the hug, one more line: \u201Cso what part actually hurt?\u201D Otherwise next time plays out identically."},
    "puppy|turtle":{s:60,g:"Neither of you says anything cruel, so your fights leave almost no scars.",r:"One wants to be held, one wants room, and neither says so. Puppy thinks they've been abandoned; Shell thinks they're being considerate.",t:"Shell, hug them before you go. Those three seconds get Puppy through the next hour."},
    "puppy|penguin":{s:52,g:"One puts it on their face, one keeps it inside. The Cold Shoulder does see how hurt Puppy is \u2014 every time.",r:"Puppy keeps moving closer; the Cold Shoulder keeps stepping back. Puppy goes from hurt to scared; the Cold Shoulder goes from not wanting to speak to not being able to.",t:"Cold Shoulder, one gesture is enough. Don't talk. Just put your hand out. To Puppy that beats any explanation."},
    "turtle|turtle":{s:78,g:"You both know what \u201CI need to think\u201D means, so silence never gets read as coldness.",r:"You both pull in, then both wait for the other to come out. A small thing can sit there for three days.",t:"Set an outer limit \u2014 \u201Cnever overnight\u201D works. When it's up, whoever speaks first wins."},
    "turtle|penguin":{s:66,g:"Neither of you says the cruel thing in the heat of it, so your arguments rarely leave real damage.",r:"One goes quiet to think; the other goes quiet to stay quiet. Over time the Shell reads it as punishment, and the Cold Shoulder reads the Shell as no longer caring.",t:"Shell, once you've thought it through, go to them. Don't wait. The Cold Shoulder is never going to move first."},
    "penguin|penguin":{s:58,g:"You're both so quiet that nobody outside can tell you're fighting at all.",r:"Neither of you opens, so nothing happens \u2014 except the things keep stacking up. This doesn't blow up. It cools.",t:"Make a rule: whoever first thinks \u201Cforget it\u201D has to say it out loud. That phrase is the actually dangerous one."}
  }
},

chat: {
  title:"How You Text", sub:"Which kind of texter you are",
  lead:'Who lives in<br>your <em>chat window</em>?',
  matchTitle:"How you two text",
  types:{
    bolt:{name:"The Live Wire",en:"already typing",tag:"Replies on sight, one thought per message",
      charge:"Replied before the phone stopped buzzing", saying:"\u201CHERE!\u201D",
      love:"Instant replies, double-texts, a surprise voice note",
      hate:"Left on read, then \u201Ck\u201D three hours later",
      secret:"The speed isn't free time. It's caring. Those few minutes of waiting feel long to them."},
    readcat:{name:"Left on Read",en:"meant to reply",tag:"Saw it, thought about it, forgot to answer",
      charge:"Depends. Could be two hours, could be tomorrow", saying:"\u201Csorry was busy\u201D (they were not)",
      love:"Messages with no deadline, memes",
      hate:"\u201C?\u201D, \u201Cyou there\u201D, being asked why they didn't reply",
      secret:"It isn't avoidance. They answered you in their head and genuinely believe they hit send."},
    essay:{name:"The Essayist",en:"one more paragraph",tag:"Silent for hours, then 300 words",
      charge:"Slow, because they're still typing", saying:"\u201Cokay so for context\u201D",
      love:"Long serious messages, a real back-and-forth",
      hate:"\u201Cok\u201D, \u201Chaha true\u201D, a whole topic closed in one word",
      secret:"The length isn't rambling. It's fear of being misread. They reread it twice before sending."},
    sticker:{name:"Speaks in Memes",en:"a cat gif says it all",tag:"One sticker handles any conversation",
      charge:"Fast, because there's no typing involved", saying:"An image (usually a cat)",
      love:"Funny pictures, conversations with no homework",
      hate:"Long messages that need a real answer, \u201Cthoughts?\u201D",
      secret:"The stickers aren't emptiness. Saying the real thing in words makes them shy."}
  },
  questions:[
    {q:"Phone buzzes. It's them.",o:[
      ["Open it instantly, reply while walking","bolt"],
      ["Glance at it. Deal with it later","readcat"],
      ["Read it fully, work out the reply, then type","essay"],
      ["Send a sticker so they know you saw it","sticker"]]},
    {q:"They send one very long message",o:[
      ["Reply as you read, in five separate texts","bolt"],
      ["Finish it, then have no idea where to start","readcat"],
      ["Write them back something about the same length","essay"],
      ["\u201CGot it!\u201D plus a nodding gif","sticker"]]},
    {q:"The conversation is winding down",o:[
      ["Add one more thing. Not ready to stop","bolt"],
      ["Just stop replying","readcat"],
      ["Wrap it up, then open a new topic","essay"],
      ["Send a goodnight sticker","sticker"]]},
    {q:"They text \u201Cyou there?\u201D",o:[
      ["\u201CYES HI what's up\u201D","bolt"],
      ["Saw it, but want to know what it's about first","readcat"],
      ["\u201CI'm here \u2014 what's going on?\u201D","essay"],
      ["A single \u201C?\u201D sticker","sticker"]]},
    {q:"When it's serious, or a fight, your messages",o:[
      ["Come out one line at a time, fast","bolt"],
      ["Get short. Or stop entirely","readcat"],
      ["Get longer and more careful. It has to be clear","essay"],
      ["Still try to defuse it with a picture","sticker"]]},
    {q:"They've left you on read for a while",o:[
      ["Send another message","bolt"],
      ["Fine. Then I won't reply either","readcat"],
      ["Start wondering which line came out wrong","essay"],
      ["Send a \u201Chelloooo\u201D gif","sticker"]]},
    {q:"The thing that actually bothers you",o:[
      ["Waiting a long time for anything back","bolt"],
      ["Being chased with \u201Cwhy didn't you reply\u201D","readcat"],
      ["Something you wrote carefully getting an \u201Cok\u201D","essay"],
      ["The mood suddenly turning heavy","sticker"]]},
    {q:"What you most want from them",o:[
      ["To match your speed","bolt"],
      ["To stop treating replies as an obligation","readcat"],
      ["To actually read every line you wrote","essay"],
      ["To get what that picture meant","sticker"]]}
  ],
  pairs:{
    "bolt|bolt":{s:78,g:"You both reply instantly, so it reads like talking face to face. Nobody is ever waiting.",r:"There's no brake. A small thing can escalate into a real fight inside ten minutes.",t:"Move anything serious to a call or in person. Text moves too fast and drifts."},
    "bolt|readcat":{s:46,g:"One fast, one slow \u2014 at least you're not both glued to the phone all day.",r:"The Live Wire sends and starts waiting; Left on Read sees it and puts it down. One feels ignored, the other feels hunted. Of the four, this is the pair that misreads each other most.",t:"Left on Read, learn one line: \u201Csaw it, will reply tonight.\u201D Five words buys the other person a whole day of calm."},
    "bolt|essay":{s:64,g:"You both put real effort into talking. Neither of you fobs the other off.",r:"The Live Wire has sent five messages while the Essayist is still on paragraph one. One assumes they're being ignored; the other is busy writing carefully.",t:"Essayist, send \u201Ctyping, give me a minute\u201D first. Then the Live Wire stops piling on messages."},
    "bolt|sticker":{s:70,g:"You both reply fast and the mood stays light. It almost never goes quiet.",r:"The Live Wire wants to go deeper and gets a sticker back. Over time that reads as \u201Cthey don't really care.\u201D",t:"Sticker, type one real sentence a day. Not a long one. One is enough."},
    "readcat|readcat":{s:58,g:"Neither of you demands an instant reply, so there's room to breathe and nothing feels like work.",r:"You both put it down, and a thread can die for three days. It isn't distance \u2014 you genuinely both forgot.",t:"Pick a fixed time, like ten minutes before bed. Run it on habit, not on mood."},
    "readcat|essay":{s:54,g:"Neither of you is in a hurry, so when you do talk it goes somewhere real.",r:"The Essayist writes a long one; the cat reads it, thinks \u201CI'll answer when I have the energy,\u201D and never does. That one lands hard on the Essayist.",t:"Cat, even one line back is fine. To an Essayist, a reply matters more than a good reply."},
    "readcat|sticker":{s:66,g:"No pressure either way. One picture carries a whole day and neither of you owes the other anything.",r:"The chat is lively but shallow. When something real comes up, neither of you knows how to start.",t:"Save the serious things for a meal together. Don't leave them in the chat."},
    "essay|essay":{s:80,g:"You both finish your sentences, so misunderstandings are rare. Your chat reads like letters.",r:"Everything has to be spelled out. Sometimes a small thing takes five paragraphs and exhausts you both.",t:"Give yourselves a cap: if it isn't important, three sentences."},
    "essay|sticker":{s:50,g:"One keeps it complete, the other keeps it light \u2014 on paper you complement each other.",r:"The Essayist writes 300 words and gets a smiley gif. The Essayist feels dismissed; the Sticker just isn't good at saying it in words.",t:"Sticker, say how you feel in one sentence before the image. The image can still follow."},
    "sticker|sticker":{s:72,g:"Your chat is wall-to-wall images, it's funny, and it costs neither of you anything.",r:"Nothing ever gets said out loud. Great while things are good; when they aren't, you both perform fine.",t:"Agree on a code word \u2014 something like \u201Creal talk.\u201D Once it's said, no images from either of you."}
  }
},

tired: {
  title:"Running on Empty", sub:"Who you turn into when the battery dies",
  lead:'When you are <em>done</em><br>who do you become?',
  matchTitle:"Your low-battery manual",
  types:{
    offline:{name:"Airplane Mode",en:"back in a bit, promise",tag:"Disappears when drained. Answers nobody",
      charge:"Being alone, saying nothing, doing nothing", saying:"\u201CI need to be quiet for a while\u201D",
      love:"\u201CRest. I'm here.\u201D",
      hate:"\u201CWhat is WRONG with you\u201D, messages that keep arriving",
      secret:"Vanishing isn't anger. There's genuinely nothing left for talking. They do come back \u2014 it just takes time."},
    grit:{name:"Powering Through",en:"I'm fine (not fine)",tag:"\u201CI'm fine, I've got this\u201D \u2014 then collapses alone",
      charge:"Finishing everything, then sleeping like the dead", saying:"\u201CYeah, fine\u201D (not fine)",
      love:"\u201CI'll take this one. Go lie down.\u201D",
      hate:"\u201CYou should rest more\u201D (saying it changes nothing)",
      secret:"It isn't that they won't rest. Stopping makes them feel useless. The last stretch, the hardest one, nobody ever sees."},
    hug:{name:"Needs a Hug",en:"said it out loud",tag:"Says it out loud, and really does need someone there",
      charge:"Company, a hug \u2014 half of it lifts just from saying it", saying:"\u201CI'm so tired\u201D (five times a day)",
      love:"\u201CCome here. Hug.\u201D",
      hate:"\u201CEveryone's tired\u201D",
      secret:"\u201CI'm so tired\u201D isn't a problem handed to you to solve. It's checking that you're still there."},
    lowbat:{name:"Low Battery",en:"not mad at you",tag:"Never says tired, has patience for no one",
      charge:"One night's sleep. Fine again by morning", saying:"\u201C\u2026nothing\u201D (said sharply)",
      love:"\u201CGo to bed. The rest can wait till tomorrow.\u201D",
      hate:"\u201CWhy are you snapping at me\u201D",
      secret:"They're not angry at you. The battery is genuinely dead, and even speaking nicely costs power they don't have."}
  },
  questions:[
    {q:"Brutal week. You get home and\u2014",o:[
      ["Straight to your room, phone on silent","offline"],
      ["There's still stuff to finish. Finish it first","grit"],
      ["Text them: I'm so tired today","hug"],
      ["Want to roll your eyes at anyone who speaks","lowbat"]]},
    {q:"They ask \u201Care you okay?\u201D",o:[
      ["\u201CI'm fine, just let me be quiet\u201D","offline"],
      ["\u201CYeah, fine\u201D","grit"],
      ["\u201CNo. I'm so tired\u201D","hug"],
      ["\u201C\u2026it's nothing\u201D (tone says otherwise)","lowbat"]]},
    {q:"At your absolute limit, what you want most",o:[
      ["To vanish for a day where nobody can find me","offline"],
      ["To finish everything, then be tired","grit"],
      ["Someone next to me. No talking needed","hug"],
      ["For nobody to bother me","lowbat"]]},
    {q:"A friend asks you out last minute. You're wiped.",o:[
      ["Don't reply. Explain later","offline"],
      ["Go anyway. You said yes, so you go","grit"],
      ["\u201CI'm so tired today \u2014 another time?\u201D","hug"],
      ["\u201Cno\u201D, then leave it on read","lowbat"]]},
    {q:"When you're tired, what people say to you is\u2014",o:[
      ["\u201CYou've gone missing lately\u201D","offline"],
      ["\u201CYou need to stop pushing\u201D","grit"],
      ["\u201CYou say you're tired every single day\u201D","hug"],
      ["\u201CYou've been really snappy lately\u201D","lowbat"]]},
    {q:"After you've rested",o:[
      ["Drift back on your own, like nothing happened","offline"],
      ["Immediately pick up the next thing","grit"],
      ["Tell someone how rough that was","hug"],
      ["Snap back to normal, and feel a bit sorry","lowbat"]]},
    {q:"What you most fear people think of you",o:[
      ["Difficult. Hard to be around","offline"],
      ["Not capable. Not strong enough","grit"],
      ["A complainer","hug"],
      ["Bad-tempered","lowbat"]]},
    {q:"What you actually want someone to do",o:[
      ["Leave you alone, but know you'll come back","offline"],
      ["Just take the task. Don't ask first","grit"],
      ["Sit next to you and do nothing","hug"],
      ["Not hold those few sentences against you","lowbat"]]}
  ],
  pairs:{
    "offline|offline":{s:72,g:"You both know what disappearing means, so quiet never gets read as cold.",r:"You go dark at the same time and the place is silent for three days. It isn't a standoff, but it looks exactly like one.",t:"Before going dark, say \u201Crecharging, roughly this long.\u201D With an end on it, the other one doesn't spiral."},
    "offline|grit":{s:60,g:"Neither of you dumps feelings on the other. It's an independent, low-maintenance way to live.",r:"One disappears, one pushes through, and neither says a word. You both go down at the same time, and neither knew how long the other had been holding on.",t:"Once a week, one line: \u201Chow tired am I out of ten.\u201D A number is the fastest way to say it."},
    "offline|hug":{s:44,g:"One needs space, one needs company \u2014 said out loud, you could each teach the other something.",r:"The tireder Needs a Hug gets, the closer they move; the tireder Airplane Mode gets, the further they go. One concludes they're disliked, the other feels cornered with nowhere to hide. Of the four, this is the pair most likely to hurt at the same time.",t:"Airplane Mode, leave one line: \u201CI'm not pushing you away.\u201D Needs a Hug, give them a specific time to come back. Both of you need that sentence."},
    "offline|lowbat":{s:56,g:"Neither of you needs constant talking, so on a flat day you simply leave each other alone.",r:"Low Battery says something with an edge; Airplane Mode just vanishes instead of answering. One line can freeze you both for three days.",t:"Low Battery, say \u201CI'm running low\u201D before the sharp line. Airplane Mode will know not to take it at face value."},
    "grit|grit":{s:66,g:"You can both carry weight. Any brutal stretch, you'll get through it, and from outside you look unbreakable.",r:"You're both pushing, both saying \u201CI'm fine,\u201D and you burn down to the wick together. Nobody calls time.",t:"Appoint one of you as the brake, and swap. On their day, stop means stop \u2014 no debate."},
    "grit|hug":{s:62,g:"One can carry it, one can say it. Each covers exactly what the other is missing.",r:"Needs a Hug says \u201CI'm so tired.\u201D Powering Through says \u201Csame\u201D and keeps working. What was wanted was a pause and a hug, not a contest over who's more tired.",t:"Powering Through, put the task down for thirty seconds before you answer. Thirty seconds is enough."},
    "grit|lowbat":{s:52,g:"Neither of you says \u201CI'm done\u201D easily, so there's no emotional leverage between you.",r:"One says fine and never stops moving; one talks with an edge and is just as drained. You're both exhausted, and somehow both annoyed at each other.",t:"No serious conversations after 10pm. Neither of you is yourself at that hour."},
    "hug|hug":{s:76,g:"You both say it and you both want to comfort the other, so nobody is ever tired alone.",r:"You're both waiting to be held first. On the worst day it often turns into a contest over who's worse off.",t:"Call it out loud: \u201Cwho's rougher today.\u201D That one gets looked after. The other gets tomorrow."},
    "hug|lowbat":{s:48,g:"You both wear it on your face, so at least there's no guessing.",r:"Needs a Hug moves in exactly when Low Battery has no patience left. One gets hurt by the line; the other regrets it the second it's out.",t:"Low Battery, walk away for five minutes before you speak. Needs a Hug, learn one line: \u201Cgo charge, I'll wait.\u201D"},
    "lowbat|lowbat":{s:54,g:"You both know that \u201Cit's not about you\u201D state, so the sharp tone is easier to forgive.",r:"You're flat at the same time, everything comes out with an edge, and a small thing can blow up three times in a night. Both sorry by morning, then it repeats.",t:"Make \u201CI'm running low\u201D the code phrase. Once you've both said it, stop talking for the night and go to sleep."}
  }
},

romance: {
  title:"How You Fall", sub:"What you're like when you like someone",
  lead:'When you like someone<br>which one are <em>you</em>?',
  matchTitle:"How you two circle each other",
  types:{
    direct:{name:"The Straight Shooter",en:"says it first",tag:"Likes you, says so. No guessing games",
      charge:"Asks you out. Doesn't wait for a moment", saying:"\u201CI like you. Do you like me?\u201D",
      love:"A clear answer, either way",
      hate:"Left on read, vagueness, \u201Clet's be friends first\u201D",
      secret:"The more direct they sound, the more the rejection scares them. Going first is how they stop the waiting."},
    watcher:{name:"The Lurker",en:"types and deletes",tag:"Watches every story. Does nothing about it",
      charge:"Rereading the same chat alone at night", saying:"\u201C\u2026\u201D (typed, then deleted)",
      love:"An unprompted \u201Chey, what are you up to\u201D",
      hate:"Being caught, being asked \u201Cdo you like me?\u201D",
      secret:"It isn't nerve they lack. Saying it would cost them this exact distance, and the distance is comfortable."},
    giver:{name:"Acts of Service",en:"shows, never tells",tag:"Never says it. Does a hundred things instead",
      charge:"Quietly memorising every small thing you said", saying:"\u201CI was passing anyway\u201D (they were not)",
      love:"You noticing by yourself, then asking \u201Cwait, do you\u2026?\u201D",
      hate:"Doing all of it and having it taken as normal",
      secret:"The doing isn't selfless. Saying it out loud risks losing even the friendship."},
    hotcold:{name:"Hot and Cold",en:"runs when it's real",tag:"Comes close, then bolts. Doesn't know why either",
      charge:"Three intense days, then disappearing", saying:"\u201Cbeen a bit busy\u201D (they have not)",
      love:"Them still being there after the running",
      hate:"Things going too well. The other person getting serious",
      secret:"Bolting isn't a lack of feeling. It's feeling too much too fast and bracing for the fall."}
  },
  questions:[
    {q:"You barely know them, but you've noticed you care",o:[
      ["Find a reason to ask them out","direct"],
      ["Check their story every day. Do nothing","watcher"],
      ["Start quietly memorising what they like","giver"],
      ["Go intense for a few days, then go cold","hotcold"]]},
    {q:"Texting them, you type something and delete it",o:[
      ["Never. I send what I think","direct"],
      ["Five times. Then didn't send it at all","watcher"],
      ["Yes \u2014 rewrote it to sound less interested","giver"],
      ["Yes, then sent nine messages the next day","hotcold"]]},
    {q:"A friend asks \u201Cdo you like them?\u201D",o:[
      ["\u201CYeah\u201D","direct"],
      ["\u201CNo\u201D (yes)","watcher"],
      ["\u201CNot really\u201D, then changes the subject","giver"],
      ["\u201CHonestly no idea\u201D (genuinely no idea)","hotcold"]]},
    {q:"Someone new appears around them",o:[
      ["Ask them outright what the deal is","direct"],
      ["Go look at that person's profile","watcher"],
      ["Be even better to them","giver"],
      ["Start pulling away","hotcold"]]},
    {q:"The closest you ever got to saying it, you\u2014",o:[
      ["Said it","direct"],
      ["Did nothing at all","watcher"],
      ["Gave them something. Said nothing","giver"],
      ["Started saying it, then \u201Ckidding\u201D","hotcold"]]},
    {q:"They're leaving tomorrow",o:[
      ["Say it today","direct"],
      ["Go to the airport. Still don't say it","watcher"],
      ["Hide a letter in their bag","giver"],
      ["Don't go. Regret it","hotcold"]]},
    {q:"What you're actually afraid of",o:[
      ["The answer being no","direct"],
      ["Losing even what we have now","watcher"],
      ["Them taking all of it as normal","giver"],
      ["Being left after I finally meant it","hotcold"]]},
    {q:"If you could do it over",o:[
      ["I'd still go first","direct"],
      ["I'd try actually saying it","watcher"],
      ["I'd say it, not just do it","giver"],
      ["I'd stay instead of running","hotcold"]]}
  ],
  pairs:{
    "direct|direct":{s:80,g:"You both say it, so nobody is decoding anything. This kind of thing moves fast.",r:"It moves so fast there's barely a middle. Some feelings need the slow part to actually form.",t:"Hold something back sometimes. Not everything has to be said the day you think it."},
    "direct|watcher":{s:58,g:"One will say it; the other has been waiting for exactly that. The Shooter says the sentence the Lurker rehearsed for months.",r:"One direct question and the Lurker bolts. They wanted to arrive slowly, not be asked to decide on the spot.",t:"Shooter, swap \u201Cdo you like me\u201D for \u201Cwant to try that place Saturday.\u201D Give them a step that isn't a verdict."},
    "direct|giver":{s:66,g:"One says it, one does it, and both mean it. Nothing between you is performance.",r:"The Shooter thinks the Giver hides too much; the Giver thinks the Shooter moves too fast. You're one beat out of sync.",t:"Giver, add one sentence to one of the things you do. The sentence is all the Shooter actually wanted."},
    "direct|hotcold":{s:48,g:"One of you is steady enough to absorb the back-and-forth.",r:"The moment the Shooter gets serious, Hot and Cold wants out. The Shooter reads it as being played; it's usually fear.",t:"Hot and Cold, before you vanish, say \u201CI need a few days.\u201D The Shooter can wait. They can't guess."},
    "watcher|watcher":{s:52,g:"You both notice everything, including each other's smallest moves. That attentiveness is rare.",r:"You're both waiting for the other to open, so nothing happens. Three years later, at a friend's wedding, you find out it was mutual the whole time.",t:"Whoever first thinks \u201CI wish I'd said something back then\u201D \u2014 say it now."},
    "watcher|giver":{s:62,g:"One watches closely, one does things carefully. You are both trying very hard, in silence.",r:"One quietly watching, one quietly doing, neither saying anything. This can run for two years.",t:"Giver, put a note with the next thing you give them. The Lurker will understand a note."},
    "watcher|hotcold":{s:44,g:"Neither of you needs a label, so you can live in the ambiguity for a long time.",r:"Hot and Cold moves in and the Lurker takes it as real; Hot and Cold pulls back and the Lurker retracts everything. A few rounds of that and the Lurker breaks first.",t:"Hot and Cold, name where you actually are right now. The Lurker takes every single signal literally."},
    "giver|giver":{s:74,g:"You're both quietly looking after each other. It's a comfortable thing and you almost never clash.",r:"You're both waiting to be noticed, and neither says it. Eventually one of you thinks \u201CI do all this and you feel nothing.\u201D",t:"Take turns naming one thing: \u201CI did that because I like you.\u201D One at a time is enough."},
    "giver|hotcold":{s:50,g:"The Giver's steadiness is the exact thing Hot and Cold needs most.",r:"The more the Giver gives, the more Hot and Cold wants to run. Then the Giver gives harder, and it loops.",t:"Giver, stop adding. Stop for a week. Given room, they usually come back on their own."},
    "hotcold|hotcold":{s:56,g:"You both know the pull-and-bolt feeling, so neither holds it against the other.",r:"You're both running, so it stays permanently about-to-start. Neither will stand still first.",t:"Pick a date. On that day neither of you is allowed to run. Count from there."}
  }
},

money: {
  title:"How You Spend", sub:"What money looks like leaving your hands",
  lead:'When money leaves your hands<br>it moves like <em>which one</em>?',
  matchTitle:"Your money manual",
  types:{
    saver:{name:"The Squirrel",en:"saves on principle",tag:"Money has to be visible to feel safe",
      charge:"The number in the account going up", saying:"\u201CLet me think about it\u201D (then doesn't buy it)",
      love:"Sales, stocking up, paying less than list price",
      hate:"Buying something and never using it. Being called stingy",
      secret:"The saving isn't about being poor now. It's about never going back to how it felt then."},
    ledger:{name:"The Spreadsheet",en:"knows every cent",tag:"Every cent accounted for, for later",
      charge:"Knowing exactly where every ringgit went", saying:"\u201CHow much budget is left this month?\u201D",
      love:"Planned big purchases, investments, insurance",
      hate:"Spending that can't be traced. Other people being careless",
      secret:"Tracking it that closely is how they prove to themselves they're actually moving forward."},
    gifter:{name:"Always Treating",en:"buys for you first",tag:"Won't buy it for themselves. Buys it for you",
      charge:"The people around them being happy", saying:"\u201COh, they'd love this\u201D",
      love:"Picking up the bill, giving gifts, that surprised face",
      hate:"Giving something that lands flat. Ending up with nothing themselves",
      secret:"Buying for someone else is easy. Buying for themselves comes with guilt."},
    joy:{name:"Life Is Now",en:"no regrets, no savings",tag:"Being happy right now beats everything",
      charge:"Being able to afford it the moment they want it", saying:"\u201CYou only live once\u201D",
      love:"Concerts, trips, whatever they want to eat tonight",
      hate:"The limited thing they missed. The trip they skipped to save money",
      secret:"They can save. They're just afraid of saving right through the years when they could have gone."}
  },
  questions:[
    {q:"Money just landed in your account. First thing you do",o:[
      ["Move some into savings","saver"],
      ["Open the tracker and allocate it","ledger"],
      ["Think about what to get for who","gifter"],
      ["Buy yourself a good meal","joy"]]},
    {q:"Something you want, slightly too expensive",o:[
      ["Into the cart. Wait for a sale","saver"],
      ["Check if there's budget left this month","ledger"],
      ["Realise a friend would like it too. Consider two","gifter"],
      ["Just buy it. Being happy matters more","joy"]]},
    {q:"Friends want dinner, RM80 each",o:[
      ["\u201CI'm trying to cut back lately\u201D","saver"],
      ["Go, but log it under this month's social budget","ledger"],
      ["Go, and probably fight for the bill","gifter"],
      ["Go, and want a second round after","joy"]]},
    {q:"What's in your cart right now",o:[
      ["A pile of things waiting for a sale","saver"],
      ["The few things you'd already decided on","ledger"],
      ["Someone else's birthday present","gifter"],
      ["Things you added ten minutes ago","joy"]]},
    {q:"What people say about you most",o:[
      ["\u201CYou're so careful with money\u201D","saver"],
      ["\u201CYou track even THAT?\u201D","ledger"],
      ["\u201CYou don't have to treat me\u201D","gifter"],
      ["\u201CWhere does your money even go\u201D","joy"]]},
    {q:"Looking back at a year of spending",o:[
      ["Check how much got saved","saver"],
      ["Check where it went over","ledger"],
      ["Realise most of it went on other people","gifter"],
      ["Don't want to look","joy"]]},
    {q:"What you're actually afraid of",o:[
      ["Needing money suddenly and not having it","saver"],
      ["Losing control of it","ledger"],
      ["Giving that much and it meaning nothing to them","gifter"],
      ["Getting old having done none of it","joy"]]},
    {q:"Ten thousand lands in your lap",o:[
      ["All of it into savings","saver"],
      ["Work out the split first","ledger"],
      ["Take the family somewhere good","gifter"],
      ["Book the flight","joy"]]}
  ],
  pairs:{
    "saver|saver":{s:74,g:"You both save, so financially you're solid. Nobody is burning anything.",r:"Neither of you will spend, including on the things worth spending on. You may end up with far fewer memories than you could have had.",t:"Set an amount each month you are REQUIRED to spend. Not spending it is not allowed."},
    "saver|ledger":{s:78,g:"One saves, one calculates. Of the four combinations this is the most financially stable.",r:"So stable that \u201Cis it worth it\u201D can take half an hour. A dinner turns into an analysis.",t:"Don't discuss small decisions. Under a set amount, whoever wants it just buys it."},
    "saver|gifter":{s:54,g:"One holds, one gives. It balances out.",r:"Every gift the Gifter buys physically hurts the Squirrel. One sees waste; the other feels misunderstood.",t:"Agree on a gift budget. Inside it the Gifter is free and the Squirrel says nothing."},
    "saver|joy":{s:42,g:"One brakes, one accelerates \u2014 in theory, complementary.",r:"In practice it's an argument every time money moves. The Squirrel can't sleep after seeing the statement; Life Is Now feels imprisoned. Of the four, this pair fights about money most.",t:"Separate the money. One joint account for shared costs; the rest is each person's own, no questions."},
    "ledger|ledger":{s:72,g:"You both know the numbers, so nothing is hidden and nobody has secret spending.",r:"You're both managing, which can turn into auditing each other. Money becomes exhausting.",t:"Take turns being in charge for a stretch. Whoever's off duty doesn't get to check."},
    "ledger|gifter":{s:58,g:"One holds the big picture, one holds the relationships. Your money has warmth and a floor under it.",r:"The Gifter's spending is usually spontaneous, and spontaneous is exactly what the Spreadsheet can't stand.",t:"Create a \u201Cpeople budget\u201D \u2014 a fixed amount each month. Inside it the Gifter does whatever they want."},
    "ledger|joy":{s:48,g:"One takes care of later, one takes care of now. Together that's an actual life.",r:"Life Is Now spends fast; the Spreadsheet reconciles slow. One feels dragged down, the other feels policed.",t:"Spreadsheet, give Life Is Now a monthly \u201Cno-explanation\u201D amount. When it's gone it's gone, but don't ask where it went."},
    "gifter|gifter":{s:70,g:"You're both looking after each other. It's genuinely warm, and you each want the other to have it first.",r:"You're both giving and nobody is minding the household money. By month's end you're both empty.",t:"Save first, every month, automatically. Spoil each other out of what's left."},
    "gifter|joy":{s:56,g:"You both know how to spend. Life is full and nobody is the buzzkill.",r:"One spends on others, one on themselves, and neither saves. The joy is real; the safety net isn't there.",t:"Automate it. On payday a set amount leaves the account on its own. You can't spend what you can't see."},
    "joy|joy":{s:62,g:"You both live in the present, so you will end up with more memories than anyone you know.",r:"Nobody saves. The good times are very good, and when something goes wrong neither of you can cover it.",t:"Open an account that takes both of you to withdraw from, for emergencies only."}
  }
},

home: {
  title:"Your Role at Home", sub:"Where you actually stand in your family",
  lead:'In your family<br>where do you <em>stand</em>?',
  matchTitle:"How your family works",
  types:{
    carry:{name:"The Reliable One",en:"always the one",tag:"Everything lands on them, and they take it",
      charge:"Everyone asks them, and they've never said no", saying:"\u201CI'll do it\u201D",
      love:"\u201CThank you \u2014 that must have been a lot\u201D",
      hate:"\u201CIsn't that just what you're supposed to do?\u201D",
      secret:"They are tired. Nobody has ever asked, so eventually they assumed it was simply their share."},
    speak:{name:"The Loud One",en:"the one who says it",tag:"The only one who argues \u2014 and the only one who names the problem",
      charge:"Fights the hardest, and some things only changed because of them", saying:"\u201CWhy can't we talk about it?\u201D",
      love:"\u201CYou were right\u201D",
      hate:"\u201CYou just don't understand how things work\u201D",
      secret:"The one called difficult is usually the one who cares most. People who don't care don't bother fighting."},
    quiet:{name:"The Easy One",en:"whatever works",tag:"Fine with anything. Fine with whatever",
      charge:"No opinions \u2014 and nobody asks for theirs", saying:"\u201CEither is fine\u201D",
      love:"\u201CWhat about you? What do you want?\u201D",
      hate:"\u201CYou don't mind anyway\u201D",
      secret:"They have opinions. Saying them never changed anything, so eventually it stopped being worth it."},
    own:{name:"Behind the Door",en:"comes out for dinner",tag:"Doesn't fight. Doesn't take part either",
      charge:"At home like a guest. Appears when needed", saying:"\u201CI'm in my room\u201D",
      love:"Someone knocking to ask if they want to come along",
      hate:"\u201CIt makes no difference whether you're here\u201D",
      secret:"The closed door isn't a rejection of the family. It's not having found a place in it."}
  },
  questions:[
    {q:"Your family has a decision to make (moving, a big purchase, where to spend the holiday)",o:[
      ["It ends up being me who handles it","carry"],
      ["I say what I think, even if nobody agrees","speak"],
      ["Whatever they decide is fine","quiet"],
      ["I'll just go along with it on the day","own"]]},
    {q:"Your parents are fighting",o:[
      ["Step in. Calm both sides","carry"],
      ["Say \u201Cdo you know how exhausting this is\u201D","speak"],
      ["Leave the room. Wait it out","quiet"],
      ["Put headphones on","own"]]},
    {q:"Someone at home needs help \u2014 a lift, an errand, care",o:[
      ["I'm the first person they think of","carry"],
      ["I ask why it's always the same person doing it","speak"],
      ["If they call me, I go","quiet"],
      ["I'm usually not around","own"]]},
    {q:"What friction with your family is usually about",o:[
      ["I do all of it and nobody sees it","carry"],
      ["How we talk to each other. Different values","speak"],
      ["There isn't much. I don't bring things up","quiet"],
      ["They think I'm cold","own"]]},
    {q:"Your family describes you as",o:[
      ["\u201CThe dependable one\u201D","carry"],
      ["\u201CThe difficult one\u201D","speak"],
      ["\u201CThe easy one\u201D","quiet"],
      ["\u201CThe one you can never find\u201D","own"]]},
    {q:"Big family gathering. Where are you?",o:[
      ["In the kitchen, clearing up, hosting","carry"],
      ["Debating with a relative","speak"],
      ["In the corner on your phone, answering when asked","quiet"],
      ["Back in your room once you've eaten","own"]]},
    {q:"What you actually want",o:[
      ["Someone to take some of it","carry"],
      ["Someone to actually hear me out once","speak"],
      ["Someone to ask what I want","quiet"],
      ["To stop being asked why I don't come out","own"]]},
    {q:"One thing you'd change about how home feels",o:[
      ["Stop defaulting everything to me","carry"],
      ["Be able to talk without it becoming a fight","speak"],
      ["Have someone listen when I do speak","quiet"],
      ["Separate space, but still a family","own"]]}
  ],
  pairs:{
    "carry|carry":{s:68,g:"You're both carrying it, so nothing in this family falls over.",r:"You both carry, neither says so, and then you quietly resent each other for \u201Cdoing so much more.\u201D",t:"Write down who does what. What the reliable ones fear isn't the work \u2014 it's going unseen."},
    "carry|speak":{s:72,g:"One does, one says. The Loud One is often arguing on behalf of the Reliable One.",r:"The Reliable One thinks \u201Cyou talk, I still do the work.\u201D The Loud One thinks \u201Cwhy won't you speak for yourself.\u201D",t:"Loud One, before the next argument, ask \u201Cdo you want me to say something?\u201D Don't decide for them."},
    "carry|quiet":{s:60,g:"One carries, one causes no trouble. There is almost no conflict here.",r:"One takes everything, the other takes nothing, and resentment builds on one side while the other has no idea.",t:"Reliable One, ask out loud. The Easy One genuinely just hasn't been asked."},
    "carry|own":{s:50,g:"One looks after the family, one adds no burden. On the surface it's fine.",r:"The Reliable One thinks \u201CI'm holding this family alone\u201D; Behind the Door thinks \u201Cnobody needs me anyway.\u201D Both of you have it wrong.",t:"Reliable One, find one job only they can do, and give it to them. The door opens for being needed."},
    "speak|speak":{s:56,g:"You both say it, so there's no subject this family can't touch.",r:"You both say it, neither backs down, and one dinner can hold three arguments.",t:"One thing at a time. Finish it before the next one opens."},
    "speak|quiet":{s:52,g:"One opens things up, one keeps the room from falling apart.",r:"The Loud One assumes the Easy One has no view. They do \u2014 they just don't say it. Over time one becomes the spokesperson and the other has even less voice.",t:"Loud One, finish, then stop and ask \u201Cand you?\u201D Don't say it for them."},
    "speak|own":{s:58,g:"Neither of you performs or swallows things. What's between you is real.",r:"One wants it out in the open, the other doesn't want to talk. The Loud One follows them to the door; Behind the Door shuts it harder.",t:"Loud One, don't follow them in. Wait in the living room. They do come out \u2014 just slower."},
    "quiet|quiet":{s:64,g:"Neither of you fights for anything, so home is calm and nobody gets hurt.",r:"Neither has opinions, so this family's decisions are permanently made by other people. You both end up feeling it isn't quite your home.",t:"Once a month, each say one thing starting with \u201Cwhat I'd actually like is\u2026\u201D Saying it to each other is enough."},
    "quiet|own":{s:62,g:"Neither of you argues. You're quiet in parallel and you don't intrude on each other.",r:"One is present but silent, the other isn't present. The family has you both, and also somehow doesn't.",t:"Start with one small thing together \u2014 a grocery run. No talking required. Just go."},
    "own|own":{s:54,g:"You both understand needing your own space, so neither drags the other out.",r:"Two closed doors, and this family is now just the people you pass at dinner.",t:"Pick a fixed time, even just supper together. Closeness runs on frequency, not depth."}
  }
},

circle: {
  title:"Your Role in the Group", sub:"What kind of presence you are among friends",
  lead:'In that group<br>what kind of <em>presence</em> are you?',
  matchTitle:"How you two work as friends",
  types:{
    host:{name:"The Organiser",en:"always the one asking",tag:"Without them, nobody ever actually meets",
      charge:"Always the one opening the topic, naming a date, chasing people", saying:"\u201CWho's in? Give me a headcount\u201D",
      love:"Everyone turns up, and everyone has a good time",
      hate:"Sending it to the group and getting nothing back",
      secret:"The organising isn't about loving a crowd. It's the fear that if nobody arranges it, everyone quietly drifts apart."},
    spark:{name:"The Energy",en:"saves the room",tag:"When the room goes flat, they're the one who rescues it",
      charge:"Catching the dead line, dropping the meme, carrying the awkward bit", saying:"A reaction image",
      love:"The whole table laughing at once",
      hate:"Finally being serious and nobody taking it seriously",
      secret:"The one always joking is usually the one who has no idea how to say they're not okay."},
    advisor:{name:"The One You DM",en:"quiet until it matters",tag:"Doesn't love the crowd, but everyone messages them privately",
      charge:"Says little. When they do, it's the point", saying:"\u201CI think you could do it like this\u201D",
      love:"Someone saying \u201Cthank god I asked you\u201D",
      hate:"Only being remembered when something goes wrong",
      secret:"Everyone comes to them for advice. Almost nobody asks how they're doing."},
    ghost:{name:"The Ghost",en:"back after six months",tag:"Silent for six months, then it's like no time passed",
      charge:"Reads everything. Replies to almost none of it", saying:"\u201COMG it's been so long\u201D (three months late)",
      love:"Not seeing someone for ages and there's still no distance",
      hate:"Nobody thinking of them for the next one",
      secret:"Not showing up isn't not caring. It's feeling like there's no way back into a conversation that moved on without them."}
  },
  questions:[
    {q:"Someone in the group says \u201Cit's been ages, should we meet?\u201D",o:[
      ["Immediately start asking when and where","host"],
      ["\u201C+1\u201D and a sticker","spark"],
      ["Let them decide. Give an opinion if asked","advisor"],
      ["See it, mean to reply later (then forget)","ghost"]]},
    {q:"The day of",o:[
      ["Arrive early. Hold the place","host"],
      ["Drive the conversation so everyone gets a turn","spark"],
      ["Sit and listen. Add something occasionally","advisor"],
      ["Late, but completely at ease the moment you arrive","ghost"]]},
    {q:"The conversation dies halfway",o:[
      ["Change the subject, or suggest going somewhere else","host"],
      ["Tell a joke, or a story where you're the idiot","spark"],
      ["Don't see a silence as a problem","advisor"],
      ["Go on your phone","ghost"]]},
    {q:"A friend is going through something",o:[
      ["Rally everyone to help","host"],
      ["Make them laugh first","spark"],
      ["DM them. Think it through properly","advisor"],
      ["Wouldn't know. You usually find out last","ghost"]]},
    {q:"The group chat",o:[
      ["I send the most messages in it","host"],
      ["I handle the stickers and the replies","spark"],
      ["I rarely post, but I read everything","advisor"],
      ["99+ unread","ghost"]]},
    {q:"Everyone's talking about something you weren't part of",o:[
      ["\u201CWait what? Tell me\u201D","host"],
      ["Act like you know, laugh along","spark"],
      ["Work it out from context. No need to ask","advisor"],
      ["Let it go. Not important","ghost"]]},
    {q:"What you're actually afraid of",o:[
      ["That if I stop organising, this group just ends","host"],
      ["That when I'm serious, nobody takes it seriously","spark"],
      ["Only being remembered when something breaks","advisor"],
      ["Nobody thinking of me for the next one","ghost"]]},
    {q:"What you most want to hear",o:[
      ["\u201CI'll organise it this time\u201D","host"],
      ["\u201CAre you okay?\u201D \u2014 the real kind","spark"],
      ["\u201CHow have you been?\u201D","advisor"],
      ["\u201CYou have to come next time\u201D","ghost"]]}
  ],
  pairs:{
    "host|host":{s:70,g:"You both organise, so this group will never quietly dissolve.",r:"You both want to run it, so plans collide. And you're both giving, both tired, both waiting for the other to say thanks.",t:"Split it: one does the date, one does the venue. Don't both run the whole thing."},
    "host|spark":{s:84,g:"One gets people there, one makes them want to stay. This is the strongest pairing in any friend group.",r:"You both work the room, and sometimes it's so full that the quiet friends can't get in.",t:"Leave ten unstructured minutes every time you meet. The quiet ones need the gap to speak."},
    "host|advisor":{s:72,g:"One moves, one thinks. When the Organiser charges ahead, the Advisor is the one who pulls them back.",r:"The Organiser finds the Advisor cold; the Advisor finds the Organiser loud.",t:"Organiser, ask \u201Cwhat do you reckon?\u201D before you plan. The Advisor will answer when asked."},
    "host|ghost":{s:52,g:"One keeps looking for people, one barely surfaces \u2014 but the Organiser never writes anyone off.",r:"The Organiser keeps messaging; the Ghost keeps leaving it on read. The Organiser gets tired, and the Ghost gets more embarrassed to reply.",t:"Organiser, switch to twice a year and make it \u201Cyou have to come to this one.\u201D Ask less often and they'll actually show up."},
    "spark|spark":{s:76,g:"Together you make the whole group loud and happy. Silence doesn't happen.",r:"You're both performing and nobody says the real thing. Great when things are good; when they aren't, you both act fine.",t:"Agree on a code phrase for \u201Cserious now.\u201D Once it's said, no jokes."},
    "spark|advisor":{s:66,g:"One keeps it light, one keeps it real. Between you the group is both funny and fine.",r:"The Energy keeps playing, and the Advisor feels like nobody listens when it matters.",t:"Advisor, open with \u201CI mean this one seriously.\u201D The Energy will drop the bit when they hear it."},
    "spark|ghost":{s:58,g:"Neither of you applies pressure. The Ghost likes the Energy best \u2014 no explaining where they've been.",r:"Neither of you initiates. The friendship runs on happening to cross paths, and when you don't, it actually goes quiet.",t:"Energy, send the Ghost a picture now and then. No words needed. One image does it."},
    "advisor|advisor":{s:74,g:"Neither of you needs the crowd, but when you do talk it goes deep fast.",r:"You're both waiting for the other to start, and neither initiates. Six months can pass.",t:"Fix one call a month. Not a meet-up \u2014 half an hour on video is enough."},
    "advisor|ghost":{s:62,g:"Neither of you needs constant contact, and the friendship doesn't fade for it. It's a low-effort, high-trust thing.",r:"One only speaks when asked, one only speaks when they surface. Nobody goes first.",t:"Advisor, ask \u201Chow have you been\u201D once. The Ghost has been waiting for someone to ask first."},
    "ghost|ghost":{s:48,g:"You both understand that not talking isn't not caring, so neither holds it against the other.",r:"You're both waiting for the other to reach out, and three years go by. The feeling is still there; the friendship isn't.",t:"Send \u201Cyou alive?\u201D right now. You're both waiting for that message and both too awkward to send it."}
  }
},

future: {
  title:"You in Ten Years", sub:"Where the choices you're making now lead",
  lead:'Ten years from now<br>which one are you <em>most likely</em> to be?',
  matchTitle:"Your next ten years, together",
  types:{
    rooted:{name:"Settled",en:"this is enough",tag:"A home, a job you know, the same few friends",
      charge:"A fixed route, fixed people, knowing what tomorrow looks like", saying:"\u201CThis is enough\u201D",
      love:"Not jumping around back then \u2014 it's why there's someone to eat dinner with now",
      hate:"The place you never got to",
      secret:"Choosing stability isn't a lack of ambition. It's knowing early exactly what you wanted."},
    roam:{name:"Still Moving",en:"haven't seen enough",tag:"Lived in a lot of places. Seen a lot",
      charge:"A suitcase that never fully gets unpacked", saying:"\u201CI haven't seen enough yet\u201D",
      love:"Going when you did \u2014 otherwise you'd still be wondering",
      hate:"The friends who stayed, who all have homes now",
      secret:"What frightens someone always in motion isn't exhaustion. It's realising one day that nowhere is waiting for them."},
    craft:{name:"Ten Years In",en:"just starting to get it",tag:"One thing for ten years, done the way almost nobody can",
      charge:"The same work every day, slightly different every day", saying:"\u201CI'm only just starting to understand it\u201D",
      love:"Not swapping to something else halfway",
      hate:"The other versions of your life you never tried",
      secret:"Going the distance isn't superior discipline. It's finding early the one thing that doesn't hurt to do."},
    seeking:{name:"Still Looking",en:"still looking",tag:"Not settled yet. Still trying things",
      charge:"Another new direction, another fresh start", saying:"\u201CStill looking \u2014 but I haven't stopped\u201D",
      love:"Not settling for something just to be settled",
      hate:"The people who knew what they wanted from the start",
      secret:"Still looking after ten years isn't losing. Plenty of people simply stopped asking themselves the question earlier."}
  },
  questions:[
    {q:"An opportunity comes up, but it means moving far away",o:[
      ["No. I have a life here already","rooted"],
      ["Go. Why wouldn't I","roam"],
      ["Depends whether I can keep doing my thing there","craft"],
      ["Tempted \u2014 but what happens to all of this?","seeking"]]},
    {q:"What \u201Cdoing well\u201D looks like to you",o:[
      ["A settled home and settled people","rooted"],
      ["Having been a lot of places. Having stories","roam"],
      ["Being respected for one particular thing","craft"],
      ["Still having a lot of options open","seeking"]]},
    {q:"A friend asks what you're doing these days",o:[
      ["A clear answer. Same thing for years","rooted"],
      ["Something they've never heard of","roam"],
      ["One very specific thing you could talk about for an hour","craft"],
      ["\u201CUh\u2026 trying a few things right now\u201D","seeking"]]},
    {q:"Three years into something, and it's gone stale",o:[
      ["Stale or not, I'll keep going","rooted"],
      ["Drop it. Go do something else","roam"],
      ["Go deeper \u2014 stale means not deep enough yet","craft"],
      ["Start looking for the next thing","seeking"]]},
    {q:"What you're most afraid of wasting",o:[
      ["The chance to settle","rooted"],
      ["These years while I can still move","roam"],
      ["Everything I've already built up","craft"],
      ["The time spent going the wrong way","seeking"]]},
    {q:"What you five years ago would say about you now",o:[
      ["\u201CAbout what I expected\u201D","rooted"],
      ["\u201CYou actually went\u201D","roam"],
      ["\u201CYou're STILL doing that?\u201D","craft"],
      ["\u201CYou still haven't decided?\u201D","seeking"]]},
    {q:"What you fear about yourself in ten years",o:[
      ["Regretting settling so early","rooted"],
      ["Finding out nowhere is waiting for me","roam"],
      ["Finding out the road got narrow","craft"],
      ["Still standing here, nothing started","seeking"]]},
    {q:"If someone could tell you one thing right now",o:[
      ["\u201CYou chose right\u201D","rooted"],
      ["\u201CTake your time. You have some\u201D","roam"],
      ["\u201CPeople are watching what you make\u201D","craft"],
      ["\u201CIt's okay to still be looking\u201D","seeking"]]}
  ],
  pairs:{
    "rooted|rooted":{s:80,g:"You want the same shape of life, so nothing needs explaining. In ten years you'll probably live in the same neighbourhood and eat together constantly.",r:"You both want stable, so neither pushes the other. A lot of \u201Cwe could have\u201D quietly dissolves into comfortable.",t:"Do one thing neither of you has done, every year. It doesn't have to be big. One."},
    "rooted|roam":{s:46,g:"One has roots, one has wings. It sounds complementary, and it genuinely is \u2014 if you say it out loud early enough.",r:"One wants to settle, one still wants to go. This isn't solved by arguing; you want differently shaped lives. The longer it's avoided, the more it costs.",t:"Don't leave it to \u201Cwe'll figure it out later.\u201D Say it now: where do you want to be in ten years, and where do I. Then you'll know whether this walks together."},
    "rooted|craft":{s:74,g:"One keeps the life running, one takes a single thing deep. From outside, people call you two solid.",r:"The one going deep goes further in; the settled one starts to feel left outside of it.",t:"Craft, explain what you're doing until they actually understand it. Not to show off \u2014 so you don't drift."},
    "rooted|seeking":{s:56,g:"One provides the ground, one provides the possibility. Someone still looking needs something that doesn't move.",r:"The settled one gets anxious \u2014 \u201Cwhen are you going to settle?\u201D \u2014 and the one still looking feels rushed.",t:"Settled, retire the question \u201Cwhen will you settle\u201D and swap it for \u201Cwhat are you trying this time?\u201D Ask about the process, not the outcome."},
    "roam|roam":{s:70,g:"You're both moving, so nobody gets left. Your ten years will be far more interesting than most people's.",r:"You're both moving, not necessarily in the same direction. And neither has roots, so when you're tired there's nowhere to go back to.",t:"Pick one place and call it home. Go back once a year. You don't have to live there \u2014 just go back."},
    "roam|craft":{s:60,g:"One sees wide, one digs deep. Your conversations will be more interesting than anyone else's.",r:"One wants to go, one can't \u2014 everything they're building is here. Given time, it becomes two separate lives.",t:"Roam, bring something back every time. Let the one who stayed feel like they went too."},
    "roam|seeking":{s:64,g:"Neither of you is in a hurry to settle, so nobody rushes anybody. That freedom is genuinely rare.",r:"Neither of you is settled, so neither is this. You could be good for years and never have a \u201Cnext.\u201D",t:"You don't have to define the future, but define the present. Otherwise one of you spends the whole time guessing."},
    "craft|craft":{s:78,g:"You both know what doing one thing for a long time feels like, so neither rushes the other or finds it boring.",r:"You each disappear into your own thing and can go a whole day without speaking. Not a lack of love \u2014 too much focus.",t:"Protect one meal a day with no work talk. Only the small things that happened today."},
    "craft|seeking":{s:58,g:"One has found it, one is still looking. The one who found it is living proof that the thing exists.",r:"The one still looking envies it, and feels small next to it. The one who found it doesn't understand \u201Cwhy not just pick one.\u201D",t:"Craft, tell them once how you actually decided back then \u2014 including how unsure you were. That beats any encouragement."},
    "seeking|seeking":{s:62,g:"You're both looking, and neither laughs at the other. Not being judged is worth a lot.",r:"Neither of you has an answer, so you spiral together \u2014 checking with each other whether you're both doing it wrong.",t:"Replace \u201Care we doing this wrong\u201D with \u201Cwhat did you try this month?\u201D Move forward together instead of doubting together."}
  }
}

};
