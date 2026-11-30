import type { CardData } from "../card-types";

export const TC022: CardData = {
  pdfUrl: "cards/TC022/TC022_TwoCard_Combined.pdf",
  resources: [
    {
      label: "Two-card (combined)",
      description:
        "Front and back study cards on one sheet: the designed visual card.",
      href: "cards/TC022/TC022_TwoCard_Combined.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "One-card summary",
      description: "The whole technique on a single designed card.",
      href: "cards/TC022/TC022_OneCard.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC022/TC022_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC022/TC022_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC022/TC022_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC022/TC022_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC022/TC022_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  id: "TC022",
  sources: [
    {
      label:
        "Anderson, Hildreth & Howland (2015), Is the desire for status a fundamental motive? (Psychol Bull)",
      url: "https://doi.org/10.1037/a0038781",
    },
    {
      label: "Grant & Gino (2010), A little thanks goes a long way (JPSP)",
      url: "https://doi.org/10.1037/a0017935",
    },
  ],
  whyItWorks:
    "Status generosity means noticing a real strength, effort, judgement, contribution or piece of expertise in someone, then giving them credit or standing in a specific, restrained way that asks for nothing back. It is not lowering yourself so the other person can feel big. It is signalling that you can recognise their value without needing to compete with it. Because you are not fighting for every point of status, people relax around you: it lowers status threat, builds trust, and makes them more receptive, because they no longer feel they have to defend their competence or dignity in your company.",
  whatItIsNot: [
    "It is not generic praise or exaggerated flattery. Vague or inflated status signals read as false.",
    "It is not making yourself small so the other person can feel big. You give status without lowering your own.",
    "It is not a script or a trick to be repeated mechanically, and it is never a shortcut around someone's consent.",
    "It is not ego-stroking, name-dropping, or a way to soften someone before a hidden ask.",
    "It is not a substitute for direct action or accountability when those are what the moment actually needs.",
  ],
  overview: {
    coreFormula: [
      'Behaviour + effect: "Good call checking the lease clause first, that saved us a mess."',
      'Judgement + reason: "Spotting that hidden fee early saved us hundreds."',
      'Expertise invitation: "You know this council process best. What would you check first?"',
      'Credit + specificity: "That idea was yours, and it made the decision clearer."',
      'Constraint empathy: "You handled that with very little time and half the facts."',
    ],
    minimumViableMove:
      "Spot one specific good call someone made and credit it plainly in the room.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "The move fails when the status you give is vague, inflated, strategic, needy, or obviously designed to make them like you.",
    bestFor: [
      "Building rapport with capable, guarded or high-status people.",
      "Making colleagues, friends, dates or new contacts feel respected without overpraising.",
      "Leadership, coaching, supervision and team communication.",
      "Networking when you want to be warm without sounding transactional.",
      "Repairing subtle status tension after disagreement, correction or competition.",
      "Giving credit, appreciating invisible effort, and making other people look good.",
      "Encouraging someone to contribute more because their judgement is visibly valued.",
    ],
  },
  notFor: [
    "You do not genuinely mean it, or cannot make it specific.",
    "You are tempted to flatter because you want approval, access or reassurance.",
    "The person is uncomfortable with praise and needs privacy, brevity or a lighter touch.",
    "The moment requires direct accountability rather than reassurance.",
    "It would create an unfair status difference or embarrass someone publicly.",
    "You are using praise to soften them before a hidden ask.",
    "The compliment is about appearance, identity or sensitivity rather than a safe behaviour or contribution.",
  ],
  phraseBank: [
    {
      id: "quick-credit",
      label: "Quick credit",
      tag: "Short, everyday status signals",
      tone: "Quick",
      phrases: [
        "That was a good call.",
        "You handled that well.",
        "That made the decision clearer.",
        "I liked how you approached that.",
        "That was a useful way to frame it.",
        "You saw the important part early.",
      ],
    },
    {
      id: "specific-appreciation",
      label: "Specific appreciation",
      tag: "Name the behaviour and its effect",
      tone: "Warm",
      phrases: [
        "The way you simplified that made it much easier to act on.",
        "I appreciated how direct you were without making it harsh.",
        "You asked the question everyone was avoiding.",
        "That was a good example of restraint. You didn't overcomplicate it.",
        "You made a messy thing feel manageable.",
      ],
    },
    {
      id: "status-giving-questions",
      label: "Status-giving questions",
      tag: "Respect competence by asking",
      tone: "Direct",
      phrases: [
        "What would you look for here?",
        "You know this area well. What's your read?",
        "What would you do if you were judging this?",
        "What am I missing from your perspective?",
        "What's the part you'd pay attention to first?",
      ],
    },
    {
      id: "professional-leadership",
      label: "Professional / leadership",
      tag: "Credit under pressure at work",
      tone: "Professional",
      phrases: [
        "I want to give you credit for that part of the solution.",
        "Your read on the constraint was right.",
        "You kept the group focused when it could have drifted.",
        "That was a strong piece of judgement under pressure.",
        "The value you added was making the trade-off visible.",
      ],
    },
    {
      id: "social-dating",
      label: "Social / dating chemistry",
      tag: "Warmth in friendships and dates",
      tone: "Warm",
      phrases: [
        "That's very you, in a good way.",
        "You're good at noticing the practical bit people miss.",
        "That was a better call than I'd have made.",
        "I like that you actually thought that through.",
        "You were calmer about that than most people would be.",
        "I like how you think about that.",
        "That's a good instinct.",
        "You have good taste with that kind of thing.",
        "That was a quietly confident move.",
        "You're more observant than you let on.",
      ],
    },
    {
      id: "conflict-repair",
      label: "Conflict / repair",
      tag: "Credit the valid point, then reset",
      tone: "Repair",
      phrases: [
        "The part I think you're right about is the timing.",
        "I should give you credit for raising that concern early.",
        "Even though I see the decision differently, I think your concern about the budget is fair.",
        "You were protecting something important there.",
        "That's a valid point, and I don't want to skip past it.",
        "That sounded more flattering than I meant. I just meant your point about the roster.",
        "Let me say that less dramatically: your call on waiting a week helped.",
        "I'm not trying to overdo the praise. I just wanted to credit that part.",
        "That came out a bit much. The simple version is: that was useful.",
        "I don't want that to sound transactional. I genuinely appreciated you flagging the snag early.",
      ],
    },
    {
      id: "digital-text",
      label: "Digital / text",
      tag: "Credit that works in writing",
      tone: "Professional",
      phrases: [
        "That was a helpful catch. Thanks.",
        "Your summary made this easier to act on.",
        "Good call on simplifying it.",
        "Credit where it's due: that was your idea and it helped.",
        "Appreciate the judgement here. It saved time.",
      ],
    },
    {
      id: "high-status-guarded",
      label: "High-status or guarded",
      tag: "Give input without fawning",
      tone: "High-stakes",
      phrases: [
        "That's the part I wanted your judgement on.",
        "Your read on this would be useful because you've seen more versions of it.",
        "I thought your point about the permit delay was the deciding factor.",
        "That distinction was helpful.",
        "I can see why people come to you for this.",
        "That was helpful, by the way.",
        "I liked that point you made earlier.",
        "That was a useful way to see it.",
        "You don't need to make a big thing of it, but that helped.",
        "That was a good catch.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They accept it warmly",
      action: "Do not overdo it. Continue naturally or ask a follow-up.",
      phrase: "Glad it helped. What would you look at next?",
    },
    {
      condition: "They deflect the praise",
      action: "Shrink it and move on.",
      phrase: "Fair. Still, that point helped.",
    },
    {
      condition: "They seem embarrassed",
      action: "Drop the public attention. Switch to brief, private credit.",
      phrase: "I won't make a thing of it, but that was a good catch.",
    },
    {
      condition: "They seem suspicious of it",
      action: "Remove any hint of strategy.",
      phrase: "No agenda, just giving credit where it's due.",
    },
    {
      condition: "They start self-deprecating",
      action: "Do not argue the praise. Anchor it to the specific behaviour.",
      phrase: "Maybe, but that specific point was useful.",
    },
    {
      condition: "You will need to make a request later",
      action: "Separate the appreciation from the ask so it is not bait.",
      phrase: "Separate thing: I'll come to the favour later.",
    },
  ],
  ladder: [
    {
      weak: '"You\'re amazing."',
      better: '"That was useful."',
      best: '"The way you simplified that made the next step obvious."',
    },
    {
      weak: '"You\'re the smartest person here."',
      better: '"Good point."',
      best: '"Your point about timing changed how I\'m seeing the decision."',
    },
    {
      weak: '"Can you help me? You\'re so good at this."',
      better: '"Could I get your read?"',
      best: '"You have good judgement on this kind of issue. Could I get your read on one specific part?"',
    },
    {
      weak: '"You\'re totally right."',
      better: '"I see your point."',
      best: '"The part I think you\'re right about is the risk of moving too fast."',
    },
  ],
  scenarios: [
    {
      situation: "A colleague spots a risk early",
      move: "Credit the judgement and its effect, not the person in general.",
      phrase:
        "That was a useful catch. It probably saved us from finding it too late.",
    },
    {
      situation: "A quieter team member makes a good point",
      move: "Bring the group's attention back to their contribution, by name.",
      phrase:
        "I want to come back to what Sam said, because that constraint is probably the key one.",
    },
    {
      situation: "You disagree but they raise a fair concern",
      move: "Credit the valid part before you differ on the idea.",
      phrase: "I see it differently, but your concern about timing is fair.",
    },
    {
      situation: "Networking with someone whose expertise you value",
      move: "Make them the expert and ask for their read.",
      phrase:
        "You've seen more versions of this than I have. What would you look for first?",
    },
    {
      situation: "You want a high-status person's input without fawning",
      move: "Credit one specific distinction they drew.",
      phrase:
        "Your distinction between urgent fixes and longer-term ones was the useful part for me.",
    },
    {
      situation: "They send a genuinely useful answer by text",
      move: "Name the effect their help had, briefly.",
      phrase: "That helped. Your summary made the next step clearer.",
    },
  ],
  calibration: {
    working: [
      "They relax, smile, or become a little more open.",
      "They contribute more because their judgement feels valued.",
      "They accept the credit without deflecting or getting defensive.",
      "They build on the point rather than brushing it off.",
      "The interaction feels warmer but not performative.",
      "They seem respected rather than managed.",
    ],
    adjust: [
      'They deflect repeatedly, look embarrassed, or say "it was nothing."',
      "They become suspicious, as if the praise has a motive.",
      "The praise sounds bigger than the actual behaviour.",
      "You notice yourself using praise to get something.",
      "Fix: make the praise smaller and more specific.",
      'Fix: switch from praise to plain credit: "That point helped."',
      "Fix: move on rather than forcing them to receive it. Praise privately if needed.",
      "Fix: drop any attached request, and respect competence with a question instead of a compliment.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice the signal",
      task: "Through the day, silently note every moment someone shows real judgement, effort, restraint or expertise. Say nothing yet, just train your eye for genuine status signals.",
    },
    {
      day: "Day 2",
      title: "One specific signal",
      task: "Once today, give a single specific status signal out loud: credit, effort-noticing, judgement appreciation, or a competence-respecting question. Keep it to one sentence.",
    },
    {
      day: "Day 3",
      title: "Behaviour + effect",
      task: 'Rewrite three lazy compliments ("good job", "nice one", "you\'re great") into behaviour + effect, e.g. "Your summary made the decision clearer." Say the best one to a real person.',
    },
    {
      day: "Day 4",
      title: "Restraint",
      task: "Give one precise appreciation and then stop. No speech, no follow-on. Notice the urge to over-explain, and resist it.",
    },
    {
      day: "Day 5",
      title: "Credit in a group",
      task: "In one group setting, credit someone else by name for a point or contribution, especially a quieter person who might be overlooked.",
    },
    {
      day: "Day 6",
      title: "Recover a miss",
      task: 'Deliberately let one bit of praise come out too big, then practise a recovery line: "That came out bigger than I meant. I just meant your call on waiting helped."',
    },
    {
      day: "Day 7",
      title: "Separate credit from the ask",
      task: "Where you need a favour, give the person genuine credit at a clearly separate time so it never functions as bait. Reflect: did it sound true, proportionate, and free of an agenda?",
    },
  ],
  checklist: [
    "Did I give status because it was genuinely deserved, or because I wanted to be liked?",
    "Was it specific, a named behaviour and its effect, rather than vague flattery?",
    "Was it proportionate to what they actually did?",
    "Did I let the credit stand on its own, without attaching an ask?",
    "Did they seem respected, or managed?",
    "If it landed badly, did I shrink it and move on rather than forcing it?",
  ],
  example: {
    without: [
      'Person: "I think the plan is too complicated."',
      'You: "You\'re such a genius. Can you fix it?"',
      'Person: "Uh, I didn\'t mean that."',
      "Why it's weak:",
      "the praise is inflated and generic, so it feels false",
      "it's attached instantly to a request, so it reads as bait",
      "it leaves the other person uncomfortable rather than respected",
    ],
    with: [
      'Person: "I think the plan is too complicated."',
      'You: "That\'s a good catch. The complexity is probably the thing that will slow people down."',
      'Person: "Exactly."',
      'You: "What would you simplify first?"',
      'Person: "The Saturday morning pickup is the weak point."',
      "You: \"I think you're right about the friction. You're usually good at spotting where a plan will actually break in practice. That's the bit to fix first, then.\"",
      "Why this works:",
      "it credits a specific judgement rather than inflating the person",
      "it turns status into contribution: their read now helps the group",
      "it invites further input without making them responsible for everything",
      "it feels secure rather than needy or transactional",
    ],
    note: "The poor version gives huge status but takes it straight back with a request. The strong version gives smaller, specific status and lets it stand on its own.",
  },
  influencePayoff: {
    feeling:
      '"They noticed what I actually did well, and they weren\'t threatened by it."',
    principle:
      "People become more receptive to you when they no longer feel they have to defend their competence or dignity in your company.",
    gains: [
      "You come across as secure rather than competitive",
      "Warmth without flattery",
      "Trust",
      "Lower status threat in the room",
      "People contribute more freely",
      "Perceived social intelligence",
      "Goodwill that does not feel transactional",
    ],
    whyMostFail: [
      "The status is vague or inflated, so it reads as flattery rather than truth.",
      "It is obviously strategic: the praise arrives just before a request.",
      "It is needy: you are fishing for approval or to be praised back.",
      "You over-explain it into a self-conscious speech instead of saying it once and moving on.",
    ],
  },
  fieldTip: {
    headline:
      "Give status like a secure person: specific, brief, and without waiting for praise back.",
    body: "The most convincing status generosity is small and exact: one true thing, said once, then you carry on.",
    example: '"Your read on the constraint was the useful part today."',
    dont: "Do not follow the praise with an immediate favour, or explain at length why they are great.",
    do: "Name one specific behaviour and its effect, then move on naturally.",
  },
  method: [
    {
      step: "1",
      title: "Spot the real status signal",
      body: "Listen for the thing that genuinely deserves standing: judgement, effort, restraint, courage, taste, expertise, reliability, composure, generosity, or a contribution others may have missed.",
      examples: [
        {
          label: "Signal",
          text: "They spotted a risk everyone else walked past.",
        },
        { label: "Signal", text: "They stayed calm while the room got tense." },
      ],
    },
    {
      step: "2",
      title: "Choose the cleanest form of status",
      body: "Status can take many forms. Pick the one that fits the moment: direct credit, specific appreciation, an advice request, a competence-respecting question, face-saving support, or quiet private praise instead of a public spotlight.",
    },
    {
      step: "3",
      title: "Make it specific",
      body: "Name the behaviour and its effect. Specificity is what makes the signal feel true rather than like flattery.",
      examples: [
        { label: "Vague", text: '"You\'re amazing at this."' },
        {
          label: "Specific",
          text: '"The way you simplified that made the next step obvious."',
        },
      ],
    },
    {
      step: "4",
      title: "Keep it proportionate",
      body: "A small accurate signal usually lands better than a large dramatic one. Match the size of the praise to the size of what they actually did.",
    },
    {
      step: "5",
      title: "Do not attach an immediate ask",
      body: "If recognition is followed straight away by a request, it starts to feel like bait. Let the credit stand on its own whenever you can.",
    },
    {
      step: "6",
      title: "Move on naturally",
      body: "Give the status, let it land, and carry on. Do not hover, waiting for gratitude or to be praised back.",
    },
  ],
  liveThreadClues: [
    "They made a call that turned out well.",
    "They spotted a risk or problem early.",
    "They simplified something that was messy.",
    "They stayed calm when others did not.",
    "They raised the point everyone was avoiding.",
    "They did invisible work that nobody credited.",
    "They showed real judgement, taste or expertise.",
    "A quieter person contributed something useful.",
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "passing credit in a chat or meeting",
      phrase: "That was a good call.",
    },
    {
      depth: "Specific",
      useWhen: "naming the judgement and its effect",
      phrase:
        "Good call checking the lease clause first, that saved us a mess.",
    },
    {
      depth: "Group amplify",
      useWhen: "making sure a quieter person gets credit in the room",
      phrase:
        "I want to come back to what Sam said, because that constraint is probably the key one.",
    },
    {
      depth: "Competence question",
      useWhen: "with a guarded or senior person",
      phrase:
        "You've seen more versions of this than I have. What would you look for first?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Generic praise",
      soundsLike: '"You\'re amazing."',
      better: "Name the exact behaviour and its effect.",
    },
    {
      mistake: "Inflated praise",
      soundsLike: '"You\'re the only person who understands this."',
      better: "Keep it proportionate to what actually happened.",
    },
    {
      mistake: "Praise before a hidden ask",
      soundsLike: '"You\'re so good at this. Can you do it for me?"',
      better: "Separate the appreciation from the request.",
    },
    {
      mistake: "Status submission",
      soundsLike: '"I could never think like you."',
      better: "Give status without putting yourself down.",
    },
    {
      mistake: "Public praise that embarrasses",
      soundsLike: "Spotlighting someone dramatically in a group.",
      better: "Use private or brief praise when unsure.",
    },
    {
      mistake: "Complimenting identity too early",
      soundsLike: '"You\'re such a rare person."',
      better: "Credit behaviour, judgement or effort first.",
    },
    {
      mistake: "Over-explaining the praise",
      soundsLike: "A long speech about why they're great.",
      better: "Say it clearly once, then move on.",
    },
  ],
  recoveryPhrases: [
    "That sounded more over-the-top than I meant. I just meant your point about the timing was helpful.",
    "Let me say that more simply: that was a good call.",
    "I'm not trying to flatter you. I genuinely think that specific part helped.",
    "I may have made that sound bigger than intended. The practical thing is: your read on the budget was useful.",
    "No need to make a big thing of it. I just wanted to give you credit for that.",
    "I don't want that to sound transactional. I genuinely appreciated you stepping in there.",
    "No agenda here. Just crediting where it's due.",
  ],
  bestRecoveryLine:
    "No need to make a big thing of it. I just wanted to give you credit for that.",
  chains: [
    {
      label: "Rapport chain",
      sequence:
        "Warm opening, status generosity, live-thread follow-up, brief reflection, then light self-disclosure",
      example: [
        '"Good to see you. I still think about that call you made on the launch."',
        '"What made you push for the earlier date?"',
        '"Makes sense. I\'d probably have waited and regretted it."',
      ],
    },
    {
      label: "Leadership chain",
      sequence:
        "Notice the contribution, give specific credit, ask for their judgement, then agree the next step",
      example: [
        '"Your read on the constraint was the useful part today."',
        '"What would you look at first if it were your call?"',
        '"Good, let\'s start there."',
      ],
    },
    {
      label: "Conflict chain",
      sequence:
        "Validate the concern, credit the valid point, disagree with the idea if needed, then return to the shared goal",
      example: [
        '"Your concern about timing is fair, and I don\'t want to skip past it."',
        '"I still see the risk differently, though."',
        '"We both want this to actually hold up. So where does that leave us?"',
      ],
    },
    {
      label: "Networking chain",
      sequence:
        "Contextual opener, make them the expert, specific appreciation, then an easy follow-up",
      example: [
        '"You\'ve seen more versions of this than I have."',
        '"What would you look for first?"',
        '"That distinction is genuinely useful. Can I come back to you on it?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC018",
      reason:
        "The closest cousin. Both name something real. Use TC018 when you simply want to appreciate a specific action or quality. Use Status generosity when the point is to give the person standing or credit: recognising their competence, not just thanking them.",
    },
    {
      id: "TC075",
      reason:
        "Use TC075 when what deserves recognition is the effort or work someone put in. Status generosity is broader, crediting judgement, expertise or authority, not only effort.",
    },
    {
      id: "TC063",
      reason:
        "The status-giving-question form of this move. Use TC063 when the cleanest way to give standing is to genuinely defer to their expertise and ask for their read.",
    },
    {
      id: "TC016",
      reason:
        "Use TC016 to respond warmly and enthusiastically to someone's good news. Status generosity gives credit for something they did well, which is about competence rather than celebrating an event.",
    },
    {
      id: "TC092",
      reason:
        "Use TC092 when you need to disagree without denting someone's standing. Status generosity is the positive move of actively giving standing, and the two combine well in conflict.",
    },
    {
      id: "TC039",
      reason:
        "Use TC039 to build rapport by finding shared ground. Status generosity builds rapport instead by recognising the other person's value without competing for it.",
    },
  ],
};
