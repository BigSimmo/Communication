import type { CardData } from "../card-types";

export const TC156: CardData = {
  id: "TC156",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC156/TC156_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC156/TC156_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC156/TC156_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC156/TC156_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC156/TC156_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Kurtz & Algoe (2015), Putting laughter in context: Shared laughter as a behavioral indicator (Pers Relatsh)",
      url: "https://doi.org/10.1111/pere.12095",
    },
    {
      label:
        "Treger, Sprecher & Erber (2013), Laughing and liking: Humor use in initial social interactions (Eur J Soc Psychol)",
      url: "https://doi.org/10.1002/ejsp.1962",
    },
  ],
  whyItWorks:
    "A light inside-joke callback brings back a tiny, funny moment you shared earlier in the conversation or on a previous catch-up. It signals attentiveness and warmth without forcing a big punchline: 'I remember our chat and I enjoy your company.' Research on shared laughter (Kurtz & Algoe, 2015) and humour in social interactions (Treger, Sprecher & Erber, 2013) links mutual amusement with greater perceived closeness and liking. The key guardrail is inclusion: when onlookers are present, never let an inside reference lock them out of the room.",
  whatItIsNot: [
    "Not forcing a stand-up comedy bit or interrupting a serious moment for a laugh.",
    "Not excluding bystanders with cryptic private jokes at a group table.",
    "Not punching down or repeating a joke that embarrassed the other person.",
    "Not flogging one funny moment five times until everyone is tired of it.",
    "Not the same as a practical callback bridge (TC078) used to resolve unfinished work.",
  ],
  overview: {
    coreFormula: [
      "Wait for a natural echo in what is happening right now.",
      "Drop a short, affectionate nod to the shared funny detail.",
      "If others are listening, add a two-second translation so nobody feels left out.",
      "Smile lightly and let the chat move on whether they laugh or just grin.",
    ],
    minimumViableMove:
      "Call back a tiny shared moment from earlier to spark warmth without excluding anyone.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Using cryptic inside jokes in front of newcomers so they feel like outsiders, dragging up an old mistake someone actually felt sore about, or repeating a callback long after it went stale.",
    bestFor: [
      "Re-warming a catch-up with a friend, partner, or long-time colleague",
      "Adding ease near the end of an enjoyable conversation",
      "Opening a message or text the week after a shared funny mishap",
      "Taking the edge off a mild everyday hiccup like bad coffee or a missed bus",
      "Warming up a group once you smoothly explain the one-line backstory",
    ],
  },
  notFor: [
    "Someone is upset, stressed, or bringing up something serious",
    "Mixed groups where unexplained inside jokes make newcomers feel excluded",
    "Jokes tied to someone else's genuine embarrassment or sore spot",
    "Formal briefings or delicate conflict repair where lightness feels dismissive",
    "Running the same callback into the ground all afternoon",
    "Someone who hasn't yet seen the funny side of what happened. Wait until they bring it up.",
  ],
  phraseBank: [
    {
      id: "quick-winks",
      label: "Quick everyday nods",
      tag: "Two-second warmth",
      tone: "Quick",
      phrases: [
        "Careful, or we'll be back on the sourdough debate.",
        "No promises it beats the airport coffee, though.",
        "Look at us, actually arriving on time for once.",
        "I still think about your rule on never trusting a quiet Tuesday.",
        "At least nobody brought an unlabelled salad this time.",
        "Wait, don't tell me you parked in the mystery loading zone again.",
        "I'll be good this time. No detours via the pie shop.",
      ],
    },
    {
      id: "warm-friends",
      label: "Warm catch-ups",
      tag: "With friends and partners",
      tone: "Warm",
      phrases: [
        "Every time I pass that bakery I think of your great croissant standoff.",
        "I saw a tiny greyhound in a puffer jacket today and immediately thought of you.",
        "Should we order properly, or are we doing the 'one dish each' lie again?",
        "Notice I didn't even try to give directions this time. Growth.",
        "Honestly, after the flat-pack saga, this looks easy.",
        "You have officially earned a gold star for remembering the umbrella today.",
        "I'm still not over how serious you got about the last tin of biscuits.",
      ],
    },
    {
      id: "group-inclusive",
      label: "Group-safe callbacks",
      tag: "Include everyone watching",
      tone: "Warm",
      phrases: [
        "Long story: Sam survived a three-hour flat-pack last week and now has strong feelings about Allen keys.",
        "Quick context for everyone else: Liam once brought a slow cooker on a camping trip.",
        "I've to translate that look. Priya and I lost a whole afternoon to one faulty printer.",
        "Fair warning for the table, Tom's banned from picking the shortcut after last summer.",
        "For context, Maya's version of a 'quick five-kilometre stroll' usually involves a mountain.",
        "Let's just say Dan has history with self-assembly bookshelves.",
        "For anyone wondering, we once spent forty minutes looking for a car that was parked right in front of us.",
      ],
    },
    {
      id: "work-light",
      label: "Light workplace rapport",
      tag: "Friendly without silliness",
      tone: "Professional",
      phrases: [
        "Good news, the projector actually likes us today.",
        "No thirty-tab spreadsheets on a Friday afternoon, I promise.",
        "We survived the great calendar clash of October, we can survive this.",
        "Before we jump in, is the coffee machine behaving this morning?",
        "I actually remembered to attach the file on the first email this time.",
        "Right, who's brave enough to try the new meeting room chairs again?",
      ],
    },
    {
      id: "direct-playful",
      label: "Brief text follow-ups",
      tag: "Ping a grin by message",
      tone: "Direct",
      phrases: [
        "Just walked past a massive pothole and checked for your car.",
        "Update: the plant you rescued is somehow still alive.",
        "Confirmed, the barista still spells my name like a Wi-Fi password.",
        "Thinking of your Tuesday rule right now as my inbox explodes.",
        "Saw this and immediately heard your voice in my head.",
        "Walked past a bakery and thought of your pie review. Still the harshest critic in town.",
      ],
    },
    {
      id: "repair-miss",
      label: "If a callback lands flat",
      tag: "Drop it cleanly",
      tone: "Repair",
      phrases: [
        "Wait, let me fill everyone else in so that actually makes sense.",
        "Fair point, let me retire that joke while I'm ahead.",
        "Sorry, bad timing for a joke there. Tell me properly what happened.",
        "Okay, too niche, my fault. Moving right along.",
        "I teased you about that earlier, though honestly you handled it better than I'd have.",
        "Ha, that one only works if you were there. Let me skip it.",
      ],
    },
    {
      id: "family-neighbours",
      label: "Family, neighbours & the street",
      tag: "Gentle, shared-history humour",
      tone: "Warm",
      phrases: [
        "Dad, I'll keep the barbecue tongs away from you this time.",
        "I've left the wheelie bins exactly where you like them, no questions asked.",
        "Mum, I'll try not to ask you how the smart speaker works again.",
        "I see the lemon tree is still winning the neighbourhood arms race.",
        "Don't worry, I've labelled the leftovers properly after last time.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Something happens that echoes a funny moment from earlier",
      action: "Drop a short two-second nod and keep rolling.",
      phrase: "Careful, or we'll be back on the sourdough debate.",
    },
    {
      condition: "Newcomers or onlookers do not know the backstory",
      action: "Give a crisp one-line summary so everyone gets to smile too.",
      phrase:
        "Long story: Sam survived a three-hour flat-pack last week and now has strong feelings about Allen keys.",
    },
    {
      condition: "The other person shifts into something serious",
      action: "Drop the lightness immediately and meet the serious tone.",
      phrase:
        "Sorry, bad timing for a joke there. Tell me properly what happened.",
    },
    {
      condition: "The callback gets only a polite blink instead of a grin",
      action: "Drop it lightly with zero defensiveness.",
      phrase: "Okay, too niche, my fault. Moving right along.",
    },
    {
      condition: "You already used the same joke twice today",
      action: "Let it rest so it stays fresh next month.",
      phrase: "Fair point, let me retire that joke while I'm ahead.",
    },
    {
      condition:
        "You're with family or neighbours and a familiar, gentle running joke fits the moment",
      action:
        "Use it with a smile and aim the joke at yourself or the situation.",
      phrase: "Dad, I'll keep the barbecue tongs away from you this time.",
    },
  ],
  ladder: [
    {
      weak: "Giggling across a dinner table while two guests have no idea what you mean.",
      better: '"Oh, it is an inside joke between us."',
      best: '"Long story: Sam survived a three-hour flat-pack last week and now has strong feelings about Allen keys."',
    },
    {
      weak: "Repeating someone's embarrassing typo for the fifth time in a meeting.",
      better: '"Good thing you checked the spelling today!"',
      best: '"I actually remembered to attach the file on the first email this time."',
    },
    {
      weak: 'Dragging up a tense fight awkwardly: "Remember how wrong you were last month?"',
      better: '"Glad today went smoother than last month."',
      best: '"We survived the great calendar clash of October, we can survive this."',
    },
    {
      weak: '"Remember when you got totally lost last time? Hopeless."',
      better: '"Hope you didn\'t get lost this time!"',
      best: '"I\'ve brought a printed map this time, just in case we need to relive the great detour."',
    },
  ],
  scenarios: [
    {
      situation: "Meeting a friend for coffee after an ordinary week",
      move: "Drop a two-second callback to a light running gag.",
      phrase: "No promises it beats the airport coffee, though.",
    },
    {
      situation: "Laughing with one friend while others look puzzled",
      move: "Include the whole table with a one-sentence translation.",
      phrase:
        "Quick context for everyone else: Liam once brought a slow cooker on a camping trip.",
    },
    {
      situation: "Starting a team catch-up after yesterday's tech hitch",
      move: "Make the room smile gently before starting business.",
      phrase: "Good news, the projector actually likes us today.",
    },
    {
      situation: "Sending a friendly ping a few days after catching up",
      move: "Text a tiny real sighting tied to your chat.",
      phrase: "Update: the plant you rescued is somehow still alive.",
    },
    {
      situation: "Self-deprecating nod to your own earlier slip",
      move: "Aim the playful jab gently at yourself, never at someone sore.",
      phrase: "Notice I didn't even try to give directions this time. Growth.",
    },
    {
      situation: "Realising a light joke missed the mood",
      move: "Retire it cleanly and switch to real attention.",
      phrase:
        "Sorry, bad timing for a joke there. Tell me properly what happened.",
    },
  ],
  calibration: {
    working: [
      "The other person smiles or adds a quick line onto the joke.",
      "Onlookers look amused and included rather than left out.",
      "The atmosphere warms up in two seconds without derailing the talk.",
      "Both of you move easily onward right after.",
      "They add their own twist on the joke, which tells you it's shared and not just yours.",
      "The mood lifts a notch without the main topic being derailed.",
    ],
    adjust: [
      "Newcomers look blank: translate the backstory in one line right away.",
      "They look tense or tired: stop joking and switch to genuine warmth.",
      "You only ever tease them, never yourself: flip the target or share the laugh.",
      "You have used the same bit repeatedly: let it rest for a few weeks.",
      "They give a quick polite smile and nothing more: let the joke go and ask something real (TC158).",
      "The joke gets longer each time you tell it: trim it back to a few words.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice shared funny moments",
      task: "Pay attention to small harmless absurdities in everyday chats that would make a friendly memory later.",
    },
    {
      day: "Day 2",
      title: "Filter out sore spots",
      task: "Check your candidate memories: cut anything that embarrassed someone or came from real tension.",
    },
    {
      day: "Day 3",
      title: "Use one two-second callback",
      task: "Drop one light callback in a casual one-on-one chat, smile, and let the chat carry on naturally.",
    },
    {
      day: "Day 4",
      title: "Practise the group translation",
      task: "Rehearse a one-sentence summary line so you never accidentally lock out a third person at a table.",
    },
    {
      day: "Day 5",
      title: "Send a small callback text",
      task: "Message a friend one tiny everyday sighting that ties gently back to something you laughed about recently.",
    },
    {
      day: "Day 6",
      title: "Aim one joke at yourself",
      task: "Use a light self-directed callback about your own habit rather than poking at anyone else.",
    },
    {
      day: "Day 7",
      title: "Know when to retire a gag",
      task: "Let an old running joke go gracefully once it stops feeling fresh, and notice new shared moments instead.",
    },
  ],
  checklist: [
    "Was the original moment genuinely fun for both of us?",
    "Is the mood right now light enough for humour?",
    "If anyone else is listening, did I translate it cleanly so nobody feels left out?",
    "Is it brief enough that it does not hijack the chat?",
    "Did I stop before beating the joke to death?",
    "Would they enjoy this callback if they heard it from somebody else?",
  ],
  example: {
    without: [
      'You and Sam: "Oh no, Allen keys!" (Both burst out laughing.)',
      'New guest Chris: "Haha, yeah..." (Looks awkward and changes the subject.)',
    ],
    with: [
      'You: "Long story: Sam survived a three-hour flat-pack last week and now has strong feelings about Allen keys."',
      'Chris: "Oh, the tiny metal wrench of doom? I gave up halfway through a wardrobe last month."',
      'Sam: "Right? Why are there always two spare screws left over?"',
    ],
    note: "A ten-word translation turns an exclusionary inside joke into an open doorway for the newcomer.",
  },
  influencePayoff: {
    feeling: '"They actually remember the fun parts of our time together."',
    principle:
      "Tiny shared references signal affection and continuity, turning ordinary encounters into an ongoing bond.",
    gains: [
      "Shows you listen closely enough to remember small details.",
      "Creates instant ease when reconnecting with someone you know.",
      "Keeps workplace rapport human without feeling forced.",
      "Brings newcomers in when paired with quick one-line context.",
    ],
    whyMostFail: [
      "They use cryptic references in groups and make onlookers feel shut out.",
      "They keep repeating one stale joke long after the sparkle wore off.",
      "They tease someone about something they actually felt sensitive about.",
      "They wait for a huge roar of laughter instead of keeping it light.",
    ],
  },
  fieldTip: {
    headline: "Translate for the table, and stop after one beat.",
    body: "An inside joke warms a pair, yet freezes a group unless you add one quick sentence of context. Drop the wink lightly and let the conversation keep moving.",
    example:
      "Long story: Sam survived a three-hour flat-pack last week and now has strong feelings about Allen keys.",
    dont: "Trade secret winks across a group table with zero explanation.",
    do: "Give a crisp one-line backstory when others are there, and keep it kindly.",
  },
  method: [
    {
      step: "1",
      title: "Wait for a natural echo",
      body: "Do not drag an old joke out of thin air. Let something in the current scene remind you both naturally.",
    },
    {
      step: "2",
      title: "Check the emotional weather",
      body: "Confirm nobody is frustrated, rushed, or sore about the memory before bringing it up.",
    },
    {
      step: "3",
      title: "Deliver it in one short line",
      body: "Say it with a light smile and zero performance pressure. It works just as well if it earns a small grin.",
    },
    {
      step: "4",
      title: "Translate for onlookers",
      body: "If a third person is present, explain the joke in under ten words right away so they can join the smile.",
    },
    {
      step: "5",
      title: "Let it pass smoothly",
      body: "Move straight back into the conversation without fishing for more laughter.",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Fast two-second nod in a one-on-one chat or corridor",
      phrase: "No promises it beats the airport coffee, though.",
    },
    {
      depth: "Medium",
      useWhen: "Bringing a third person cleanly into a shared funny reference",
      phrase:
        "Long story: Sam survived a three-hour flat-pack last week and now has strong feelings about Allen keys.",
    },
    {
      depth: "Deep",
      useWhen:
        "Resetting warmly if a playful callback accidentally landed flat",
      phrase:
        "I teased you about that earlier, though honestly you handled it better than I'd have.",
    },
    {
      depth: "Family-table callback",
      useWhen: "a gentle, well-loved family joke fits the setting",
      phrase: "Mum, I'll try not to ask you how the smart speaker works again.",
    },
  ],
  liveThreadClues: [
    "Someone mentions a funny mishap from earlier in the day.",
    "An ordinary hiccup mirrors an ongoing joke between friends.",
    "Two people share a grin in front of a third person who looks puzzled.",
    "A conversation feels slightly stiff when both people already get on well.",
    "A friend has just repeated the line you both laughed at last time",
    "A small mishap is happening right now that matches an old story",
  ],
  commonMistakes: [
    {
      mistake: "Excluding onlookers",
      soundsLike:
        "Laughing about a private joke while new people sit silently.",
      better:
        '"Quick context for everyone else: Liam once brought a slow cooker on a camping trip."',
    },
    {
      mistake: "Teasing a genuine sore spot",
      soundsLike: '"Remember when you totally bombed that presentation?"',
      better:
        '"We survived the great calendar clash of October, we can survive this."',
    },
    {
      mistake: "Overusing one gag",
      soundsLike:
        "Telling the exact same sourdough joke five times in one week.",
      better: "Drop it once lightly, then let it rest.",
    },
    {
      mistake: "Using humour to dodge serious talk",
      soundsLike: "Cracking a joke the moment someone raises a real worry.",
      better:
        '"Sorry, bad timing for a joke there. Tell me properly what happened."',
    },
    {
      mistake: "Confusing playful callbacks with work tracking",
      soundsLike:
        "Using an inside gag when you actually need an unfinished decision resolved.",
      better:
        "Use a clear callback bridge (TC078) for serious unresolved threads.",
    },
    {
      mistake: "Callbacks to somebody's money, looks or job",
      soundsLike:
        "A joke about how little someone earns, or how they look in a photo.",
      better: '"Look at us, actually arriving on time for once."',
    },
    {
      mistake: "Letting the joke become the conversation",
      soundsLike: 'Five minutes of "Remember when?" and no real questions.',
      better:
        '"No promises it beats the airport coffee, though. How\'s work been?"',
    },
  ],
  recoveryPhrases: [
    "Wait, let me fill everyone else in so that actually makes sense.",
    "Sorry, bad timing for a joke there. Tell me properly what happened.",
    "Okay, too niche, my fault. Moving right along.",
    "Fair point, let me retire that joke while I'm ahead.",
    "I teased you about that earlier, though honestly you handled it better than I'd have.",
    "Didn't mean to make anyone feel out of the loop there. Long story short, we got lost on foot.",
    "Ha, that one only works if you were there. Let me skip it.",
  ],
  bestRecoveryLine:
    "Wait, let me fill everyone else in so that actually makes sense.",
  chains: [
    {
      label: "Include everyone, then play",
      sequence:
        "TC156 Light inside-joke callbacks, then TC154 Warm introductions",
      example: [
        '"Quick context for everyone else: Liam once brought a slow cooker on a camping trip."',
        '"Liam, meet Chris. Chris is an outdoor gear nerd too."',
      ],
    },
    {
      label: "Lighten mood, then ask",
      sequence:
        "TC156 Light inside-joke callbacks, then TC158 Lively everyday openers",
      example: [
        '"Look at us, actually arriving on time for once."',
        '"Anyway, what has been the highlight of your week so far?"',
      ],
    },
    {
      label: "Next-day warmth callback",
      sequence:
        "TC156 Light inside-joke callbacks, then TC159 The effortless next-day follow-up",
      example: [
        '"Still laughing about the dog story from yesterday."',
        '"Let\'s grab a coffee properly next month."',
      ],
    },
    {
      label: "Retire joke if mood shifts",
      sequence:
        "TC156 Light inside-joke callbacks, then TC091 Forced-humour restraint",
      example: [
        '"Sorry, bad timing for a joke there."',
        '"Tell me properly what happened."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC078",
      reason:
        "TC078 calls back a practical or unresolved thread to deepen clarity. TC156 recalls a light shared moment strictly for warmth and ease.",
    },
    {
      id: "TC091",
      reason:
        "TC091 stops forced humour when the moment is serious or tense, guarding TC156 against bad timing.",
    },
    {
      id: "TC138",
      reason:
        "TC138 deflects incoming teasing lightly, whereas TC156 initiates a warm, shared callback.",
    },
    {
      id: "TC154",
      reason:
        "Explaining a light shared reference smoothly helps bring a new guest into a warm introduction.",
    },
    {
      id: "TC159",
      reason:
        "A tiny callback from yesterday's chat makes a next-day follow-up text feel natural and personal.",
    },
    {
      id: "TC158",
      reason:
        "Lively everyday openers give you a fresh, friendly line once a callback has run its course.",
    },
  ],
};
