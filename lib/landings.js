/**
 * SEO landing copy (contract §2). One primary intent per URL — do not copy paragraphs between entries.
 * Honesty: no outcome guarantees, ratings, headcount, hours, or invented credentials.
 * Facts used here come from the live site: ages 2–10, in-person, program cards in `lib/data.js`,
 * illustrative day rhythm (one-on-one or small group; parents hear what worked). Hours: on inquiry.
 */
import { phoneDisplay } from "./nap";

export const LANDINGS = [
  {
    path: "/speech-therapy-angeles",
    intent: "speech",
    serviceName: "Speech Therapy",
    metaTitle: "Speech Therapy in Angeles City, Pampanga | Sunshine Learning Hub",
    metaDescription: `Speech therapy for children in Angeles City, Pampanga. Ages 2–10. In-person at Sunshine Learning Hub — call ${phoneDisplay}.`,
    eyebrow: "Speech therapy · ages 2 to 10",
    h1: "Speech therapy in Angeles City, Pampanga",
    lede: `Sunshine Learning Hub offers in-person speech therapy for children ages 2 to 10 in Angeles City, Pampanga. Sessions are play-based and paced to your child, working on clearer speech, a bigger vocabulary and the confidence to use it. Call ${phoneDisplay} or visit us on Don Pepe Henson Avenue to ask whether it fits your child.`,
    sections: [
      {
        heading: "Who speech therapy is for",
        paragraphs: [
          "Families come to us when a child is hard to understand, uses fewer words than their friends, has trouble putting sentences together, or goes quiet when it is time to speak up.",
          "Not sure whether speech therapy is the right step? Call or drop by and talk it through with us. Your questions are welcome before you commit to anything.",
        ],
      },
      {
        heading: "What happens in a speech session",
        ordered: true,
        items: [
          "You call or visit and tell us about your child — what they enjoy and where talking gets hard.",
          "We explain how our speech therapy works and which of our programs fits.",
          "Sessions are one-on-one or in a small group and are built around games, stories and songs, so practice feels like play.",
          "Afterwards you hear what worked and what to try at home, because families are part of the plan.",
        ],
      },
      {
        heading: "What we work on",
        chips: ["Articulation", "Vocabulary", "Confidence"],
        paragraphs: [
          "Every plan is set at your child's pace. We do not promise specific results — we promise patient, hands-on care from people who sit on the floor with your child.",
        ],
      },
    ],
    related: [
      "/occupational-therapy-angeles",
      "/therapy-clinic-angeles",
      "/playschool-angeles",
    ],
  },
  {
    path: "/occupational-therapy-angeles",
    intent: "ot",
    serviceName: "Occupational Therapy",
    metaTitle: "Occupational Therapy in Angeles City, Pampanga | Sunshine Learning Hub",
    metaDescription:
      "Pediatric OT in Angeles City, Pampanga — sensory and daily living skills through play. Sunshine Learning Hub, ages 2–10.",
    eyebrow: "Pediatric OT · sensory & motor skills",
    h1: "Occupational therapy for children in Angeles City, Pampanga",
    lede: "Pediatric occupational therapy (OT) helps children make sense of what they feel, see and hear, and build the movement skills behind everyday life. At Sunshine Learning Hub in Angeles City, Pampanga, our in-person OT program works through play with children ages 2 to 10 — our OT program also welcomes children from 18 months.",
    sections: [
      {
        heading: "When families look for OT",
        paragraphs: [
          "Parents often reach out when a child seems overwhelmed by noise, textures or crowds, struggles with balance or coordination, or finds everyday tasks such as holding a pencil, using utensils or getting dressed harder than expected.",
          "If you are unsure what you are seeing, ask us. Describing a typical day is a good place to start.",
        ],
      },
      {
        heading: "How OT sessions feel",
        paragraphs: [
          "Your child will think they are playing: climbing, balancing, building and exploring. Behind the games, the specialist is choosing activities that stretch one skill at a time.",
        ],
        ordered: true,
        items: [
          "Tell us about your child's day and what feels difficult.",
          "We match them to the right program and explain what sessions involve.",
          "Sessions are one-on-one or small group, with time to share what to try at home.",
        ],
      },
      {
        heading: "Focus areas",
        chips: ["Motor skills", "Sensory focus", "Balance"],
        paragraphs: [
          "OT can sit alongside speech therapy or SPED support at the same hub, so families do not have to coordinate across several buildings.",
        ],
      },
    ],
    related: ["/speech-therapy-angeles", "/sped-angeles", "/therapy-clinic-angeles"],
  },
  {
    path: "/sped-angeles",
    intent: "sped",
    serviceName: "SPED Programs",
    metaTitle: "SPED Programs in Angeles City, Pampanga | Sunshine Learning Hub",
    metaDescription:
      "SPED and specialized learning support in Angeles City, Pampanga. Sunshine Learning Hub — inquire for your child.",
    eyebrow: "SPED · special education support",
    h1: "SPED programs in Angeles City, Pampanga",
    lede: "Sunshine Learning Hub offers in-person SPED programs for neurodivergent learners ages 2 to 10 in Angeles City, Pampanga. The curriculum is custom-built by specialists — adaptive and one-on-one, with an IEP focus — so lessons follow how your child learns instead of asking your child to fit the lesson.",
    sections: [
      {
        heading: "Who this program is for",
        paragraphs: [
          "Children who learn differently — including neurodivergent learners — and who do better with adapted materials, extra time and individual attention.",
          "We build each child's curriculum around them. If you are not sure whether SPED is the right fit, tell us what school and home look like for your child and we will talk it through.",
        ],
      },
      {
        heading: "How it works",
        ordered: true,
        items: [
          "Start with a call or a visit and tell us what you know about your child.",
          "Specialists shape a curriculum for your child, with an IEP focus and adaptive teaching.",
          "Learning is one-on-one, with routines, play and listening practice woven in.",
          "You stay in the loop on what worked, so home and hub support each other.",
        ],
      },
      {
        heading: "Programs that pair well",
        paragraphs: [
          "Some children also join our speech therapy or occupational therapy programs. Group and play programs can add social practice when the time is right.",
        ],
        chips: ["IEP focus", "1-on-1", "Adaptive"],
      },
    ],
    related: [
      "/speech-therapy-angeles",
      "/occupational-therapy-angeles",
      "/therapy-clinic-angeles",
    ],
  },
  {
    path: "/playschool-angeles",
    intent: "playschool",
    serviceName: "Play School",
    metaTitle: "Playschool in Angeles City, Pampanga | Sunshine Learning Hub",
    metaDescription:
      "Play-based playschool for young children in Angeles City, Pampanga. Sunshine Learning Hub — visit or call to inquire.",
    eyebrow: "Play school · ages 2 to 4",
    h1: "Playschool in Angeles City, Pampanga",
    lede: "Our play school at Sunshine Learning Hub gives children ages 2 to 4 a place to explore through free play, creative art and storytelling. It is a small, safe space in Angeles City, Pampanga, built for little explorers who are learning to be around other children.",
    sections: [
      {
        heading: "Who play school is for",
        paragraphs: [
          "Toddlers and young preschoolers who are ready to play beside others, try new materials and get used to a space of their own. Parents are welcome to visit first and see the space.",
        ],
      },
      {
        heading: "What a play-school day looks like",
        paragraphs: [
          "We keep the rhythm gentle: arrival and free play, circle time with songs and names, art, music and movement, and a snack and story. This is an illustrative rhythm, not a fixed timetable.",
        ],
        items: [
          "Free play and exploration",
          "Creative art and messy fun",
          "Stories and songs in circle time",
          "Movement and music",
        ],
      },
      {
        heading: "What comes next",
        paragraphs: [
          "When your child is a little older, we offer school-readiness (ages 3 to 5) for classroom manners and early literacy, and group programs (ages 4 to 8) for friendships and teamwork. Our team can also point you to therapy programs if your child needs extra support.",
        ],
      },
    ],
    related: ["/sped-angeles", "/speech-therapy-angeles", "/therapy-clinic-angeles"],
  },
  {
    path: "/therapy-clinic-angeles",
    intent: "therapy_clinic",
    serviceName: "Child Therapy Clinic",
    metaTitle: "Therapy Clinic in Angeles City | Sunshine Learning Hub",
    metaDescription:
      "Child therapy clinic in Angeles City, Pampanga — speech, OT, SPED, and more. Sunshine Learning Hub on Don Pepe Henson Avenue.",
    eyebrow: "In-person clinic · Angeles City",
    h1: "Child therapy clinic in Angeles City",
    lede: "Sunshine Learning Hub is an in-person child therapy clinic at 128 Don Pepe Henson Avenue in Angeles City, Pampanga. Under one roof we run speech therapy, occupational therapy, SPED programs and play-based learning for children ages 2 to 10. Families can call, visit and see the rooms before deciding anything.",
    sections: [
      {
        heading: "What you will find at the clinic",
        paragraphs: [
          "Bright rooms, soft corners and nothing scary. The specialists sit on the floor with your child, and therapy is dressed up as games so children walk in curious.",
        ],
        items: [
          "Speech therapy for talking and understanding",
          "Occupational therapy for sensory and motor skills",
          "SPED programs for neurodivergent learners",
          "Play school, school readiness and group programs",
        ],
      },
      {
        heading: "What to expect on your first visit",
        ordered: true,
        items: [
          "Call ahead or drop by and we will set up a time that suits you.",
          "Bring your child and see the space, and ask whatever is on your mind.",
          "We talk through which programs match your child, so there is no pressure to pick on the spot.",
          "Clinic hours and session schedules are confirmed when you inquire.",
        ],
      },
      {
        heading: "Find us in Angeles City",
        paragraphs: [
          "We are on Don Pepe Henson Avenue in Barangay Ninoy Aquino. The address and a map link are below.",
        ],
      },
    ],
    related: [
      "/therapy-center-pampanga",
      "/speech-therapy-angeles",
      "/occupational-therapy-angeles",
    ],
  },
  {
    path: "/therapy-center-pampanga",
    intent: "therapy_center",
    serviceName: "Therapy Center",
    metaTitle: "Therapy Center in Pampanga | Sunshine Learning Hub",
    metaDescription:
      "Therapy center serving families in Pampanga — in-person care in Angeles City at Sunshine Learning Hub. Call to inquire.",
    eyebrow: "Serving families in Pampanga",
    h1: "Children's therapy center in Pampanga",
    lede: "Looking for a children's therapy center in Pampanga? Sunshine Learning Hub is based in Angeles City and serves families across Pampanga with in-person speech therapy, occupational therapy, SPED and play-based programs for ages 2 to 10. This page helps you compare centers and shows what to ask before you choose.",
    sections: [
      {
        heading: "Questions to ask any therapy center",
        ordered: true,
        items: [
          "Which ages and needs do you work with?",
          "Are sessions one-on-one, in small groups, or both?",
          "How are parents involved and kept informed?",
          "What are the schedule and hours, and can we visit first?",
          "Which services are under one roof, in case needs change?",
        ],
      },
      {
        heading: "How Sunshine answers",
        paragraphs: [
          "We welcome children ages 2 to 10. Sessions are one-on-one or small group, and parents hear what worked and what to try at home. You can visit before deciding, and schedules are confirmed when you inquire. Speech, OT, SPED and play programs are all at the same hub.",
        ],
      },
      {
        heading: "Coming from elsewhere in Pampanga",
        paragraphs: [
          "Our center is in Angeles City, Pampanga. Call first so we can plan your visit around travel and your child's day.",
        ],
      },
    ],
    related: ["/therapy-clinic-angeles", "/sped-angeles", "/playschool-angeles"],
  },
];

export function getLanding(path) {
  return LANDINGS.find((l) => l.path === path);
}
