import { Experience, Project, Skill } from './types';

export const SOCIAL_LINKS = {
  email: "MalikDHarris12@Outlook.com",
  phone: "765-438-2033",
  linkedin: "https://www.linkedin.com/in/malikharris12/",
  location: "Indianapolis, IN 46222"
};

export const PROFILE_IMAGE = "./malik.jpeg"; 

export const ABOUT_TEXT = `I am a dynamic and solutions-oriented communications professional with a strong record of success in media outreach, digital strategy, and audience engagement. Skilled at transforming complex messaging into impactful, human-centered content, I drive visibility and elevate brand narratives. 

Adept at cross-functional collaboration, I’ve supported high-stakes campaigns, led award-winning storytelling efforts, and delivered measurable outcomes across nonprofit, agency, and corporate sectors. Known for my creativity and strategic mindset, I bring a sharp editorial eye and a deep commitment to excellence in every project I lead.`;

export const EXPERIENCES: Experience[] = [
  {
    id: "gofundme",
    role: "Communications Intern",
    company: "GoFundMe",
    period: "Sept 2024 - Dec 2024",
    type: "Contract",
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
      },
      {
        label: "Longtime CNY Resident Dies in Hurricane Milton (Syracuse.com)",
        url: "https://www.syracuse.com/news/2024/10/longtime-central-ny-resident-dies-in-hurricane-miltons-fury-after-retiring-to-florida-just-7-months-ago.html"
      },
      {
        label: "Death of Popular Student Athlete Stuns Los Lunas High (ABQ Journal)",
        url: "https://www.abqjournal.com/news/death-of-popular-student-athlete-stuns-los-lunas-high/article_b354c800-872a-11ef-8a3c-e76416ce2572.html"
      }
    ]
  },
  {
    id: "blast-media",
    title: "B2B SaaS Media Relations",
    category: "Agency Client Work",
    summary: "Executed targeted media campaigns for B2B SaaS clients at BLASTMedia, driving coverage in trade and national publications.",
    fullDescription: "At BLASTMedia, I managed media relations for a roster of B2B SaaS clients. My work focused on building targeted media lists, conducting deep competitor research, and drafting briefing materials for C-suite interviews. I consistently monitored coverage and produced detailed reports to demonstrate value and ROI to clients.",
    results: [
      "Built and maintained targeted media lists for niche SaaS verticals.",
      "Produced monthly coverage reports tracking key success metrics.",
      "Drafted comprehensive briefing sheets for executive interviews."
    ],
    toolsUsed: ["Muck Rack", "Cision", "Media Relations", "B2B Strategy"],
    pdfUrl: "/samples/blast-media-sample.pdf"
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
  },
  {
    id: "award-writing",
    title: "PRSA Award Submissions",
    category: "Technical Writing",
    summary: "Authored successful award entries for PRSA Pinnacle Awards, highlighting storytelling and campaign results.",
    fullDescription: "I authored PRSA Pinnacle Award entries based on clients' previous campaigns. This process involved conducting thorough interviews via email, Zoom, and phone to gather data, and then crafting compelling narratives that highlighted the strategic value and results of the campaigns.",
    results: [
      "Successful award recognitions for agency clients.",
      "Demonstrated ability to translate data into award-winning narratives.",
      "Conducted comprehensive research and interviews."
    ],
    toolsUsed: ["Technical Writing", "Interviewing", "Storytelling", "Research"],
    pdfUrl: "/samples/award-writing-sample.pdf"
  }
];

// Comprehensive flattened list of skills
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