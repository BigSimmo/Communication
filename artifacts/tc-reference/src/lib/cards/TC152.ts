import type { CardData } from "../card-types";

export const TC152: CardData = {
  id: "TC152",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC152/TC152_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC152/TC152_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC152/TC152_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC152/TC152_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC152/TC152_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Byron (2008), Carrying too heavy a load? Communication and miscommunication of emotion by email (Acad Manag Rev)",
      url: "https://doi.org/10.5465/AMR.2008.31193163",
    },
    {
      label:
        "Lasky-Fink & Rogers (2022), Signals of value drive engagement (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0276072",
    },
  ],
  whyItWorks:
    "When you talk face-to-face, your tone of voice, relaxed posture, and half-smile tell the other person everything is fine. In texts, Slack, and emails, all of those cues disappear, and Byron (2008) showed that readers have a systematic negativity bias toward neutral or curt messages, often assuming irritation where the sender only meant 'I'm busy.' Adding one brief human cue at the start or end (a quick thanks, 'no rush', or 'flat out today') restores the warmth without turning a 10-second message into a wall of exclamation marks (Lasky-Fink & Rogers 2022).",
  whatItIsNot: [
    "Not stuffing every sentence with five exclamation marks or fake bubbly filler.",
    "Not writing three paragraphs of 'Hope this finds you well!' before a simple ask.",
    "Not faking cheerfulness when you're actually delivering a firm boundary (use BIFF TC066 or DEAR MAN TC095).",
    "Not hiding an urgent ask under 'no rush whenever!' when you actually need it by three.",
    "Not adding warmth that contradicts your meaning, like a cheerful note on a message that really is a firm no.",
  ],
  overview: {
    coreFormula: [
      "Read your short text or email back as if you're tired and reading it on a phone.",
      "Replace clipped one-word stamps ('Noted', 'Fine', 'Send it') with one brief human cue.",
      "Keep the ask or answer just as short and clear as before.",
    ],
    minimumViableMove:
      "Add one brief human cue to a short text or email so flat wording never reads as cold.",
    impact: "High",
    difficulty: "Easy",
    misuse:
      "Layering fake warmth or 'no rush' onto an actually urgent deadline, or over-compensating with apologies and exclamation marks when a simple 'Thanks for flagging!' would do.",
    bestFor: [
      "Short texts to a partner, friend, or family member while you're rushing",
      "Quick Slack, Teams, or email replies between back-to-back tasks",
      "Asking for something small when tone could easily read as barking an order",
      "Correcting an accidentally blunt reply before someone stews on it",
      "Keeping one-screen messages (TC088) crisp and friendly at the same time",
    ],
  },
  notFor: [
    "Hostile or high-conflict threads where civil containment matters more than warmth (use BIFF TC066).",
    "Complex or sensitive disagreements that should move off text onto a quick phone call.",
    "Emergency messages where speed and clarity come first.",
    "A formal notice, contract or complaint where plain wording matters more than warmth.",
    "A thread where the other person has asked you to keep things brief and factual.",
    "Anything with a legal or financial deadline where a warm cue might blur the date.",
  ],
  phraseBank: [
    {
      id: "quick-replies",
      label: "Upgrading clipped replies",
      tag: "Swapping 'Noted' or 'K' for warmth",
      tone: "Quick",
      phrases: [
        "Got it, thanks for sorting that quickly.",
        "Sounds good to me, appreciate you flagging it early.",
        "Thanks heaps, I'll look at it tonight.",
        "Beauty, see you at ten!",
        "All good my end, thanks for checking.",
        "Perfect, thanks for the quick turnaround.",
        "Cheers for letting me know, that helps heaps.",
      ],
    },
    {
      id: "warm-checkins",
      label: "Warm everyday texts",
      tag: "Removing accidental chill",
      tone: "Warm",
      phrases: [
        "Quick check-in, nothing urgent: still good for coffee at ten?",
        "Sorry for the short reply, flat out today, will read properly tonight!",
        "Hey Sam, totally fine either way, could you send the invoice when you get a sec?",
        "Thinking of you today, no need to reply straight away.",
        "Awesome work on that, really took the pressure off this arvo.",
        "No stress if you can't make it, just wanted to check you had the details.",
        "Hope the week's treating you well. Just a quick one about Sunday.",
      ],
    },
    {
      id: "work-messages",
      label: "Work emails & chat",
      tag: "Crisp without sounding grumpy",
      tone: "Professional",
      phrases: [
        "Thanks for pulling this together. Could we tweak line three before we send?",
        "Quick one while I'm between meetings: happy with option B, let's roll with it.",
        "Appreciate the heads-up! Leave it with me and I'll sort it tomorrow.",
        "Good spot. Mind updating the date on page two so it matches?",
        "Totally understand the delay. Thanks for letting me know early.",
        "Thanks for the update. I'll have a look this arvo and come back to you by five.",
        "Great work on this. Could you add the total at the bottom before it goes out?",
      ],
    },
    {
      id: "direct-human",
      label: "Direct asks with a human edge",
      tag: "Clear timing without barking",
      tone: "Direct",
      phrases: [
        "Hey, could you flick over those numbers by three today so I can finish before pickup? Thanks!",
        "Need a quick yes or no on Saturday by five if that's okay.",
        "Can we hold off sending that till tomorrow morning? Thanks for waiting.",
        "Quick favour: mind grabbing milk on the way home? Appreciate it.",
        "Could I get the final numbers by Thursday, please? Thanks for sorting it.",
        "Can you confirm the time by tonight? I'll book the table once I hear.",
      ],
    },
    {
      id: "repair-blunt",
      label: "Softening a blunt text you already sent",
      tag: "Fast tone rescue",
      tone: "Repair",
      phrases: [
        "Sorry, that last text sounded super abrupt! Just rushing out the door, all good my end.",
        "Reading that back, it sounded grumpier than I meant. Thanks for sending it over.",
        "Just clarifying tone, not annoyed at all, just typing with one hand!",
        "Quick call instead? Easier than going back and forth over text.",
        "Ignore the tone of my last message, I was typing on the run. Thanks for your help.",
        "That came across shorter than I meant. I really do appreciate you sorting it.",
      ],
    },
    {
      id: "high-stakes",
      label: "Delicate or loaded topics by text",
      tag: "Naming care when tone matters",
      tone: "High-stakes",
      phrases: [
        "Texting feels a bit flat for this, so just saying up front I'm not upset, just want to sort timing.",
        "I want to be clear and kind here: I can't make Saturday, though I'd love to catch up Tuesday.",
        "Happy to jump on a two-minute call if that's easier than reading tone over text.",
        "Appreciate your patience on this while I double-check the numbers.",
        "Just so it doesn't read the wrong way, I'm happy with the work and only want to adjust one thing.",
        "This is easier to explain out loud, so can I ring you for a couple of minutes this arvo?",
      ],
    },
    {
      id: "group-chats",
      label: "Group chats & family threads",
      tag: "Keeping a busy thread friendly",
      tone: "Quick",
      phrases: [
        "Thanks all, that's sorted. I'll pop the final plan in here tonight.",
        "Late reply from me, sorry! Saturday works for us.",
        "Quick one for the group, no rush: could everyone let me know if they're bringing anyone?",
        "Love that idea, Mum. Can you let us know what to bring?",
        "Thanks for waiting on me, team. I'm in for the 6pm one.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You're about to send 'K.', 'Noted.', 'Fine.', or 'Send it.'",
      action: "Add three words of appreciation or warmth.",
      phrase: "Got it, thanks for sorting that quickly.",
    },
    {
      condition: "You're genuinely rushing and can't write a long reply",
      action: "Name the rush briefly so they don't read brevity as anger.",
      phrase:
        "Sorry for the short reply, flat out today, will read properly tonight!",
    },
    {
      condition: "You're asking a small favour by text",
      action: "Keep the ask plain and add one warm cue plus real timing.",
      phrase:
        "Quick favour: mind grabbing milk on the way home? Appreciate it.",
    },
    {
      condition: "The topic is loaded and could easily be misread",
      action: "Name your tone explicitly or move to a quick call.",
      phrase:
        "Happy to jump on a two-minute call if that's easier than reading tone over text.",
    },
    {
      condition: "You're replying in a group chat with a lot of people reading",
      action: "Add one friendly word and keep the content short and clear.",
      phrase:
        "Thanks all, that's sorted. I'll pop the final plan in here tonight.",
    },
    {
      condition: "You're sending feedback on someone's work by message",
      action:
        "Open with one genuine positive, then make the single change request.",
      phrase:
        "Great work on this. Could you add the total at the bottom before it goes out?",
    },
  ],
  ladder: [
    {
      weak: '"K."',
      better: '"Okay, got it."',
      best: '"Got it, thanks for letting me know!"',
    },
    {
      weak: '"Send the invoice."',
      better: '"Could you send the invoice today?"',
      best: '"Hey Sam, could you flick the invoice over when you get a sec today? Thanks!"',
    },
    {
      weak: '"Can\'t do Saturday. Busy."',
      better: '"Sorry, I can\'t do Saturday."',
      best: '"Can\'t make Saturday unfortunately, flat out with family stuff. Hope you guys have a great night!"',
    },
    {
      weak: '"Not coming."',
      better: '"Sorry, I can\'t make it."',
      best: '"Sorry, I can\'t make it this time, but have a ripper night. Catch you at the next one?"',
    },
  ],
  scenarios: [
    {
      situation: "Replying to a partner or friend while flat out",
      move: "Name that you're rushing so your brevity doesn't read as cold.",
      phrase:
        "Sorry for the short reply, flat out today, will read properly tonight!",
    },
    {
      situation: "Quick work or club message asking for an edit",
      move: "Lead with one word of thanks before the tweak.",
      phrase:
        "Thanks for pulling this together. Could we tweak line three before we send?",
    },
    {
      situation: "Checking in on casual plans",
      move: "Signal low urgency upfront so they don't brace for bad news.",
      phrase: "Quick check-in, nothing urgent: still good for coffee at ten?",
    },
    {
      situation: "Fixing an accidentally clipped message",
      move: "Call out the abruptness lightly right away.",
      phrase:
        "Sorry, that last text sounded super abrupt! Just rushing out the door, all good my end.",
    },
    {
      situation: "Asking for an easy favour by text",
      move: "Keep it light, specific, and thankful.",
      phrase:
        "Quick favour: mind grabbing milk on the way home? Appreciate it.",
    },
    {
      situation: "A busy family group chat with plans flying around",
      move: "Keep your reply short but add a warm thank-you or plain friendly word.",
      phrase:
        "Thanks all, that's sorted. I'll pop the final plan in here tonight.",
    },
  ],
  calibration: {
    working: [
      "Replies come back relaxed and warm rather than defensive or hesitant.",
      "Nobody asks 'Are you mad at me?' after a busy afternoon.",
      "Your messages stay short and scannable while still feeling like you.",
      "Small tweaks get fixed quickly without bruised feelings.",
      "The other person replies with a friendly emoji or a quick thanks of their own.",
      "You notice fewer follow-up questions asking what you meant.",
    ],
    adjust: [
      "Every sentence ends with '!!' or 'haha': dial back to one simple thanks or warm opener.",
      "You said 'no rush' when you actually needed it today: drop the fake chill and give the real time warmly.",
      "They still sound guarded or misread you: stop texting and offer a two-minute voice call.",
      "You're apologising excessively for normal short messages: use 'Thanks for waiting' instead of 'So sorry.'",
      "They go quiet after your message: send a short, light follow-up (TC159) rather than a longer explanation.",
      "Your warm cue starts to sound the same every time: vary it with a specific thanks (TC018).",
      'You keep adding "sorry" to everything: drop it and thank them instead.',
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot your coldest habits",
      task: "Scroll back through ten messages you sent this week and flag any one-word replies or bare commands ('Send it', 'Fine', 'Noted').",
    },
    {
      day: "Day 2",
      title: "Three-word upgrade",
      task: "Swap every 'Okay' or 'Noted' today for a warm three-to-five word upgrade ('Got it, thanks heaps!').",
    },
    {
      day: "Day 3",
      title: "Name the rush",
      task: "When replying between errands or meetings today, add 'between things' or 'rushing out the door' once so brevity makes sense.",
    },
    {
      day: "Day 4",
      title: "Tone check before send",
      task: "Before hitting send on three messages, read each one out loud in a flat monotone. Add one human cue if it sounds grumpy.",
    },
    {
      day: "Day 5",
      title: "Flag low urgency",
      task: "On one casual check-in today, add '(nothing urgent)' or 'no rush today' so the ping doesn't spike anyone's heart rate.",
    },
    {
      day: "Day 6",
      title: "Rescue one clipped text",
      task: "Practise sending a quick warm follow-up if a reply left your phone too fast and read blunt.",
    },
    {
      day: "Day 7",
      title: "Switch to voice when needed",
      task: "Notice one text thread getting stiff and offer a two-minute call instead of another paragraph.",
    },
  ],
  checklist: [
    "If someone read this tired on their phone, would it sound friendly or annoyed?",
    "Did I add one natural human cue (thanks, greeting, or 'nothing urgent')?",
    "Did I avoid faking 'no rush' when there actually is a real deadline?",
    "Did I keep it concise instead of stuffing in fake exclamation-mark theatre?",
    "If the topic is loaded, would a two-minute phone call be kinder than text?",
    "Did I read it once more as the other person, on a phone, a bit tired?",
  ],
  example: {
    without: [
      "A: Hey, finished the flyer! Attached here, let me know if it looks okay.",
      "B: Change the font on line 2 and resend.",
      "A: Okay... sorry.",
    ],
    with: [
      "A: Hey, finished the flyer! Attached here, let me know if it looks okay.",
      "B: Looks great, thanks for knocking it out so fast! Mind bumping the font size on line two, then we're ready to print.",
      "A: Easy, sending the update in two minutes!",
    ],
    note: "Same four-second edit, completely different energy. One genuine 'thanks' turns an order into teamwork.",
  },
  influencePayoff: {
    feeling: '"Short and clear, and they clearly aren\'t annoyed with me."',
    principle:
      "Text strips out vocal warmth and facial cues, triggering a measurable negativity bias on neutral wording. One brief human cue closes that gap in seconds.",
    gains: [
      "Far less accidental friction in texts and work chats",
      "Faster, friendlier replies to short requests",
      "Confidence to keep messages brief without feeling rude",
      "Quick repair when you genuinely had to type fast",
    ],
    whyMostFail: [
      "They assume 'neutral' reads as neutral, when studies show readers skew negative.",
      "They overcorrect with five exclamation marks and nervous 'justs'.",
      "They write 'no rush' when they actually need an answer by noon.",
      "They try to resolve emotional tension by text instead of calling.",
    ],
  },
  fieldTip: {
    headline: "Neutral text reads cold. Add three words of warmth.",
    body: "Because text deletes your smile and voice, flat efficiency often lands like quiet irritation. You don't need a speech; just add a quick 'Thanks!', 'Nothing urgent', or 'Between meetings' so people read your words in your real voice.",
    example: '"Got it, thanks for sorting that quickly."',
    dont: '"Noted. Send the updated version."',
    do: '"Thanks for pulling this together. Could you send the updated version by three?"',
  },
  method: [
    {
      step: "1",
      title: "Read it in a flat voice",
      body: "Before sending, read your text without any smile in your head. If it sounds clipped, it will read clipped.",
    },
    {
      step: "2",
      title: "Pick one tiny human cue",
      body: "Add a first name, a genuine thanks, 'nothing urgent', or 'rushing out the door' in under five words.",
      examples: [
        {
          label: "Cue",
          text: '"Quick check-in, nothing urgent: still good for coffee at ten?"',
        },
      ],
    },
    {
      step: "3",
      title: "Keep the actual ask clean",
      body: "Don't bury the ask under paragraphs of pleasantries; keep the warmth tight and the request clear.",
    },
    {
      step: "4",
      title: "Know when to switch to voice",
      body: "If a thread starts feeling tense or taking four clarifications, pick up the phone or send a voice note.",
    },
    {
      step: "5",
      title: "Check how it landed",
      body: "Watch the reply. If they answer in the same warm register, you got it right. If they sound stiff, try a voice note or a short call next time.",
    },
  ],
  liveThreadClues: [
    "You typed a one-word reply like 'Fine', 'Noted', or 'K'",
    "Someone replies 'All good, sorry!' when you weren't upset at all",
    "You're texting while walking or stressed and cutting every extra word",
    "You're asking for a tweak right after someone sent work they tried hard on",
    "A quick text thread suddenly feels oddly stiff",
    "The other person usually sends long messages and you've been replying with single words",
  ],
  depthDial: [
    {
      depth: "Three-word stamp",
      useWhen: "acknowledging an everyday update or favour",
      phrase: "Got it, thanks for sorting that quickly.",
    },
    {
      depth: "Warm ask",
      useWhen: "making a quick request without sounding bossy",
      phrase:
        "Hey Sam, totally fine either way, could you send the invoice when you get a sec?",
    },
    {
      depth: "Busy repair",
      useWhen: "you have to reply briefly on a chaotic day",
      phrase:
        "Sorry for the short reply, flat out today, will read properly tonight!",
    },
    {
      depth: "Group-chat sparkle",
      useWhen: "you're answering a thread with lots of people watching",
      phrase:
        "Thanks all, that's sorted. I'll pop the final plan in here tonight.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Sending bare commands",
      soundsLike: '"Send the file."',
      better: '"Mind flicking the file over when you get a sec? Thanks!"',
    },
    {
      mistake: "Fake 'no rush' on urgent tasks",
      soundsLike:
        '"Whenever you get a chance!" (while secretly needing it at 2 pm)',
      better:
        '"Could you flick it over before two today so I can print? Thanks!"',
    },
    {
      mistake: "Exclamation-mark overload",
      soundsLike: '"Hey!! So sorry to bother you!! Just checking in!!"',
      better: '"Hey Sam, quick check on Saturday: still good for ten?"',
    },
    {
      mistake: "Trying to fix a hurt feeling over pure text",
      soundsLike: "Typing four stiff paragraphs defending your tone.",
      better:
        '"Sorry, that sounded abrupt. Easier to chat for two mins if you\'re free?"',
    },
    {
      mistake: "Sounding warm only when you want something",
      soundsLike:
        "Friendly chat for the first line, then a blunt demand at the end.",
      better:
        '"Thanks for sorting that. Could you send the final copy by Thursday?"',
    },
    {
      mistake: "Replying with a single thumbs up to a long message",
      soundsLike:
        "A thumbs-up emoji after someone has written three careful paragraphs.",
      better:
        '"Thanks for explaining all that. Makes sense, and I\'ll get back to you tomorrow."',
    },
    {
      mistake: "Copying your own friendly line every time",
      soundsLike: '"Hope you\'re well!" at the start of every single message.',
      better: '"Thanks for the quick reply on Tuesday. Here\'s the next bit."',
    },
  ],
  recoveryPhrases: [
    "Sorry, that last text sounded super abrupt! Just rushing out the door, all good my end.",
    "Reading that back, it sounded grumpier than I meant. Thanks for sending it over.",
    "Just clarifying tone, not annoyed at all, just typing with one hand!",
    "Quick call instead? Easier than going back and forth over text.",
    "Texting feels flat for this, so just saying up front I'm really grateful you flagged it.",
    "Ignore the tone of my last message, I was typing on the run. Thanks for your help.",
    "That came across shorter than I meant. I really do appreciate you sorting it.",
  ],
  bestRecoveryLine:
    "Sorry, that last text sounded super abrupt! Just rushing out the door, all good my end.",
  chains: [
    {
      label: "One-screen clarity + warm cue",
      sequence: "TC088 One-screen message, then TC152 Warm digital tone",
      example: [
        '"Hey Sam, thanks for chasing the builder!"',
        '"Quick call needed by three: A keeps the deck, B trims $4k. Reply A or B."',
      ],
    },
    {
      label: "Warm digital tone + positive no",
      sequence: "TC152 Warm digital tone, then TC102 Positive no",
      example: [
        '"Thanks for thinking of me for Saturday!"',
        "\"I'm keeping this weekend clear for family, so I'll pass. Coffee next Tuesday?\"",
      ],
    },
    {
      label: "Warm digital tone + early reset",
      sequence: "TC152 Warm digital tone, then TC153 Early expectation reset",
      example: [
        '"Appreciate your patience on this!"',
        '"Flagging early: the part\'s delayed till Thursday, happy to refund or hold till then."',
      ],
    },
    {
      label: "Warm tone, then specific thanks",
      sequence: "TC152 Warm digital tone, then TC018 Specific appreciation",
      example: [
        '"Thanks for sorting that quickly."',
        '"The way you pulled the dates into one list saved me a whole job."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC088",
      reason:
        "One-screen message organises length and reply paths. Warm digital tone keeps that concision sounding friendly and human.",
    },
    {
      id: "TC066",
      reason:
        "BIFF contains hostile or baiting threads firmly. Warm digital tone is for ordinary, friendly chats where you just want to avoid accidental chill.",
    },
    {
      id: "TC018",
      reason:
        "Specific appreciation turns a generic 'Thanks' into one warm concrete line people remember.",
    },
    {
      id: "TC153",
      reason:
        "Early expectation reset often travels by text or email; pairing it with warm tone softens disappointment right away.",
    },
    {
      id: "TC159",
      reason:
        "The effortless next-day follow-up uses warm digital tone to keep a new social connection light and easy.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane gives a message a clear next step, and warm tone keeps that step friendly.",
    },
  ],
};
