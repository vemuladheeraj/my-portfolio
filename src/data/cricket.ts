export interface CricketGalleryItem {
  id: string;
  title: string;
  category: "Batting" | "Wicketkeeping" | "Team Leadership" | "Match Day";
  caption: string;
  aspect: "portrait" | "landscape" | "square";
  imageSrc: string;
  shutterMetadata: string;
  imageAlt: string;
}

export interface BeyondEngineeringData {
  sectionLabel: string;
  headline: string;
  intro: string;
  team: {
    name: string;
    role: string;
    format: string;
    rolesList: string[];
    description: string;
  };
  roles: {
    role: string;
    focus: string;
    description: string;
  }[];
  parallels: {
    title: string;
    cricketAspect: string;
    engineeringAspect: string;
    description: string;
  }[];
  gallery: CricketGalleryItem[];
  reflection: string;
}

export const CRICKET_DATA: BeyondEngineeringData = {
  sectionLabel: "PERSONAL",
  headline: "A different kind of problem-solving happens on the field.",
  intro:
    "Technology is my profession. Cricket is one of my biggest passions. I enjoy playing competitive leather-ball cricket, contributing to my team, and embracing the discipline and teamwork that the game demands.",
  team: {
    name: "Eleven Chargers",
    role: "Player and Team Captain",
    format: "Competitive Leather-Ball Cricket",
    rolesList: ["Wicketkeeping", "Batting", "Captaincy"],
    description:
      "Leading Eleven Chargers on match days demands preparation, tactical discipline, and strong communication under competitive pressure.",
  },
  roles: [
    {
      role: "Wicketkeeping",
      focus: "Anticipation, Focus & Split-Second Reaction",
      description:
        "Continuous vigilance behind the stumps for 40+ overs. Reading subtle variations in pitch, pace, and bounce—a discipline in staying mentally sharp that directly mirrors anticipating system edge cases.",
    },
    {
      role: "Batting",
      focus: "Patience, Shot Selection & Composure",
      description:
        "Building an innings requires assessing conditions, weathering tough opening spells, and capitalizing on scoring opportunities with measured composure under pressure.",
    },
    {
      role: "Captaincy",
      focus: "Tactical Field Setting & Squad Leadership",
      description:
        "Leading Eleven Chargers on match days means reading game momentum, rotating bowlers strategically, and backing teammates to perform with confidence.",
    },
  ],
  parallels: [
    {
      title: "Reading Situations",
      cricketAspect: "Wicketkeeping Vigilance",
      engineeringAspect: "Anticipating System Edge Cases",
      description:
        "Behind the stumps, you cannot wait for the edge to carry before positioning yourself. In engineering, robust systems are designed by anticipating friction and failure modes before they manifest.",
    },
    {
      title: "Composure Under Pressure",
      cricketAspect: "Match Day Tension",
      engineeringAspect: "High-Stakes Deliveries",
      description:
        "Staying calm when match momentum swings translates directly into making clear, reasoned architectural decisions during critical releases and system incidents.",
    },
    {
      title: "Trusting the Team",
      cricketAspect: "Eleven Chargers Squad",
      engineeringAspect: "Cross-Functional Collaboration",
      description:
        "No single player wins a match alone. True impact comes from creating an environment where every member knows their role, communicates clearly, and trusts one another.",
    },
  ],
  gallery: [
    {
      id: "photo-01",
      title: "Behind the Stumps",
      category: "Wicketkeeping",
      caption: "Vigilance behind the timber. Reading the pitch, anticipation, and split-second focus.",
      aspect: "portrait",
      imageSrc: "/images/cricket/wicketkeeping-action.jpg",
      shutterMetadata: "LEATHER-BALL CRICKET · ACTION FOCUS",
      imageAlt: "Dheeraj Vemula wicketkeeping behind stumps with jersey Dheeraj 13",
    },
    {
      id: "photo-02",
      title: "Innings Construction",
      category: "Batting",
      caption: "Walking off after a hard-fought innings. Patience and composure under pressure.",
      aspect: "portrait",
      imageSrc: "/images/cricket/batting-walkoff.jpg",
      shutterMetadata: "MATCH DAY · INNINGS CLOSE",
      imageAlt: "Dheeraj Vemula walking off the cricket pitch in batting pads, helmet and bat",
    },
    {
      id: "photo-03",
      title: "Eleven Chargers Squad",
      category: "Team Leadership",
      caption: "Eleven Chargers squad lineup. Unity, tactical discipline, and teamwork on the field.",
      aspect: "landscape",
      imageSrc: "/images/cricket/eleven-chargers-team.jpg",
      shutterMetadata: "SQUAD LINEUP · ELEVEN CHARGERS",
      imageAlt: "Eleven Chargers cricket team posing together",
    },
    {
      id: "photo-04",
      title: "Match Day Victory",
      category: "Match Day",
      caption: "Leading Eleven Chargers as Team Captain. Celebrating collective effort and camaraderie.",
      aspect: "portrait",
      imageSrc: "/images/cricket/trophy-captain.jpg",
      shutterMetadata: "ELEVEN CHARGERS · CAPTAINCY",
      imageAlt: "Dheeraj Vemula smiling with the cricket trophy in Eleven Chargers jersey",
    },
  ],
  reflection:
    "Cricket has taught me to stay composed, read changing situations, make decisions under pressure, and trust the people around me. Those lessons carry naturally into engineering and team collaboration.",
};
