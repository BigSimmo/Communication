import type { CardData } from "../card-types";

export const TC124: CardData = {
  id: "TC124",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC124/TC124_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC124/TC124_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC124/TC124_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC124/TC124_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC124/TC124_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Huang et al. (2017), It doesn't hurt to ask: Question-asking increases liking (JPSP)",
      url: "https://doi.org/10.1037/pspi0000097",
    },
    {
      label:
        "Van Quaquebeke & Felps (2018), Respectful Inquiry (Acad Manag Rev)",
      url: "https://doi.org/10.5465/amr.2014.0537",
    },
    {
      label:
        "The Black Swan Group, Taking the Mystery Out of Calibrated Questions",
      url: "https://www.blackswanltd.com/newsletter/taking-the-mystery-out-of-calibrated-questions",
    },
  ],
  whyItWorks:
    "Open 'how' and 'what' questions invite the other person to think through real constraints and share useful detail instead of defending a cornered position. Research shows responsive questions raise interpersonal liking (Huang et al., 2017) and motivation through respectful inquiry (Van Quaquebeke & Felps, 2018). Chris Voss popularised these as 'calibrated questions' in hostage-negotiation coaching, advising negotiators to swap 'why' for 'how' or 'what'. One important caveat: controlled experiments do not prove 'why' is always harmful—genuinely warm, curious 'why' questions work fine between people who trust each other. It is the accusing 'why did you do that?' tone that puts people on the back foot.",
  whatItIsNot: [
    "Not leading questions disguised as curiosity ('How could you possibly think that?').",
    "Not using 'How am I supposed to do that?' in a sarcastic or cornering tone.",
    "Not interrogating someone with five questions in a row.",
    "Not pretending every 'why' question is banned when you're genuinely curious.",
    "Not a way to make people justify themselves under another name.",
  ],
  overview: {
    coreFormula: [
      "Drop the accusing 'why' or yes/no push when someone stalls.",
      "Ask one calm 'how' or 'what' question about the real hurdle or goal.",
      "Pause and let them show you the constraint from their side.",
    ],
    minimumViableMove:
      "Ask open 'how' or 'what' questions to explore constraints without blame.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Delivering a 'how' or 'what' question as a veiled trap or sarcasm, or firing several in a row so the other person feels cross-examined.",
    bestFor: [
      "When someone says no or stalls and you don't know the real snag",
      "Splitting chores, schedules or money with family or housemates",
      "Working out a snag with a tradesperson, manager or supplier",
      "When a blunt 'why' would sound like an accusation",
      "Unrealistic deadlines or favours where you want them to see the trade-off",
      "Planning a group trip or birthday where everyone has different limits on time and money.",
    ],
  },
  notFor: [
    "A quick factual yes or no is all you need.",
    "They are distressed and need empathy before problem-solving.",
    "You already know the constraint and just need to make a call.",
    "Your tone is sharp enough that it sounds sarcastic or cross-examining.",
    "They need a clear answer or boundary from you, not another question.",
    "Someone is busy or rushing out the door and needs a plain answer first.",
  ],
  phraseBank: [
    {
      id: "quick-openers",
      label: "Quick openers",
      tag: "Simple constraint checks",
      tone: "Quick",
      phrases: [
        "What's getting in the way here?",
        "How would you rather play it?",
        "What's the main sticking point?",
        "How does that look from your end?",
        "What part feels tightest?",
        "How can we make that easier?",
        "What needs to happen first?",
        "What would make that easier?",
      ],
    },
    {
      id: "warm-everyday",
      label: "Warm everyday",
      tag: "Partner, mates and family",
      tone: "Warm",
      phrases: [
        "What would feel fair to you on this?",
        "How's your week actually looking?",
        "What's the bit weighing on you most?",
        "How could I take some of that off your plate?",
        "What would make Saturday work better for both of us?",
        "How are you feeling about how much is on?",
        "How do you reckon we should tackle the weekend?",
        "What would help most this week?",
      ],
    },
    {
      id: "work-decisions",
      label: "At work",
      tag: "Plans, dates and trade-offs",
      tone: "Professional",
      phrases: [
        "What needs to happen first for Friday to be realistic?",
        "How do we make sure nobody gets blindsided on Friday?",
        "What's the main risk you're seeing?",
        "How would you prefer we split the follow-up?",
        "What are we trying to protect most here?",
        "What would give you enough certainty to sign off?",
        "What would you need from me to get this over the line?",
      ],
    },
    {
      id: "handling-no",
      label: "Direct problem-solving",
      tag: "Unrealistic asks and firm snags",
      tone: "Direct",
      phrases: [
        "What should I bump so Tuesday's deadline still holds?",
        "What would it take to get this across the line?",
        "How do you see us covering that gap?",
        "What happens if we leave it till next month?",
        "What's non-negotiable on your side?",
        "How would you juggle both by five today?",
        "How would you like to handle the overlap on Thursday?",
      ],
    },
    {
      id: "softening",
      label: "Repair and soften",
      tag: "If it sounded sharp",
      tone: "Repair",
      phrases: [
        "Sorry, that sounded blunt. What I'm really asking is what's making it hard.",
        "Let me ask that better. How would you want it to run?",
        "I'm not having a go, I'm trying to see what's in the way.",
        "Forget my suggestion for a second. What feels workable to you?",
        "That came out like a test. I genuinely just want your read on the timing.",
        "I'm asking because I want to help, what's the hardest part for you?",
      ],
    },
    {
      id: "pushback",
      label: "When it's tense",
      tag: "Deadlocks and pushback",
      tone: "High-stakes",
      phrases: [
        "What feels off about the way I put that?",
        "How can we fix the timeline without burning everyone out?",
        "What would make you comfortable going ahead with this?",
        "What am I missing from your side of the table?",
        "How do we protect the relationship while we sort this out?",
        "What part of this feels unfair from where you're sitting?",
        "What would a fair middle ground look like to you?",
      ],
    },
    {
      id: "messages-shops",
      label: "Messages and shops",
      tag: "Texts, quotes and customer service",
      tone: "Quick",
      phrases: [
        "Hey, what's the best way to get this sorted by Friday?",
        "What options do you have for delivery before the weekend?",
        "How can we fix this without sending it all back?",
        "What would you recommend if I need it fitted next week?",
        "Quick one, what do you need from me to book that in?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They stall on a request",
      action: "Ask about the snag without pushing.",
      phrase: "What's making that tricky this week?",
    },
    {
      condition: "They ask for something unrealistic",
      action: "Invite them to help solve the trade-off calmly.",
      phrase: "How would you like me to juggle both by five today?",
    },
    {
      condition: "They get defensive",
      action: "Clear up your intent and re-ask warmly.",
      phrase: "Sorry, I didn't mean it as a test. What feels off about it?",
    },
    {
      condition: "They give a thin answer",
      action: "Narrow to what matters most.",
      phrase: "What part matters most to get right?",
    },
    {
      condition: "You've asked two questions in a row",
      action: "Stop questioning, reflect back, and offer your own view.",
      phrase: "Got it, so Friday's tight. Here's what I can do from my end.",
    },
    {
      condition:
        "They agree to something but you suspect it won't actually happen",
      action:
        "Ask how it will fit in with the rest of their week, so the real constraint comes out now.",
      phrase: "How will that fit in around everything else you've got on?",
    },
  ],
  ladder: [
    {
      weak: "Why can't you just do it by Friday?",
      better: "Is Friday doable for you?",
      best: "What would need to move for Friday to be realistic?",
    },
    {
      weak: "You're being way too expensive on this quote.",
      better: "Can you knock anything off the price?",
      best: "What's driving the biggest chunk of that quote?",
    },
    {
      weak: "Why didn't you plan ahead for this?",
      better: "When did this come up?",
      best: "How should we fit this in with everything else on tonight?",
    },
    {
      weak: "Why don't you ever help with the morning rush?",
      better: "Can you help more in the mornings?",
      best: "How do we split the school run so neither of us is cooked by Friday?",
    },
  ],
  scenarios: [
    {
      situation: "Partner chore split",
      move: "Ask a forward 'how' question instead of keeping score.",
      phrase:
        "How do we split the school run so neither of us is cooked by Friday?",
    },
    {
      situation: "Quote from a builder or tradie",
      move: "Ask what drives the cost so you see options instead of haggling blind.",
      phrase: "What's driving the biggest chunk of that quote?",
    },
    {
      situation: "Manager adds urgent work to a full week",
      move: "Put the trade-off on the table calmly.",
      phrase: "What should I bump if you need this done today?",
    },
    {
      situation: "Quick text to sort weekend plans",
      move: "Keep it light, open and easy to reply to.",
      phrase: "Quick one, what's the best way to sort Saturday?",
    },
    {
      situation: "A housemate drags their feet on a bill or chore",
      move: "Explore the sticking point without accusing.",
      phrase: "What's getting in the way of sorting this before Sunday?",
    },
    {
      situation: "A mate cancels on a group dinner for the third time",
      move: "Ask what has been getting in the way, not why they keep bailing.",
      phrase: "What's been making it hard to get to these lately?",
    },
  ],
  calibration: {
    working: [
      "They explain the real constraint instead of repeating 'no'.",
      "Their posture or tone softens because they don't feel accused.",
      "They start troubleshooting options alongside you.",
      "You uncover a snag you didn't know existed.",
      "The reply is specific rather than a flat brush-off.",
      'They start offering options themselves, like "I could do it if..."',
    ],
    adjust: [
      "They answer with one word or tighten up: soften your tone and explain why you're asking.",
      "You hear sarcasm in your own voice: pause and ask plainly.",
      "You've asked three questions without sharing anything: reflect what you heard and offer a thought.",
      "They look overwhelmed: switch from problem-solving to listening.",
      "They say 'You tell me': share your view first, then ask what they'd tweak.",
      'They keep saying "I don\'t know": offer two options and ask which is closer (TC034).',
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Catch 'why' urges",
      task: "Notice three moments today where an impatient 'why' or yes/no push popped into your head. Don't say it, just write down the situation.",
    },
    {
      day: "Day 2",
      title: "Draft clean swaps",
      task: "Rewrite yesterday's three thoughts into calm 'how' or 'what' questions focused on constraints or next steps.",
    },
    {
      day: "Day 3",
      title: "Practise neutral warmth",
      task: "Say 'How would you like me to juggle both by five?' aloud three times until it sounds curious and steady, not sarcastic.",
    },
    {
      day: "Day 4",
      title: "Use on a small snag",
      task: "Use one 'what' question on a minor logistical snag, like picking a dinner spot or splitting an errand.",
    },
    {
      day: "Day 5",
      title: "Handle an unrealistic ask",
      task: "When someone asks for too much at once, swap 'I can't' or 'why now?' for 'What should move so this fits?'",
    },
    {
      day: "Day 6",
      title: "Pair with a pause",
      task: "Ask one calibrated question, then hold two full beats of quiet without rushing in to answer it yourself.",
    },
    {
      day: "Day 7",
      title: "Review the week",
      task: "Check which phrasing got people opening up fastest, and keep your two best natural lines ready.",
    },
  ],
  checklist: [
    "Did my tone sound curious rather than sarcastic?",
    "Did the question open real options instead of cornering them?",
    "Did I stop after one question instead of rapid-fire grilling?",
    "Did I pause long enough for them to think?",
    "Did I reflect or share my own constraint once they answered?",
    "Did I leave the question open enough for them to give a real answer?",
  ],
  example: {
    without: [
      "Colleague: Can you finish the deck before you leave tonight?",
      "You: Why didn't you ask me this morning?",
      "Colleague: I only just got the numbers.",
      "You: Well, I've got three other things on. Can't it wait?",
    ],
    with: [
      "Colleague: Can you finish the deck before you leave tonight?",
      "You: What's the tightest part you need ready for morning?",
      "Colleague: Just the two summary numbers on page one.",
      "You: Easy, I can get those two lines done before five, and leave the rest for tomorrow morning. Does that cover you?",
      "Colleague: Yeah, that's plenty.",
    ],
    note: "Instead of fighting over why it was late, a single 'what' question uncovered that they only needed two lines tonight.",
  },
  influencePayoff: {
    feeling: '"They actually want to work out what\'s realistic with me."',
    principle:
      "Calm 'how' and 'what' questions shift the work from defending positions to spotting real constraints together.",
    gains: [
      "Surfaces hidden blockers before you waste effort solving the wrong thing.",
      "Helps unrealistic requesters see the trade-off for themselves.",
      "Lowers defensiveness compared with an accusing 'why'.",
      "Keeps you steady and constructive when someone pushes back.",
      "Builds liking when paired with genuine listening.",
    ],
    whyMostFail: [
      "They use 'How am I supposed to...?' with a sharp, sarcastic edge.",
      "They fire four questions in a row like a cross-examination.",
      "They ask leading questions that clearly signal 'you messed up'.",
      "They jump straight back into arguing before letting the other person answer.",
    ],
  },
  fieldTip: {
    headline: "Drop the blame, ask about the snag.",
    body: "A blunt 'why' puts people on trial for the past. A calm 'how' or 'what' turns both of you towards the practical constraint in front of you, as long as your voice sounds curious rather than fed up.",
    example: '"What would need to move for Friday to be realistic?"',
    dont: '"Why didn\'t you tell me sooner?"',
    do: '"What part do you need sorted first so tomorrow runs smoothly?"',
  },
  method: [
    {
      step: "1",
      title: "Pause the reflex 'why'",
      body: "Notice the urge to ask why they're late, why it costs that much, or why it can't be done.",
      examples: [
        {
          label: "Skip",
          text: '"Why can\'t you do Thursday?"',
        },
        {
          label: "Use",
          text: '"What\'s clashing with Thursday?"',
        },
      ],
    },
    {
      step: "2",
      title: "Aim at the constraint or goal",
      body: "Frame the question around time, priority, cost, or what a good result looks like.",
      examples: [
        {
          label: "Constraint",
          text: '"What would need to shift for this to fit?"',
        },
        {
          label: "Goal",
          text: '"How would you want this to look once it\'s done?"',
        },
      ],
    },
    {
      step: "3",
      title: "Keep your voice level and warm",
      body: "The exact same words can sound helpful or passive-aggressive depending on your tone. Speak slowly and drop the edge.",
    },
    {
      step: "4",
      title: "Stop and listen",
      body: "Wait through the thinking pause. Once they name the constraint, reflect it back and offer a realistic next step.",
    },
    {
      step: "5",
      title: "Turn the answer into a next step",
      body: "Once they name the snag, pick one small thing you can both do about it and say it out loud, so the question leads somewhere.",
      examples: [
        {
          label: "Next step",
          text: '"Right, so if I send the files tonight, can you start first thing?"',
        },
      ],
    },
  ],
  liveThreadClues: [
    '"It\'s just not going to happen."',
    '"I can\'t do it by then."',
    '"That\'s way too expensive."',
    "They fold their arms or stall on a yes/no ask.",
    "You feel the urge to ask 'Why not?'",
    "An ask feels unrealistic and you want them to see the constraint.",
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "casual stall or vague hesitation",
      phrase: "What's the main snag?",
    },
    {
      depth: "Warm",
      useWhen: "close friend, partner or family member",
      phrase: "How's that sitting with you?",
    },
    {
      depth: "Constraint-finding",
      useWhen: "negotiating plans, quotes or workload",
      phrase: "What would need to shift for this to work?",
    },
    {
      depth: "Gentle boundary",
      useWhen: "someone makes an unrealistic ask",
      phrase: "How can I get that done by tomorrow without dropping the rest?",
    },
    {
      depth: "Repair",
      useWhen: "your question landed like pressure",
      phrase: "I'm not pushing, I just want to see what's getting in the way.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Sarcastic 'how'",
      soundsLike: '"How on earth am I supposed to do that by five?"',
      better: '"What should I bump if you need this by five?"',
    },
    {
      mistake: "Question stacking",
      soundsLike: '"What\'s wrong? How did it happen? What do we do now?"',
      better: "Ask one question, then wait.",
    },
    {
      mistake: "Fake open questions",
      soundsLike: '"What makes you think that\'s okay?"',
      better: '"What made that seem like the best call at the time?"',
    },
    {
      mistake: "Treating every 'why' as forbidden",
      soundsLike:
        "Contorting a simple natural question just to avoid the word 'why'.",
      better:
        "Use warm 'why' when trust is high; use 'how/what' when stakes or tension rise.",
    },
    {
      mistake: "Never offering your own view",
      soundsLike:
        "Asking five questions in a row while withholding what you think.",
      better: "Reflect what they say, then share your own constraint plainly.",
    },
    {
      mistake: "Answering your own question",
      soundsLike:
        '"What\'s the problem, is it the money or the time or are you just tired?"',
      better: "Ask once and wait for their answer before offering guesses.",
    },
    {
      mistake: "Asking when you've already decided",
      soundsLike:
        '"How do you feel about this?" right after announcing the plan is locked in.',
      better:
        "Only ask when you are genuinely open to their answer, otherwise just tell them plainly.",
    },
  ],
  recoveryPhrases: [
    "Sorry, that sounded sharper than I meant. I'm just trying to see how we can make it work.",
    "Let me ask that normally. What's making this week tight?",
    "I'm not putting you on the spot, I just want to understand the catch.",
    "Forget my question for a second, tell me what would work best for you.",
    "I don't mean to sound like I'm grilling you. Here's why I asked.",
    "That came out like an interrogation, what I really mean is how can I help?",
    "Let me try that again, what would work for you?",
  ],
  bestRecoveryLine:
    "Sorry, that sounded sharper than I meant. I'm just trying to see how we can make it work.",
  chains: [
    {
      label: "Mirror, question, check",
      sequence:
        "TC026 Tactical mirroring, TC124 Calibrated 'how' and 'what' questions, then TC011 Summary check",
      example: [
        '"Way too tight?"',
        '"What would need to move for Friday to feel realistic?"',
        '"So if we drop the extra page, Friday works. Got that right?"',
      ],
    },
    {
      label: "Explore, criteria, clean ask",
      sequence:
        "TC124 Calibrated questions, TC134 Discover their criteria first, then TC013 Clean request",
      example: [
        '"What\'s the biggest hurdle on your end?"',
        '"And what matters most to nail if we simplify it?"',
        '"Could you send just the first page by four today?"',
      ],
    },
    {
      label: "Boundary without a fight",
      sequence: "TC124 Calibrated question, then TC021 Autonomy release",
      example: [
        '"How should we fit this in with Tuesday\'s deadline?"',
        '"Happy to bump Tuesday if you prefer, your call."',
      ],
    },
    {
      label: "Neighbour or housemate snag",
      sequence: "Soft start-up, calibrated question, then clean request",
      example: [
        '"Hey, I wanted to chat about the bins, have you got a minute?"',
        '"What would make the Tuesday pickup easier for you?"',
        '"Could we take turns, starting with me this week?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC026",
      reason:
        "Tactical mirroring opens a vague word; TC124 follows up once you want to explore the practical constraint.",
    },
    {
      id: "TC093",
      reason:
        "How-so prompt explores a compressed opinion ('You prefer B, how so?'), whereas TC124 explores forward options and blockers.",
    },
    {
      id: "TC134",
      reason:
        "Discover their criteria first surfaces what a good outcome looks like before you pitch; TC124 works through obstacles once an idea is on the table.",
    },
    {
      id: "TC083",
      reason:
        "Ask what would make it workable is the pushback-focused cousin of TC124 when someone rejects an offer outright.",
    },
    {
      id: "TC034",
      reason:
        "Two-option questions narrow choices down when an open 'how' or 'what' gets a blank stare.",
    },
    {
      id: "TC094",
      reason:
        "TC094 Bounded request gives the other person a clear, limited ask once the question has shown what they can manage.",
    },
  ],
};
