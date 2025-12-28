import { Experience, Project, Skill } from './types';

export const SOCIAL_LINKS = {
  email: "MalikDHarris12@Outlook.com",
  linkedin: "https://www.linkedin.com/in/malikharris12/",
  location: "Indianapolis, IN 46222"
};

export const PROFILE_IMAGE = "./malik.jpeg"; 

export const ABOUT_TEXT = `I am a dynamic and solutions-oriented communications professional with a strong record of success in media outreach, digital strategy, and audience engagement. Skilled at transforming complex messaging into impactful, human-centered content, I drive visibility and elevate brand narratives. 

Adept at cross-functional collaboration, I’ve supported high-stakes campaigns, led award-winning storytelling efforts, and delivered measurable outcomes across nonprofit, agency, and corporate sectors. Known for my creativity and strategic mindset, I bring a sharp editorial eye and a deep commitment to excellence in every project I lead.`;

export const EXPERIENCES: Experience[] = [
  {
    id: "quest",
    role: "Supply Replenisher Associate",
    company: "Quest Diagnostics",
    period: "Jan 2025 - Present",
    type: "Full-Time",
    description: [
      "Coordinate material flow and inventory accuracy across multiple laboratory and patient service sites, ensuring efficient replenishment and uninterrupted operations.",
      "Communicate daily with cross-departmental teams to confirm product placement, manage stock discrepancies, and support workflow transparency across facilities.",
      "Maintain detailed records, labeling systems, and visual management tools that improve tracking, reduce cycle time, and strengthen internal reporting accuracy.",
      "Contribute to process improvement and team training initiatives, enhancing efficiency, collaboration, and information sharing within regional operations."
    ]
  },
  {
    id: "gofundme",
    role: "Communications Intern",
    company: "GoFundMe",
    period: "Sept 2024 - Dec 2024",
    type: "Internship",
    description: [
      "Secured 10+ media placements in top-tier national and trade outlets through strategic pitching within two weeks.",
      "Researched and pitched 10–20 fundraising stories daily, tailoring pitch angles to news cycles.",
      "Collaborated with policy and trust teams to ensure accurate, rapid-response communications.",
      "Identified newsworthy trends to align fundraising stories with timely news cycles."
    ]
  },
  {
    id: "herd",
    role: "Communications & Digital Media Specialist",
    company: "Herd Strategies",
    period: "Dec 2023 - Dec 2024",
    type: "Contract",
    description: [
      "Boosted Girl Coalition of Indiana’s engagement and website traffic by developing new social media content strategies.",
      "Produced press releases, blogs, and newsletters that strengthened client visibility and drove audience engagement.",
      "Compiled media coverage reports with Cision, contributing to client campaign reporting.",
      "Supported agency visibility by publishing 3+ weekly posts highlighting industry trends."
    ]
  },
  {
    id: "blast",
    role: "Public Relations Coordinator",
    company: "BLASTMedia",
    period: "Jan 2024 - June 2024",
    type: "Contract",
    description: [
      "Built targeted media lists and pitched client stories to national and trade publications.",
      "Conducted editorial and competitor research to inform client campaign strategy.",
      "Drafted briefing materials and prep sheets for C-suite client interviews.",
      "Monitored client coverage and produced monthly reports to track PR success metrics."
    ]
  },
  {
    id: "adjutant",
    role: "Social Media Specialist",
    company: "Adjutant Solutions Group",
    period: "Jan 2022 - Oct 2023",
    type: "Full-Time",
    description: [
      "Developed and executed a revised social media strategy, increasing engagement by 40%.",
      "Researched audience behaviors, tracked analytics, and designed dashboards to measure campaign performance.",
      "Produced newsletters, blogs, and internal communications aligned with company goals.",
      "Used CMS platforms (WordPress, Squarespace) to maintain digital assets."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "model-n-rainmaker",
    title: "B2B SaaS: Model N Rainmaker '24",
    category: "Strategic Comms & PR",
    summary: "Orchestrated a large-scale giveback initiative for Model N's flagship conference, including executive briefing and partner coordination.",
    fullDescription: "For the Rainmaker '24 conference, I managed the strategic partnership between Model N (a B2B SaaS leader) and Austin Angels. This involved developing the Memorandum of Understanding (MOU) to define the giveback scope and authoring the high-level talking points for Chief People Officer Laura Selig to align the initiative with Model N's 'DARE' core values. The campaign successfully integrated social impact into a major corporate event, driving both community engagement and brand equity.",
    results: [
      "Assembled 50 Summer Sunshine Boxes and 100+ Boredom Jars for local foster children.",
      "Drafted C-suite keynote talking points for the Rainmaker 24 Giveback Initiative.",
      "Secured formal MOU alignment between non-profit partners and corporate stakeholders.",
      "Integrated 'DARE' (Dream, Align, Respect, Excel) values into external messaging."
    ],
    toolsUsed: ["MOU Development", "Executive Briefing", "Strategic Planning", "CSR Communication"],
    pdfUrl: "/samples/model-n-rainmaker-giveback.pdf",
    externalLinks: [
      { label: "Model N Community Impact", url: "https://www.modeln.com/company/community-impact/" }
    ]
  },
  {
    id: "pr-crisis",
    title: "Crisis Communication & Rapid Response",
    category: "Media Relations",
    summary: "Provided rapid response support for high-profile crisis fundraisers at GoFundMe, ensuring accurate media narratives.",
    fullDescription: "In a high-stakes environment at GoFundMe, I led rapid response and communication support for high-profile crisis fundraisers. This involved coordinating timely media outreach to ensure maximum positive visibility during natural disasters, political events, and publicized incidents. I utilized internal communication workflows to streamline updates for the Trust & Safety Team.",
    results: [
      "Secured 10+ media placements in national outlets.",
      "Mitigated potential reputational risks through proactive storytelling.",
      "Built strong rapport with journalists during breaking news cycles."
    ],
    toolsUsed: ["Cision", "Slack", "Media Pitching", "Crisis Management"],
    pdfUrl: "/samples/amplifying-impact.pdf",
    externalLinks: [
      {
        label: "Allen County Coroner Identifies Crash Victims (21Alive News)",
        url: "https://www.21alivenews.com/2024/11/25/allen-county-coroners-office-identifies-victims-saturday-i-69-crash-woman-young-child/"
      },
      {
        label: "Vigil Honors Two Mesa Plane Crash Victims (AZ Family)",
        url: "https://www.azfamily.com/2024/11/10/vigil-honors-two-mesa-plane-crash-victims/"
      }
    ]
  },
  {
    id: "content-campaign",
    title: "Agency Client Work: Girl Coalition",
    category: "Content Creation",
    summary: "Developed a multi-channel content strategy to boost website traffic and visibility for Girl Coalition of Indiana (via Herd Strategies).",
    fullDescription: "As part of my tenure at Herd Strategies, I took ownership of the digital presence for the Girl Coalition of Indiana. My role involved developing new social media content strategies, writing blogs, and producing newsletters. The goal was to translate complex nonprofit goals into human-centered content that drove action.",
    results: [
      "Significantly boosted website traffic via social referrals.",
      "Produced consistent weekly posts highlighting industry trends.",
      "Strengthened client visibility through targeted press releases."
    ],
    toolsUsed: ["Social Media Management", "Copywriting", "Mailchimp", "Strategic Planning"],
    pdfUrl: "/samples/content-campaign-sample.pdf"
  },
  {
    id: "social-growth",
    title: "Strategic Engagement Growth",
    category: "Social Media Strategy",
    summary: "Overhauled social media strategy for Adjutant Solutions Group, resulting in a sustainable 40% increase in engagement.",
    fullDescription: "Recognizing stagnant growth, I executed a completely revamped social media content strategy. This involved deep-diving into audience behaviors, tracking analytics, and designing new visual content standards. The plan created in 2022 established a framework that the company continues to utilize today.",
    results: [
      "Increased client engagement metrics by 40%.",
      "Designed reusable dashboards to measure campaign performance.",
      "Created tutorials and visual content for internal stakeholders."
    ],
    toolsUsed: ["Hootsuite", "Google Analytics", "Canva", "WordPress"],
    pdfUrl: "/samples/social-strategy-sample.pdf"
  }
];

export const SKILLS: Skill[] = [
  "Media Relations", 
  "Strategic Pitching", 
  "Crisis Communications", 
  "Rapid Response", 
  "Public Relations Strategy",
  "Press List Development", 
  "Social Media Strategy", 
  "Content Creation", 
  "Copywriting", 
  "Press Releases", 
  "Blog Writing", 
  "Newsletter Production", 
  "Internal Communications", 
  "Brand Messaging", 
  "Storytelling", 
  "AP Style", 
  "Technical Writing", 
  "Editorial Research", 
  "Competitor Analysis", 
  "Media Coverage Reporting", 
  "Data Analytics", 
  "SEO Fundamentals", 
  "Cision", 
  "Muck Rack", 
  "Meltwater", 
  "Hootsuite", 
  "Google Analytics", 
  "WordPress", 
  "Squarespace", 
  "Mailchimp", 
  "Canva", 
  "Adobe Premiere Pro", 
  "Slack", 
  "Project Management", 
  "Cross-functional Collaboration",
  "Stakeholder Engagement"
];