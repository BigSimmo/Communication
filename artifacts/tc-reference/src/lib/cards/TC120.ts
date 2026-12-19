import type { CardData } from "../card-types";

export const TC120: CardData = {
  id: "TC120",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC120/TC120_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC120/TC120_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC120/TC120_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC120/TC120_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC120/TC120_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Setti et al. (2015), F-Formation Detection in conversational groups (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0123783",
    },
    {
      label:
        "Mehrabian (1968), Attitude inference from posture, orientation, and distance (J Consult Clin Psychol)",
      url: "https://doi.org/10.1037/h0025906",
    },
  ],
  whyItWorks:
    "Conversational groups naturally form an enclosed 'O-space' shaped by where people point their torsos and feet (Adam Kendon's F-formation framework; Setti et al., 2015). Standing squarely chest-to-chest in a closed ring unintentionally forms a physical wall that stops newcomers from joining, whereas stepping back half a pace and angling your feet and shoulders outward by thirty to forty-five degrees creates an immediate welcome wedge (Mehrabian, 1968). Use this in social rooms, BBQs, networking events, and team huddles—while keeping confidential one-on-one chats private when privacy actually matters.",
  whatItIsNot: [
    "It is not abandoning your current speaker mid-sentence to chase someone else.",
    "It is not physically grabbing a passer-by by the sleeve to yank them into your circle.",
    "It is not popping open a confidential one-on-one workplace or personal conversation.",
    "It is not turning your back on the person already speaking to you.",
    "It is not widening the circle so far that nobody can hear the story being told.",
  ],
  overview: {
    coreFormula: [
      "Stand at a relaxed 45-degree angle in open rooms + step back half a pace and angle one foot outward when someone hovers + meet eyes warmly and offer a 1-line topic bridge.",
      'Casual invite: "Come jump in, we\'ve got room."',
      'Topic bridge: "Hey Alex, come on in, we were just talking about weekend spots."',
      'Repair: "Sorry, we\'d completely boxed the walkway off there. Come on through."',
    ],
    minimumViableMove:
      "Angle your shoulders and feet outward by a step so a newcomer can join the circle cleanly.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Opening a private, sensitive conversation to random bystanders, or cutting off your current speaker just to wave someone over.",
    bestFor: [
      "Standing with one colleague at Friday drinks so a newer teammate feels invited in.",
      "Making space at a backyard BBQ, wedding drinks, or community event.",
      "Noticing someone hovering two metres away holding a drink and opening a wedge cleanly.",
      "Standing huddles near an office kitchen or hallway.",
      "Hosting mates at your place so nobody ends up stuck on the edge of the kitchen.",
      "Chatting with another parent at the school gate or the footy sideline.",
    ],
  },
  notFor: [
    "Confidential performance, HR, medical, or personal chats where privacy is essential.",
    "When your current partner is upset and clearly needs one-on-one focus.",
    "Narrow doorways or busy footpaths where widening the circle blocks traffic.",
    "A tense disagreement between two people, where an audience would only make it harder.",
    "When someone has just pulled you aside and asked for a quiet word.",
    "Cramped spots like a lift, a servo queue or a packed tram aisle where there is no room to step back.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Effortless space-makers",
      tone: "Quick",
      phrases: [
        "Come jump in, we've got room.",
        "Hey, join us.",
        "Pull up a spot.",
        "Jump on in.",
        "Plenty of room here.",
        "Come grab a corner.",
        "Room for one more here.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Welcoming with instant context",
      tone: "Warm",
      phrases: [
        "Hey Alex, come on in, we were just talking about weekend spots.",
        "Don't hover out there, come grab a seat.",
        "Hey, good timing, have you met Priya?",
        "Come join us, we were just debating the best coffee near the office.",
        "There's a spare spot right here, how's your night going?",
        "Good to see you, pull up a chair.",
        "Come and say g'day, we've saved you a spot.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Team huddles and work mixers",
      tone: "Professional",
      phrases: [
        "Come grab a spot, we were just running through Friday's plan.",
        "Jump in, we're just comparing notes on the roster.",
        "Make a bit of room there for Sam.",
        "Come join us, we were just talking about next month's conference.",
        "Good timing, we wanted a fresh view on the booking system.",
        "Pull in for a sec, we're just wrapping up this update.",
        "Come in closer, we're just sorting out who covers Thursday.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Removing hesitation plainly",
      tone: "Direct",
      phrases: [
        "Come on in, we're not in the middle of anything secret.",
        "Grab that spare chair.",
        "Step on in, we've plenty of space.",
        "Come over here out of the walkway.",
        "Join us for a minute before heading off.",
        "You're welcome to join, we're only talking about the weekend.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Notice you accidentally closed people out",
      tone: "Repair",
      phrases: [
        "Sorry, we'd completely boxed the walkway off there. Come on through.",
        "Didn't mean to freeze you out, we were facing the wrong way.",
        "Our bad, total closed circle there, come join us.",
        "Sorry, didn't see you standing behind us, jump right in.",
        "Let's shuffle back a step so everyone can fit.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Hosting VIPs, new hires, or nervous guests",
      tone: "High-stakes",
      phrases: [
        "So glad you made it, come meet everyone here.",
        "Jump right in, I was just telling them about your Melbourne project.",
        "Let's open the circle out so everyone can hear each other.",
        "Come join this side, you know half the crew here already.",
        "Make sure Jordan gets a spot in the circle too.",
      ],
    },
    {
      id: "seated-table",
      label: "Seated / BBQ",
      tag: "Shifting chairs or benches",
      tone: "Warm",
      phrases: [
        "Slide down a touch, let's fit another chair in.",
        "Grab that milk crate or spare stool and pull up.",
        "We can easily squeeze one more around this end.",
        "Come sit on the shady side with us.",
        "Here, pull my chair around a bit so you're in the mix.",
        "Shuffle along, mate, let's get you a seat in the shade.",
      ],
    },
    {
      id: "school-sideline",
      label: "Sideline / school gate",
      tag: "Chats with parents, neighbours and club regulars",
      tone: "Warm",
      phrases: [
        "Come over and stand with us, we're out of the wind here.",
        "Hey, you're Maddie's mum, aren't you? Come and join us.",
        "We were just saying the canteen roster needs a refresh, what do you reckon?",
        "Step in a bit, there's room on this side of the fence.",
        "Good to see you, we've been chatting about the end-of-year BBQ.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You are standing chest-to-chest with one person at a social event",
      action:
        "Keep your feet angled outward at 45 degrees so a natural open V invites a third person.",
      phrase: "Come jump in, we've got room.",
    },
    {
      condition:
        "Someone hovers near the edge holding a drink looking for an opening",
      action:
        "Step half a pace back, angle your shoulder toward them, catch their eye, and hand them the topic.",
      phrase:
        "Hey, join us, we were just debating the best coffee near the office.",
    },
    {
      condition:
        "Your current partner is mid-sentence when a newcomer walks up",
      action:
        "Open your stance quietly without cutting off the speaker, smile briefly, and bridge once the sentence ends.",
      phrase: "Come grab a spot, we're just wrapping up this point.",
    },
    {
      condition: "A conversation actually needs privacy",
      action:
        "Keep your backs toward the busy corner or step into a quiet booth intentionally.",
      phrase: "Let's grab two minutes in the quiet room for this one.",
    },
    {
      condition:
        "Someone walks up behind you while you are facing a colleague in the office kitchen",
      action:
        "Turn your front foot toward them, open your shoulder a little, and include them with a nod and a short topic.",
      phrase:
        "Hey, come in, we were just talking about the new coffee machine.",
    },
    {
      condition:
        "The circle has grown to six or seven people and the back half can't hear",
      action:
        "Let it split naturally into two smaller groups, angling each one so it still has an opening.",
      phrase: "Let's make two groups so everyone can actually hear each other.",
    },
  ],
  ladder: [
    {
      weak: "Two colleagues stand chest-to-chest while a newcomer hovers silently two metres away and leaves.",
      better:
        "Glances over briefly without stepping back to make physical space.",
      best: '"Come join us, we were just debating the best coffee near the office."',
    },
    {
      weak: "Turns entire back on current speaker to yell across the room at a friend.",
      better:
        "Waves newcomer over, leaving them standing awkwardly behind someone's shoulder.",
      best: '"Hey, good timing, have you met Priya?"',
    },
    {
      weak: "Forms a tight ring blocking the kitchen doorway.",
      better: "Steps half an inch aside without changing angle.",
      best: '"Sorry, we\'d completely boxed the walkway off there. Come on through."',
    },
    {
      weak: "Keeps talking with shoulders squared while a neighbour waits at the edge of the circle.",
      better:
        'Says "Oh, hi" but doesn\'t move, so the neighbour stays on the outside.',
      best: '"Come on in, we were just talking about the street party. Do you reckon the council will close the road?"',
    },
  ],
  scenarios: [
    {
      situation: "Friday drinks when a new team member hovers nearby",
      move: "Take half a step back, turn your outer foot 45 degrees toward them, smile, and hand them a one-line topic.",
      phrase:
        "Come join us, we were just debating the best coffee near the office.",
    },
    {
      situation: "Chatting 1-on-1 in an open networking room",
      move: "Stand side-by-side at a gentle V-angle rather than squaring off chest-to-chest like boxers.",
      phrase: "Come jump in, we've got room.",
    },
    {
      situation: "Someone stands just outside a crowded circle of four",
      move: "Notice them, step back half a pace to widen the ring, and call them in warmly.",
      phrase: "Don't hover out there, come grab a seat.",
    },
    {
      situation: "Notice you've accidentally blocked a doorway or hallway",
      move: "Shuffle the group back two steps toward the wall and wave people through.",
      phrase:
        "Sorry, we'd completely boxed the walkway off there. Come on through.",
    },
    {
      situation: "Adding a newcomer smoothly without breaking the story",
      move: "Open the stance during the story, then introduce them with one shared thread at the pause.",
      phrase: "Hey, good timing, have you met Priya?",
    },
    {
      situation:
        "Standing with another parent at the footy sideline when a new family arrives",
      move: "Step back half a pace, angle your feet toward the newcomers, and bring them in with a shared thread.",
      phrase: "Come and stand with us, we're out of the wind here.",
    },
  ],
  calibration: {
    working: [
      "Newcomers step straight into the gap without awkwardly hovering or apologising.",
      "New hires or shy guests stay engaged instead of drifting to the bar alone.",
      "Circles around you stay loose and easy for people to join and leave.",
      "The person who was hovering ends up speaking within a minute or two.",
      "The group's shape changes without anyone announcing it, and people drift in and out easily.",
      "Your current speaker keeps their rhythm and doesn't seem to notice the shift.",
    ],
    adjust: [
      "They still hesitate outside the ring: step back a full half-step and catch their eye warmly.",
      "Your current partner felt cut off: finish listening to their sentence first while opening your outer shoulder quietly.",
      "The topic suddenly turns sensitive or private: move smoothly to a quieter two-person spot.",
      "Nobody has joined after a minute: check that your feet and shoulders really are angled outward, not just your head.",
      "The newcomer joins but sits silent: hand them one easy question about the topic (TC150).",
      "The circle keeps drifting into the walkway: shift the whole group one step toward the wall.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot closed vs open circles",
      task: "Notice the foot angles in standing groups at work or cafés today—see how closed toes physically block entry.",
    },
    {
      day: "Day 2",
      title: "Stand at 45 degrees",
      task: "In one casual hallway or kitchen chat today, angle your shoulders slightly outward instead of standing chest-to-chest.",
    },
    {
      day: "Day 3",
      title: "Widen for a hoverer",
      task: "Watch for one person standing near the edge of a group today; step back half a pace and invite them in.",
    },
    {
      day: "Day 4",
      title: "Add the one-line topic bridge",
      task: "When inviting someone into a group, always give a 5-word clue of what you're talking about so they don't feel lost.",
    },
    {
      day: "Day 5",
      title: "Check doorways and walkways",
      task: "Catch yourself once if a chat drifts into blocking a path, and shift the group cleanly aside.",
    },
    {
      day: "Day 6",
      title: "Pair with a name intro",
      task: "Open your stance for a newcomer and pair it with a warm introduction (TC154).",
    },
    {
      day: "Day 7",
      title: "Social ease check",
      task: "Note how little effort it takes to prevent someone feeling left out just by angling one foot outward.",
    },
  ],
  checklist: [
    "Did I stand at an inviting 45-degree angle in open social settings rather than a closed wall?",
    "Did I step back half a pace when someone approached the circle?",
    "Did I give a brief one-line context so the newcomer could join the topic easily?",
    "Did I stay attentive to my current speaker rather than abandoning them mid-sentence?",
    "Did I check that the circle still had a visible gap, not just a friendly face?",
    "Did I avoid pulling anyone into a conversation that needed to stay between two people?",
  ],
  example: {
    without: [
      "(You and a colleague stand chest-to-chest at Friday drinks. A newer team member hovers two metres away for 20 seconds, feels awkward, and walks to the bar alone.)",
      "Why it's weak: closed foot angles signal 'do not disturb' even when neither of you meant to exclude anyone.",
    ],
    with: [
      "(You catch sight of them, step back half a pace so your feet angle outward, meet their eye and smile.)",
      'You: "Hey, jump in, we were just debating the best coffee near the office."',
      'New teammate: "Oh nice, thank you! Definitely the place on King Street."',
      "Why this works: physical space plus a five-word topic bridge removes every ounce of awkwardness from joining.",
    ],
    note: "Most social awkwardness at drinks isn't shyness—it's closed shoe toes.",
  },
  influencePayoff: {
    feeling: '"They made room for me straight away like I actually belonged."',
    principle:
      "Opening your torso and foot geometry physically lowers the social barrier to entry and turns stiff huddles into welcoming groups.",
    gains: [
      "Stops newer or quieter people drifting away on the fringes of events.",
      "Makes you a natural social connector without needing loud hosting energy.",
      "Keeps hallways and walkways clear without awkward shuffling.",
    ],
    whyMostFail: [
      "They stand facing chest-to-chest on autopilot in crowded rooms.",
      "They wave someone over verbally without stepping back to create actual standing space.",
      "They say 'Hey!' without giving any clue what the group is talking about.",
    ],
  },
  fieldTip: {
    headline: "Angle one foot out, step back half a pace.",
    body: "Closed shoes form a wall. Standing at a 45-degree angle in open rooms and stepping back half a pace when someone hovers instantly invites them in—just add one quick line on what you're talking about.",
    example:
      '"Hey, jump in, we were just debating the best coffee near the office."',
    dont: "Don't pop open confidential 1-on-1 conversations or cut off your current speaker.",
    do: "Open your outer foot and shoulder cleanly, then hand them a one-line topic bridge.",
  },
  method: [
    {
      step: "1",
      title: "Default to an open V-angle",
      body: "In casual social rooms or team huddles, angle shoulders and feet outward around 45 degrees rather than chest-to-chest.",
    },
    {
      step: "2",
      title: "Step back half a pace on approach",
      body: "When someone nears the circle, quietly widen your foot to open a clean slice of floor.",
    },
    {
      step: "3",
      title: "Meet eyes and hand them the thread",
      body: "Smile warmly at a natural pause and share one short sentence about the topic.",
      examples: [
        {
          label: "Topic bridge",
          text: '"Come grab a spot, we were just running through Friday\'s plan."',
        },
      ],
    },
    {
      step: "4",
      title: "Check it landed",
      body: "After the invite, glance at where the newcomer is standing. If they are still on the edge, shuffle one more step and offer them the next turn to speak.",
      examples: [
        {
          label: "Follow-up",
          text: '"What do you reckon, Alex? You\'ve been to that place before."',
        },
      ],
    },
    {
      step: "5",
      title: "Let them choose their depth",
      body: "Some people only want to stand and listen for a few minutes. Keep the gap open and let them join in at their own pace.",
      examples: [
        {
          label: "No pressure",
          text: '"Stay as long as you like, we\'re only chatting."',
        },
      ],
    },
  ],
  liveThreadClues: [
    "You and one other person are standing face-to-face in a crowded room.",
    "Someone is hovering near your group holding a drink looking for a way in.",
    "You are standing shoulder-to-shoulder at a BBQ or after-work drinks.",
    "A new team member is lingering on the edge of a huddle.",
    "Someone keeps glancing at your group while pretending to check their phone.",
    "A guest has been standing alone near the snacks for a few minutes.",
  ],
  depthDial: [
    {
      depth: "Passive open",
      useWhen: "Chatting 1-on-1 in an open social room",
      phrase: '"Come jump in, we\'ve got room."',
    },
    {
      depth: "Active widen",
      useWhen: "Someone walks up or hovers nearby",
      phrase: '"Don\'t hover out there, come grab a seat."',
    },
    {
      depth: "Warm bridge",
      useWhen: "Bringing a newcomer straight into the conversation",
      phrase:
        '"Hey Alex, come on in, we were just talking about weekend spots."',
    },
    {
      depth: "Full welcome",
      useWhen:
        "A new person arrives at a casual event and clearly knows nobody",
      phrase: '"So glad you made it, come and meet everyone here."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Inviting with zero physical space",
      soundsLike:
        "Saying 'Join us!' while keeping a tight closed shoulder wall.",
      better:
        "Step back half a pace first so there is an actual spot to stand.",
    },
    {
      mistake: "No topic clue",
      soundsLike:
        "Pulling someone in silently so they stand confused for three minutes.",
      better:
        "Give a five-word recap of what the group was just talking about.",
    },
    {
      mistake: "Opening a private chat",
      soundsLike:
        "Waving someone into a delicate personal or performance talk.",
      better: "Take private chats to a quiet corner or room.",
    },
    {
      mistake: "Opening only your head",
      soundsLike:
        'Smiling and saying "Hi!" while your feet and shoulders still face your partner.',
      better:
        "Turn your front foot outward as well, so your whole body says there is room.",
    },
    {
      mistake: "Interrupting the story to make room",
      soundsLike:
        "Stopping your friend mid-sentence to wave someone over loudly.",
      better:
        "Open your stance quietly, then invite the newcomer when there is a natural gap.",
    },
    {
      mistake: "Making the newcomer perform",
      soundsLike: '"Everyone, this is Jo, Jo, tell us about yourself!"',
      better:
        "Give them a simple thread to pick up, like what the group was just talking about.",
    },
    {
      mistake: "Closing back up straight away",
      soundsLike:
        "Drifting back to chest-to-chest the moment the newcomer has joined.",
      better:
        "Keep the V-angle for the whole chat so the next person can step in too.",
    },
  ],
  recoveryPhrases: [
    "Sorry, we'd completely boxed the walkway off there. Come on through.",
    "Didn't mean to freeze you out, we were facing the wrong way.",
    "Our bad, total closed circle there, come join us.",
    "Sorry, didn't see you standing behind us, jump right in.",
    "Let's shuffle back a step so everyone can fit.",
    "Oops, we've built a wall here, come on in.",
    "Sorry, we got deep in the chat, there's plenty of room.",
  ],
  bestRecoveryLine:
    "Didn't mean to freeze you out, we were facing the wrong way.",
  chains: [
    {
      label: "Welcoming a newcomer",
      sequence: "Open group stance, delayed smile, then warm introductions",
      example: [
        '"Hey, good timing, have you met Priya?"',
        '"We were just comparing notes on weekend camping spots."',
      ],
    },
    {
      label: "Hosting a huddle",
      sequence: "Open group stance, then bringing quiet voices in",
      example: [
        '"Come grab a spot, we\'re just comparing notes on the roster."',
        "\"Sam, how's Tuesday looking from your side, no stress if you haven't checked yet?\"",
      ],
    },
    {
      label: "Easing a shy guest in",
      sequence:
        "Open group stance, warm eye contact, then bringing quiet voices in",
      example: [
        '"Come on over, there\'s a spot right here."',
        "\"We were just swapping holiday plans. Where's the best place you've been?\"",
      ],
    },
    {
      label: "Opening a work mixer",
      sequence:
        "Arrival presence, open group stance, then lively everyday openers",
      example: [
        '"Jump in, we\'re just trading weekend plans."',
        '"Did you get out anywhere nice over the break?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC111",
      reason:
        "TC111 Arrival presence helps you enter a room smoothly; TC120 opens your group up so others can enter yours just as easily.",
    },
    {
      id: "TC154",
      reason:
        "TC154 Warm introductions pairs naturally with TC120 as soon as a newcomer steps into the circle.",
    },
    {
      id: "TC150",
      reason:
        "TC150 Bringing quiet voices in draws out someone who stayed shy even after entering the circle.",
    },
    {
      id: "TC113",
      reason:
        "TC113 The delayed smile greets an approaching guest warmly as you step back half a pace.",
    },
    {
      id: "TC112",
      reason:
        "TC112 Warm eye contact tells the hoverer you have seen them, which makes the open stance feel like a real invitation.",
    },
    {
      id: "TC158",
      reason:
        "TC158 Lively everyday openers gives you an easy first line once the newcomer has stepped into the circle.",
    },
  ],
};
