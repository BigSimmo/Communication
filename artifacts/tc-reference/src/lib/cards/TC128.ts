import type { CardData } from "../card-types";

export const TC128: CardData = {
  id: "TC128",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC128/TC128_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC128/TC128_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC128/TC128_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC128/TC128_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC128/TC128_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Taylor et al. (1998), Harnessing the imagination: Mental simulation (Am Psychol)",
      url: "https://doi.org/10.1037/0003-066X.53.4.429",
    },
    {
      label: "Gollwitzer (1999), Implementation intentions (Am Psychol)",
      url: "https://doi.org/10.1037/0003-066X.54.7.493",
    },
    {
      label:
        "Escalas (2004), Mental simulation and narrative transportation (J Advert)",
      url: "https://doi.org/10.1080/00913367.2004.10639163",
    },
  ],
  whyItWorks:
    "Mental simulation research (Taylor et al., 1998) reveals a crucial split: process simulation—walking calmly through realistic steps, timings, and likely snags—improves planning, lowers anxiety, and raises follow-through, whereas rosy outcome fantasy ('imagine everything effortlessly amazing') actually reduces effort. Pairing a near, concrete preview with simple if-then steps (Gollwitzer, 1999) helps people feel how next week will genuinely look once a choice is made. Hard ethical line: stay strictly away from manipulative 'future faking'—never paint a rosy future you have no intention of showing up for.",
  whatItIsNot: [
    "Not 'future faking' in dating or sales—never promise a future you won't actually show up for.",
    "Not rosy wishful thinking that hides real work or snags (Taylor et al., 1998).",
    "Not pressuring someone with 'Imagine how much you'll regret this!'",
    "Not skipping over today's real obstacle with a daydream.",
  ],
  overview: {
    coreFormula: [
      "Pick a near, real time horizon (tonight, Friday, next month).",
      "Walk through how it realistically runs, including one practical step or snag.",
      "Ask how that picture sits with them.",
    ],
    minimumViableMove:
      "Walk calmly through how next week will feel once a choice is in place.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Using fantasy promises to get a quick 'yes' today ('future faking'), or painting an unrealistically smooth week that leaves people feeling misled when real work hits.",
    bestFor: [
      "Testing whether a proposed schedule or commitment actually fits real life",
      "Helping someone feel the relief of sorting an annoying job early",
      "Running a calm pre-mortem on a work plan before locking it in",
      "Helping a friend picture tomorrow morning after holding a fair boundary tonight",
      "Making vague plans concrete ('what does Monday at 9am actually look like?')",
    ],
  },
  notFor: [
    "You're tempted to oversell a future you aren't sure you can deliver.",
    "The person is overwhelmed right now and thinking ahead adds stress.",
    "You only need an immediate factual decision today.",
    "They haven't felt heard on their current concern yet.",
  ],
  phraseBank: [
    {
      id: "near-horizon",
      label: "Quick time-checks",
      tag: "Tomorrow, Friday, two weeks",
      tone: "Quick",
      phrases: [
        "Picture Friday afternoon if we lock this in today.",
        "Fast-forward two weeks, how does this feel on a busy Tuesday?",
        "Walk me through Monday morning if we go with the shorter plan.",
        "Let's test how this looks a month from now.",
        "If we sort this tonight, what's tomorrow morning look like?",
        "Think ahead to Sunday night, which choice leaves you calmer?",
        "Picture Monday morning at nine with this already ticked off.",
      ],
    },
    {
      id: "everyday-life",
      label: "Warm everyday",
      tag: "Relief, chores and boundaries",
      tone: "Warm",
      phrases: [
        "If we get the groceries sorted tonight, tomorrow evening is completely ours.",
        "Think how good Sunday will feel if we knock this chore over before lunch.",
        "In three weeks, once the move is done, you'll be glad you took the extra day off.",
        "If you say no politely now, tomorrow morning you'll wake up relieved instead of resentful.",
        "Once we send this off tonight, neither of us has to think about it all weekend.",
        "Picture getting home on Friday with the whole weekend actually free.",
        "If we pack the bags tonight, tomorrow morning's drive starts with zero stress.",
      ],
    },
    {
      id: "work-planning",
      label: "At work",
      tag: "Pilots, rosters and handovers",
      tone: "Professional",
      phrases: [
        "Walk through next Wednesday's shift if we keep the checklist to five items.",
        "If we pilot this for two weeks, by the end of the month we'll know for sure whether it saves time.",
        "Imagine a new starter reading this note in six months, would they know what to do first?",
        "If we agree the cutoff now, nobody's checking emails on Friday night.",
        "Let's run through how Tuesday morning goes once the new booking link is live.",
        "By Friday arvo, having this locked means nobody's chasing loose ends.",
      ],
    },
    {
      id: "process-check",
      label: "Direct reality checks",
      tag: "Testing real steps and workload",
      tone: "Direct",
      phrases: [
        "Let's trace what happens at eight tomorrow morning if we don't confirm tonight.",
        "Play that forward one month. Who's maintaining it once the launch buzz fades?",
        "If we start Monday, what's the first hour actually going to look like?",
        "Walk me through a normal Thursday once this roster starts.",
        "If two people are away next week, does this plan still hold up?",
        "Trace it forward to invoicing day, who checks the totals then?",
      ],
    },
    {
      id: "keep-realistic",
      label: "Repair if too rosy",
      tag: "Grounding the preview",
      tone: "Repair",
      phrases: [
        "I painted that too rosy. Let's look at the messy bit in week one too.",
        "Wait, I don't want to guess your calendar. How would next week actually feel for you?",
        "Forget six months out, let's just check what tomorrow looks like.",
        "I made that sound smoother than it'll be. What's the hardest bit of next week if we do this?",
        "Hang on, I skipped the setup hassle. Let's factor that in honestly.",
      ],
    },
    {
      id: "decision-test",
      label: "High-stakes / pre-mortem",
      tag: "90-day stress test",
      tone: "High-stakes",
      phrases: [
        "Suppose it's ninety days from today and this went well. What did we get right early?",
        "Suppose it's ninety days from today and this dragged. Where did it bog down?",
        "Fast-forward past the first month. What's the one bit we'd wish we'd agreed in writing today?",
        "Before we commit for a full year, let's picture month three on a busy week.",
        "If we're sitting here in six weeks wishing we hadn't rushed, what did we miss today?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They can't picture how a new routine will work",
      action: "Walk calmly through one ordinary weekday with it in place.",
      phrase:
        "Walk through next Wednesday morning if we keep the checklist to five items.",
    },
    {
      condition: "They are stuck procrastinating on a tough boundary or chore",
      action: "Preview tomorrow morning once it's done.",
      phrase:
        "If you say no politely now, tomorrow morning you'll wake up relieved instead of resentful.",
    },
    {
      condition: "Everyone is overly optimistic about a big plan",
      action: "Run a calm forward failure check.",
      phrase:
        "Suppose it's ninety days from today and this bogged down. Where did it snag?",
    },
    {
      condition: "You realise you oversold how smooth it will be",
      action: "Pull back and name the messy week-one reality.",
      phrase:
        "I made that sound smoother than it'll be. What's the hardest bit of next week if we do this?",
    },
  ],
  ladder: [
    {
      weak: "Imagine how amazing life will be if you just say yes!",
      better: "You'll be glad later if we sort this.",
      best: "If we get the groceries sorted tonight, tomorrow evening is completely ours.",
    },
    {
      weak: "Let's just launch it Monday, it'll all work out fine.",
      better: "Think about next week before we commit.",
      best: "Play that forward one month. Who's maintaining it once the launch buzz fades?",
    },
    {
      weak: "If you don't reply tonight you'll regret it tomorrow.",
      better: "It's better to say no now.",
      best: "If you say no politely now, tomorrow morning you'll wake up relieved instead of resentful.",
    },
  ],
  scenarios: [
    {
      situation: "Motivating yourself and a partner to finish a chore tonight",
      move: "Preview the concrete free time waiting tomorrow.",
      phrase:
        "If we knock the packing over tonight, tomorrow evening is completely ours.",
    },
    {
      situation: "Stress-testing a new team workflow before committing",
      move: "Trace an ordinary Wednesday morning step by step.",
      phrase:
        "Walk through next Wednesday's shift if we keep the checklist to five items.",
    },
    {
      situation: "Supporting a friend wavering over a fair boundary",
      move: "Contrast tonight's awkward minute with tomorrow's relief.",
      phrase:
        "If you say no kindly tonight, tomorrow morning you'll wake up relieved instead of resentful.",
    },
    {
      situation: "Checking long-term ownership on a new project",
      move: "Look one month past launch day.",
      phrase:
        "Play that forward one month. Who's looking after it once the launch buzz fades?",
    },
    {
      situation: "High-stakes planning pre-mortem",
      move: "Imagine 90 days out and ask what went wrong early.",
      phrase:
        "Suppose it's ninety days from today and this dragged. Where did it bog down?",
    },
  ],
  calibration: {
    working: [
      "They start spotting practical details ('Oh, yeah, I'd need Tuesdays free for that').",
      "Their shoulders drop as tomorrow's relief feels concrete.",
      "The group catches a week-one snag early enough to fix it.",
      "Vague enthusiasm turns into realistic step-by-step agreement.",
    ],
    adjust: [
      "They look cynical or think you're giving a sales pitch: stop painting upside and name week-one effort.",
      "They look stressed by looking too far ahead: bring it back to just tomorrow.",
      "You hear yourself promising things outside your control: pull back to what's real.",
      "They say 'Sounds easy on paper': ask them to walk you through their actual Tuesday.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot fantasy vs process",
      task: "Catch one moment where you or someone else pictured a magic outcome without tracing how Monday morning actually runs.",
    },
    {
      day: "Day 2",
      title: "Write a tomorrow preview",
      task: "Draft one plain sentence showing how tomorrow feels if a small awkward task is done tonight.",
    },
    {
      day: "Day 3",
      title: "Add the messy bit",
      task: "Take a plan you like and write one honest line checking who runs it in month two.",
    },
    {
      day: "Day 4",
      title: "Practise a pre-mortem line",
      task: "Say 'Suppose it's ninety days out and this dragged, where did it snag?' aloud twice.",
    },
    {
      day: "Day 5",
      title: "Use on a small decision",
      task: "Walk calmly through next Friday or Sunday with a partner or housemate before locking in weekend plans.",
    },
    {
      day: "Day 6",
      title: "Use at work",
      task: "Test one schedule or roster idea by tracing a normal Tuesday with the team.",
    },
    {
      day: "Day 7",
      title: "Audit honesty",
      task: "Check that every preview you offered included realistic effort and didn't cross into wishful overselling.",
    },
  ],
  checklist: [
    "Did I focus on realistic steps and feelings rather than pure fantasy?",
    "Did I use a near, believable time horizon (tomorrow, Friday, two weeks)?",
    "Did I stay strictly honest about what I can actually deliver?",
    "Did I ask how that picture sits with their real calendar?",
  ],
  example: {
    without: [
      "You: We should definitely launch the weekly newsletter on Monday, it'll be huge for us.",
      "Colleague: Sounds good, let's just lock it in.",
      "You: Awesome, everyone will love it.",
    ],
    with: [
      "You: Before we lock in a weekly newsletter, let's trace a normal Thursday next month. Who's pulling the notes together at three o'clock when the week's flat out?",
      "Colleague: Good point, Thursdays are always chaos for me. Fortnightly on Tuesdays would actually hold up.",
      "You: Way more realistic, let's pilot fortnightly for a month and see how it feels.",
    ],
    note: "Tracing a real Thursday next month caught a burnout trap in ten seconds without killing the idea.",
  },
  influencePayoff: {
    feeling: '"I can actually see how next week runs, snags and all."',
    principle:
      "Walking through realistic future steps turns abstract choices into concrete reality people can say yes or no to with confidence.",
    gains: [
      "Replaces wishful thinking with plans that survive a real Tuesday.",
      "Makes the quiet payoff of acting today easy to feel.",
      "Catches hidden maintenance or workload snags before launch.",
      "Helps people weigh commitments honestly before saying yes.",
    ],
    whyMostFail: [
      "They paint an effortless fantasy that breaks on day two and wrecks trust.",
      "They promise future outcomes they can't control ('future faking').",
      "They jump six months ahead instead of checking tomorrow or Friday.",
      "They skip asking how the picture actually fits the other person's week.",
    ],
  },
  fieldTip: {
    headline: "Trace a real Tuesday, not a daydream.",
    body: "Research shows picturing realistic steps helps people follow through, while picturing effortless success makes them slacken off. Walk through next week calmly—messy bits included—and check how it sits with them.",
    example:
      '"Play that forward one month. Who\'s maintaining it once the launch buzz fades?"',
    dont: '"Imagine how effortless everything will be once we start!"',
    do: '"Let\'s trace what Wednesday morning looks like if we pilot this for two weeks."',
  },
  method: [
    {
      step: "1",
      title: "Pick a real, near date",
      body: "Tomorrow morning, this Friday, or two weeks out beats vague 'someday'.",
      examples: [
        { label: "Near date", text: '"Fast-forward to Friday afternoon..."' },
      ],
    },
    {
      step: "2",
      title: "Trace the actual steps",
      body: "Include both what gets smoother and what effort it takes in week one.",
      examples: [
        {
          label: "Balanced",
          text: '"Week one takes an extra hour, then Friday nights stay clear."',
        },
      ],
    },
    {
      step: "3",
      title: "Check how it fits their calendar",
      body: "Ask them to reality-test the picture against their own week.",
    },
  ],
  liveThreadClues: [
    "Someone agrees enthusiastically without checking how it fits their week.",
    "A mate is dithering over a small boundary or chore.",
    "A plan sounds great on paper with zero mention of who runs it later.",
    "Everyone is stuck in today's friction instead of seeing Friday's payoff.",
  ],
  depthDial: [
    {
      depth: "Tomorrow check",
      useWhen: "weighing a small daily decision or boundary",
      phrase: "If we sort this tonight, what's tomorrow morning look like?",
    },
    {
      depth: "This Friday check",
      useWhen: "testing a weekly commitment or plan",
      phrase: "Picture Friday afternoon if we lock this in today.",
    },
    {
      depth: "Two-week pilot preview",
      useWhen: "proposing a new routine or workflow",
      phrase:
        "If we pilot this for two weeks, by the end of the month we'll know for sure whether it saves time.",
    },
    {
      depth: "Pre-mortem (90 days out)",
      useWhen: "stress-testing a bigger decision",
      phrase:
        "Suppose it's ninety days from today and this dragged. Where did it bog down?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Future faking",
      soundsLike:
        "Promising exciting plans or support you have no real intention of following through on.",
      better: "Only preview futures you genuinely intend to honour.",
    },
    {
      mistake: "Outcome fantasy",
      soundsLike: '"Just picture it going brilliantly with zero hiccups!"',
      better: "Trace the actual steps and one likely snag.",
    },
    {
      mistake: "Guilt-trip regret framing",
      soundsLike: '"Think how much you\'ll kick yourself if you miss out."',
      better: "Frame calmly without pressure and leave an easy out.",
    },
    {
      mistake: "Guessing their schedule",
      soundsLike: '"Your Tuesdays are quiet anyway, so you\'ll love it."',
      better: '"How would a normal Tuesday actually feel for you?"',
    },
  ],
  recoveryPhrases: [
    "I made that sound smoother than it'll be. What's the hardest bit of next week if we do this?",
    "I painted that too rosy. Let's look at the messy bit in week one too.",
    "Wait, I don't want to guess your calendar. How would next week actually look for you?",
    "Forget three months out, let's just check tomorrow morning.",
    "I skipped over the setup effort there. Let's factor that in fairly.",
  ],
  bestRecoveryLine:
    "I made that sound smoother than it'll be. What's the hardest bit of next week if we do this?",
  chains: [
    {
      label: "Future pace then balanced stakes",
      sequence: "TC128 Future pacing, then TC135 Balanced stakes framing",
      example: [
        '"Play that forward one month. Who runs it once the launch buzz fades?"',
        '"Takes effort upfront to set up, versus bleeding two hours every week as-is."',
      ],
    },
    {
      label: "Future pace then autonomy release",
      sequence: "TC128 Future pacing, then TC021 Autonomy release",
      example: [
        '"Picture Friday afternoon if we knock this out before lunch."',
        '"If your week\'s already slammed though, no stress leaving it till Monday."',
      ],
    },
    {
      label: "Discover criteria then future pace",
      sequence: "TC134 Discover their criteria first, then TC128 Future pacing",
      example: [
        '"What does a calmer week look like for you?"',
        '"Let\'s trace how Tuesday runs with the five-item checklist to see if it gets you there."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC135",
      reason:
        "Balanced stakes framing weighs the upside of acting against the cost of staying put; TC128 walks chronologically through how next week actually feels.",
    },
    {
      id: "TC126",
      reason:
        "Micro-story framing looks back at a real past event; TC128 walks forward to test a near future.",
    },
    {
      id: "TC134",
      reason:
        "Discover their criteria first learns what they value so your forward preview tests the things they actually care about.",
    },
    {
      id: "TC021",
      reason:
        "Autonomy release ensures a future preview helps them choose freely rather than pressuring them.",
    },
  ],
};
