import type { CardData } from "../card-types";

export const TC131: CardData = {
  id: "TC131",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC131/TC131_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC131/TC131_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC131/TC131_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC131/TC131_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC131/TC131_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Carpenter (2013), But You Are Free meta-analysis (Communication Studies)",
      url: "https://doi.org/10.1080/10510974.2012.727941",
    },
    {
      label: "Miron & Brehm (2006), Reactance Theory: 40 Years Later",
      url: "https://doi.org/10.1024/0044-3514.37.1.9",
    },
    {
      label: "The Black Swan Group, Why You Need to Use No-Oriented Questions",
      url: "https://www.blackswanltd.com/newsletter/why-you-need-to-use-no-oriented-questions-in-a-negotiation",
    },
  ],
  whyItWorks:
    "Reactance theory (Miron & Brehm, 2006) and meta-analytic evidence on freedom-preserving asks (Carpenter, 2013) show people push back when saying 'yes' feels like walking into a trap, and relax when refusal feels genuinely safe. Practitioner negotiation frameworks (Jim Camp; Chris Voss) flip standard yes-questions into 'no'-oriented phrasing—such as 'Is now a bad time?' instead of 'Do you have a minute?'—so saying 'no' protects the other person's control and opens an honest answer. Empirical caveat: direct randomised trials testing 'no'-oriented versus 'yes'-oriented wording alone are scarce, and rigid textbook lines like 'Have you given up on...?' read as blatantly manipulative or passive-aggressive in Australian English. Keep the wording warm, ordinary, and truly low-stakes.",
  whatItIsNot: [
    "Not baiting someone with 'Have you given up on being reliable?' or guilt-trap phrasing.",
    "Not twisting every normal question backwards just to sound clever.",
    "Not fake politeness when you won't actually accept a no.",
    "Not passive-aggressive hinting disguised as a question.",
    "Not a way to make someone feel they've let you down when they decline.",
  ],
  overview: {
    coreFormula: [
      "Shape the question so an honest 'no' is easy and moves things forward.",
      "Keep the words relaxed and everyday, never rehearsed or gimmicky.",
      "Accept either 'yes' or 'no' without flinching.",
    ],
    minimumViableMove:
      "Frame an ask so saying 'no' is easy, safe, and clears the path.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Using manipulative 'Have you given up on...' prompts to corner someone, or flipping simple questions into clunky double negatives when a plain question was clearer.",
    bestFor: [
      "Checking whether someone busy has two minutes right now",
      "Floating a schedule change or small tweak without cornering them",
      "Testing if an option has any dealbreakers before pitching it hard",
      "Checking cleanly on a stalled thread or unanswered message without guilt",
      "Inviting friends or family when you want zero obligation",
      "Asking a neighbour or relative for a favour they might find hard to refuse",
    ],
  },
  notFor: [
    "A plain yes-question is simpler and zero pressure exists ('Are you free at three?').",
    "You're trying to guilt someone who stopped replying.",
    "There is a hard deadline or rule where 'no' isn't actually on the table.",
    "The wording turns into a confusing double negative.",
    "The person has already said yes and you're just double-checking out of nerves.",
    "It's a formal request where the details need to be stated clearly and in writing.",
  ],
  phraseBank: [
    {
      id: "everyday-au",
      label: "Quick everyday",
      tag: "Low-friction openings",
      tone: "Quick",
      phrases: [
        "Is now a terrible time for a quick question?",
        "Would it be a pain if I bumped this to tomorrow?",
        "Are you against trying the smaller version first?",
        "Any issue if we keep this to ten minutes?",
        "Bad moment to grab you for two minutes?",
        "Does it hurt if we test it on Monday first?",
        "Is Thursday off the table, or still workable?",
        "Is it a bad idea to meet a bit earlier?",
        "Would it be too much to ask for a quick look today?",
      ],
    },
    {
      id: "mates-social",
      label: "Mates and social",
      tag: "Plans, catch-ups and ease",
      tone: "Warm",
      phrases: [
        "Would it throw your Saturday out if we met at eleven instead?",
        "Tell me if you're too cooked for dinner tonight, zero guilt.",
        "Would you hate it if we stayed local instead of heading into the city?",
        "Is it a hassle if I bring a mate along?",
        "Any drama if we push Friday's coffee to next week?",
        "Would it bug you if I ducked out around nine tonight?",
        "Would it ruin the plan if we kept it to a quick lunch?",
        "Would it be a letdown if I skipped the second round?",
        "Any reason we shouldn't just order in tonight?",
      ],
    },
    {
      id: "work-async",
      label: "At work",
      tag: "Dates, drafts and meetings",
      tone: "Professional",
      phrases: [
        "Would you be against sending just the dot points first?",
        "Is it unrealistic to aim for Thursday afternoon?",
        "Any objection to parking the extra slides till next week?",
        "Have I got the wrong end of the stick on the deadline?",
        "Would it mess up your afternoon if we moved the catch-up by half an hour?",
        "Would it break anything if we trimmed the update to one page?",
        "Is it a stretch to get this to me by Wednesday?",
        "Would it be out of line to loop Sam in early?",
      ],
    },
    {
      id: "restarting-ghosted",
      label: "Direct thread checks",
      tag: "Clearing stalled plans cleanly",
      tone: "Direct",
      phrases: [
        "Should I take it this one's off the table for now?",
        "Has the timing changed on your side?",
        "Are we best leaving this until next month?",
        "Does it still make sense to hold Tuesday, or should we free it up?",
        "Would it be easier if we closed this out for this quarter?",
        "Is this still a priority for you, or has something bigger jumped ahead?",
        "Would it be better if I left this with you for a bit?",
        "Should I stop chasing this one for now?",
      ],
    },
    {
      id: "drop-trickiness",
      label: "Repair if clunky",
      tag: "Dropping awkward phrasing",
      tone: "Repair",
      phrases: [
        "Sorry, that sounded backwards. Basically, are you free at three?",
        "Skip the polite wording, if Tuesday doesn't suit, just say.",
        "I don't want to trap you into a yes, tell me honestly if it's a bad week.",
        "Let me ask that normally. Does Thursday work, or better to leave it till next week?",
        "Ignore my clunky phrasing, no pressure at all if it doesn't fit.",
        "That was a clumsy question, let me flip it. Is Wednesday easier?",
      ],
    },
    {
      id: "guarded-person",
      label: "When guarded",
      tag: "High-stakes low pressure",
      tone: "High-stakes",
      phrases: [
        "Would it feel too pushy if I sent a two-line summary tonight?",
        "Are there any red flags with trying this for a week?",
        "Would stepping back to a small pilot feel safer from your side?",
        "Is there anything about this timing that puts your team in a bind?",
        "Would you rather hold off on deciding until Friday's figures land?",
        "Would it be a problem if I checked in again after the long weekend?",
      ],
    },
    {
      id: "texts-calls",
      label: "By text and phone",
      tag: "Easy outs on a screen",
      tone: "Quick",
      phrases: [
        "Is it a bad time to ring, or should I text instead?",
        "Would it be annoying if I called you after work?",
        "Any problem if I leave this as a voicemail?",
        "Would you rather I sent this in writing so you can look at it later?",
        "Is it too early to chase this up, or have I got the timing wrong?",
        "Would it be a hassle to reply with just a yes or no either way?",
      ],
    },
    {
      id: "family-favours",
      label: "With family and neighbours",
      tag: "Favours that are easy to decline",
      tone: "Warm",
      phrases: [
        "Would it be a pain if we did Christmas lunch at ours this year?",
        "Would it be a bother to grab my mail on Thursday while I'm away?",
        "Is it too much to ask you to mind the dog on Saturday?",
        "Would it be a nuisance if I borrowed the ladder for an hour?",
        "Any chance Sunday is already full, or could we pop round for a cuppa?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You're interrupting someone busy",
      action: "Open by letting them say 'bad time' easily.",
      phrase: "Is now a terrible time for a quick question?",
    },
    {
      condition: "They haven't replied to an earlier proposal",
      action: "Give them a guilt-free way to close or pause the loop.",
      phrase:
        "Does it still make sense to hold Tuesday, or should we free it up?",
    },
    {
      condition: "Your wording comes out like a confusing double negative",
      action: "Laugh it off lightly and ask plainly.",
      phrase:
        "Sorry, that sounded backwards. Basically, are you free at three?",
    },
    {
      condition: "They say 'No, not a bad time' or 'No issue'",
      action: "Keep it brief and honour the time limit you promised.",
      phrase: "Great, I'll keep this to two minutes.",
    },
    {
      condition: "You're asking a neighbour or friend for a favour",
      action: "Make 'no' easy so the favour is genuinely optional.",
      phrase:
        "Would it be a bother to take the bins out on Thursday while I'm away?",
    },
    {
      condition: "You need an answer from a group and nobody is replying",
      action: "Ask whether the plan has dropped off their list.",
      phrase:
        "Is this plan off the table for most of you, or just waiting on dates?",
    },
  ],
  ladder: [
    {
      weak: "Have you completely given up on sorting our catch-up?",
      better: "Are we still catching up on Tuesday?",
      best: "Does it still make sense to hold Tuesday, or should we free it up?",
    },
    {
      weak: "Do you have a quick second right now? (asked while hovering over their desk)",
      better: "Got a minute to talk?",
      best: "Bad moment to grab you for two minutes?",
    },
    {
      weak: "You're okay if I bring someone along, right?",
      better: "Can I bring a mate?",
      best: "Is it a hassle if I bring a mate along?",
    },
    {
      weak: "You'll have time to look at this today, won't you?",
      better: "Can you look at this today?",
      best: "Would it be a stretch to look at this today, or is tomorrow better?",
    },
  ],
  scenarios: [
    {
      situation: "Approaching a busy coworker at their desk",
      move: "Make saying 'come back later' effortless.",
      phrase: "Is now a terrible time for a quick two-minute question?",
    },
    {
      situation: "Changing plans locally with a friend",
      move: "Check if the easier option bothers them without assuming.",
      phrase:
        "Would you hate it if we stayed local instead of heading into the city?",
    },
    {
      situation: "Checking on a stalled calendar hold",
      move: "Offer to release the slot cleanly.",
      phrase:
        "Does it still make sense to hold Tuesday, or should we free it up?",
    },
    {
      situation: "Stress-testing a draft proposal",
      move: "Invite them to name objections early.",
      phrase: "Are there any red flags with trying this for a week?",
    },
    {
      situation: "Trimming a heavy task down to basics",
      move: "Make the lighter version safe to endorse.",
      phrase: "Would you be against sending just the dot points first?",
    },
    {
      situation: "Asking a neighbour to keep an eye on the house",
      move: "Make it easy to say it's inconvenient.",
      phrase:
        "Would it be a hassle to grab my mail on Thursday while I'm away?",
    },
  ],
  calibration: {
    working: [
      "They relax and give you an honest 'No, go ahead' or 'Actually, after lunch is better.'",
      "Stalled messages get a fast, friendly reply instead of silence.",
      "People flag real objections early rather than nodding politely.",
      "Nobody feels cornered into fake agreement.",
      "They say 'Actually, yes, it is a bit tight' and then offer a better time themselves.",
      "People answer in one line instead of leaving you on read.",
    ],
    adjust: [
      "They look confused by a double negative: re-ask in plain positive English.",
      "They bristle at 'given up on...': drop textbook templates completely.",
      "You catch yourself using it to guilt-trip: state what you actually need directly.",
      "They answer 'no' when they meant yes: the question was confusing, so re-ask it in plain positive form.",
      "They reply 'no problem' to a chase and still do nothing: ask for a specific date instead (TC068).",
      "You feel irritated by a 'no': thank them for the honest answer and move on.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot 'trapping' questions",
      task: "Notice three times you nearly asked 'Got a minute?' or 'Makes sense, right?' when someone felt awkward saying no.",
    },
    {
      day: "Day 2",
      title: "Draft everyday swaps",
      task: "Write three natural Aussie swaps: 'Bad moment?', 'Any issue if...?', 'Would it throw your day out if...?'",
    },
    {
      day: "Day 3",
      title: "Test tone for warmth",
      task: "Read yesterday's lines aloud so they sound relaxed and friendly, never sly or passive-aggressive.",
    },
    {
      day: "Day 4",
      title: "Use on a timing check",
      task: "Use 'Bad moment to grab you for two minutes?' once today, and actually respect a 'yes, crazy hour' answer.",
    },
    {
      day: "Day 5",
      title: "Clear one stalled hold",
      task: "Send one guilt-free check on a waiting thread: 'Still worth holding Thursday, or better to free it up?'",
    },
    {
      day: "Day 6",
      title: "Bail out cleanly",
      task: "If a line ever sounds clunky, use 'Sorry, that sounded backwards, basically are you free at three?'",
    },
    {
      day: "Day 7",
      title: "Review",
      task: "Note which questions gave you faster, straighter answers than normal yes-prompts.",
    },
  ],
  checklist: [
    "Did my wording sound genuinely Aussie and everyday, not a negotiation script?",
    "Did I avoid manipulative 'Have you given up on...' guilt traps?",
    "Was saying 'no' truly safe and welcomed if they needed it?",
    "Did I keep the grammar simple with zero confusing double negatives?",
    "If they said no, did I thank them and move on without sighing?",
    "Did I use it only where the other person genuinely had room to decline?",
  ],
  example: {
    without: [
      "Text 1 (Monday): Hey, just checking if Thursday at 2 still works?",
      "Text 2 (Wednesday): Hey! Just bumping this, haven't heard back, let me know!",
      "Friend: (still avoids replying out of guilt)",
    ],
    with: [
      "Text (Wednesday): Hey, does it still make sense to hold Thursday at two, or better to free it up for this week?",
      "Friend: Oh thank you, this week blew up. Let's free it up and aim for next Tuesday!",
    ],
    note: "Offering an easy way to release Thursday cleared the guilt and got a quick, friendly reply.",
  },
  influencePayoff: {
    feeling: '"I can tell them no safely, so I\'ll tell them the truth."',
    principle:
      "When saying 'no' feels safe and easy, people stop stalling and give you real answers.",
    gains: [
      "Replaces polite, vague 'maybes' with honest answers.",
      "Unsticks stalled text threads without nagging or guilt.",
      "Surfaces real objections before you waste time.",
      "Shows respect for busy people's calendars.",
    ],
    whyMostFail: [
      "They copy rigid textbook templates like 'Have you given up on...' that feel manipulative.",
      "They tangle the sentence into a double negative nobody can parse.",
      "They still sound annoyed when the person takes the 'no' option.",
      "They use it on trivial questions where a straight 'Coffee at ten?' was easier.",
    ],
  },
  fieldTip: {
    headline: "Make the 'no' safe, skip the gimmicks.",
    body: "You don't need tricky reverse psychology. Just phrase the check so an honest 'not this week' or 'bad timing' feels normal and welcome, and ditch any canned guilt lines.",
    example: '"Bad moment to grab you for two minutes?"',
    dont: '"Have you given up on finishing this?"',
    do: '"Does it still make sense to hold Tuesday, or should we free it up?"',
  },
  method: [
    {
      step: "1",
      title: "Spot where 'yes' feels like a trap",
      body: "Use this when people are busy, hesitant, or avoiding a reply out of politeness.",
    },
    {
      step: "2",
      title: "Offer the safe exit inside the question",
      body: "Frame around 'bad moment', 'any objection', 'unrealistic', or 'free it up'.",
      examples: [
        { label: "Timing", text: '"Is now a terrible time?"' },
        { label: "Stalled plan", text: '"Or should we free it up?"' },
      ],
    },
    {
      step: "3",
      title: "Honour either answer immediately",
      body: "If they say it's a bad time or want to drop it, accept warmly on the spot.",
    },
    {
      step: "4",
      title: "Listen for what the answer means",
      body: "A 'no' to a no-oriented question usually means go ahead. If it's unclear, check once with a plain follow-up.",
      examples: [{ label: "Check", text: '"So Thursday is fine?"' }],
    },
    {
      step: "5",
      title: "Follow through on what they said",
      body: "Do what you promised: keep it to two minutes, move the time or free the slot. Respecting the answer is what makes people honest with you next time.",
    },
  ],
  liveThreadClues: [
    "Someone looks harried when you walk up to ask for a minute.",
    "A friend or coworker has left a plan sitting on 'maybe' for days.",
    "You want to float a smaller or shifted plan without guilt.",
    "People seem hesitant to say what's wrong with a proposal.",
    "A reply is overdue and you're tempted to send a third nudge.",
    "You're about to ask a favour from someone who finds it hard to say no.",
  ],
  depthDial: [
    {
      depth: "Timing check",
      useWhen: "approaching someone busy",
      phrase: "Bad moment to grab you for two minutes?",
    },
    {
      depth: "Friction check",
      useWhen: "floating a small schedule or plan change",
      phrase: "Would it be a pain if I bumped this to tomorrow?",
    },
    {
      depth: "Proposal stress-test",
      useWhen: "checking for hidden objections",
      phrase: "Are there any red flags with trying this for a week?",
    },
    {
      depth: "Clean re-engagement",
      useWhen: "clearing a stalled plan or unanswered message",
      phrase:
        "Does it still make sense to hold Tuesday, or should we free it up?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Guilt-trap Voss templates",
      soundsLike: '"Have you given up on getting back to me?"',
      better: '"Should I take it this one\'s on hold for now?"',
    },
    {
      mistake: "Confusing double negatives",
      soundsLike: '"Wouldn\'t you not be against not moving it?"',
      better: '"Any issue if we move it to tomorrow?"',
    },
    {
      mistake: "Fake safety",
      soundsLike:
        "Saying 'bad time?' while standing there impatiently tapping your watch.",
      better: "Leave genuinely if they say it's a bad time.",
    },
    {
      mistake: "Overusing it on easy asks",
      soundsLike: '"Would you hate it if I passed the salt?"',
      better: "Save it for moments with real social friction or time pressure.",
    },
    {
      mistake: "Misreading the answer",
      soundsLike:
        "They say 'No, go ahead' and you hear a refusal and walk off.",
      better: '"Sorry, so that\'s fine to go ahead?"',
    },
    {
      mistake: "Sulking at a no",
      soundsLike: '"Fine. Forget I asked."',
      better: '"No worries, thanks for being straight with me."',
    },
    {
      mistake: "Firing several in a row",
      soundsLike:
        '"Bad time? Too much? Too soon? Any objection to any of this?"',
      better: "Ask one clear question, then wait for the answer.",
    },
  ],
  recoveryPhrases: [
    "Let me ask that normally. Does Thursday work, or better to leave it till next week?",
    "Sorry, that sounded backwards. Basically, are you free at three?",
    "Skip the polite wording, if Tuesday doesn't suit, just say.",
    "I don't want to corner you into a yes, tell me honestly if it's a bad week.",
    "Ignore my clunky wording, totally fine either way.",
    "Let me flip that round. Is Wednesday easier for you?",
    "Sorry, I made that sound more complicated than it is. Does Friday work?",
  ],
  bestRecoveryLine:
    "Let me ask that normally. Does Thursday work, or better to leave it till next week?",
  chains: [
    {
      label: "No-oriented opener then calibrated question",
      sequence:
        "TC131 No-oriented phrasing, then TC124 Calibrated 'how' and 'what' questions",
      example: [
        '"Is it unrealistic to aim for Thursday afternoon?"',
        '"What would need to move for Friday to be realistic instead?"',
      ],
    },
    {
      label: "No-oriented check then low-friction ask",
      sequence: "TC131 No-oriented phrasing, then TC020 Low-friction ask",
      example: [
        '"Bad moment to grab you for two minutes?"',
        '"Just one quick yes or no on the venue when you have a sec."',
      ],
    },
    {
      label: "Autonomy pair",
      sequence: "TC131 No-oriented phrasing, then TC021 Autonomy release",
      example: [
        '"Are you against trying the smaller version first?"',
        '"Totally your call if you\'d rather wait till next month."',
      ],
    },
    {
      label: "No-oriented check then specific ask",
      sequence: "TC131 No-oriented phrasing, then TC068 Specific ask",
      example: [
        '"Is now a terrible time for a quick question?"',
        '"Could you send me the final numbers by Thursday midday?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC021",
      reason:
        "Autonomy release states an ask first and adds a freedom tail; TC131 builds the safe 'no' right into the question itself.",
    },
    {
      id: "TC020",
      reason:
        "Low-friction ask shrinks the effort of replying; TC131 shrinks the social risk of declining.",
    },
    {
      id: "TC079",
      reason:
        "Permission to disagree invites pushback on an opinion; TC131 invites a safe 'no' on a request or plan.",
    },
    {
      id: "TC124",
      reason:
        "Calibrated 'how' and 'what' questions explore the real constraint once someone says 'actually, yeah, that's tight'.",
    },
    {
      id: "TC068",
      reason:
        "Specific ask names the exact thing and time once they've said it's a good moment.",
    },
    {
      id: "TC072",
      reason:
        "Low-pressure invitation suits social plans where no-oriented wording keeps things easy.",
    },
  ],
};
