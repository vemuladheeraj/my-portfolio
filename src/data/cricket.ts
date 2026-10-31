export interface CricketGalleryItem {
  id: string;
  title: string;
  category: "Batting" | "Wicketkeeping" | "Team Leadership" | "Match Day";
  caption: string;
  aspect: "portrait" | "landscape" | "square";
  imageSrc: string;
  shutterMetadata: string;
  isPlaceholder: boolean;
  imageAlt: string;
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
      title: "Behind the Stumps Under Floodlights",
      category: "Wicketkeeping",
      caption: "Vigilance behind the timber for 40+ overs. Tracking seam deviation and reading batsman stance under the night lights.",
      aspect: "portrait",
      imageSrc: "/images/cricket/wicketkeeping-action.jpg",
      shutterMetadata: "FLOODLIGHT MATCH · 1/1000s · ISO 800",
      isPlaceholder: false,
      imageAlt: "Dheeraj Vemula wicketkeeping behind stumps under floodlights with jersey Dheeraj 13",
    },
    {
      id: "photo-02",
      title: "Walking Off After the Innings",
      category: "Batting",
      caption: "Innings construction with the SG blade. Weathering tough opening spells and building partnerships under scoreboard pressure.",
      aspect: "portrait",
      imageSrc: "/images/cricket/batting-walkoff.jpg",
      shutterMetadata: "AFTERNOON FIXTURE · 1/2000s · ISO 100",
      isPlaceholder: false,
      imageAlt: "Dheeraj Vemula walking off the cricket pitch in batting pads, helmet and bat",
    },
    {
      id: "photo-03",
      title: "Eleven Chargers Squad Lineup",
      category: "Team Leadership",
      caption: "Eleven Chargers tournament squad assembled around the trophy. Unity, tactical discipline, and collective ownership on the turf.",
      aspect: "landscape",
      imageSrc: "/images/cricket/eleven-chargers-team.jpg",
      shutterMetadata: "SQUAD LINEUP · 1/1600s · f/2.8",
      isPlaceholder: false,
      imageAlt: "Eleven Chargers cricket team posing with the championship trophy",
    },
    {
      id: "photo-04",
      title: "Championship Trophy Celebration",
      category: "Match Day",
      caption: "Leading Eleven Chargers to tournament glory. The culmination of resilient teamwork, fielding intensity, and match temperament.",
      aspect: "portrait",
      imageSrc: "/images/cricket/trophy-captain.jpg",
      shutterMetadata: "CHAMPIONSHIP · 1/2500s · NATURAL LIGHT",
      isPlaceholder: false,
      imageAlt: "Dheeraj Vemula smiling with the golden cricket championship trophy in Eleven Chargers jersey",
    },
  ],
  personalQuote:
    "Cricket teaches you that technique alone isn't enough without temperament. You can have the best plan in the world, but your ability to stay composed and lift your team when the pressure builds is what truly defines the outcome.",
};
