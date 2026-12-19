import type { CardData } from "../card-types";

export const TC154: CardData = {
  id: "TC154",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC154/TC154_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC154/TC154_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC154/TC154_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC154/TC154_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC154/TC154_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Obstfeld (2005), Social Networks, the Tertius Iungens Orientation, and Involvement in Innovation (Admin Sci Q)",
      url: "https://doi.org/10.2189/asqu.2005.50.1.100",
    },
    {
      label:
        "Sandstrom & Dunn (2014), Minimal social interactions lead to belonging (SPPS)",
      url: "https://doi.org/10.1177/1948550613502990",
    },
  ],
  whyItWorks:
    "A warm introduction turns an awkward blank slate into an easy first turn. Instead of just trading names and leaving two people staring at their drinks, you give each person a true hook about who the other is, hand them one shared thread to pull, and step back cleanly when they catch on. Research on social bridging (Obstfeld, 2005) and everyday belonging (Sandstrom & Dunn, 2014) shows that thoughtful connections build trust across groups while sparing people the stiff work of starting from zero. Keep the hook real, accurate, and private-safe.",
  whatItIsNot: [
    "Not name-dropping or showing off who you know.",
    "Not trapping two people together with nowhere to go once you walk off.",
    "Not sharing private details, medical history, or gossip just to create a spark.",
    "Not bragging for them in a way that embarrasses either person.",
    "Not an unannounced email or group-chat CC without checking first when a favour is involved.",
  ],
  overview: {
    coreFormula: [
      "Give both names clearly.",
      "Add one true, specific detail or shared thread.",
      "Hand them an easy opening question or topic.",
      "Stay for one beat, then step back cleanly once they pick it up.",
    ],
    minimumViableMove:
      "Give both names, one true shared thread to pull, and step back so they can talk.",
    impact: "High",
    difficulty: "Easy",
    misuse:
      "Over-selling either person so they feel put on the spot, inventing a flimsy link that dies in ten seconds, or introducing two people over email for a favour before asking the busy party first.",
    bestFor: [
      "Parties, barbecues, weddings, and community events where people arrive solo",
      "Bringing a quiet newcomer smoothly into a standing circle",
      "Connecting two friends or colleagues who share a hobby, move, or practical question",
      "Helping someone find their footing in the first two minutes at a new workplace or club",
      "Short, polite email or text intros when both sides are genuinely keen",
    ],
  },
  notFor: [
    "One person is clearly rushing out the door or in the middle of a private chat",
    "Sharing sensitive background someone would not want public",
    "Asking for a favour via email intro without double opt-in first",
    "Pulling someone into a crowd when they asked for a quiet five minutes alone",
    "Inflating titles or achievements so the intro feels like a LinkedIn bio read aloud",
    "A busy moment, such as in the middle of serving food or while someone's on a call.",
  ],
  phraseBank: [
    {
      id: "quick-social",
      label: "Quick social intros",
      tag: "Two-line everyday warmth",
      tone: "Quick",
      phrases: [
        "Sam, meet Priya. Priya just got back from hiking in Tassie, and Sam's planning the same trip.",
        "Mia, this is Dan. Dan's the one who found that Vietnamese spot we were raving about.",
        "Alex, meet Jess. You both work in allied health, though Jess is over in Fremantle.",
        "Tom, have you met Chloe? She grew up near your old town in Victoria.",
        "Ben, this is Sarah. Sarah's the friend who runs the Sunday morning swim group.",
        "Maya, meet Lucas. You two have the exact same taste in terrible reality TV.",
        "Priya, this is my neighbour Ken. Ken's been restoring a ute for two years, and Priya's keen on old cars.",
      ],
    },
    {
      id: "warm-hosts",
      label: "Warm host & group bridges",
      tag: "Help a newcomer settle in",
      tone: "Warm",
      phrases: [
        "Come join us for a second. Everyone, this is Jordan. He just moved over from Adelaide last month.",
        "Let me grab you two together. Hannah was just saying she wants to learn sourdough, and Leo bakes every weekend.",
        "I'm so glad you two are finally meeting. I've heard you both tell versions of the same dog story.",
        "Pull up a chair. Nina, this is Callum. Callum knows every quiet beach south of Margaret River.",
        "You two should definitely swap notes. Claire just renovated an old weatherboard too.",
        "Before I run for more ice, meet Owen. He makes the best flat whites in this street.",
        "Grab a seat, you two. Tess, this is Amir. He's just started at the same school your kids go to.",
      ],
    },
    {
      id: "work-casual",
      label: "Work & hallway intros",
      tag: "Clear, helpful context",
      tone: "Professional",
      phrases: [
        "Priya, this is Marcus from design. Marcus put together the layout you liked yesterday.",
        "Dan, meet Nadia. Nadia led the Newcastle rollout last year, so she knows every pitfall.",
        "Have you two met properly? Liam looks after client onboarding, and Tessa runs the workshops.",
        "Quick intro in person. Rachel, this is Sam. Sam's taking over the Tuesday roster from next week.",
        "Keira, meet Devon. Devon's our newest joiner on the Melbourne side and used to work in events.",
        "Let me connect you two before the meeting starts. Jonah owns the timeline, and Maya runs the budget.",
        "Before the session starts, Sandy, meet Greg. Greg's in procurement and can sort that supplier question in two minutes.",
      ],
    },
    {
      id: "exit-smoothly",
      label: "Stepping back smoothly",
      tag: "Hand them the floor",
      tone: "Direct",
      phrases: [
        "I'll leave you two to swap notes. Catch you in a minute.",
        "I'm going to grab a drink, so I'll let you two compare notes on Tassie.",
        "You two clearly have plenty to talk about. Sing out if you need another round.",
        "I've to duck over to the kitchen, so I'll hand the floor over to you two.",
        "I'll let you two take it from here. Speak soon.",
        "Great, you two are off and running. I'll catch up with you both later.",
        "I'll leave you both to it. I need to check on the barbecue.",
      ],
    },
    {
      id: "digital-opt-in",
      label: "Text & email double opt-in",
      tag: "Ask first, introduce cleanly",
      tone: "Professional",
      phrases: [
        "Quick intro: Priya's looking at shifting to Melbourne, and Ben moved down there last year. I'll let you two take it from here.",
        "Before I connect you, would you be open to a quick chat with Sam? He's looking at the same kind of career move.",
        "Connecting you two as promised. Maya, meet Tariq. Tariq, Maya is the photographer I mentioned. Over to you both.",
        "Hey Jess, hope the week is treating you well. Would you mind if I pass on your details to Alex about the book club?",
        "Linking you two here so you can sort a coffee directly. No need to keep me on the thread.",
        "Putting you two in the same chat because you're both going to the Sydney conference next Friday.",
        "Happy to introduce you to Lena if you'd like. She did the same course last year. Want me to send her a note first?",
      ],
    },
    {
      id: "repair-name-gap",
      label: "Save an awkward intro",
      tag: "If you blank on a name or overlap",
      tone: "Repair",
      phrases: [
        "Forgive me, my brain just blanked for half a second. Can you remind me of your name so I introduce you properly?",
        "Actually, you two might already know each other from last summer. Have you met before?",
        "Wait, I skipped the best bit. Priya also lived in Hobart for two years.",
        "Let me backtrack and actually introduce you properly. Sam, this is Jordan.",
        "Sorry, I gave zero context there. Tom's the friend who rebuilt that old caravan.",
        "No pressure to talk shop tonight if you're both off the clock, by the way.",
        "I've mixed up who does what, sorry. Dan's the one who runs the garden group, and Mia's the one who joined last month.",
      ],
    },
    {
      id: "club-school-street",
      label: "Clubs, school gates & the street",
      tag: "Everyday community connections",
      tone: "Warm",
      phrases: [
        "Pat, this is Lou, who's just moved in next door. Lou's got two kids at the primary school as well.",
        "Have you met Ruth yet? She runs the Saturday morning market stall, and Ruth, Tom is the one who's been fixing the clubhouse roof.",
        "Kay, come and meet the new coach. Jamie, this is Kay, whose son plays under-twelves.",
        "Marj, this is Neil. He's just taken over the committee secretary job, so he'll be sending you the newsletter.",
        "You two have to meet. Fran grows tomatoes in the community garden, and Abdul's been trying to get his to ripen all season.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Two people are standing near you and do not know each other",
      action:
        "Give names, one true shared hook, and one easy question to start.",
      phrase:
        "Sam, meet Priya. Priya just got back from hiking in Tassie, and Sam's planning the same trip.",
    },
    {
      condition: "Someone new walks up to a tight circle",
      action: "Open your stance, say their name and one friendly context line.",
      phrase:
        "Come join us for a second. Everyone, this is Jordan. He just moved over from Adelaide last month.",
    },
    {
      condition: "The intro is over email or text and involves an ask",
      action:
        "Check privately with the person being asked before connecting them.",
      phrase:
        "Before I connect you, would you be open to a quick chat with Sam? He's looking at the same kind of career move.",
    },
    {
      condition: "They catch the thread and start talking smoothly",
      action: "Step back after one beat so they do not feel chaperoned.",
      phrase: "I'll leave you two to swap notes. Catch you in a minute.",
    },
    {
      condition: "You realise you blanked on a name mid-intro",
      action: "Own it lightly in two seconds instead of mumbling past it.",
      phrase:
        "Forgive me, my brain just blanked for half a second. Can you remind me of your name so I introduce you properly?",
    },
    {
      condition:
        "You're at a club or school gate and a new face is standing on their own",
      action:
        "Introduce them to one person who shares their reason for being there.",
      phrase:
        "Kay, come and meet the new coach. Jamie, this is Kay, whose son plays under-twelves.",
    },
  ],
  ladder: [
    {
      weak: '"Sam, this is Priya. Priya, Sam." (Then awkward silence.)',
      better: '"Sam, meet Priya. She works in finance too."',
      best: '"Sam, meet Priya. Priya just got back from hiking in Tassie, and Sam\'s planning the same trip."',
    },
    {
      weak: "Forwarding someone's number or email without asking first.",
      better: '"Hey, I gave Sam your email so he can ask about Melbourne."',
      best: '"Before I connect you, would you be open to a quick chat with Sam? He\'s looking at the same kind of career move."',
    },
    {
      weak: '"This is Dan, he is an absolute genius, literally the smartest person here."',
      better: '"This is Dan, he helps us out with food recommendations."',
      best: '"Mia, this is Dan. Dan\'s the one who found that Vietnamese spot we were raving about."',
    },
    {
      weak: '"This is a friend. Say hi."',
      better: '"This is Noor, she\'s from my footy club."',
      best: "\"Noor, this is Craig. Craig's the one who organised the working bee, and Noor's keen to help with the next one.\"",
    },
  ],
  scenarios: [
    {
      situation: "A friend arrives solo at your birthday drinks",
      move: "Pair them with one easy person and a concrete shared detail.",
      phrase:
        "Nina, this is Callum. Callum knows every quiet beach south of Margaret River.",
    },
    {
      situation: "A new teammate starts on Monday",
      move: "Give practical, warm context so both sides know why they matter.",
      phrase:
        "Keira, meet Devon. Devon's our newest joiner on the Melbourne side and used to work in events.",
    },
    {
      situation: "Connecting two friends by message about moving cities",
      move: "Keep the note crisp and take yourself off the thread.",
      phrase:
        "Quick intro: Priya's looking at shifting to Melbourne, and Ben moved down there last year. I'll let you two take it from here.",
    },
    {
      situation: "Two guests actually already met once before",
      move: "Check lightly instead of lecturing them on how they met.",
      phrase:
        "Actually, you two might already know each other from last summer. Have you met before?",
    },
    {
      situation: "They immediately hit it off about a topic",
      move: "Exit lightly so they can enjoy the chat without you hovering.",
      phrase:
        "I'm going to grab a drink, so I'll let you two compare notes on Tassie.",
    },
    {
      situation: "A friend wants a work favour from one of your contacts",
      move: "Get a clear yes from the busy contact before making the intro.",
      phrase:
        "Before I connect you, would you be open to a quick chat with Sam? He's looking at the same kind of career move.",
    },
  ],
  calibration: {
    working: [
      "Both people turn toward each other with easy body language.",
      "One picks up the shared hook within two seconds.",
      "Nobody has to scramble for 'So, what do you do?'",
      "Your exit feels natural rather than abrupt.",
      "They ask each other a follow-up question without waiting for you to prompt it.",
      "One of them mentions catching up again, or swaps numbers, before you've left.",
    ],
    adjust: [
      "They look blank after your hook: offer one smaller, lighter bridge question before leaving.",
      "One looks shy or overwhelmed: stay for two extra turns until the thread settles.",
      "You nearly shared something too personal: stick strictly to public, low-stakes facts.",
      "Someone hesitates on a digital opt-in request: accept the no gracefully with zero guilt.",
      "They give polite one-word answers: offer a second small detail they might both enjoy, then step away.",
      "You've introduced the same two people before: check lightly instead of repeating it (see the repair lines).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot bare-name intros",
      task: "Notice three introductions today where only names were exchanged. Write down one true, safe detail that would have helped each pair start talking.",
    },
    {
      day: "Day 2",
      title: "Practise the three-part formula",
      task: "Draft three warm introductions aloud: Name, Name, one real hook. Keep every line under twenty words.",
    },
    {
      day: "Day 3",
      title: "Make one live intro",
      task: "In a kitchen, corridor, or social chat, introduce two people with one concrete shared detail.",
    },
    {
      day: "Day 4",
      title: "Add a clean step-back",
      task: "Practise staying for one beat after an intro, then leaving warmly once they pick up the thread.",
    },
    {
      day: "Day 5",
      title: "Use double opt-in online",
      task: "Before connecting two contacts by text or email, send a short check-in asking the recipient if they have room for an intro.",
    },
    {
      day: "Day 6",
      title: "Rescue a forgotten name",
      task: "Rehearse your calm two-second recovery line aloud so blanking on a name never makes you skip an intro.",
    },
    {
      day: "Day 7",
      title: "Include a quiet person",
      task: "Notice someone on the edge of a room or call and bridge them into the group with a warm, low-pressure detail.",
    },
  ],
  checklist: [
    "Did I give both names clearly?",
    "Did I offer one true, safe shared thread to pull?",
    "Did I avoid oversharing private context or embarrassing praise?",
    "Did I ask first before connecting people by email for a favour?",
    "Did I step back cleanly once they started talking?",
    "Did I check that the detail I shared was fine to mention in front of a new person?",
  ],
  example: {
    without: [
      'You: "Oh hey Mia, this is Dan. Dan, Mia."',
      "You: (Stands silently checking phone while Mia and Dan look at each other.)",
      'Mia: "So... how do you know everyone?"',
    ],
    with: [
      'You: "Mia, this is Dan. Dan\'s the one who found that Vietnamese spot we were raving about."',
      'Mia: "No way, the place with the crispy pancakes? We went last Friday."',
      'Dan: "Yes! Did you try the iced coffee?"',
      'You: "I\'ll leave you two to swap notes. Catch you in a minute."',
    ],
    note: "One concrete, everyday hook gives both people something fun to pick up immediately and lets you step away smoothly.",
  },
  influencePayoff: {
    feeling: '"They made it effortless to meet someone new."',
    principle:
      "People trust and appreciate the person who builds easy, genuine bridges without making it about themselves.",
    gains: [
      "Saves strangers and colleagues from flat, draining small talk.",
      "Signals warmth, social care, and attentiveness to both people.",
      "Helps quiet guests feel anchored quickly in a busy room.",
      "Builds goodwill across different parts of your social or work circle.",
    ],
    whyMostFail: [
      "They just swap names and leave two people stranded.",
      "They brag too hard on one person's behalf, creating awkwardness.",
      "They connect people by email without checking whether both want it.",
      "They hover instead of stepping back once the chat is flowing.",
    ],
  },
  fieldTip: {
    headline: "Name, name, hook, then step back.",
    body: "A great intro gives two people a shared ball they actually want to pick up. Skip titles and grand claims. Give one true human detail and let them run with it.",
    example:
      "Sam, meet Priya. Priya just got back from hiking in Tassie, and Sam's planning the same trip.",
    dont: '"Sam, Priya. Priya, Sam." followed by silence.',
    do: "Give both names, one true shared detail, wait one beat, and step back once they engage.",
  },
  method: [
    {
      step: "1",
      title: "Check timing and privacy",
      body: "Make sure neither person is rushing off, and pick only public, comfortable details you know they are happy sharing.",
    },
    {
      step: "2",
      title: "Say both names clearly",
      body: "Give first names plainly at a steady pace so both people actually catch and remember them.",
    },
    {
      step: "3",
      title: "Offer one real shared thread",
      body: "Pick a concrete bridge: a place they both visited, a mutual interest, a helpful project link, or an everyday story.",
    },
    {
      step: "4",
      title: "Wait one beat",
      body: "Stay long enough to see one of them pick up the thread rather than darting away mid-sentence.",
    },
    {
      step: "5",
      title: "Step back cleanly",
      body: "Once they are talking, excuse yourself briefly and warmly so they have room to talk one-to-one.",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Passing doorway or drinks-table intro at a casual gathering",
      phrase:
        "Mia, this is Dan. Dan's the one who found that Vietnamese spot we were raving about.",
    },
    {
      depth: "Medium",
      useWhen: "Helping two friends or teammates actually spark a conversation",
      phrase:
        "Sam, meet Priya. Priya just got back from hiking in Tassie, and Sam's planning the same trip.",
    },
    {
      depth: "Deep",
      useWhen:
        "Digital or favour-based introduction where time and boundaries matter",
      phrase:
        "Before I connect you, would you be open to a quick chat with Sam? He's looking at the same kind of career move.",
    },
    {
      depth: "Community connector",
      useWhen: "you're bringing a new neighbour or club member into the group",
      phrase:
        "Marj, this is Neil. He's just taken over the committee secretary job, so he'll be sending you the newsletter.",
    },
  ],
  liveThreadClues: [
    "Someone arrives alone and hovers near the food or doorway.",
    "Two friends mention the same suburb, hobby, or upcoming trip separately.",
    "A newcomer joins a circle and nobody has paused to explain who is who.",
    "A teammate keeps asking a question another colleague solved last month.",
    "Someone at the school gate or the clubhouse has been standing alone for ten minutes",
    "You remember two friends saying they wanted to meet someone who does what the other does",
  ],
  commonMistakes: [
    {
      mistake: "Name-only ping-pong",
      soundsLike: '"Alex, Jess. Jess, Alex."',
      better:
        '"Alex, meet Jess. You both work in allied health, though Jess is over in Fremantle."',
    },
    {
      mistake: "Over-hyping the resume",
      soundsLike: '"You have to meet Priya, she\'s basically a superstar."',
      better:
        '"Priya just got back from hiking in Tassie, and Sam\'s planning the same trip."',
    },
    {
      mistake: "Ambush email intro",
      soundsLike: '"Sam, meet Busy Contact. Pick her brain for an hour!"',
      better:
        '"Before I connect you, would you be open to a quick chat with Sam?"',
    },
    {
      mistake: "Hovering too long",
      soundsLike: "Finishing the story for them after you introduced them.",
      better: '"I\'ll leave you two to swap notes. Catch you in a minute."',
    },
    {
      mistake: "Skipping an intro to hide a forgotten name",
      soundsLike: "Turning away because your mind went blank.",
      better:
        '"Forgive me, my brain just blanked for half a second. Can you remind me of your name so I introduce you properly?"',
    },
    {
      mistake: "Introducing only one way",
      soundsLike: '"Everyone, this is Sam." (and nothing about the others)',
      better:
        '"Sam, this is Jo and Dev, who run the quiz night. Jo, Dev, Sam\'s just joined the club."',
    },
    {
      mistake: "Giving a hook that's about you",
      soundsLike: '"This is Priya, she\'s a friend of mine from uni."',
      better:
        '"Priya, this is Ben. Ben coaches the same team your nephew plays for."',
    },
  ],
  recoveryPhrases: [
    "Forgive me, my brain just blanked for half a second. Can you remind me of your name so I introduce you properly?",
    "Let me backtrack and actually introduce you properly. Sam, this is Jordan.",
    "Sorry, I gave zero context there. Tom's the friend who rebuilt that old caravan.",
    "No pressure to talk shop tonight if you're both off the clock, by the way.",
    "Actually, you two might already know each other from last summer. Have you met before?",
    "No need to keep me on this email thread once you two sort a time.",
    "I've mixed up who does what, sorry. Dan's the one who runs the garden group, and Mia's the one who joined last month.",
  ],
  bestRecoveryLine:
    "Forgive me, my brain just blanked for half a second. Can you remind me of your name so I introduce you properly?",
  chains: [
    {
      label: "Open stance, then warm intro",
      sequence:
        "TC120 Open group stance, then TC154 Warm introductions, then TC158 Lively everyday openers",
      example: [
        '"Come join us for a second. Everyone, this is Jordan."',
        '"He just moved over from Adelaide last month."',
      ],
    },
    {
      label: "Intro, then step back",
      sequence: "TC154 Warm introductions, then TC108 Graceful exit",
      example: [
        '"Mia, this is Dan. Dan found that Vietnamese spot we were raving about."',
        '"I\'ll leave you two to swap notes. Catch you in a minute."',
      ],
    },
    {
      label: "Include quiet voice, then bridge",
      sequence: "TC150 Bringing quiet voices in, then TC154 Warm introductions",
      example: [
        '"Have you two met properly? Claire just renovated a weatherboard too."',
        '"What was the trickiest room to redo?"',
      ],
    },
    {
      label: "Double opt-in, then next-day warmth",
      sequence:
        "TC154 Warm introductions, then TC159 The effortless next-day follow-up",
      example: [
        '"Connecting you two as promised. Over to you both."',
        '"Great meeting you last night. Hope the week treats you well."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC024",
      reason:
        "TC024 opens a one-to-one chat directly, while TC154 lends your warmth to connect two other people.",
    },
    {
      id: "TC036",
      reason:
        "TC036 starts a chat with a stranger around shared context, whereas TC154 gives two people a shared hook on arrival.",
    },
    {
      id: "TC120",
      reason:
        "Opening your group stance physically makes room for someone just before you introduce them with TC154.",
    },
    {
      id: "TC150",
      reason:
        "Bringing quiet voices into a group pairs naturally with warm introductions so newcomers do not stay on the sidelines.",
    },
    {
      id: "TC157",
      reason:
        "Honest behind-the-back praise often prepares the ground cleanly before two people finally meet.",
    },
    {
      id: "TC158",
      reason:
        "Lively everyday openers give the two people you've just introduced an easy first line.",
    },
  ],
};
