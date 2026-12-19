import type { CardData } from "../card-types";

export const TC130: CardData = {
  id: "TC130",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC130/TC130_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC130/TC130_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC130/TC130_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC130/TC130_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC130/TC130_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Heritage & Greatbatch (1986), Generating applause: Rhetoric and response (AJS)",
      url: "https://doi.org/10.1086/228465",
    },
    {
      label:
        "Reber, Schwarz & Winkielman (2004), Processing fluency and aesthetic pleasure (PSPR)",
      url: "https://doi.org/10.1207/s15327957pspr0804_3",
    },
  ],
  whyItWorks:
    "Conversation-analytic research (Heritage & Greatbatch, 1986) showed that two specific verbal shapes—contrast pairs ('not X, rather Y') and short three-part lists—consistently focus listener attention and signal when a point has landed. Cognitive research on processing fluency (Reber et al., 2004) shows why: crisp, rhythmic wording is easier for the brain to process, and easy-to-process lines feel clearer and more credible. Caveat: polishing everyday speech into theatrical soundbites or sloganeering feels phony in Australian conversation. Keep the rhythm understated, natural, and grounded in real substance.",
  whatItIsNot: [
    "Not theatrical speech-making or cheesy quotes at the pub.",
    "Not rhyming slogans or clever wordplay that hides thin thinking.",
    "Not physical pause mechanics (see Voice / Presence for pace and silence).",
    "Not repeating catchphrases when people need honest detail.",
    "Not a replacement for answering the actual question first.",
  ],
  overview: {
    coreFormula: [
      "Pair what isn't the point with what actually matters (or old way vs new way).",
      "Keep the ending short, concrete and plain.",
      "Stop cleanly at the end of the line instead of trailing off with extra padding.",
    ],
    minimumViableMove:
      "Shape a key line with crisp contrast and clean beats so it sticks.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Turning every sentence into a rehearsed soundbite, or using neat phrasing to paper over a weak or unfair point.",
    bestFor: [
      "Landing the takeaway at the end of an explanation or update",
      "Making a boundary or priority stick without raising your voice",
      "Cutting padded rambling down to one memorable contrast",
      "Summarising three options cleanly in a meeting or family chat",
      "Writing short messages or openers that read effortlessly",
      "Replying to a long group chat with one clear takeaway",
    ],
  },
  notFor: [
    "Someone is distressed and needs warm, unscripted listening (TC098).",
    "You haven't got the facts straight yet—rhythm never replaces substance.",
    "You're in a casual chat where polished phrasing would sound rehearsed.",
    "They asked a straightforward factual question that just needs a number.",
    "The other person is mid-story and needs you to listen, not wrap things up with a neat line.",
    "The trade-off isn't real, so a tidy contrast would force a false choice.",
  ],
  phraseBank: [
    {
      id: "contrast-pairs",
      label: "Quick contrasts",
      tag: "Clean two-part beats",
      tone: "Quick",
      phrases: [
        "Simple beats clever every time.",
        "We don't need more meetings, we need one person on each job.",
        "Fast is fine, right is better.",
        "It's not a money problem, it's a timing problem.",
        "Less noise, clearer next step.",
        "Short list, clean finish.",
        "Smaller scope, cleaner finish.",
        "Not more effort, better aim.",
        "Talk less, decide sooner.",
      ],
    },
    {
      id: "everyday-clarity",
      label: "Warm everyday",
      tag: "Grounded human priorities",
      tone: "Warm",
      phrases: [
        "You don't need a perfect plan, you just need a Tuesday plan.",
        "I'd rather have one honest hour than three distracted ones.",
        "It's not about doing everything, it's about finishing the main thing.",
        "Good company beats a fancy venue every day of the week.",
        "Better a quick plain yes today than a messy maybe all week.",
        "Two calm hours together beat a whole weekend rushing about.",
        "A good rough draft today beats a spotless one next month.",
        "A short walk beats a long argument.",
        "Keep it kind, keep it brief.",
      ],
    },
    {
      id: "meetings-pitches",
      label: "At work",
      tag: "Contrasts and three-beat lists",
      tone: "Professional",
      phrases: [
        "Cut the slides in half, double the time for questions.",
        "We tested three options: one was cheap, one was quick, only one actually held up.",
        "Right now we're busy, not effective.",
        "Keep the draft short, keep the decision obvious, keep Friday clear.",
        "Don't add another layer, remove the step nobody reads.",
        "One shared page, one set of numbers, one afternoon check-in.",
        "Bring the question, skip the speech.",
        "Short agenda, real decisions, home by five.",
      ],
    },
    {
      id: "clean-stops",
      label: "Direct clean stops",
      tag: "Short landing sentences",
      tone: "Direct",
      phrases: [
        "One person, one date, one page.",
        "Listen first. Decide second. Explain third.",
        "Say it in one line. If it takes five, we're not ready.",
        "Clear is kind. Hinting isn't.",
        "Agree the goal first, argue the detail later.",
        "Fix the leak today, repaint the wall next week.",
        "Ask once. Wait. Then decide.",
      ],
    },
    {
      id: "un-soundbite",
      label: "Repair if rehearsed",
      tag: "Dropping the polish",
      tone: "Repair",
      phrases: [
        "That sounded a bit rehearsed. What I really mean is let's keep it simple.",
        "Never mind the catchphrase, here's the plain version.",
        "Let me drop the polish and just tell you what's happening.",
        "That came out sounding like a slogan. Plainly, I just think one clear person on each job beats three vague ones.",
        "Skip the tidy wording, basically we just need a firm date.",
        "I'm talking like a poster again, so here's the simple version.",
        "Okay, that was a bit too neat. The plain version is we need a firm date.",
      ],
    },
    {
      id: "memorable-anchor",
      label: "High-stakes anchors",
      tag: "Cutting through noise calmly",
      tone: "High-stakes",
      phrases: [
        "We can spend ten minutes checking this now, or two hours fixing it Friday.",
        "Protect the relationship first, sort the schedule second.",
        "Give people the bad news plain, give them the plan straight after.",
        "Hold the line on safety, stay flexible on style.",
        "Own the miss once, fix the habit twice.",
        "Say sorry once, then fix the thing.",
        "Take the slower route today and save yourself the week.",
      ],
    },
    {
      id: "messages-calls",
      label: "Messages and calls",
      tag: "Short lines that read well",
      tone: "Quick",
      phrases: [
        "Short version: not tonight, yes Saturday.",
        "Running late, not lost. Back in ten.",
        "Quick update: one job done, two to go, nothing stuck.",
        "Happy to help, just not today.",
        "Plain answer: yes to the plan, no to the Friday date.",
        "Not urgent, just worth a look before Thursday.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Your point has three padded clauses at the end",
      action: "Trim the tail and pair it as a clean contrast.",
      phrase: "It's not a money problem, it's a timing problem.",
    },
    {
      condition: "You have three similar points to land",
      action: "Shape them into a crisp three-beat list.",
      phrase: "One person, one date, one page.",
    },
    {
      condition: "Someone smirks or looks like it sounded scripted",
      action: "Drop the polish straight away and say it messily.",
      phrase:
        "That sounded a bit rehearsed. Basically, let's just keep it simple.",
    },
    {
      condition: "You've given long background context",
      action: "Land on one short five-word sentence and stop.",
      phrase: "Less noise, clearer next step.",
    },
    {
      condition:
        "You're about to send a long text explaining a simple decision",
      action: "Write the contrast first, then delete everything after it.",
      phrase: "Not tonight, but yes to Saturday.",
    },
    {
      condition: "Your update covers three separate options",
      action: "Give each option one short clause in the same shape.",
      phrase: "The first was fast, the second was cheap, the third was ready.",
    },
  ],
  ladder: [
    {
      weak: "We probably need to sort of ensure everyone knows who's doing what and by when so it's clear.",
      better: "Let's make sure the roles and dates are clear.",
      best: "One person, one date, one page.",
    },
    {
      weak: "I think having a bunch of half-distracted catch-ups is worse than actually focusing for a bit.",
      better: "I'd rather spend one proper hour talking than dragging it out.",
      best: "I'd rather have one honest hour than three distracted ones.",
    },
    {
      weak: "If we don't spend a little bit of time checking right now it might create big headaches by the end of the week.",
      better: "Checking now saves time on Friday.",
      best: "We can spend ten minutes checking this now, or two hours fixing it Friday.",
    },
    {
      weak: "I was kind of thinking maybe we could possibly look at doing fewer meetings and having people just own things more, if that works for everyone?",
      better: "Let's have fewer meetings and give people clearer ownership.",
      best: "Fewer meetings, clearer owners.",
    },
  ],
  scenarios: [
    {
      situation: "Wrapping up a messy meeting",
      move: "Use a three-beat summary to lock the standard.",
      phrase:
        "Keep the draft short, keep the decision obvious, keep Friday clear.",
    },
    {
      situation: "Helping a friend stop chasing perfection",
      move: "Pair what they don't need with what actually moves things.",
      phrase: "You don't need a perfect plan, you just need a Tuesday plan.",
    },
    {
      situation: "Explaining why you're doing a quick check now",
      move: "Contrast small upfront effort against bigger Friday cleanup.",
      phrase:
        "We can spend ten minutes checking this now, or two hours fixing it Friday.",
    },
    {
      situation: "Comparing options in a concise update",
      move: "Use a tight three-part contrast list.",
      phrase:
        "We tested three options: one was cheap, one was quick, only one actually held up.",
    },
    {
      situation: "Setting expectations with a close friend",
      move: "Keep the rhythm warm and human, never slick.",
      phrase: "I'd rather have one honest hour than three distracted ones.",
    },
    {
      situation: "Replying to a long group chat about weekend plans",
      move: "Give one short contrast that settles it.",
      phrase: "Let's keep Saturday for the beach and Sunday for doing nothing.",
    },
  ],
  calibration: {
    working: [
      "People repeat your exact phrasing back when summarising the decision.",
      "Heads nod cleanly right at the end of the line instead of asking 'So what are we doing?'",
      "The room moves straight from talk to action.",
      "You don't have to re-explain the same priority twice.",
      "A colleague quotes your line back in their own words later in the week.",
      "You finish speaking and the silence feels comfortable, not awkward.",
    ],
    adjust: [
      "People smile wryly or tease you for sounding like a TED talk: drop the polish immediately.",
      "Someone asks 'Yeah, okay, what does that look like in practice?': add concrete detail, not another slogan.",
      "You hear yourself stacking three punchy lines in a row: slow down and talk normally.",
      "People look blank after a neat line: swap the contrast for one plain example.",
      "You notice every sentence ends on a punchline: save the rhythm for the one point that matters.",
      "Someone answers with a slogan of their own: you've started a quote contest, so go back to ordinary talk (TC091).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Trim the tail",
      task: "Take three messages you sent this week and cut the trailing 'so yeah, just thought I'd mention' padding off the last sentence.",
    },
    {
      day: "Day 2",
      title: "Build two contrast pairs",
      task: "Rewrite two messy opinions into two-part contrasts in plain Aussie wording ('Not a money snag, a timing snag').",
    },
    {
      day: "Day 3",
      title: "Build one three-beat list",
      task: "Turn one rambling checklist or update into three crisp parallel beats.",
    },
    {
      day: "Day 4",
      title: "Say them aloud casually",
      task: "Read yesterday's lines out loud at normal coffee-table speed. Rewrite anything that sounds like a poster slogan.",
    },
    {
      day: "Day 5",
      title: "Long setup, short landing",
      task: "Give normal messy context in conversation, then land the takeaway in a single six-word sentence and stop.",
    },
    {
      day: "Day 6",
      title: "Practise un-polishing",
      task: "Say 'That sounded a bit rehearsed, plainly I just mean...' so you never stay stuck in speaker mode.",
    },
    {
      day: "Day 7",
      title: "Notice recall",
      task: "See whether someone remembers and repeats your clean line later in the day.",
    },
  ],
  checklist: [
    "Did the line sound like normal smart speech rather than a billboard slogan?",
    "Did I pair real substance rather than clever wordplay?",
    "Did I stop cleanly at the end instead of padding it?",
    "Did I use rhythm once on the key takeaway rather than every sentence?",
    "Did I pick the one point worth shaping instead of polishing everything?",
    "Could I say the line at normal coffee-table pace without it sounding staged?",
  ],
  example: {
    without: [
      "You: Look, I think we've been having way too many check-ins lately and nobody really knows who's meant to be doing the next step anyway, which is frustrating.",
      "Colleague: Yeah, totally, it's all a bit messy.",
    ],
    with: [
      "You: We're having five check-ins a week and things are still slipping. Honestly, we don't need more meetings, we need one person on each job.",
      "Colleague: Fair call. Who's taking the roster, and who's taking the quotes?",
    ],
    note: "Cutting the trailing explanation into a sharp two-part contrast moved the chat straight into assigning the work.",
  },
  influencePayoff: {
    feeling: '"That made complete sense, and I\'ll remember it tomorrow."',
    principle:
      "Clean contrast and balanced three-beat structure lower mental effort so your core point lands and sticks.",
    gains: [
      "Makes priorities unmistakable without raising volume or lecturing.",
      "Helps busy listeners remember the takeaway after the chat.",
      "Cuts trailing waffles that dilute good points.",
      "Gives meetings and tough talks a clean sense of closure.",
    ],
    whyMostFail: [
      "They sound like a rehearsed motivational poster instead of a real human.",
      "They use tidy contrast to hide a lack of actual evidence.",
      "They pad the ending with nervous extra words after landing the line.",
      "They overdo punchy lines until every sentence feels performative.",
    ],
  },
  fieldTip: {
    headline: "Trim the tail after the point lands.",
    body: "Most points fail not at the start, but because people keep adding nervous padding after the key sentence. Shape the takeaway as one clean contrast or three short beats, say it plainly, and stop.",
    example:
      '"We can spend ten minutes checking this now, or two hours fixing it Friday."',
    dont: "Keep talking for three more sentences to soften a neat point.",
    do: "Land the contrast, close your mouth for a beat, and let it sit.",
  },
  method: [
    {
      step: "1",
      title: "Find the one contrast",
      body: "What is the real tension—speed vs quality, talking vs doing, now vs Friday?",
      examples: [
        {
          label: "Contrast",
          text: '"Clear is kind. Hinting isn\'t."',
        },
      ],
    },
    {
      step: "2",
      title: "Balance the two sides",
      body: "Use parallel everyday words on both halves so the ear catches the turn effortlessly.",
      examples: [
        {
          label: "Parallel",
          text: '"Cut the slides in half, double the time for questions."',
        },
      ],
    },
    {
      step: "3",
      title: "Keep the ending short and concrete",
      body: "Use plain nouns and verbs, stop right after the last word, and drop the rhythm immediately if it ever feels slick.",
    },
    {
      step: "4",
      title: "Say it once at normal pace",
      body: "Read it aloud at coffee-table speed. If it sounds like a poster, swap in the words you'd use with a mate.",
    },
    {
      step: "5",
      title: "Check it landed",
      body: "Watch whether they repeat it or act on it. If they ask what it means in practice, give one concrete example instead of another slogan.",
    },
  ],
  liveThreadClues: [
    "You have a great point buried under padded qualifiers.",
    "People keep nodding politely without actually changing anything.",
    "You want a priority or trade-off to be remembered after the call.",
    "You are comparing three messy options in a row.",
    "You've explained the background twice and still haven't said the point.",
    "People ask 'so what's the plan?' straight after your update.",
  ],
  depthDial: [
    {
      depth: "Trim the tail",
      useWhen: "everyday chat when you notice yourself trailing on",
      phrase: "Less noise, clearer next step.",
    },
    {
      depth: "Simple contrast pair",
      useWhen: "clarifying what the snag actually is",
      phrase: "It's not a money problem, it's a timing problem.",
    },
    {
      depth: "Short three-beat list",
      useWhen: "summarising options or wrapping a decision",
      phrase:
        "We tested three options: one was cheap, one was quick, only one actually held up.",
    },
    {
      depth: "Long setup, short landing",
      useWhen: "stakes are high after laying out the background",
      phrase:
        "We can spend ten minutes checking this now, or two hours fixing it Friday.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Sloganeering",
      soundsLike:
        "Dropping polished soundbites when someone just wants a straight human chat.",
      better:
        "Keep 90% of your speech ordinary; shape only the one line that matters.",
    },
    {
      mistake: "Padded endings",
      soundsLike:
        '"Simple beats clever, you know, just in general, if that makes sense to everyone..."',
      better: '"Simple beats clever every time." (stop)',
    },
    {
      mistake: "False opposites",
      soundsLike: '"You either back my plan or you hate progress."',
      better: "Only contrast genuine trade-offs.",
    },
    {
      mistake: "Substituting rhythm for evidence",
      soundsLike: "A snappy line with zero numbers or examples behind it.",
      better: "Show the real facts first, then land with a clean contrast.",
    },
    {
      mistake: "Rhyming for effect",
      soundsLike: '"Less stress, more success, that\'s the process."',
      better: '"Fewer tasks, finished properly."',
    },
    {
      mistake: "Unbalanced halves",
      soundsLike:
        '"We need fewer meetings and, you know, to just be a lot clearer with everybody about things."',
      better: '"Fewer meetings, clearer owners."',
    },
    {
      mistake: "Dodging a direct question",
      soundsLike:
        'They ask "Which date?" and you answer "Simple beats clever."',
      better:
        'Answer first ("Friday, because the supplier closes at four"), then add the line if it helps.',
    },
  ],
  recoveryPhrases: [
    "That came out sounding like a slogan. Plainly, I just think one clear person on each job beats three vague ones.",
    "Sorry, that sounded a bit rehearsed. Basically, let's keep it simple.",
    "Never mind the tidy line, here's the messy reality.",
    "Let me say that like a normal person: we just need to check the dates first.",
    "Ignore the catchphrase, what actually matters is Friday's cutoff.",
    "Let me say that without the flourish: I'd like one person to own it.",
    "I'm sounding like a poster again, so plainly, I just want the date locked in.",
  ],
  bestRecoveryLine:
    "That came out sounding like a slogan. Plainly, I just think one clear person on each job beats three vague ones.",
  chains: [
    {
      label: "BLUF then rhythm",
      sequence:
        "TC044 BLUF, TC130 Spoken rhythm and contrast, then TC035 Strategic pause (hold a beat after the contrast)",
      example: [
        '"My recommendation is keeping the smaller scope."',
        '"Cut the extra pages, double the time to test it."',
        '"Does that split make sense from your side?"',
      ],
    },
    {
      label: "Plain English then contrast",
      sequence:
        "TC148 Plain-English translation, then TC130 Spoken rhythm and contrast",
      example: [
        '"Plainly, nobody knows who sends the final invoice."',
        '"One person, one date, one page."',
      ],
    },
    {
      label: "Rhythm then land the plane",
      sequence:
        "TC130 Spoken rhythm and contrast, then TC151 Landing the plane",
      example: [
        '"Ten minutes checking now saves two hours fixing Friday."',
        '"So Sam checks the totals by three, and I\'ll send at four. Sound right?"',
      ],
    },
    {
      label: "Rhythm then check-in",
      sequence: "TC130 Spoken rhythm and contrast, then TC011 Summary check",
      example: [
        '"Not more meetings, one owner per job."',
        '"So Sam owns the roster and I own the quotes. Have I got that right?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC044",
      reason:
        "BLUF puts the main answer first; TC130 shapes that key sentence so it lands crisply.",
    },
    {
      id: "TC035",
      reason:
        "Strategic pause is the physical silence right after you land a rhythmic contrast line.",
    },
    {
      id: "TC029",
      reason:
        "Strategic silence hands the floor to the other person after a question or crisp anchor.",
    },
    {
      id: "TC148",
      reason:
        "Plain-English translation strips jargon first so your contrast uses everyday words.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane closes a conversation with concrete actions after your key takeaway lands.",
    },
    {
      id: "TC088",
      reason:
        "One-screen message keeps written versions short enough for the same clean rhythm.",
    },
  ],
};
