export interface CricketGalleryItem {
  id: string;
  title: string;
  category: "Batting" | "Wicketkeeping" | "Team Leadership" | "Match Day";
  caption: string;
  aspect: "portrait" | "landscape" | "square";
  isPlaceholder: boolean;
  imageAlt: string;
  technicalNote?: string;
}

export interface BeyondEngineeringData {
  sectionTitle: string;
  eyebrow: string;
  headline: string;
  supportingText: string;
  team: {
    name: string;
    role: string;
    format: string;
    description: string;
  };
  parallels: {
    title: string;
    cricketAspect: string;
    engineeringAspect: string;
    description: string;
  }[];
  roles: {
    role: string;
    focus: string;
    description: string;
  }[];
  gallery: CricketGalleryItem[];
  personalQuote: string;
}

export const CRICKET_DATA: BeyondEngineeringData = {
  sectionTitle: "Beyond Engineering",
  eyebrow: "// Personal Dimension · Sport & Leadership",
  headline: "When I'm not engineering, I'm on the field.",
  supportingText:
    "Technology is my profession. Cricket is one of my biggest passions. I enjoy playing leather-ball cricket, contributing to my team and embracing the competitive spirit of the game.",
  team: {
    name: "Eleven Chargers",
    role: "Player & Team Captain",
    format: "Competitive Leather-Ball Cricket",
    description:
      "A competitive leather-ball cricket squad built on camaraderie, disciplined game plans, and resilient team chemistry across weekend leagues and tournament fixtures.",
  },
  roles: [
    {
      role: "Wicketkeeping",
      focus: "Anticipation, Focus & Split-Second Reaction",
      description:
        "Standing behind the stumps demands continuous vigilance for 40+ overs. Every delivery requires reading subtle variations in pitch, pace, and seam—a discipline in staying mentally sharp that directly mirrors hunting edge cases in distributed software.",
    },
    {
      role: "Batting",
      focus: "Patience, Shot Selection & Composure",
      description:
        "Building an innings requires assessing conditions, weathering tough opening spells, and capitalizing on scoring opportunities with measured shot execution under pressure.",
    },
    {
      role: "Captaincy",
      focus: "Tactical Field Setting & Squad Mentorship",
      description:
        "Leading Eleven Chargers on match days means reading game momentum, rotating bowlers strategically, maintaining team morale through adversity, and backing teammates to execute under tension.",
    },
  ],
  parallels: [
    {
      title: "Anticipating the Unseen",
      cricketAspect: "Wicketkeeping Reflexes",
      engineeringAspect: "Edge-Case Testing",
      description:
        "Behind the stumps, you cannot afford to react after the edge carries; you position your body before the ball deviates. In quality engineering, the most critical bugs are caught by predicting failures before users trigger them.",
    },
    {
      title: "Strategic Composure",
      cricketAspect: "Chasing Under Pressure",
      engineeringAspect: "High-Stakes Production Releases",
      description:
        "Calm decision-making when required run-rates climb directly translates to maintaining clarity during mission-critical enterprise production deployments and regression freezes.",
    },
    {
      title: "Shared Ownership",
      cricketAspect: "Eleven Chargers Teamwork",
      engineeringAspect: "Cross-Functional SDET Leadership",
      description:
        "Matches are won through collective fielding intensity and backing each other's roles, identical to how engineering organizations succeed when developers and SDETs share collective ownership of quality.",
    },
  ],
  gallery: [
    {
      id: "photo-01",
      title: "Match Preparation & Glove Work",
      category: "Wicketkeeping",
      caption: "Crouching low behind the stumps, tracking ball trajectory through the air.",
      aspect: "portrait",
      isPlaceholder: true,
      imageAlt: "Editorial photo frame reserved for match-day wicketkeeping photograph",
      technicalNote: "Replace with match photograph: Wicketkeeping in action",
    },
    {
      id: "photo-02",
      title: "Innings Construction & Drive",
      category: "Batting",
      caption: "Measured shot execution against new-ball seam bowling.",
      aspect: "landscape",
      isPlaceholder: true,
      imageAlt: "Editorial photo frame reserved for match-day batting action photograph",
      technicalNote: "Replace with match photograph: Batting stance or drive",
    },
    {
      id: "photo-03",
      title: "Eleven Chargers Squad Huddle",
      category: "Team Leadership",
      caption: "Pre-match tactical huddle and bowling rotation planning with Eleven Chargers.",
      aspect: "landscape",
      isPlaceholder: true,
      imageAlt: "Editorial photo frame reserved for Eleven Chargers team huddle photograph",
      technicalNote: "Replace with Eleven Chargers squad or captaincy photo",
    },
    {
      id: "photo-04",
      title: "Leather-Ball Match Day",
      category: "Match Day",
      caption: "Weekend league fixtures with the red and white leather ball.",
      aspect: "portrait",
      isPlaceholder: true,
      imageAlt: "Editorial photo frame reserved for leather ball match equipment photograph",
      technicalNote: "Replace with match equipment or pitch celebration photo",
    },
  ],
  personalQuote:
    "Cricket teaches you that technique alone isn't enough without temperament. You can have the best plan in the world, but your ability to stay composed and lift your team when the pressure builds is what truly defines the outcome.",
};
