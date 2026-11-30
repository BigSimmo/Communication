// Starter playbooks: short, ordered sequences of existing technique cards for
// everyday, workplace and hospital conversations. They are communication
// practice prompts only. Local policy and clinical procedures still apply.

export interface PlaybookTemplate {
  id: string;
  name: string;
  description: string;
  context: "Clinical" | "Workplace" | "Everyday";
  /** Everyday communication and charisma playbooks are the main list. Medical
      and clinical ones are kept, but shown in their own separate section. */
  section: "everyday" | "medical";
  cardIds: string[];
  /** Where the named framework in the description comes from. Every claim in
      a template description should be traceable to one of these. */
  sources?: { label: string; url: string }[];
}

export const PLAYBOOK_TEMPLATES: PlaybookTemplate[] = [
  {
    id: "clinical-handover-isbar",
    name: "Clinical handover",
    description:
      "Lead with the bottom line in a calm, even voice, then walk through your local structure (iSoBAR in WA Health: identify, situation, observations, background, agree a plan, read-back). Make one clean request and ask them to read it back.",
    context: "Clinical",
    section: "medical",
    cardIds: ["TC044", "TC048", "TC013", "TC011"],
    sources: [
      {
        label: "WA Health: Clinical handover (iSoBAR)",
        url: "https://www.health.wa.gov.au/Articles/A_E/Clinical-handover",
      },
    ],
  },
  {
    id: "breaking-bad-news-spikes",
    name: "Breaking bad news",
    description:
      "Give them your full attention and ask what they already understand. Ask how much detail they want, share the news in small plain pieces, then name the emotion and let silence work before you summarise next steps (the SPIKES shape).",
    context: "Clinical",
    section: "medical",
    cardIds: ["TC012", "TC045", "TC029", "TC080", "TC011"],
    sources: [
      {
        label: "Baile et al. 2000, SPIKES",
        url: "https://pubmed.ncbi.nlm.nih.gov/10964998/",
      },
    ],
  },
  {
    id: "open-disclosure",
    name: "Open disclosure conversation",
    description:
      "Lead with the emotion and a plain sorry, then explain the facts simply. Invite them to tell you their experience and listen fully. Then talk through what it may mean for them and the steps being taken (the Open Disclosure elements).",
    context: "Clinical",
    section: "medical",
    cardIds: ["TC098", "TC045", "TC004", "TC050"],
    sources: [
      {
        label: "ACSQHC: Open disclosure",
        url: "https://www.safetyandquality.gov.au/open-disclosure",
      },
    ],
  },
  {
    id: "distressed-relative",
    name: "De-escalating a distressed relative",
    description:
      "Slow down, name the emotion and acknowledge the concern before explaining anything. Check your understanding, then agree one clear next step.",
    context: "Clinical",
    section: "medical",
    cardIds: ["TC031", "TC006", "TC014", "TC011", "TC013"],
  },
  {
    id: "goals-of-care",
    name: "Family meeting or goals of care",
    description:
      "Find out what the family already understands, then listen for what matters most to the patient. Reflect any mixed feelings and frame the options around those values.",
    context: "Clinical",
    section: "medical",
    cardIds: ["TC045", "TC084", "TC037", "TC017", "TC011"],
  },
  {
    id: "escalating-concern",
    name: "Escalating a concern to a senior",
    description:
      "Use graded assertiveness. State the concern and your request up front, and if it is not landing, ask to disagree and name the specific risk plainly.",
    context: "Clinical",
    section: "medical",
    cardIds: ["TC044", "TC013", "TC079", "TC092"],
  },
  {
    id: "feedback-junior-colleague",
    name: "Feedback to a junior colleague",
    description:
      "Recognise the effort, then describe the situation, behaviour and impact with SBI. Ask what they make of it and agree the next step together.",
    context: "Workplace",
    section: "everyday",
    cardIds: ["TC075", "TC052", "TC046", "TC011"],
    sources: [
      {
        label: "Center for Creative Leadership: SBI feedback model",
        url: "https://www.ccl.org/articles/leading-effectively-articles/sbi-feedback-model-a-quick-win-to-improve-talent-conversations-development/",
      },
    ],
  },
  {
    id: "declining-a-request",
    name: "Declining a request",
    description:
      "Acknowledge the need behind the request, say no clearly with DEAR MAN and resist over-explaining. Offer a smaller, bounded alternative only if you genuinely can.",
    context: "Workplace",
    section: "everyday",
    cardIds: ["TC005", "TC095", "TC008", "TC094"],
    sources: [
      {
        label: "DBT interpersonal effectiveness: DEAR MAN",
        url: "https://dbt.tools/interpersonal_effectiveness/dear-man.php",
      },
    ],
  },
  {
    id: "walking-into-a-room",
    name: "Walking into a room of strangers",
    description:
      "Pause at the doorway to settle your posture, make warm eye contact with one person, open on something you both see, and follow whatever thread lights up.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC111", "TC112", "TC036", "TC001"],
  },
  {
    id: "effortless-first-impression",
    name: "Making a warm first impression",
    description:
      "Use a relaxed, slightly delayed smile, keep an open stance that welcomes others in, ask a lively opener, and close with an easy next-day follow-up.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC113", "TC120", "TC158", "TC159"],
  },
  {
    id: "handling-banter-and-digs",
    name: "Handling banter and subtle digs",
    description:
      "Stay physically still for one beat, meet harmless ribbing lightly, clarify indirect digs plainly if needed, and hold steady under unfair blame.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC114", "TC138", "TC140", "TC144"],
  },
  {
    id: "speaking-up-in-meetings",
    name: "Holding the floor in a meeting",
    description:
      "Reclaim your turn smoothly if cut across, lead with your main point first, finish sentences with downward inflection, and land cleanly before handing back.",
    context: "Workplace",
    section: "everyday",
    cardIds: ["TC139", "TC044", "TC110", "TC151"],
  },
  {
    id: "telling-a-story-that-lands",
    name: "Telling a story that lands",
    description:
      "Drop straight into the moment without long setup, vary your pace and silence for contrast, add an everyday analogy if helpful, and stick the landing.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC147", "TC115", "TC127", "TC151"],
  },
  {
    id: "persuading-without-pressure",
    name: "Making a persuasive pitch calmly",
    description:
      "Find out what matters to them first, name the honest downside upfront, pair your idea with one real reason, and leave a genuine out.",
    context: "Workplace",
    section: "everyday",
    cardIds: ["TC134", "TC125", "TC133", "TC021"],
  },
  {
    id: "recovering-from-a-slip",
    name: "Bouncing back from a slip",
    description:
      "Reset your posture, shake off minor awkwardness in one light beat, admit knowledge gaps without bluster, or make a clean apology if harm was real.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC123", "TC141", "TC145", "TC101"],
  },
  {
    id: "disagreeing-without-a-fight",
    name: "Disagreeing without a fight",
    description:
      "Acknowledge what makes sense on their side, ask permission to offer a different read, keep your disagreement face-saving, and ask what would make it workable.",
    context: "Workplace",
    section: "everyday",
    cardIds: ["TC005", "TC079", "TC092", "TC083"],
  },
  {
    id: "making-people-feel-valued",
    name: "Making people feel welcome and valued",
    description:
      "Connect people with warm introductions, bring quiet voices into the chat, share honest praise when someone is absent, and take compliments cleanly.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC154", "TC150", "TC157", "TC142"],
  },
  {
    id: "rebuilding-a-drifted-link",
    name: "Reconnecting after distance",
    description:
      "Send a short guilt-free note, keep the catch-up easy to decline, follow live threads once they reply, and send a warm note the day after.",
    context: "Everyday",
    section: "everyday",
    cardIds: ["TC146", "TC020", "TC001", "TC159"],
  },
];
