import type { CardData } from "../card-types";

export const TC142: CardData = {
  id: "TC142",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC142/TC142_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC142/TC142_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC142/TC142_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC142/TC142_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC142/TC142_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Pomerantz (1978), Compliment responses: Co-operation of multiple constraints",
      url: "https://doi.org/10.1016/B978-0-12-623550-0.50010-0",
    },
    {
      label:
        "Boothby & Bohns (2021), Why a simple act of kindness is not as simple as it seems (PSPB)",
      url: "https://doi.org/10.1177/0146167220949003",
    },
  ],
  whyItWorks:
    "Many people instinctively bat away compliments ('Oh this old thing?', 'Nah, I just got lucky') because they feel caught between accepting praise and avoiding arrogance (Pomerantz, 1978). Yet Boothby and Bohns (2021) found compliment givers already worry their praise might fall flat or feel awkward. Rejecting or arguing with a compliment makes the giver feel foolish, whereas a simple, warm 'Thanks, that means a lot' honours their kindness and lets both people enjoy the moment.",
  whatItIsNot: [
    "Not bragging or saying 'Yeah, I know I smashed it.'",
    "Not turning it into a hollow reciprocal compliment out of obligation.",
    "Not refusing to credit teammates who genuinely carried part of the work.",
    "Not accepting creepy or boundary-crossing remarks politely just to be nice.",
    "Not listing everything you did to fish for more praise.",
  ],
  overview: {
    coreFormula: [
      "Pause half a beat, hold warm eye contact, and say thank you without adding 'but'.",
      '"Thanks, that\'s really kind of you to say."',
      '"Appreciate that, I put a lot of thought into it."',
      "Share real credit if it was a team effort, without erasing yourself.",
    ],
    minimumViableMove:
      "Look them in the eye, say a warm thank you, and let the kind word land.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Fake-humble deflection ('No, it was terrible, honestly') or ping-ponging an insincere compliment straight back ('No, YOU'RE the clever one!') turns a warm gift into awkward work for the giver.",
    bestFor: [
      "Everyday compliments on your outfit, cooking, home, or energy",
      "Praise at work from a manager, client, or colleague",
      "Receiving kind words on a date without self-deprecating",
      "Sharing credit cleanly on a group project without erasing your own part",
      "Breaking the habit of arguing when someone says something nice",
      "Birthday, farewell or award moments when people say nice things in front of a group",
    ],
  },
  notFor: [
    "Compliments that cross a personal or professional boundary",
    "Flattery clearly used to butter you up for an unfair favour",
    "Praise meant solely for someone else's work (give credit straight away)",
    "A compliment on something you didn't do, where the credit should go to someone else straight away.",
    "Praise used to pressure you into agreeing to something on the spot.",
    "A comment that is really a comparison with someone else, which needs a calm clarifying question instead.",
  ],
  phraseBank: [
    {
      id: "simple_receive",
      label: "Warm simple thanks",
      tag: "Let it land cleanly",
      tone: "Warm",
      phrases: [
        "Thanks, that means a lot.",
        "Thank you, really appreciate you saying that.",
        "Cheers, that's lovely to hear.",
        "Thanks so much, made my day.",
        "Thank you, that's really kind of you to say.",
        "Appreciate that, thank you.",
        "That's so nice of you, thank you.",
        "Thank you, that's a lovely thing to say.",
      ],
    },
    {
      id: "quick_corridor",
      label: "Quick passing thanks",
      tag: "Corridors and casual chats",
      tone: "Quick",
      phrases: [
        "Thanks, appreciate it.",
        "Cheers, glad you like it.",
        "Thank you, glad it helped.",
        "Thanks so much.",
        "Appreciate you saying so.",
        "Ta, appreciate that.",
        "Thanks, that's good to hear.",
      ],
    },
    {
      id: "own_and_share",
      label: "Own it and share credit",
      tag: "Effort and teamwork",
      tone: "Professional",
      phrases: [
        "Thanks, I worked hard on that bit, glad it showed.",
        "Appreciate that, Sam and I spent ages tuning that part.",
        "Thank you, I was actually a bit nervous about it, so that's great to hear.",
        "Thanks, it's been my favourite project this year.",
        "Thanks, we're really proud of it, Mia pulled the whole data side together.",
        "Thanks, glad that section worked. Did the ending feel clear enough?",
        "Thank you, it took a few late nights, so it's nice to have it noticed.",
        "Thanks, I'm pleased with how it turned out.",
      ],
    },
    {
      id: "keep_moving",
      label: "Warm bridge onwards",
      tag: "Avoid forced bounce-back",
      tone: "Warm",
      phrases: [
        "Thank you. How did your part go?",
        "Cheers, appreciate it. Ready to grab a coffee?",
        "Thanks, glad you liked it. What stood out most?",
        "Thank you, really nice of you. How's your week shaping up?",
        "Thank you, that's kind. Did you get a chance to try the soup?",
        "Cheers, appreciate it. How did your presentation go?",
      ],
    },
    {
      id: "direct_honest",
      label: "Direct acceptance",
      tag: "Reviews and formal feedback",
      tone: "Direct",
      phrases: [
        "Thank you, I put real thought into getting that structure right.",
        "Thanks, I'm proud of how the rollout went.",
        "Appreciate that feedback, thank you.",
        "Thank you. I'll pass that onto the rest of the crew too.",
        "Thank you, I'm glad the effort showed.",
      ],
    },
    {
      id: "boundary_bypass",
      label: "Unwanted flattery",
      tag: "Steer back cleanly",
      tone: "High-stakes",
      phrases: [
        "Okay, let's get back to the agenda.",
        "Thanks, now let's look at the numbers we need to sign off.",
        "Appreciate it. On the actual proposal though, here's what I can do.",
        "Thanks. Now, back to what I can offer on the price.",
      ],
    },
    {
      id: "repair",
      label: "After swatting praise away",
      tag: "Catching a deflection",
      tone: "Repair",
      phrases: [
        "Actually, let me take that properly: thank you, I appreciate it.",
        "Sorry, bad habit of brushing that off. Thank you, I appreciate it.",
        "Wait, let me just say thank you. That really meant a lot.",
        "Sorry, I always try to downplay things. Thank you for saying that.",
        "Hang on, I brushed that off. Thank you, I really do appreciate it.",
      ],
    },
    {
      id: "written_thanks",
      label: "Messages and notes",
      tag: "When the kind word arrives in writing",
      tone: "Quick",
      phrases: [
        "Thanks so much for the kind note, it made my day.",
        "Really appreciate you saying that, thank you.",
        "That's lovely to read. Thank you for taking the time to tell me.",
        "Thank you, I'll pass that on to the team.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Personal compliment on style, warmth, or cooking",
      action: "Look at them, smile, and say thank you without a 'but'.",
      phrase: "Thank you, that's really kind of you to say.",
    },
    {
      condition: "Praise for work you put real effort into",
      action:
        "Thank them and own the effort lightly (and credit teammates if shared).",
      phrase: "Thanks, I worked hard on that bit, glad it showed.",
    },
    {
      condition: "Praise for a team effort where someone else carried part",
      action: "Accept warmly first, then name their contribution specifically.",
      phrase:
        "Thanks, we're really proud of it, Mia pulled the whole data side together.",
    },
    {
      condition: "You instinctively deflected and brushed it off",
      action: "Catch yourself in one beat and accept it cleanly.",
      phrase:
        "Sorry, bad habit of brushing that off. Thank you, I appreciate it.",
    },
    {
      condition:
        "Flattery is crossing a boundary or angling for an unfair favour",
      action: "Acknowledge minimally and steer straight back to business.",
      phrase: "Okay, let's get back to the agenda.",
    },
    {
      condition: "The compliment arrives in writing, by message or email",
      action:
        "Reply with a short, warm thank you and skip the long modest reply.",
      phrase: "Thanks so much for the kind note, it made my day.",
    },
  ],
  ladder: [
    {
      weak: '"Oh, no, it was nothing, I barely did anything, honestly it\'s messy..."',
      better: '"Thanks, yours was way better though."',
      best: '"Thanks, that means a lot. I spent a bit of time on that part, so I\'m glad it landed."',
    },
    {
      weak: '"This old jumper? I got it on sale ages ago and it\'s falling apart!"',
      better: '"Oh, thanks." (looking down at shoes)',
      best: '"Cheers, that\'s lovely to hear."',
    },
    {
      weak: '"Nah, I just got lucky, anyone could have done it."',
      better: '"Thanks, the team did everything though."',
      best: '"Appreciate that, Sam and I spent ages tuning that part."',
    },
    {
      weak: '"Oh stop it, you\'re only saying that to be nice."',
      better: '"Thanks, you too."',
      best: '"Thank you, that\'s a lovely thing to say."',
    },
  ],
  scenarios: [
    {
      situation: "Friend compliments your jacket at coffee",
      move: "Smile, hold eye contact, and say thank you cleanly.",
      phrase: "Cheers, that's lovely to hear.",
    },
    {
      situation: "Manager praises a clear presentation",
      move: "Accept warmly and acknowledge the effort without bragging.",
      phrase:
        "Thank you, I was actually a bit nervous about it, so that's great to hear.",
    },
    {
      situation: "Client praises a shared project outcome",
      move: "Say thanks for the team and credit the person who drove a key piece.",
      phrase:
        "Thanks, we're really proud of it, Mia pulled the whole data side together.",
    },
    {
      situation: "Date says you really put them at ease",
      move: "Let it sit for half a beat, smile, and accept it.",
      phrase: "Thanks so much, made my day.",
    },
    {
      situation: "You catch yourself swatting away a compliment out of habit",
      move: "Pause, smile, and re-accept it properly.",
      phrase:
        "Sorry, bad habit of brushing that off. Thank you, I appreciate it.",
    },
    {
      situation: "A neighbour says your garden looks great",
      move: "Smile and say thanks, then share a small detail if it feels natural.",
      phrase:
        "Thanks, that's really nice to hear. I've been out there most weekends.",
    },
  ],
  calibration: {
    working: [
      "The giver smiles and looks pleased their kind word landed.",
      "The moment feels warm and unforced instead of awkward.",
      "You don't feel compelled to invent a fake compliment back.",
      "The conversation flows naturally straight into whatever comes next.",
      "The person gives a small smile and often adds a specific detail.",
      "You feel comfortable rather than braced for the next compliment.",
    ],
    adjust: [
      "You hear 'but' or 'only' creeping right after 'thanks': stop after 'thank you'.",
      "You bounced praise onto someone else to erase yourself: keep 'I'm glad it helped' alongside team credit.",
      "The praise feels slimy or transactional: steer back to the agenda plainly.",
      "You said thanks and then listed flaws: end the sentence at thank you.",
      "You're gushing so much it feels like a performance: trim it to one warm line.",
      "The same person keeps over-praising and it feels awkward: thank them once, then steer to the topic at hand.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Catch the deflection",
      task: "Notice your automatic reflex when praised today ('this old thing?', 'just lucky', 'it was messy'). Don't beat yourself up, just spot it.",
    },
    {
      day: "Day 2",
      title: "Two-word clean",
      task: 'Practise saying "Thanks, appreciate it" with eye contact and a pause, adding zero extra words.',
    },
    {
      day: "Day 3",
      title: "Delete the 'but'",
      task: "Say thank you without 'but I messed up...' or 'but yours is better' in every exchange today.",
    },
    {
      day: "Day 4",
      title: "Credit without erasing self",
      task: 'Write one clean team-credit line that keeps both: "Thanks, we\'re proud of it, and Mia pulled the data together."',
    },
    {
      day: "Day 5",
      title: "No forced bounce-back",
      task: "After saying thank you, ask a real question ('How did your week go?') instead of firing back a hollow compliment.",
    },
    {
      day: "Day 6",
      title: "Practise the catch-and-accept",
      task: 'Rehearse "Actually, let me take that properly: thank you, I appreciate it" for the next time you slip into self-put-down.',
    },
    {
      day: "Day 7",
      title: "Real-world rep and check",
      task: "Accept one compliment cleanly by looking them in the eye and letting a warm pause land, then note how relaxed they looked.",
    },
  ],
  checklist: [
    "Did I hold warm eye contact?",
    "Did I say thank you without adding 'but' or a self-put-down?",
    "Did I let the kind word land instead of rushing past it?",
    "Did I avoid firing back a hollow reciprocal compliment?",
    "If it was team work, did I credit others without erasing myself?",
    "Did I stop talking once I'd said thank you?",
  ],
  example: {
    without: [
      'Colleague: "Your section in the meeting was really clear today."',
      'You: "Oh really? I felt like I stumbled through half of it, honestly my slides were a bit messy..."',
      'Colleague: "No, no, it was good, honestly!"',
      "Why it fails: arguing with the compliment forces your colleague to reassure you instead of simply enjoying giving praise.",
    ],
    with: [
      'Colleague: "Your section in the meeting was really clear today."',
      "You: \"Thanks, that's really good to hear. I spent extra time trimming it down, so I'm glad it worked.\"",
      'Colleague: "Yeah, it made the decision way easier."',
      "Why it works: accepting cleanly validates their judgement, honours the effort, and keeps the warmth intact.",
    ],
    note: "Think of a compliment like someone handing you a cup of tea: slapping it away makes them feel awkward, just say thanks and hold it.",
  },
  influencePayoff: {
    feeling: '"It felt genuinely good to say something nice to them."',
    principle:
      "Accepting praise warmly honours the giver's generosity and signals self-respect without arrogance.",
    gains: [
      "Makes people enjoy giving you honest praise and encouragement",
      "Projects quiet self-assurance without bragging",
      "Ends awkward 'No, you're better!' ping-pong exchanges",
      "Lets teammates get real credit alongside your own work",
    ],
    whyMostFail: [
      "They argue with the praise to prove they are humble.",
      "They immediately bounce an insincere compliment back.",
      "They look away quickly and rush past the moment.",
      "They erase their own work completely under team credit.",
    ],
  },
  fieldTip: {
    headline: "Treat a compliment like a cup of tea.",
    body: "When someone hands you a warm cup of tea, slapping it out of their hands feels awful for them. Look them in the eye, smile, say thank you, and let the kind word sit for a beat.",
    example: '"Thanks, that\'s really kind of you to say."',
    dont: '"Oh this old thing? No, it was nothing!"',
    do: '"Thanks, that means a lot."',
  },
  method: [
    {
      step: "1",
      title: "Pause half a beat",
      body: "Stop the knee-jerk self-put-down before it leaves your mouth.",
    },
    {
      step: "2",
      title: "Hold warm eye contact",
      body: "Look at the person speaking so they know you heard them.",
    },
    {
      step: "3",
      title: "Say thank you with no 'but'",
      body: "Deliver one simple line without discounting your effort or arguing.",
      examples: [
        {
          label: "Simple",
          text: '"Thanks, that means a lot."',
        },
        {
          label: "With effort",
          text: '"Thanks, I worked hard on that bit, glad it showed."',
        },
      ],
    },
    {
      step: "4",
      title: "Credit others cleanly if shared",
      body: "Add real credit where teammates contributed, without pretending you did nothing.",
    },
    {
      step: "5",
      title: "Move on warmly",
      body: "Let the pause land, then continue naturally rather than forcing a hollow compliment straight back.",
    },
  ],
  liveThreadClues: [
    "Urge to say 'Oh this old thing?' or 'I just got lucky'",
    "Rushing to bounce an awkward compliment straight back",
    "Minimising effort when someone praises your work",
    "Looking away quickly after being praised",
    "Adding 'but' right after 'thank you'",
    "A flush in your cheeks and an urge to change the subject",
  ],
  depthDial: [
    {
      depth: "Two-word clean",
      useWhen: "passing praise in a corridor or lift",
      phrase: "Thanks, appreciate it.",
    },
    {
      depth: "Warm land",
      useWhen: "a sincere personal compliment",
      phrase: "Thank you, that's really kind of you to say.",
    },
    {
      depth: "Team credit",
      useWhen: "praise for group work",
      phrase:
        "Thanks, we're really proud of it, Mia pulled the whole data side together.",
    },
    {
      depth: "Honest + follow-up",
      useWhen: "professional feedback where a quick check helps",
      phrase:
        "Thanks, glad that section worked. Did the ending feel clear enough?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Arguing with the compliment",
      soundsLike: '"No, it wasn\'t good at all, I rushed it!"',
      better: '"Thanks, I\'m glad it landed well."',
    },
    {
      mistake: "Instant forced bounce-back",
      soundsLike: '"No, YOU\'RE the amazing one!"',
      better: '"Thanks, that means a lot. Ready to grab a coffee?"',
    },
    {
      mistake: "Self-deprecating until they comfort you",
      soundsLike: "\"I honestly don't know why you'd say that...\"",
      better: '"Thank you, really appreciate you saying that."',
    },
    {
      mistake: "Bragging instead of receiving",
      soundsLike: '"Yeah, I knew I\'d smash it."',
      better: '"Thanks, I put a lot of thought into it, glad it showed."',
    },
    {
      mistake: "Deflecting with a joke",
      soundsLike: '"Ha, even a stopped clock is right twice a day."',
      better: '"Thanks, that\'s really kind."',
    },
    {
      mistake: "Listing the flaws",
      soundsLike: '"Thanks, but you should see the mess in the corner."',
      better: '"Thank you, I\'m glad you like it."',
    },
    {
      mistake: "Waving it off",
      soundsLike: "Shaking your head and looking at the floor.",
      better: '"Thanks, I appreciate that."',
    },
  ],
  recoveryPhrases: [
    "Actually, let me take that properly: thank you, I appreciate it.",
    "Sorry, bad habit of brushing that off. Thank you, I appreciate it.",
    "Wait, let me just say thank you. That really meant a lot.",
    "Sorry, I always try to downplay things. Thank you for saying that.",
    "Sorry, I talked right over the nice thing you said. Thank you.",
    "I should have just said thanks. It meant a lot.",
    "Let me start again. Thank you, that's really kind.",
  ],
  bestRecoveryLine:
    "Sorry, bad habit of brushing that off. Thank you, I appreciate it.",
  chains: [
    {
      label: "Accept cleanly then appreciate back",
      sequence:
        "Taking a compliment cleanly (TC142), then specific appreciation (TC018)",
      example: [
        '"Thank you, really appreciate you saying that."',
        '"And thanks for stepping in early on Tuesday, it saved us heaps of time."',
      ],
    },
    {
      label: "Own wins without false modesty",
      sequence:
        "Taking a compliment cleanly (TC142), then humblebrag avoidance (TC099)",
      example: [
        '"Thanks, I\'m proud of how the rollout went."',
        '"The team worked hard on the prep, and it\'s great to see it land."',
      ],
    },
    {
      label: "Accept then comment-before-question",
      sequence:
        "Taking a compliment cleanly (TC142), then comment-before-question (TC003)",
      example: [
        '"Thanks, that means a lot."',
        '"I spent most of the weekend on it. What did you make of the second section?"',
      ],
    },
    {
      label: "Accept then pass the praise on",
      sequence:
        "Taking a compliment cleanly (TC142), then behind-the-back praise (TC157)",
      example: [
        '"Thank you, I appreciate you saying that."',
        '"I\'ll make sure the team hears it too, they really earned it."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC099",
      reason:
        "Humblebrag avoidance: sharing your own wins cleanly without false modesty; TC142 is receiving praise from others.",
    },
    {
      id: "TC018",
      reason:
        "Specific appreciation: offering genuine, concrete thanks to others rather than hollow bounce-backs.",
    },
    {
      id: "TC016",
      reason:
        "Active-constructive responding: meeting someone else's good news with the same warm presence.",
    },
    {
      id: "TC113",
      reason:
        "The delayed smile: a half-second warm look before smiling makes your thank-you feel deeply genuine.",
    },
    {
      id: "TC075",
      reason:
        "Acknowledge effort: give others the same kind of recognition you just received.",
    },
    {
      id: "TC157",
      reason:
        "Behind-the-back praise: pass the kind words on to the people who helped.",
    },
  ],
};
