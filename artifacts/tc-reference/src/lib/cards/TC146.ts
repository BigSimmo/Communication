import type { CardData } from "../card-types";

export const TC146: CardData = {
  id: "TC146",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC146/TC146_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC146/TC146_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC146/TC146_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC146/TC146_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC146/TC146_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label: "Liu, Rim, Min & Min (2023), The surprise of reaching out (JPSP)",
      url: "https://doi.org/10.1037/pspi0000402",
    },
    {
      label:
        "Boothby et al. (2018), The liking gap in conversations (Psychol Sci / PubMed)",
      url: "https://pubmed.ncbi.nlm.nih.gov/30183512/",
    },
  ],
  whyItWorks:
    "When months pass or a past chat ended clumsily, people wait for the 'perfect' long message or delay until guilt feels bigger than the gap. Liu, Rim, Min and Min (2023) found people reliably underestimate how pleased others feel to receive a brief, unexpected check-in, and Boothby et al. (2018) show we overestimate how awkwardly others judged our last chat. A short, guilt-free note with an effortless way to reply clears the air fast.",
  whatItIsNot: [
    "Not a five-paragraph guilt confession demanding reassurance ('You probably hate me now').",
    "Not pretending a serious unresolved hurt never happened (if real repair is needed, use TC101).",
    "Not forcing an instant two-hour catch-up when a tiny hello breaks the ice.",
    "Not chasing twice if someone stays silent and clearly wants space.",
    "Not testing whether they've missed you with 'I guess you've been busy'.",
  ],
  overview: {
    coreFormula: [
      "Name a genuine spark or simple warmth + skip the guilt spiral + leave a zero-pressure reply path.",
      '"Just walked past that bakery and thought of you. Hope your week\'s treating you well."',
      '"Been ages since we caught up. Keen for a quick coffee next week if you\'re free, no stress if busy."',
      "Keep it to one or two short sentences and hit send.",
    ],
    minimumViableMove:
      "Send a short, low-pressure note without heavy guilt, and make replying effortless.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Making the check-in all about relieving your own guilt ('Please tell me you're not mad at me for vanishing!'), or using a fake friendly check-in to slip straight into a sales pitch.",
    bestFor: [
      "Texting an old friend after six months or a year of silence",
      "Clearing the air lightly after an awkward or abrupt exit at drinks",
      "Reaching out to a mentor or colleague after forgetting to reply",
      "Low-pressure coffee catch-ups when life got busy on both sides",
      "Repairing minor relational drift before it hardens into permanent distance",
      "Getting back in touch after moving house, changing jobs or a busy stretch",
    ],
  },
  notFor: [
    "Cases where someone explicitly asked for space or no contact",
    "Major relational breaches needing a direct apology first (TC101)",
    "Sales or transactional pitches disguised as friendly check-ins",
    "A contact who has blocked you or clearly stopped replying.",
    "Someone who needs a proper answer to an unresolved question first, like money you still owe.",
    "A situation where a mutual friend has asked you to give them time.",
  ],
  phraseBank: [
    {
      id: "after_distance",
      label: "After months of distance",
      tag: "Warm zero-guilt spark",
      tone: "Warm",
      phrases: [
        "Walked past that coffee spot and thought of you. Hope things are going well.",
        "Know it's been ages, hope your year's off to a good start.",
        "Saw this and figured you'd get a laugh out of it. Hope you're well.",
        "Random hello, hope work hasn't flattened you this month.",
        "Just saw that band's playing in Perth and thought of you. Hope things are good.",
        "Saw this and thought of you. Hope you're well.",
        "Hey, I was clearing out my phone and found that photo from the footy trip. Hope you're well.",
        "Just heard your favourite song on the radio. How are you going?",
      ],
    },
    {
      id: "after_awkwardness",
      label: "After mild awkwardness",
      tag: "Clear the air lightly",
      tone: "Repair",
      phrases: [
        "Hey, felt a bit clumsy about how Tuesday ended. Hope we're all good.",
        "Thinking of our last chat, sorry if I came across abrupt. Keen to grab a coffee soon.",
        "I got in my head a bit after last week. Always appreciate our chats, hope your week's good.",
        "Hey, felt a bit clunky about how I left things Tuesday. Hope your week's going okay.",
        "Left in a bit of a rush last time, hope the rest of your week went smoothly.",
        "I've been thinking about the other night and wanted to say hi. No need to reply if you're flat out.",
        "Reckon I got a bit short at the end of that chat. Hope you're all good.",
      ],
    },
    {
      id: "easy_invite",
      label: "Easy catch-up invites",
      tag: "Low-friction yes or pass",
      tone: "Warm",
      phrases: [
        "Around your end of town Thursday morning if you feel like a quick coffee, zero stress if not.",
        "No need for a big catch-up, just wanted to say hey. Free for a quick walk next week?",
        "Don't feel like you have to reply today, just wanted to check in.",
        "Been way too long. Coffee next Tuesday or Thursday if you're around?",
        "No pressure at all, but if you feel like a catch-up I'm free Saturday morning.",
        "Fancy a quick call on the weekend? No worries if not.",
      ],
    },
    {
      id: "quick_pings",
      label: "Ultra-short pings",
      tag: "Two-second sends",
      tone: "Quick",
      phrases: [
        "Hey! Random check-in, hope you're having a good week.",
        "Long overdue hello. How's life treating you?",
        "Thought of you today, hope all's well!",
        "Zero need to send an essay back, just saying hi.",
        "Thinking of you. How's the new job going?",
        "Hello from my end of the world! Hope things are good with you.",
      ],
    },
    {
      id: "work_mentors",
      label: "Mentors and work contacts",
      tag: "Professional reconnection",
      tone: "Professional",
      phrases: [
        "Apologies for letting that thread slip last month. Saw your team's update today and wanted to say congrats.",
        "Hope your quarter's going well. I'm back in the CBD next week if you're free for a quick coffee, no stress if flat out.",
        "Long overdue note, hope things are running smoothly on your side.",
        "Saw this article and thought of our chat earlier this year. Hope you're well.",
        "Hope you're travelling well. I'd love to hear how the new project is going when you have a minute.",
        "I've been meaning to say thanks for your advice last year. How have you been?",
      ],
    },
    {
      id: "direct_honest",
      label: "Direct clear-the-air",
      tag: "Warm and plain",
      tone: "Direct",
      phrases: [
        "Missed catching up with you. Free for twenty minutes next week?",
        "I dropped the ball replying last month, would love to catch up properly soon.",
        "Would be great to see you, let me know if next week suits at all.",
        "I let this slide for too long. Can we catch up soon?",
      ],
    },
    {
      id: "real_repair_opener",
      label: "After real tension",
      tag: "Gentle bridge back",
      tone: "High-stakes",
      phrases: [
        "Know things got tense last month. I miss talking to you, open to a quick coffee when you're ready.",
        "I'd really like to clear the air when you feel up to it, no rush from my side.",
        "Still care about our friendship, here whenever you feel ready for a chat.",
        "I've thought a lot about what happened. I'd like to talk it through whenever you feel up to it.",
      ],
    },
    {
      id: "family_neighbours",
      label: "Family and neighbours",
      tag: "Quiet drift closer to home",
      tone: "Warm",
      phrases: [
        "Hi, it's been ages since we had a yarn over the fence. How's everything going?",
        "Been thinking of you and the kids lately. Hope the school term is treating you well.",
        "Happy to pop round with a coffee one day if you'd like a chat.",
        "It's been a while, so I thought I'd say g'day. How's the family?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You just drifted naturally over busy months",
      action: "Share one genuine spark with zero guilt preamble.",
      phrase: "Saw this and thought of you. Hope you're well.",
    },
    {
      condition: "Your last conversation ended slightly awkwardly",
      action:
        "Name it lightly once in a single phrase, then move straight to warmth.",
      phrase:
        "Hey, felt a bit clunky about how I left things Tuesday. Hope your week's going okay.",
    },
    {
      condition: "You're asking to catch up without overloading them",
      action:
        "Offer one easy time or area and a real low-pressure out (TC020).",
      phrase:
        "Around your end of town Thursday morning if you feel like a quick coffee, zero stress if not.",
    },
    {
      condition: "There was a real fallout or hurt you caused",
      action:
        "Don't gloss over it: open gently or use a direct apology (TC101).",
      phrase:
        "Know things got tense last month. I miss talking to you, open to a quick coffee when you're ready.",
    },
    {
      condition: "You caught yourself typing a long guilty essay",
      action: "Delete the essay and send the light, warm one-liner instead.",
      phrase:
        "Ignore the long text, just wanted to say hey and see how you're going.",
    },
    {
      condition: "You aren't sure whether they want to hear from you",
      action: "Keep it very light and leave a gentle, easy way not to reply.",
      phrase:
        "No need to reply, just thinking of you. Hope life's treating you well.",
    },
  ],
  ladder: [
    {
      weak: "\"Hey! So sorry I'm the absolute worst friend ever for disappearing for six months, I totally get it if you're mad...\"",
      better: '"Long time no talk! How have you been?"',
      best: "\"Just saw that band's playing in Perth and thought of you. Hope things are good, would love to grab a quick coffee next week if you're free.\"",
    },
    {
      weak: "(Deletes draft four times and sends nothing for another six months)",
      better: '"Hey, sorry for the super late reply..."',
      best: '"Random hello, hope work hasn\'t flattened you this month."',
    },
    {
      weak: '"Did I offend you last Tuesday? You seemed weird when I left and I\'ve been stressing all week!"',
      better: '"Sorry if Tuesday was weird."',
      best: '"Hey, felt a bit clumsy about how Tuesday ended. Hope we\'re all good."',
    },
    {
      weak: '"Hi. Sorry. Long story. Anyway."',
      better: '"Hey, been a while, hope you\'re good."',
      best: '"Saw a ute just like yours and thought of you. Hope you\'re going well, would love a quick catch-up when it suits."',
    },
  ],
  scenarios: [
    {
      situation: "Texting an old friend after a year of silence",
      move: "Lead with something that reminded you of them, plus an easy invite.",
      phrase:
        "Walked past that coffee spot and thought of you. Hope things are going well.",
    },
    {
      situation: "Messaging someone after an awkward or abrupt exit at drinks",
      move: "Name the clumsiness lightly once without spiralling.",
      phrase:
        "Hey, felt a bit clumsy about how Tuesday ended. Hope we're all good.",
    },
    {
      situation:
        "Checking in with a mentor after forgetting to reply weeks ago",
      move: "Own the late note briefly, add a warm point, and offer a low-pressure coffee.",
      phrase:
        "Apologies for letting that thread slip last month. Saw your team's update today and wanted to say congrats.",
    },
    {
      situation: "Reaching out when both of you are slammed with work or kids",
      move: "Take all reply pressure off upfront.",
      phrase:
        "Don't feel like you have to reply today, just wanted to check in.",
    },
    {
      situation: "Opening a bridge after tension cooled down",
      move: "Name the distance honestly and leave timing to them.",
      phrase:
        "Know things got tense last month. I miss talking to you, open to a quick coffee when you're ready.",
    },
    {
      situation: "A friend you haven't heard from since you moved house",
      move: "Send a small, warm message about something you noticed and ask nothing big.",
      phrase:
        "Drove past the old cafe today and thought of you. How's life in the new place?",
    },
  ],
  calibration: {
    working: [
      "They reply warmly, often relieved you broke the ice.",
      "They match your light tone without rehashing old guilt.",
      "You set up an easy, low-stakes catch-up.",
      "They reply faster than you expected and sound pleased.",
      "The next message feels easy rather than stiff.",
      "You stop dreading the contact and start looking forward to it.",
    ],
    adjust: [
      "They don't reply or give a brief curt reply: respect the space and don't double-text straight away.",
      "They reply saying something from before really did hurt: stop brushing past it and listen or apologise properly (TC101).",
      "You notice three paragraphs in your draft: cut it down to two clean sentences.",
      "They reply with one word: treat it as a friendly yes and let it settle for a few days.",
      "They seem cool or distant: give them space and keep a light touch later (TC020).",
      "You keep over-apologising in follow-ups: stay with warm and light.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Cut guilt preambles",
      task: "Write down one person you've been meaning to text, and delete every phrase like 'I'm the worst' or 'please don't hate me'.",
    },
    {
      day: "Day 2",
      title: "'Thought of you' opener",
      task: "Draft one genuine two-sentence text built around a coffee shop, article, or joke that reminded you of them.",
    },
    {
      day: "Day 3",
      title: "Light awkwardness reset",
      task: 'Practise "Hey, felt a bit clumsy about how Tuesday ended. Hope we\'re all good" so mild weirdness clears cleanly.',
    },
    {
      day: "Day 4",
      title: "Add an easy out",
      task: "Pair one catch-up invite with 'zero stress if you're flat out' (TC020).",
    },
    {
      day: "Day 5",
      title: "Send one real message",
      task: "Pick one drifted contact today, keep the text under three sentences, and hit send without over-editing.",
    },
    {
      day: "Day 6",
      title: "Follow up smoothly",
      task: "Once they reply, follow their live thread (TC001) instead of dumping a huge life update.",
    },
    {
      day: "Day 7",
      title: "Review the outcome",
      task: "Compare how warm their reply felt against how awkward you predicted it would be.",
    },
  ],
  checklist: [
    "Is the message under three sentences?",
    "Did I strip out heavy guilt-tripping or fishing for forgiveness?",
    "Is replying effortless (or clearly optional today)?",
    "If serious hurt happened, did I use real accountability (TC101) instead?",
    "Did I actually hit send instead of waiting for a 'perfect' moment?",
    "Did I match their usual style, whether short and casual or a bit more formal?",
  ],
  example: {
    without: [
      "You: \"OMG I'm literally the worst friend on earth, please forgive me for vanishing for a year! I've been so stressed and I totally understand if you hate me now...\"",
      "Friend: \"No no it's fine, I've been busy too!!\"",
      "Why it fails: making the note about your own guilt forces your friend to comfort you before you even say hello.",
    ],
    with: [
      "You: \"Walked past that Thai place we used to go to and thought of you. Hope life's treating you kindly. Keen for a quick lunch sometime this month if you're free?\"",
      'Friend: "Oh hey! I was literally thinking of you last week, would love lunch!"',
      "Why it works: warm, ordinary, zero guilt tax, and effortless to answer.",
    ],
    note: "Don't open a catch-up text by making the other person forgive you for being busy. People are almost always just glad you thought of them.",
  },
  influencePayoff: {
    feeling: '"Oh nice, they thought of me! Easy to reply to."',
    principle:
      "Over-apologising turns reaching out into emotional homework for the other person; brief genuine warmth makes reconnecting effortless.",
    gains: [
      "Revives drifted friendships before distance becomes permanent",
      "Clears minor awkwardness in one light message",
      "Saves the receiver from having to comfort your guilt",
      "Turns 'I should text them' overthinking into real connection",
    ],
    whyMostFail: [
      "They wait months trying to compose the 'perfect' long update.",
      "They open with dramatic guilt ('I'm the worst!') demanding reassurance.",
      "They dump a five-paragraph life essay expecting one back.",
      "They pretend a serious fallout didn't happen instead of owning their part.",
    ],
  },
  fieldTip: {
    headline: "Skip the guilt essay and just say hi.",
    body: "People almost always appreciate a short, warm check-in far more than we expect. One real detail ('Walked past that bakery and thought of you') plus an easy out beats five paragraphs of apology.",
    example:
      '"Walked past that coffee spot and thought of you. Hope things are going well."',
    dont: '"Sorry I\'m the worst friend ever for disappearing..."',
    do: "\"Know it's been ages, hope your year's off to a good start.\"",
  },
  method: [
    {
      step: "1",
      title: "Drop the guilt preamble",
      body: "Delete 'I'm terrible at texting' and 'please don't hate me' from the draft.",
    },
    {
      step: "2",
      title: "Pick one genuine touchpoint",
      body: "Use a small real detail, memory, or mild acknowledgement of a clumsy moment.",
      examples: [
        {
          label: "Spark",
          text: "\"Saw this and figured you'd get a laugh out of it. Hope you're well.\"",
        },
      ],
    },
    {
      step: "3",
      title: "Keep it to one or two sentences",
      body: "Short texts feel effortless to read and reply to on a busy day.",
    },
    {
      step: "4",
      title: "Add a zero-pressure sign-off and hit send",
      body: "Give them an easy pass or no-rush clause (TC020), then send it immediately.",
    },
    {
      step: "5",
      title: "Let them set the pace",
      body: "If they reply, match their energy and let them choose how much to share. If they don't, leave it for now and try again lightly in a few weeks.",
      examples: [
        {
          label: "Follow up",
          text: '"Great to hear from you. Let me know what suits and I\'ll fit in."',
        },
      ],
    },
  ],
  liveThreadClues: [
    "Drafting and deleting a text three times",
    "Opening with 'Sorry I'm the worst...'",
    "A chat that fizzled after a weird remark",
    "Seeing something that genuinely reminds you of someone",
    "An old photo or song that makes you think of someone",
    "A friend's name keeps popping up on your phone and you scroll past it",
  ],
  depthDial: [
    {
      depth: "Feather touch",
      useWhen: "months of silence with zero tension",
      phrase: "Saw this and thought of you. Hope you're well.",
    },
    {
      depth: "Easy catch-up",
      useWhen: "drifted mate or colleague",
      phrase:
        "Been way too long. Coffee next Tuesday or Thursday if you're around?",
    },
    {
      depth: "Light clear-the-air",
      useWhen: "things ended slightly weirdly last time",
      phrase:
        "Hey, felt a bit clunky about how I left things Tuesday. Hope your week's going okay.",
    },
    {
      depth: "Real repair opener",
      useWhen: "real tension kept you apart",
      phrase:
        "Know things got tense last month. I miss talking to you, open to a quick coffee when you're ready.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Making the text about relieving your own guilt",
      soundsLike: '"I feel so awful for disappearing, tell me we\'re okay!"',
      better: "\"Know it's been ages, hope your year's off to a good start.\"",
    },
    {
      mistake: "Dumping a huge life update",
      soundsLike: "Six paragraphs covering work, house, and holidays",
      better: "Send two lines, then trade updates once you meet.",
    },
    {
      mistake: "Pretending a serious hurt didn't happen",
      soundsLike: '"Hey stranger!" right after a nasty argument',
      better:
        "Own your part plainly (TC101) or open gently without brushing over it.",
    },
    {
      mistake: "Double-texting impatiently",
      soundsLike: '"Guess you\'re ignoring me then?"',
      better: "Send once warmly, then let them answer in their own time.",
    },
    {
      mistake: "Waiting for the perfect moment",
      soundsLike: "Still drafting the same message three months later.",
      better: '"Saw this and thought of you. Hope you\'re well."',
    },
    {
      mistake: "Asking a big favour in the first message",
      soundsLike: '"Hey, long time. Can you help me move on Saturday?"',
      better: '"Hey, been ages. How are you going?"',
    },
    {
      mistake: "Turning it into an interview",
      soundsLike: "Firing six questions about their year in one text.",
      better: "Ask one easy question and wait for the reply.",
    },
  ],
  recoveryPhrases: [
    "Haha, ignore my essay, just wanted to say hi and hope you're doing well.",
    "No rush on replying at all, hope the week's smooth.",
    "Ignore the long text, just wanted to say hey and see how you're going.",
    "Sorry, that was a long message. All I really wanted to say was hello.",
    "I realise I went on a bit. Hope your week's off to a good start.",
    "No pressure to reply, I just wanted to say hi.",
    "Ignore my last message if it was too much. It's good to be in touch.",
  ],
  bestRecoveryLine:
    "Ignore the long text, just wanted to say hey and see how you're going.",
  chains: [
    {
      label: "Reconnect then follow up smoothly",
      sequence:
        "Reconnecting after awkwardness or distance (TC146), then effortless next-day follow-up (TC159)",
      example: [
        '"Been way too long. Coffee next Tuesday or Thursday if you\'re around?"',
        '"Great catching up yesterday, loved hearing about the new place."',
      ],
    },
    {
      label: "Low-friction ask for coffee",
      sequence:
        "Reconnecting after awkwardness or distance (TC146), then low-friction ask (TC020)",
      example: [
        '"Around your end of town Thursday morning if you feel like a quick coffee, zero stress if not."',
      ],
    },
    {
      label: "Reconnect then lively opener",
      sequence:
        "Reconnecting after awkwardness or distance (TC146), then lively everyday openers (TC158)",
      example: [
        '"Been way too long. How\'s the new house going?"',
        '"Did you ever end up getting that garden sorted?"',
      ],
    },
    {
      label: "Reconnect then specific appreciation",
      sequence:
        "Reconnecting after awkwardness or distance (TC146), then specific appreciation (TC018)",
      example: [
        '"Hey, I was thinking about how much you helped me last year."',
        '"Thanks again for that, it made a real difference."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC159",
      reason:
        "The effortless next-day follow-up: cement the warmth cleanly the day after you catch up.",
    },
    {
      id: "TC020",
      reason:
        "Low-friction ask: makes saying yes or declining a catch-up completely comfortable.",
    },
    {
      id: "TC101",
      reason:
        "Effective apology: use when real harm caused the distance and needs ownership first.",
    },
    {
      id: "TC036",
      reason:
        "Contextual opener: the same in-the-moment lightness when meeting face to face.",
    },
    {
      id: "TC018",
      reason:
        "Specific appreciation: a concrete thank you makes a first message feel warm and genuine.",
    },
    {
      id: "TC158",
      reason:
        "Lively everyday openers: keep the first catch-up conversation easy and fun.",
    },
  ],
};
