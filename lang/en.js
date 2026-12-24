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
    {q:"Both at home, on your own phones all evening",o:[
      ["Perfect. Being next to each other is the whole point","clingy"],
      ["This is nice. We can each do our own thing","timer"],
      ["Thinks maybe we should watch something together instead","planner"],
      ["Might just fall asleep like this. No big deal","kite"]]},
    {q:"They say \u201Clet's go somewhere next month\u201D",o:[
      ["Opens flight and hotel tabs that same night","planner"],
      ["Sure, let's see closer to the time","kite"],
      ["Thrilled \u2014 immediately starts daydreaming about it together","clingy"],
      ["Checks their own schedule for that week first","timer"]]}
  ],
  pairs:{
    "planner|planner":{s:92,g:"You both put each other in the calendar, so neither of you ever gets forgotten. What you agree on actually happens \u2014 rarer in a relationship than it sounds.",r:"When your plans collide, neither of you wants to be the one who moves. And you spiral together: one starts worrying and the other picks it straight up.",t:"Keep one weekend a month with nothing planned at all. Make yourselves sit in it."},
    "planner|clingy":{s:88,g:"One handles the plan, one handles the mood, and the split happens by itself. The Hugger reminds the Planner that just being together was always enough.",r:"One is sorting out the itinerary while the other just wants to lie down and cuddle. Over time the Planner starts to feel like the only one putting effort in.",t:"Hugger, plan something yourself once in a while \u2014 even just booking a table. What the Planner wants isn't help, it's proof you were thinking about the two of you too."},
    "planner|timer":{s:76,g:"You're both on time, so you never waste energy waiting or wondering. \u201CWhere are you?\u201D barely exists between you.",r:"The Planner wants to plan together; the Timekeeper just wants their own part sorted. The Planner ends up feeling shut out, like you're on parallel tracks.",t:"Timekeeper, just say your plan out loud. You don't have to change it \u2014 the Planner wants to be in the loop, not in charge."},
    "planner|kite":{s:64,g:"One draws the map, the other walks you off it. The most surprising fit of the four \u2014 the Kite shows the Planner everything that wasn't in the plan.",r:"The Planner booked the restaurant; the Kite says \u201Clet's just wander\u201D at the door. One feels their effort was wasted, the other feels tied down.",t:"Kite, it's fine to want to change the plan \u2014 just say it before you leave the house, not outside the restaurant. Timing matters more than the content."},
    "clingy|clingy":{s:90,g:"You can be glued together all day without getting bored, and neither of you is the first to say it's time to go. The kind of sweet that makes other people wince.",r:"Nobody hits the brakes, so your world shrinks down to just the two of you. And when you fight, you both fall apart \u2014 neither of you is the calm one.",t:"Take turns being the one who says \u201Clet's do our own thing today.\u201D Not because the love faded, but because missing each other needs somewhere to grow."},
    "clingy|timer":{s:58,g:"One says the feelings out loud, the other quietly gets things done. What's missing between you isn't love, it's translation.",r:"The Hugger wants to settle it now; the Timekeeper needs to go quiet first. That gap gets read as \u201Cthey don't care about me\u201D almost every time.",t:"Timekeeper, try \u201Cgive me two hours and I promise I'll come back to this.\u201D Silence with a deadline is something the Hugger can actually wait through."},
    "clingy|kite":{s:62,g:"Neither of you wants to be boxed in by a plan, so you can leave whenever you feel like it. There's an ease to you two that other people can't fake.",r:"One wants to get closer, one wants room. The more you chase, the more they drift \u2014 your only loop, but the big one.",t:"Kite, telling them where you are once does more than being asked ten times. One message breaks the whole cycle."},
    "timer|timer":{s:84,g:"You both understand why people need to be alone, so nothing needs explaining and nothing gets misread. The quiet between you is comfortable, not awkward.",r:"You're both too good at handling things internally. Small things stack up into big ones, and neither of you opens the conversation.",t:"Set a regular time just for \u201Chere's what's been on my mind.\u201D Don't wait until something's wrong."},
    "timer|kite":{s:72,g:"You both need space and neither of you pushes. A lot of couples never get that kind of breathing room.",r:"One wants a time agreed on, the other says \u201Cwe'll see.\u201D The number of plans that never happen slowly adds up, and then becomes the norm.",t:"Timekeeper, ask \u201Cwhat time\u201D one less time. Kite, give a rough answer one more time. Half a step each is enough."},
    "kite|kite":{s:70,g:"The freest pair of the four. Neither of you ties the other down, and you both stay whole people on your own.",r:"Free enough to forget to make plans at all. You're unlikely to argue your way out of this \u2014 but very likely to drift out of it, which is much harder to notice.",t:"Pick one ritual and keep it. Once a month is fine. Just don't leave all of it to chance."}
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
    {q:"Before a big decision",o:[
      ["Think it all the way through, then tell people","owl"],
      ["Ask everyone I know what they'd do","otter"],
      ["Lists, research, side-by-side comparison","bee"],
      ["Go with the gut. Close enough is decided","cat"]]},
    {q:"The image that gives you the most energy —",o:[
      ["Walking alone down a street you don't know","cat"],
      ["Talking with friends until three in the morning","otter"],
      ["Finally finishing the thing you've put off for weeks","bee"],
      ["Late at night, alone, something finally making sense","owl"]]}
  ],
  pairs:{
    "otter|otter":{s:88,g:"You both recharge by talking, so everything gets laid out. Very little gets left to sit overnight.",r:"You both want to talk and nobody's listening. On a bad day you both need comforting at the same time, and neither of you has the energy to be the listener.",t:"Take turns being the listener. Ask \u201Cdo you have the energy right now?\u201D before you start."},
    "otter|bee":{s:72,g:"One gets the feelings out, the other gets the thing done. You work well side by side and it never gets heavy.",r:"The Otter wants to talk about how it felt; the Bee jumps straight to the fix. The Otter ends up feeling skipped over.",t:"Bee, listen all the way through before offering the solution. Even three more minutes changes it."},
    "otter|cat":{s:62,g:"One warm, one still. Both of you are a bit more yourselves around the other.",r:"The Otter wants to share, the Cat wants quiet. The Otter reads the silence as anger; the Cat finds the Otter a lot.",t:"Cat, when you go quiet, say \u201CI'm just tired, not upset.\u201D That one line stops the Otter spiralling."},
    "otter|owl":{s:58,g:"The biggest contrast of the four. The Otter pulls the Owl out of the house; the Owl slows the Otter down.",r:"The Otter wants it resolved now; the Owl can't speak until they've finished thinking. That gap gets read as coldness.",t:"Owl, just say \u201CI need time, but I am thinking about it.\u201D The Otter can wait through that."},
    "bee|bee":{s:80,g:"You both act instead of announce. You work together almost wordlessly \u2014 nothing needs assigning.",r:"Neither of you says how you feel. The task gets done and you call it closed, so none of it has anywhere to go.",t:"Book one hour a week where nothing gets done. Feelings only, no to-do list."},
    "bee|cat":{s:70,g:"Neither of you wants feelings laid out on the table, so being together costs very little energy.",r:"You both assume the other is fine. Neither of you is. Everything gets stuck on \u201CI thought you knew.\u201D",t:"Replace \u201CI thought you knew\u201D with one direct sentence. Short is fine."},
    "bee|owl":{s:74,g:"One gets it done, one thinks it through. You two rarely make a bad call together.",r:"The Bee wants to move now, the Owl wants more time. The Bee gets impatient, the Owl gets pushed.",t:"Agree on how long the thinking gets. When time's up, move. Give the thinking a deadline."},
    "cat|cat":{s:76,g:"You both understand distance, neither of you pushes, and being together is easy to breathe in.",r:"You're both so careful. This can last a very long time without ever getting closer.",t:"Once in a while, say the thing that's slightly too much. That's the only way it moves forward."},
    "cat|owl":{s:84,g:"The quietest pair. You can sit together saying nothing and it isn't awkward \u2014 that's rare.",r:"You're both running a lot internally and neither of you says it. Small misreadings turn into long-term distance.",t:"Set a standing time to say what's been on your mind. Don't wait for something to be wrong."},
    "owl|owl":{s:78,g:"You both go deep, so conversations skip the surface and land somewhere real almost immediately.",r:"You're both waiting for the other to start. Two people who think this much often end up with nothing happening at all.",t:"Whoever thinks of it first, say it. Don't wait for the right moment."}
  }
}

};
