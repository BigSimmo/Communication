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
    "Not predicting someone else's feelings as though you already know them.",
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
      "Helping a friend picture how a move or a new job will feel once the first week is behind them.",
    ],
  },
  notFor: [
    "You're tempted to oversell a future you aren't sure you can deliver.",
    "The person is overwhelmed right now and thinking ahead adds stress.",
    "You only need an immediate factual decision today.",
    "They haven't felt heard on their current concern yet.",
    "The plan has real snags you haven't looked at yet, so the preview would only be a guess.",
    "Someone is asking for a quick yes or no and a walk-through would delay them.",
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
        "Imagine getting home tomorrow with this already off your plate.",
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
        "If we book the cleaner now, Saturday morning is yours.",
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
        "Picture the handover on Monday if we've written the notes today.",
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
        "Walk me through what happens if the supplier is a day late.",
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
        "Let me slow down, that's what a good week looks like, not a normal one.",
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
        "If we looked back in six months, what would we be glad we did first?",
      ],
    },
    {
      id: "family-plans",
      label: "Family and plans",
      tag: "Trips, moves and busy weekends",
      tone: "Warm",
      phrases: [
        "Picture the car on Friday afternoon, bags in the boot and no last-minute dash.",
        "If we sort the school forms tonight, the Monday rush is half as hectic.",
        "Think about the first week in the new place, which boxes do we want open straight away?",
        "If we book the caravan park now, what does the Saturday morning drive look like?",
        "Let's walk through the birthday party hour by hour and see where it gets tight.",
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
    {
      condition:
        "They say yes quickly but you suspect they haven't thought about the details",
      action:
        "Ask them to walk through one ordinary day with the plan in place.",
      phrase: "Take me through a normal Tuesday with this in place.",
    },
    {
      condition: "They feel stuck and can't see the benefit of acting now",
      action:
        "Describe the near-future situation with and without the action, in plain terms.",
      phrase:
        "If we sort it now, what would next Monday feel like compared to if we leave it?",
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
    {
      weak: "Trust me, it'll all be great and you won't have a thing to worry about.",
      better: "I think it will go well.",
      best: '"Picture Monday morning with the rosters sorted, and then tell me what\'s still bothering you."',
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
    {
      situation:
        "A mate is wavering on booking a trip because it feels like too much hassle",
      move: "Walk through the first morning of the trip and name one real step.",
      phrase:
        "If we book it tonight, what does that first Saturday morning look like for you?",
    },
  ],
  calibration: {
    working: [
      "They start spotting practical details ('Oh, yeah, I'd need Tuesdays free for that').",
      "Their shoulders drop as tomorrow's relief feels concrete.",
      "The group catches a week-one snag early enough to fix it.",
      "Vague enthusiasm turns into realistic step-by-step agreement.",
      'They describe the future in specific details such as "I\'d need to leave by seven."',
      "You hear a real concern come out earlier than it usually would.",
    ],
    adjust: [
      "They look cynical or think you're giving a sales pitch: stop painting upside and name week-one effort.",
      "They look stressed by looking too far ahead: bring it back to just tomorrow.",
      "You hear yourself promising things outside your control: pull back to what's real.",
      "They say 'Sounds easy on paper': ask them to walk you through their actual Tuesday.",
      "They go quiet and look uneasy: you may be pushing, so ask what they'd change in the picture.",
      "They're only echoing your words: ask them to describe their own version of the day.",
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
    "Did I mention one realistic effort or snag, not only the nice parts?",
    "Did I leave them room to say it won't work for them?",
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
        {
          label: "Near date",
          text: '"Fast-forward to Friday afternoon..."',
        },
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
    {
      step: "4",
      title: "Adjust the plan from what you hear",
      body: "When they point to a snag in the picture, treat it as useful and change the plan, rather than defending the original.",
      examples: [
        {
          label: "Adjust",
          text: '"Good catch, so let\'s start at ten instead and see if that fits better."',
        },
      ],
    },
    {
      step: "5",
      title: "Name the first small step",
      body: "End by turning the picture into one action they can take today, so it doesn't stay a daydream.",
      examples: [
        {
          label: "First step",
          text: '"Right, I\'ll send the invite tonight and you can check the dates on Sunday."',
        },
      ],
    },
  ],
  liveThreadClues: [
    "Someone agrees enthusiastically without checking how it fits their week.",
    "A mate is dithering over a small boundary or chore.",
    "A plan sounds great on paper with zero mention of who runs it later.",
    "Everyone is stuck in today's friction instead of seeing Friday's payoff.",
    "A plan is being agreed in general terms, with nobody saying what Monday will actually involve.",
    'Someone says "We\'ll figure it out" about a part you can already see needs figuring out.',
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
    {
      mistake: "Only describing the good bits",
      soundsLike: '"Imagine how relaxed you\'ll be at the end of it!"',
      better:
        "Include one honest piece of effort, like the early start or the first-week admin.",
    },
    {
      mistake: "Rushing the walk-through",
      soundsLike:
        "Reeling off the whole week in thirty seconds without any pause.",
      better: "Go step by step and let them add their own details.",
    },
    {
      mistake: "Choosing a horizon too far away",
      soundsLike: '"Think about how things will be in five years."',
      better:
        "Stay with tomorrow, this Friday or next month, so it feels real.",
    },
  ],
  recoveryPhrases: [
    "I made that sound smoother than it'll be. What's the hardest bit of next week if we do this?",
    "I painted that too rosy. Let's look at the messy bit in week one too.",
    "Wait, I don't want to guess your calendar. How would next week actually look for you?",
    "Forget three months out, let's just check tomorrow morning.",
    "I skipped over the setup effort there. Let's factor that in fairly.",
    "That was more of a sales pitch than a plan, so let me be straight about the effort.",
    "You know your week better than I do, so how would it really run?",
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
    {
      label: "Preview then a small ask",
      sequence: "Future pacing, then small ask",
      example: [
        '"Picture Friday afternoon with this sorted."',
        '"Could you send me the dates tonight so I can book it?"',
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
    {
      id: "TC019",
      reason:
        "TC019 Small ask turns the picture into one easy action they can agree to straight away.",
    },
    {
      id: "TC153",
      reason:
        "TC153 Early expectation reset pairs with future pacing when the real picture is going to be a bit bumpy at the start.",
    },
  ],
};
