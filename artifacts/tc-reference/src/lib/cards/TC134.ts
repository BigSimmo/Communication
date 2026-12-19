import type { CardData } from "../card-types";

export const TC134: CardData = {
  id: "TC134",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC134/TC134_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC134/TC134_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC134/TC134_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC134/TC134_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC134/TC134_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label: "Thompson (1991), Information exchange in negotiation (JESP)",
      url: "https://doi.org/10.1016/0022-1031(91)90020-7",
    },
    {
      label: "Harvard PON, Principled Negotiation: Focus on Interests",
      url: "https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/",
    },
    {
      label:
        "Pruitt & Lewis (1975), Integrative solutions in bilateral negotiation (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.31.4.621",
    },
  ],
  whyItWorks:
    "Negotiation experiments (Thompson, 1991; Pruitt & Lewis, 1975) and Harvard Program on Negotiation research on interests consistently show that people leave huge mutual value on the table when they jump straight to arguing positions without sharing what actually matters most to them. Asking 'What makes this a good result from your side?' before pitching lets you shape an option that hits their real yardstick—speed, cost, predictability, simplicity, or quiet—instead of guessing wrong. Caveat: asking criteria in a guarded or low-trust setting can feel like a slick sales interrogation if you hold all your own cards tight. Briefly share why you're asking and be open about your own constraints too.",
  whatItIsNot: [
    "Not a slick sales discovery script fishing for 'pain points'.",
    "Not ignoring your own constraints and becoming a doormat.",
    "Not asking twenty questions before giving a simple opinion when they just asked for your take.",
    "Not interrogating a guarded person without sharing anything from your own side.",
    "Not a stalling tactic when someone needs a quick answer.",
  ],
  overview: {
    coreFormula: [
      "Hold your pitch for thirty seconds.",
      "Ask what makes a good outcome from their side (and share your context briefly if trust is low).",
      "Listen for their top one or two yardsticks, then shape your option around them.",
    ],
    minimumViableMove:
      "Ask what makes a good outcome for them before pitching your option.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Turning a helpful check into a manipulative quiz where you hide your own limits, or stalling a simple decision when they already told you what they want.",
    bestFor: [
      "Before pitching a plan, quote, or solution at work",
      "Picking a restaurant, holiday or weekend plan with friends or family",
      "Finding out whether someone cares more about cost, speed or ease",
      "Repairing a conversation where you jumped straight into pitching too soon",
      "Joint decisions where guessing wrong wastes hours of prep",
      "Helping someone choose a gift, a phone plan or a holiday without guessing",
    ],
  },
  notFor: [
    "They literally just asked 'What do you reckon?'—give a direct answer first.",
    "The criteria are already obvious (e.g. an urgent deadline).",
    "You already have one option only and can't adapt it anyway.",
    "They are venting emotionally and don't want decision-making yet (TC090).",
    "They've given you a clear brief and just want you to get on with it.",
    "You're short on time and a quick guess is good enough, like picking a spot for lunch.",
  ],
  phraseBank: [
    {
      id: "one-liners",
      label: "Quick yardstick checks",
      tag: "30-second openers before pitching",
      tone: "Quick",
      phrases: [
        "Before I throw out options, what matters most to you in this?",
        "What would a good outcome look like on your end?",
        "If we could only nail one thing here, what is it?",
        "Are you chasing speed, cost, or keeping it simple?",
        "What's the main thing you're weighing up right now?",
        "What would make this an easy yes from your side?",
        "What matters most to protect before we pick an option?",
        "What would you be happy with at the end of this?",
        "Which matters more to you here, getting it done or getting it right?",
      ],
    },
    {
      id: "mates-family",
      label: "Mates and family",
      tag: "Plans, trips and everyday choices",
      tone: "Warm",
      phrases: [
        "Before I suggest restaurants, what kind of night are you in the mood for?",
        "What would make this holiday actually feel restful for you?",
        "Are you after something lively or somewhere we can actually hear each other?",
        "What's the one non-negotiable for you on the new place?",
        "Do you want something quick tonight, or somewhere we can sit and catch up properly?",
        "What would make Saturday feel like a real break for both of us?",
        "Are you keen to stay close to home tonight or happy to drive a bit?",
        "What's the vibe you're after for the long weekend?",
        "What would make the family dinner easy for you?",
      ],
    },
    {
      id: "work-decisions",
      label: "At work",
      tag: "Proposals, sign-off and priorities",
      tone: "Professional",
      phrases: [
        "Before I write up a proposal, what does sign-off depend on for you?",
        "What's the main thing this needs to solve in the next month?",
        "If this went brilliantly, how would your team notice the difference?",
        "Between turnaround time and extra detail, which one wins for Friday?",
        "To save us building the wrong draft, what's top of your list for this?",
        "On my side I'm watching timing, what's the biggest factor on yours?",
        "What would the client need to see to feel comfortable with this?",
        "What would make this a good week for your team?",
      ],
    },
    {
      id: "tradeoff-check",
      label: "Direct trade-offs",
      tag: "Clarifying what wins",
      tone: "Direct",
      phrases: [
        "What would make this worth doing from your side?",
        "Tell me what you're weighing up first, then I'll show you what I've got.",
        "Is price the main hurdle, or is it how long it takes to set up?",
        "If we have to trade polish for Friday's date, which way do you lean?",
        "What's the one dealbreaker I should design around?",
        "Give me your top two priorities and I'll tailor the options to match.",
        "If you had to drop one thing, what would go first?",
        "What's non-negotiable and what's flexible here?",
      ],
    },
    {
      id: "pitched-too-soon",
      label: "Repair if pitched early",
      tag: "Stepping back after jumping in",
      tone: "Repair",
      phrases: [
        "Sorry, I jumped straight into selling my idea before asking what you actually need.",
        "Forget what I just pitched for a second. What are you really trying to get out of this?",
        "I jumped straight to solutions before asking what actually matters to you. What does a good result look like here?",
        "Hold on, I'm guessing your priorities instead of asking. What matters most here?",
        "Scratch my first suggestion, tell me what would actually make your week easier.",
        "I got ahead of myself there. Before we go further, what are you hoping for?",
      ],
    },
    {
      id: "transparent-inquiry",
      label: "High-stakes mutual",
      tag: "Guarded rooms and shared limits",
      tone: "High-stakes",
      phrases: [
        "To avoid wasting your time with the wrong option, can I check what matters most on your side first?",
        "On our side budget is tightest, so before I suggest anything, what's tightest on yours?",
        "I'd rather put both our must-haves on the table early so we don't talk past each other.",
        "What would give you enough confidence to sign off without feeling rushed?",
        "If this fell short in six months, what's the main thing that would annoy you?",
        "I'm happy to share what's driving us if you tell me what's driving you.",
      ],
    },
    {
      id: "buying-booking",
      label: "Buying and booking",
      tag: "Choosing something for or with someone",
      tone: "Warm",
      phrases: [
        "Before I recommend a plan, what do you mostly use your phone for?",
        "Is it more about the price or about not having to think about it again?",
        "What would your ideal trip look like, relaxed or packed with things to do?",
        "How much do you want to handle yourself versus having someone else sort it?",
        "Is there anything you've tried before that you'd rather not repeat?",
        "What would make you walk away happy from this booking?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You're about to pitch a solution or plan",
      action: "Pause and ask their top criterion first.",
      phrase: "Before I throw out options, what matters most to you in this?",
    },
    {
      condition: "They look guarded or think you're fishing for angles",
      action: "Share your own constraint briefly so it feels mutual.",
      phrase:
        "On our side timing's tightest. Before I draft anything, what's tightest on yours?",
    },
    {
      condition: "They say 'I don't know, just show me what you've got'",
      action: "Offer two crisp trade-off dimensions to make choosing easy.",
      phrase: "Fair enough. Are you chasing speed, cost, or keeping it simple?",
    },
    {
      condition: "You already pitched and they went lukewarm",
      action: "Step back, drop your pitch, and ask their yardstick.",
      phrase:
        "I jumped straight to solutions before asking what actually matters to you. What does a good result look like here?",
    },
    {
      condition: "You're helping someone choose a gift, a phone or a holiday",
      action: "Ask what they'd use it for before recommending anything.",
      phrase: "What are you mostly going to use it for?",
    },
    {
      condition: "They give a vague answer like 'something nice'",
      action: "Offer two concrete contrasts to react to.",
      phrase: "Would you lean more towards relaxed or more towards busy?",
    },
  ],
  ladder: [
    {
      weak: "Look, I've got the best plan, let me walk you through all twelve slides.",
      better: "Here are three options we could do.",
      best: "Before I throw out options, what matters most to you in this?",
    },
    {
      weak: "Let's go to that loud new Italian place on Friday.",
      better: "Where do you want to eat on Friday?",
      best: "Before I suggest spots, are you after somewhere lively or somewhere we can actually hear each other?",
    },
    {
      weak: "So what are your top pain points today?",
      better: "What do you want out of this?",
      best: "To save us building the wrong draft, what does a good result look like on your side?",
    },
    {
      weak: "What's your budget? What's your timeline? What's your goal?",
      better: "What are you hoping to get out of this?",
      best: "If this goes really well, what's the main thing you'd notice?",
    },
  ],
  scenarios: [
    {
      situation: "Choosing a dinner spot with mates or a partner",
      move: "Ask the vibe criterion before naming places.",
      phrase:
        "Are you after something lively or somewhere we can actually hear each other?",
    },
    {
      situation: "Before writing a work proposal or quote",
      move: "Ask what sign-off or success depends on.",
      phrase:
        "Before I write up a proposal, what does sign-off depend on for you?",
    },
    {
      situation: "House-hunting or holiday planning together",
      move: "Surface each person's single non-negotiable early.",
      phrase: "What's the one non-negotiable for you on the new place?",
    },
    {
      situation: "Handling a lukewarm reaction to an idea you already pitched",
      move: "Own jumping ahead and ask what they're actually after.",
      phrase:
        "Forget what I just pitched for a second. What are you really trying to get out of this?",
    },
    {
      situation: "Low-trust negotiation where neither side wants to go first",
      move: "Share one real limit from your side alongside asking theirs.",
      phrase:
        "On our side timing is tightest, so before I suggest anything, what's tightest on yours?",
    },
    {
      situation: "Helping a relative pick a new phone plan",
      move: "Ask what they actually do with it before suggesting anything.",
      phrase:
        "What do you mostly use your phone for, calls, photos or the footy scores?",
    },
  ],
  calibration: {
    working: [
      "They immediately name one or two concrete priorities you wouldn't have guessed.",
      "Your next suggestion gets an instant 'Yes, that's exactly what I meant.'",
      "You skip building whole options they never wanted.",
      "The tone stays collaborative rather than salesy.",
      "They start the next sentence with 'The main thing is'.",
      "They correct your guess helpfully, such as 'No, it's more about time than money'.",
    ],
    adjust: [
      "They look wary ('Why are you asking?'): share your own constraint and reason plainly.",
      "They seem irritated ('Just tell me your idea'): give one concise option immediately.",
      "You asked four discovery questions without offering anything: offer a clear concrete suggestion right now.",
      "They say 'I don't mind' to everything: offer two simple options and ask which feels closer.",
      "They give you a list of ten priorities: ask which one they'd keep if they could only keep one.",
      "You use their words but still pitch your original: tailor it properly or say why it can't change.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot early pitching",
      task: "Catch two moments today where you started suggesting restaurants, fixes, or schedules before asking what the other person wanted out of it.",
    },
    {
      day: "Day 2",
      title: "Draft three natural openers",
      task: "Write one social, one work, and one trade-off criteria question in plain Aussie language.",
    },
    {
      day: "Day 3",
      title: "Add mutual sharing",
      task: "Practise pairing your question with a brief constraint of your own so it never feels like an interrogation.",
    },
    {
      day: "Day 4",
      title: "Use socially",
      task: "Before naming a weekend or dinner option, ask what kind of night or break they're after.",
    },
    {
      day: "Day 5",
      title: "Use before a work task",
      task: "Ask 'Between speed and extra detail, which wins for Friday?' before starting a draft.",
    },
    {
      day: "Day 6",
      title: "Practise the bail-out",
      task: "If you catch yourself mid-pitch, stop and say 'I jumped to solutions before asking what matters. What does a good result look like?'",
    },
    {
      day: "Day 7",
      title: "Review fit",
      task: "Note how much time you saved by matching your suggestion to their stated yardstick.",
    },
  ],
  checklist: [
    "Did I hold my pitch long enough to ask what mattered to them?",
    "Did I keep it to one or two natural questions instead of a sales script?",
    "Did I share my own context or constraints openly if trust was guarded?",
    "Did I actually adapt my suggestion to what they told me?",
    "Did I ask about outcomes before details like cost or dates?",
    "Did I check back that I'd understood what they said mattered most?",
  ],
  example: {
    without: [
      "Mate: Let's catch up Friday night!",
      "You: Sweet, let's book the new Mexican place in town, great margaritas, super loud vibe!",
      "Mate: Oh... actually I've had a huge week, maybe let's just skip Friday.",
    ],
    with: [
      "Mate: Let's catch up Friday night!",
      "You: Keen. What kind of night are you after: somewhere lively with a buzz, or somewhere quiet where we can actually chat?",
      "Mate: Honestly, somewhere quiet with good food, my brain's fried.",
      "You: Easy, let's grab noodles at the quiet place near yours.",
    ],
    note: "One ten-second criteria question stopped a great catch-up from getting cancelled.",
  },
  influencePayoff: {
    feeling:
      '"They asked what I actually cared about before trying to sell me."',
    principle:
      "Exchanging priorities before arguing positions avoids wasted effort and creates options that fit both sides.",
    gains: [
      "Stops you pitching the wrong thing brilliantly.",
      "Saves hours of drafting options nobody wants.",
      "Makes your eventual suggestion feel tailored and obvious.",
      "Uncovers hidden trade-offs early.",
    ],
    whyMostFail: [
      "They fall in love with their own idea and pitch it in sentence one.",
      "They sound like a sleazy salesperson hunting for 'pain points'.",
      "They ask criteria questions while hiding all their own constraints.",
      "They ask what matters, ignore the answer, and pitch their original plan anyway.",
    ],
  },
  fieldTip: {
    headline: "Learn their yardstick before you pitch.",
    body: "Most pitches miss not because the idea is bad, but because you guessed wrong on whether they wanted speed, low cost, or zero hassle. Ask once in plain words, share your own constraint too, then shape your option around what they just said.",
    example: '"Are you chasing speed, cost, or keeping it simple?"',
    dont: "Launch straight into a five-minute pitch before checking what they're weighing up.",
    do: '"Before I write up a proposal, what does sign-off depend on for you?"',
  },
  method: [
    {
      step: "1",
      title: "Pause the pitch",
      body: "Hold your suggestion for thirty seconds, even if you think it's obvious.",
    },
    {
      step: "2",
      title: "Ask their yardstick (and share yours if guarded)",
      body: "Ask what makes a good outcome or which trade-off wins.",
      examples: [
        {
          label: "Trade-off",
          text: '"Between turnaround time and extra detail, which wins?"',
        },
      ],
    },
    {
      step: "3",
      title: "Tailor your option to what they named",
      body: "Connect your proposal directly back to the exact criterion they just gave you.",
    },
    {
      step: "4",
      title: "Check you've got it right",
      body: "Say back the one or two things they named and ask if that's right before you propose anything.",
      examples: [
        {
          label: "Check",
          text: '"So speed matters most, then price. Have I got that right?"',
        },
      ],
    },
    {
      step: "5",
      title: "Show how your option meets it",
      body: "Link your suggestion to their words so they can see you listened.",
    },
  ],
  liveThreadClues: [
    "You are about to suggest a venue, plan, quote, or draft.",
    "Someone looks lukewarm about options you've already offered.",
    "Two people are proposing different solutions without saying why.",
    "You realise you're guessing whether they want speed, budget, or polish.",
    "Someone says 'I'm not sure what I want' and then lists what they don't like.",
    "You're about to compare features nobody asked about.",
  ],
  depthDial: [
    {
      depth: "Casual preference",
      useWhen: "everyday social or dinner plans",
      phrase:
        "Are you after something lively or somewhere we can actually hear each other?",
    },
    {
      depth: "Two-factor trade-off",
      useWhen: "quick scoping at work",
      phrase: "Are you chasing speed, cost, or keeping it simple?",
    },
    {
      depth: "Success yardstick",
      useWhen: "before drafting a plan or proposal",
      phrase: "What would a good outcome look like on your end?",
    },
    {
      depth: "Mutual-criteria exchange",
      useWhen: "guarded or higher-stakes negotiation",
      phrase:
        "On our side timing is tightest, so before I suggest anything, what's tightest on yours?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Salesy discovery voice",
      soundsLike: '"Tell me your biggest pain points and ideal ROI."',
      better: '"What\'s the main thing this needs to solve in the next month?"',
    },
    {
      mistake: "One-way interrogation",
      soundsLike:
        "Asking five probing questions while revealing zero limits of your own.",
      better:
        "Share your own timing or budget constraint alongside asking theirs.",
    },
    {
      mistake: "Ignoring what they said",
      soundsLike:
        "They say 'keep it simple' and you pitch a complex three-month rollout anyway.",
      better:
        "Either adapt to their criterion or name clearly why it doesn't fit.",
    },
    {
      mistake: "Asking when they just asked you",
      soundsLike:
        "They say 'Pick a place!' and you say 'Wait, tell me all your criteria first.'",
      better:
        "If they want you to decide, offer one crisp pick with an easy out.",
    },
    {
      mistake: "Asking too abstractly",
      soundsLike: '"What are your strategic objectives for this year?"',
      better: '"What would a good result look like by Christmas?"',
    },
    {
      mistake: "Collecting criteria and then ignoring them",
      soundsLike:
        "They say price matters most and you recommend the premium one without comment.",
      better:
        "Say how the option fits, or flag openly that it costs more and why.",
    },
    {
      mistake: "Making them guess your question",
      soundsLike: '"So, what are your parameters?"',
      better: '"What matters most to you here?"',
    },
  ],
  recoveryPhrases: [
    "I jumped straight to solutions before asking what actually matters to you. What does a good result look like here?",
    "Sorry, I jumped straight into pitching my idea before asking what you need.",
    "Forget what I just suggested for a second. What are you really trying to get out of this?",
    "I'm guessing your priorities instead of asking, tell me what matters most here.",
    "Let's back up. What's the one thing this really needs to nail?",
    "Let me back up. What would make this a good outcome for you?",
    "I assumed what you wanted, so can you tell me the main thing you're after?",
  ],
  bestRecoveryLine:
    "I jumped straight to solutions before asking what actually matters to you. What does a good result look like here?",
  chains: [
    {
      label: "Criteria, self-critique, autonomy",
      sequence:
        "TC134 Discover their criteria first, TC125 Pre-emptive self-critique, then TC021 Autonomy release",
      example: [
        '"Between turnaround time and extra detail, which wins for Friday?"',
        '"Turnaround? Great, the shorter draft hits Friday cleanly, with the only catch being plainer formatting."',
        '"Your call if that fits, happy either way."',
      ],
    },
    {
      label: "Calibrated question then criteria",
      sequence:
        "TC124 Calibrated 'how' and 'what' questions, then TC134 Discover their criteria first",
      example: [
        '"What\'s getting in the way of locking this in?"',
        '"And what would make this an easy yes from your side?"',
      ],
    },
    {
      label: "Criteria then future pace",
      sequence: "TC134 Discover their criteria first, then TC128 Future pacing",
      example: [
        '"What would make Saturday feel like a real break?"',
        '"If we sort the errands tonight, tomorrow morning is completely free."',
      ],
    },
    {
      label: "Criteria then summary check",
      sequence: "TC134 Discover their criteria first, then TC011 Summary check",
      example: [
        '"What matters most to you in this?"',
        '"So speed matters most, then price, and the extras can wait. Have I got that right?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC124",
      reason:
        "Calibrated 'how' and 'what' questions explore constraints around a snag; TC134 surfaces their success yardstick before you propose anything.",
    },
    {
      id: "TC045",
      reason:
        "Ask-tell-ask checks what someone already knows before teaching facts; TC134 checks what they value before pitching options.",
    },
    {
      id: "TC017",
      reason:
        "Values-based framing links an option to a deep personal value; TC134 discovers practical criteria like cost, speed, or simplicity.",
    },
    {
      id: "TC129",
      reason:
        "Side-by-side problem framing puts both sets of criteria on the table together to design a shared fix.",
    },
    {
      id: "TC083",
      reason:
        "Ask what would make it workable rescues a rejected proposal; TC134 prevents pitching the wrong proposal in the first place.",
    },
    {
      id: "TC011",
      reason:
        "Summary check confirms you've heard their criteria right before you propose anything.",
    },
  ],
};
