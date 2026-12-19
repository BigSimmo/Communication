import type { CardData } from "../card-types";

export const TC149: CardData = {
  id: "TC149",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC149/TC149_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC149/TC149_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC149/TC149_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC149/TC149_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC149/TC149_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Chaudron & Richards (1986), Effect of discourse markers on comprehension (Appl Linguist)",
      url: "https://doi.org/10.1093/applin/7.2.113",
    },
    {
      label:
        "Lasky-Fink & Rogers (2022), Signals of value drive engagement (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0276072",
    },
  ],
  whyItWorks:
    "Listeners process spoken speech in real time without a rewind button. When you launch straight into three unsorted details, they spend working memory trying to guess where you're going and whether to interrupt. Chaudron and Richards (1986) showed that macro discourse markers ('first', 'two things', 'the catch') measurably improve spoken comprehension and recall by giving listeners a mental shelf for each point. Paired with concise upfront signals (Lasky-Fink & Rogers 2022), a five-word map lets people relax and follow without sounding like a formal presentation.",
  whatItIsNot: [
    "Not a keynote contents slide ('Today I will cover five strategic pillars').",
    "Not announcing three parts when you actually have eight.",
    "Not using signposting to stall or dodge a yes-or-no question.",
    "Not needed for a simple one-sentence answer or casual banter.",
    "Not a way to hold the floor for longer than you need.",
  ],
  overview: {
    coreFormula: [
      "Give the count or shape in five words: 'Two quick things before you head off.'",
      "Name the labels briefly: 'First the good news, then the one catch.'",
      "Deliver each chunk cleanly, keeping the promise you just made.",
    ],
    minimumViableMove:
      "Name the shape of your next 30 seconds in a few words before you dive into detail.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Using pompous lecture signposting in a casual chat, or promising 'two quick things' and then talking uninterrupted for five minutes.",
    bestFor: [
      "Handing over keys, kids, or weekend plans when someone's halfway out the door",
      "Giving mixed good-and-bad news without letting the catch ambush them",
      "Explaining two or three options in a group without getting cut off mid-sentence",
      "Short voice notes and quick phone updates",
      "Helping an impatient listener stay with you for thirty seconds",
    ],
  },
  notFor: [
    "A single simple question that needs a five-word answer.",
    "Someone who is upset and needs you to listen before you explain anything.",
    "Casual banter or storytelling where giving away the structure spoils the fun.",
    "Spontaneous banter where a signpost would slow the rhythm.",
    "A reply that really needs to be one sentence long.",
    "Bad news that needs a plain headline straight away rather than a preview of parts.",
  ],
  phraseBank: [
    {
      id: "quick-counts",
      label: "Quick two- and three-part maps",
      tag: "Short everyday signposts",
      tone: "Quick",
      phrases: [
        "Just two things before you go: the keys are on the bench, and the dog's already been fed.",
        "Quick heads-up on three bits: budget, dates, and who's driving.",
        "First the good news, then the one catch.",
        "Two quick things: Saturday's still on, and I'll bring the esky.",
        "One big question and one tiny logistics check.",
        "Two things for tomorrow: what time to arrive, and what to bring.",
        "One yes, one maybe: yes to Saturday, maybe on Sunday.",
      ],
    },
    {
      id: "warm-orienters",
      label: "Warm & considerate",
      tag: "Low-pressure framing",
      tone: "Warm",
      phrases: [
        "No long speech, just two quick things for tomorrow.",
        "That's the background, and here's the actual choice.",
        "I've got one good update and one small snag to flag.",
        "Before we jump to Saturday, can I flag two quick things about timing?",
        "Only takes twenty seconds: first why we moved it, then the new spot.",
        "This is quick, I promise. First the date, then the cost.",
        "I'll be brief. There's the good bit, then the small catch.",
      ],
    },
    {
      id: "work-updates",
      label: "Work & group briefings",
      tag: "Holding the thread cleanly",
      tone: "Professional",
      phrases: [
        "Two quick points: first what changed, then what we need by four.",
        "Here's the shape of this: ten seconds on cost, then the two dates.",
        "I'll keep this to three lines: what broke, how we fixed it, and what to watch.",
        "One thing we've already sorted, and one call we still need to make.",
        "First where we landed, then the one catch for next week.",
        "Two updates: the order has shipped, and the invoice is due Friday.",
        "Three points, then I'll stop: what we found, what we changed, and what's next.",
      ],
    },
    {
      id: "direct-pivot",
      label: "Direct transitions",
      tag: "Moving cleanly between beats",
      tone: "Direct",
      phrases: [
        "That's the first bit. Second thing is the pickup time.",
        "Now the catch: we lose the room at five.",
        "So that's the timing. On cost, it's fifty each.",
        "Last bit: can you text me when you leave?",
        "That's everything from me. What do you reckon?",
        "That's the cost covered. Now the timing.",
        "Second point: I need an answer by Wednesday.",
      ],
    },
    {
      id: "repair-trim",
      label: "Rescuing a tangled explanation",
      tag: "When you forgot to signpost upfront",
      tone: "Repair",
      phrases: [
        "Wait, I'm jumping around. There are really just two points here.",
        "Let me make that cleaner: first the timing, then the price.",
        "Hold on, I buried the second bit. All I'm really flagging is the date and the fee.",
        "Scratch that order. Start with the short answer, then the one reason.",
        "Let me tidy that up. There are only two things I need from you.",
      ],
    },
    {
      id: "high-stakes",
      label: "Sensitive or urgent updates",
      tag: "Steadying the listener before tough news",
      tone: "High-stakes",
      phrases: [
        "Two things to tell you cleanly: everyone's okay, and the car got a dent.",
        "I'll give you the headline first, then the two options we've got.",
        "Quick three-part update so nothing gets lost: where things stand, what we know, and what happens at three.",
        "First the honest limit, then what I can still do today.",
        "Two things you need to know right now: the flight is delayed, and we've been rebooked for tonight.",
      ],
    },
    {
      id: "messages-voice",
      label: "Messages and voice notes",
      tag: "Maps that work without a face",
      tone: "Quick",
      phrases: [
        "Two quick things in this message: the new time, and the new room.",
        "Voice note, thirty seconds: first where I am, then what I need.",
        "Three short bits. One, I'm running late. Two, start without me. Three, save me a seat.",
        "First question is the date, second is whether you can drive.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You have just one point to make",
      action: "Skip signposting and say the point directly.",
      phrase: "Keys are on the bench.",
    },
    {
      condition: "You have two or three distinct points in one turn",
      action: "Name the count and labels in five words before starting.",
      phrase: "Quick heads-up on three bits: budget, dates, and who's driving.",
    },
    {
      condition: "You have good news and a catch, or urgent news plus context",
      action:
        "Name the comforting headline or split upfront so they don't panic.",
      phrase: "Two things cleanly: everyone's okay, and the car got a dent.",
    },
    {
      condition: "You notice yourself rambling mid-sentence",
      action: "Pause, name the two pieces, and finish cleanly.",
      phrase:
        "Wait, I'm jumping around. Let me make that cleaner: first the timing, then the price.",
    },
    {
      condition: "You're leaving a voicemail or voice note",
      action:
        "Say how many things you'll cover before you start, and keep to it.",
      phrase:
        "Hi, it's quick. Two things: I'll be late, and could you grab the parcel?",
    },
    {
      condition: "Someone cuts in halfway through your list",
      action:
        "Answer their question, then say which point you were up to and carry on.",
      phrase:
        "Good question, I'll cover that in a sec. First, let me finish the second point.",
    },
  ],
  ladder: [
    {
      weak: '"Oh, and also don\'t forget the bin needs to go out, plus Sam texted about Saturday, oh and the plumber called about Tuesday morning..."',
      better:
        '"Couple of updates before you leave: the plumber called and Sam texted."',
      best: '"Two quick things before you head out: first the plumber moved to Tuesday at nine, and second Sam needs a lift on Saturday. Cool?"',
    },
    {
      weak: '"So we looked at the venue and it\'s really nice, although the parking is tricky and the price went up slightly..."',
      better:
        '"Good news on the venue, though there\'s a catch with the price."',
      best: '"Two quick bits on the venue: first the good news, it\'s free for our date. Second the catch, we have to be packed up by nine."',
    },
    {
      weak: '"Let me just explain everything that happened at the meeting so you have the full picture..."',
      better: '"A few things came up in the meeting today."',
      best: '"Two things from today\'s meeting: what we locked in, and the one bit still up in the air."',
    },
    {
      weak: "\"So there's a few things, I think, well actually it depends, and then there's also the other thing.\"",
      better: '"There are a few things to go through."',
      best: '"Three quick things about the weekend: who\'s driving, what to bring, and when we leave."',
    },
  ],
  scenarios: [
    {
      situation: "Catching a housemate or partner at the door",
      move: "Count off the two items fast so neither gets forgotten.",
      phrase:
        "Just two things before you go: the keys are on the bench, and the dog's already been fed.",
    },
    {
      situation: "Organising a group trip or dinner",
      move: "Name the three buckets before diving into details.",
      phrase: "Quick heads-up on three bits: budget, dates, and who's driving.",
    },
    {
      situation: "Sharing news with a catch",
      move: "Foreshadow the split so the listener isn't blindsided.",
      phrase: "First the good news, then the one catch.",
    },
    {
      situation: "Leaving a short voice note",
      move: "Tell them upfront how brief it is and what the two parts are.",
      phrase:
        "Only twenty seconds: first why we moved Saturday, then the new cafe spot.",
    },
    {
      situation: "Reassuring someone during urgent news",
      move: "Put safety first in your map so they can actually hear the rest.",
      phrase:
        "Two things to tell you cleanly: everyone's okay, and the car got a dent.",
    },
    {
      situation:
        "Giving a neighbour instructions to look after your place while you're away",
      move: "Count the jobs, then go through them in order.",
      phrase:
        "Three jobs while we're away: water the pots, bring in the bins, and watch for parcels.",
    },
  ],
  calibration: {
    working: [
      "They wait smoothly through point one because they know point two is next.",
      "They answer each part in order without saying 'wait, what was the first bit?'",
      "You finish in half the words because the labels keep you on track too.",
      "They look relaxed rather than braced for a long monologue.",
      "They repeat back both points without asking you to start over.",
      "They hold their questions until you've covered the list.",
    ],
    adjust: [
      "You said 'two things' and added a third: stop, or own it lightly ('and one tiny bonus').",
      "It sounded like a corporate presentation: shrink the map to five casual words.",
      "They look anxious while you list labels: drop the map and give the headline straight away.",
      "You hear yourself giving sub-points inside point one: jump straight to point two.",
      "They interrupt after point one: lower the number or shorten each point.",
      "They forget the last item: put the most important one first or repeat it at the end.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot unmapped piles",
      task: "Notice three times today someone (or you) fires three unrelated updates in one breath without warning.",
    },
    {
      day: "Day 2",
      title: "Five-word maps",
      task: "Write three casual five-word openers: 'Two quick things...', 'Good news and one catch...', 'Three bits for Saturday...'.",
    },
    {
      day: "Day 3",
      title: "Good news plus catch",
      task: "Practise foreshadowing a mixed message in one short sentence so the catch lands softly.",
    },
    {
      day: "Day 4",
      title: "Voice-note test",
      task: "Before recording a real voice note or leaving a message, jot the two labels on a scrap and open with them.",
    },
    {
      day: "Day 5",
      title: "Mid-flight rescue",
      task: "Practise saying 'Wait, I'm jumping around, there are just two points' out loud until it feels natural.",
    },
    {
      day: "Day 6",
      title: "Doorway check",
      task: "Use a 'two quick things' map once in a real everyday handover at home or work.",
    },
    {
      day: "Day 7",
      title: "Check the count",
      task: "Every time you promise 'two things' today, stick strictly to two and see how cleanly the other person replies.",
    },
  ],
  checklist: [
    "Did the situation actually have two or three distinct parts worth mapping?",
    "Was my signpost under eight casual words, not a stiff agenda speech?",
    "Did I stick to the exact number of points I promised?",
    "If there was urgent or sensitive safety news, did I put reassurance first?",
    "Did I give the count before the details?",
    "Did I put the most important point first or last?",
  ],
  example: {
    without: [
      "A: Ready to head off?",
      "B: Yeah, oh by the way the parcel came, and Mum rang about Sunday, and I put the spare key under the pot, oh and don't forget we're out of milk.",
      "A: Hang on, what did Mum say?",
    ],
    with: [
      "A: Ready to head off?",
      "B: Two quick things before I go: spare key's under the pot, and Mum wants lunch at one on Sunday instead of twelve.",
      "A: Got it, spare key and one o'clock. See you tonight.",
    ],
    note: "Naming 'two quick things' upfront gives the listener's brain two clean hooks so nothing drops between the front door and the car.",
  },
  influencePayoff: {
    feeling:
      '"This is easy to follow. I know how long it\'ll take and what to remember."',
    principle:
      "Brief macro-markers give working memory a clear frame before the details arrive, raising spoken recall and keeping impatient listeners with you.",
    gains: [
      "Listeners remember both points instead of just the last one",
      "Fewer mid-sentence interruptions because people know where you're landing",
      "Shorter, tidier updates because the map disciplines you too",
      "Calmer delivery on mixed or tricky news",
    ],
    whyMostFail: [
      "They sound like a boardroom slide ('Firstly, in terms of agenda item one').",
      "They promise 'two quick things' and talk for four minutes.",
      "They add a fourth and fifth 'oh, one more thing' after finishing.",
      "They signpost simple one-line answers that needed no map at all.",
    ],
  },
  fieldTip: {
    headline: "Name the number of boxes before you open them.",
    body: "A five-word map works like a tray: 'Two things before you go' or 'Good news and one catch.' Keep the map shorter than a breath, and never promise two points and deliver four.",
    example: '"First the good news, then the one catch."',
    dont: '"I want to walk you through four overarching themes today..."',
    do: '"Quick heads-up on three bits: budget, dates, and who\'s driving."',
  },
  method: [
    {
      step: "1",
      title: "Count your points",
      body: "Notice before speaking whether you have one point (no map needed) or two to three distinct points.",
    },
    {
      step: "2",
      title: "Label the shape in five words",
      body: "Use natural everyday phrasing: 'Two quick things', 'First the cost, then the timing', or 'Good news and one catch.'",
      examples: [
        {
          label: "Natural",
          text: "\"Two quick things: Saturday's still on, and I'll bring the esky.\"",
        },
      ],
    },
    {
      step: "3",
      title: "Mark each turn lightly",
      body: "Use small everyday hinges ('First...', 'Second...', 'Now the catch...') and stop as soon as you hit the number you promised.",
    },
    {
      step: "4",
      title: "Hand the floor back",
      body: "End with one short check ('Does that work?' or 'Which bit do you want first?') rather than adding bonus items.",
    },
    {
      step: "5",
      title: "Close the list",
      body: "Say clearly when you've finished, such as 'That's everything', so listeners know the list is complete.",
      examples: [
        {
          label: "Close",
          text: '"That\'s both things from me. Does that work?"',
        },
      ],
    },
  ],
  liveThreadClues: [
    "You have two or three separate logistics items to hand over at once",
    "People keep interrupting halfway through because they think you're finished",
    "You're about to share good news that comes with an awkward catch",
    "You catch yourself saying 'oh, and also' three times at the end of a chat",
    "A friend tapping their watch while you're still adding items",
    "You've started a sentence without knowing where it will end",
  ],
  depthDial: [
    {
      depth: "Two-word hinge",
      useWhen: "a quick contrast in casual chat",
      phrase: "First the good news, then the one catch.",
    },
    {
      depth: "Three-bit map",
      useWhen: "organising plans, trips, or group logistics",
      phrase: "Quick heads-up on three bits: budget, dates, and who's driving.",
    },
    {
      depth: "Work briefing",
      useWhen: "summarising an issue cleanly in under 30 seconds",
      phrase:
        "I'll keep this to three lines: what broke, how we fixed it, and what to watch.",
    },
    {
      depth: "Written list",
      useWhen: "a message needs two or three answers from the reader",
      phrase:
        "Two quick questions: can you do Friday, and do you want the early or late session?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Sounding like a keynote speaker",
      soundsLike: '"Today I\'ll be addressing three key pillars."',
      better: '"Just two quick things before you go."',
    },
    {
      mistake: "Breaking the count promise",
      soundsLike:
        '"Two quick things... oh, and a third, and one last thing..."',
      better: "Stop at two, or save the extra item for a separate text.",
    },
    {
      mistake: "Over-signposting a tiny point",
      soundsLike: '"I have one thing to share: the coffee\'s ready."',
      better: '"Coffee\'s ready."',
    },
    {
      mistake: "Hiding bad news under a vague label",
      soundsLike: '"Three administrative points to cover..."',
      better: '"Two things cleanly: everyone\'s okay, and the car got a dent."',
    },
    {
      mistake: "Labels that are too long",
      soundsLike:
        '"First, the comprehensive overview of the budgetary situation."',
      better: '"First the budget."',
    },
    {
      mistake: "Forgetting to follow the map",
      soundsLike: "Promising three things and covering only two.",
      better: "Tick off each label as you go and finish what you promised.",
    },
    {
      mistake: "Signposting every sentence",
      soundsLike:
        "\"Now I'm going to tell you something. Next I'm going to tell you something else.\"",
      better: '"Two things: the time and the place."',
    },
  ],
  recoveryPhrases: [
    "Wait, I'm jumping around. There are really just two points here.",
    "Let me make that cleaner: first the timing, then the price.",
    "Hold on, I buried the second bit. All I'm really flagging is the date and the fee.",
    "Scratch that order. Start with the short answer, then the one reason.",
    "That was messy. Two things only: we're meeting at seven, and I'm bringing dessert.",
    "Sorry, that was three things, not two. The third is the bus time.",
    "I promised two and gave you three. The last one is just a reminder.",
  ],
  bestRecoveryLine:
    "Wait, I'm jumping around. Let me make that cleaner: first the timing, then the price.",
  chains: [
    {
      label: "Signpost, then BLUF",
      sequence: "TC149 Light signposting, then TC044 BLUF",
      example: [
        '"Two quick bits: the call is yes, and here\'s the one catch."',
        '"We can book the hall for Saturday, though we have to pack up by nine."',
      ],
    },
    {
      label: "Signpost, then plain English",
      sequence: "TC149 Light signposting, then TC148 Plain-English translation",
      example: [
        '"First the good news, then what the fine print actually means."',
        '"The base price stays the same, and cancelling after Thursday costs fifty bucks."',
      ],
    },
    {
      label: "Signpost, then land the plane",
      sequence: "TC149 Light signposting, then TC151 Landing the plane",
      example: [
        '"Two things from today: what we picked, and who\'s booking it."',
        "\"We're going with the Saturday camp, and I'll book the sites tonight.\"",
      ],
    },
    {
      label: "Signpost, then ask-tell-ask",
      sequence: "TC149 Light signposting, then TC045 Ask-tell-ask",
      example: [
        '"Two things on the new roster: how it works, and what it means for weekends."',
        '"What have you heard about it so far?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC044",
      reason:
        "BLUF puts the main answer first. Light signposting maps multi-part updates so two or three pieces stay easy to track.",
    },
    {
      id: "TC042",
      reason:
        "PREP structures one persuasive argument. Light signposting works for any everyday multi-part update without arguing a case.",
    },
    {
      id: "TC048",
      reason:
        "SCQA structures a four-beat analytical narrative. Light signposting is a lightweight five-word tray for everyday speech.",
    },
    {
      id: "TC148",
      reason:
        "Plain-English translation ensures the words inside each signposted chunk stay concrete and clear.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane closes the loop cleanly after you walk through your mapped points.",
    },
    {
      id: "TC045",
      reason:
        "Ask-tell-ask: check what they already know before you map the parts.",
    },
  ],
};
