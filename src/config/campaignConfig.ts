export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Learning' | 'Materials' | 'Mentorship' | 'Community';
  caption: string;
  alt: string;
  aspectClass: string;
  spanClass?: string;
}

export interface SampleGoalValues {
  targetAmount: number;
  currentAmount: number;
  targetKits: number;
  currentKits: number;
  goalLabel: string;
}

/**
 * Editable campaign configuration.
 * Update official URLs, contact information, and sample goal values in one place.
 */
export const CAMPAIGN_CONFIG = {
  organizationName: 'InAmigos Foundation',
  initiativeName: 'Project BachpanShala',
  campaignName: 'Little Dreams, Brighter Futures',
  tagline: 'Every Child Deserves a Chance to Learn.',
  officialWebsiteUrl: 'https://inamigosfoundation.org.in/',
  /**
   * Update with the foundation's direct donation page URL if different from the homepage.
   */
  officialDonationUrl: 'https://inamigosfoundation.org.in/',
  officialPrivacyUrl: 'https://inamigosfoundation.org.in/',
  contactEmail: 'support@inamigosfoundation.org.in',
  contactPhoneDisplay: '+91 626 730 9902',
  contactPhoneHref: 'tel:+916267309902',
  socialLinks: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/inamigosfoundation/',
      handle: '@inamigosfoundation',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/inamigos-foundation',
      handle: 'InAmigos Foundation',
    },
    {
      label: 'YouTube',
      url: 'https://youtube.com/@inamigosfoundation4296',
      handle: 'InAmigos Foundation',
    },
  ],
  /**
   * Default editable placeholder figures for the campaign goal bar.
   * Replace with verified official figures once published by the foundation.
   */
  defaultSampleGoal: {
    targetAmount: 250000,
    currentAmount: 95000,
    targetKits: 250,
    currentKits: 95,
    goalLabel: 'Sample Planning Goal — Illustrative Placeholder',
  } satisfies SampleGoalValues,
  images: {
    hero: '/src/assets/images/hero_bachpansala_classroom_1797937101655.jpg',
    storyAsha: '/src/assets/images/story_young_girl_notebook_1797937101704.jpg',
    materials: '/src/assets/images/gallery_learning_materials_1797937104574.jpg',
    mentor: '/src/assets/images/gallery_volunteer_mentor_1797937102795.jpg',
    group: '/src/assets/images/gallery_group_activity_1797937102944.jpg',
    walk: '/src/assets/images/gallery_hopeful_walk_1797937101966.jpg',
  },
} as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'courtyard-circle',
    src: CAMPAIGN_CONFIG.images.hero,
    title: 'Morning Reading Circle',
    category: 'Learning',
    caption: 'Illustrative visual depicting a volunteer guiding young learners through storybooks in an open courtyard.',
    alt: 'Indian volunteer teacher sitting on a woven mat guiding children with open storybooks in warm sunlight',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'learning-kits',
    src: CAMPAIGN_CONFIG.images.materials,
    title: 'Essential Study Supplies',
    category: 'Materials',
    caption: 'Illustrative visual of notebooks, wooden pencils, crayons, chalkboard slates, and canvas school bags ready for learning.',
    alt: 'Neatly arranged ruled notebooks, pencils, crayons, chalkboard slate, and navy canvas bags on a wooden bench',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'chalkboard-session',
    src: CAMPAIGN_CONFIG.images.mentor,
    title: 'Curiosity at the Chalkboard',
    category: 'Mentorship',
    caption: 'Illustrative visual highlighting hands-on mentorship and visual lessons that make foundational science approachable.',
    alt: 'Young Indian volunteer teacher crouching beside a wooden chalkboard illustrating plant parts to four attentive children',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'group-workshop',
    src: CAMPAIGN_CONFIG.images.group,
    title: 'Shared Creative Learning',
    category: 'Community',
    caption: 'Illustrative visual celebrating peer collaboration, drawing, storytelling, and joyful group participation.',
    alt: 'Circle of joyful Indian children collaborating over colorful craft paper and storybooks on a sunlit terrace rug',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'focused-study',
    src: CAMPAIGN_CONFIG.images.storyAsha,
    title: 'Quiet Moments of Focus',
    category: 'Learning',
    caption: 'Illustrative visual evoking the confidence a child builds with a dedicated notebook, light, and encouragement.',
    alt: 'Young Indian schoolgirl carefully writing in a fresh lined notebook beside a sunlit wooden window',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'walk-home',
    src: CAMPAIGN_CONFIG.images.walk,
    title: 'Carrying Dreams Forward',
    category: 'Community',
    caption: 'Illustrative visual capturing friendship, pride in learning, and optimism at the close of an afternoon study session.',
    alt: 'Three smiling Indian children holding notebooks and backpacks walking along a sunlit tree-lined lane',
    aspectClass: 'aspect-[4/3]',
  },
];

export const VOLUNTEER_INTEREST_OPTIONS = [
  'Teaching & Tutoring',
  'Mentorship & Guidance',
  'Sponsor Learning Materials',
  'Skill-Building Workshops',
  'Awareness & Outreach',
  'Event & Community Support',
] as const;

export const IMPACT_PILLARS = [
  {
    id: 'materials',
    title: 'Learning Materials',
    description: 'Notebooks, storybooks, pencils, slates, and sturdy school bags that help children arrive ready to participate.',
  },
  {
    id: 'teaching',
    title: 'Volunteer Teaching',
    description: 'Warm, patient learning circles focused on foundational reading, writing, numeracy, and curiosity.',
  },
  {
    id: 'mentorship',
    title: 'Mentorship',
    description: 'Consistent encouragement that helps children ask questions, stay curious, and believe in their abilities.',
  },
  {
    id: 'community',
    title: 'Community Participation',
    description: 'Bringing together students, families, educators, and well-wishers around shared educational dignity.',
  },
] as const;
