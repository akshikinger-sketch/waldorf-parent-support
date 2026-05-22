// activitySuggestions.js - Mock data for seasonal and daily activities

export const seasonalActivities = {
  spring: [
    {
      id: 1,
      title: 'Plant seeds in a window garden',
      description: 'Start with fast-growing seeds like bean sprouts or herbs',
      ageRange: '3-10',
      screenFree: true,
      duration: '30 min',
    },
    {
      id: 2,
      title: 'Nature scavenger hunt',
      description: 'Look for signs of spring: buds, flowers, insects',
      ageRange: '3-10',
      screenFree: true,
      duration: '45 min',
    },
    {
      id: 3,
      title: 'Paint spring flowers',
      description: 'Watercolor or acrylic painting of awakening flowers',
      ageRange: '4-10',
      screenFree: true,
      duration: '60 min',
    },
  ],
  summer: [
    {
      id: 4,
      title: 'Water play and experiments',
      description: 'Explore water with cups, funnels, and containers',
      ageRange: '3-8',
      screenFree: true,
      duration: '45 min',
    },
    {
      id: 5,
      title: 'Outdoor nature art',
      description: 'Create mandalas with stones, leaves, and flowers',
      ageRange: '3-10',
      screenFree: true,
      duration: '60 min',
    },
    {
      id: 6,
      title: 'Picnic storytelling',
      description: 'Read or tell stories under a tree',
      ageRange: '3-10',
      screenFree: true,
      duration: '45 min',
    },
  ],
  autumn: [
    {
      id: 7,
      title: 'Leaf pressed crafts',
      description: 'Collect and press autumn leaves for art projects',
      ageRange: '3-10',
      screenFree: true,
      duration: '90 min',
    },
    {
      id: 8,
      title: 'Apple picking or buying',
      description: 'Make applesauce, apple pie, or apple art',
      ageRange: '3-10',
      screenFree: true,
      duration: '120 min',
    },
    {
      id: 9,
      title: 'Harvest craft day',
      description: 'Work with pumpkins, corn, and seasonal decorations',
      ageRange: '3-10',
      screenFree: true,
      duration: '120 min',
    },
  ],
  winter: [
    {
      id: 10,
      title: 'Indoor baking rituals',
      description: 'Bake seasonal treats: cookies, bread, spiced snacks',
      ageRange: '3-10',
      screenFree: true,
      duration: '90 min',
    },
    {
      id: 11,
      title: 'Fiber crafts',
      description: 'Knitting, weaving, or needle felting projects',
      ageRange: '5-10',
      screenFree: true,
      duration: '60 min',
    },
    {
      id: 12,
      title: 'Winter storytelling circle',
      description: 'Gather indoors for stories and warm drinks',
      ageRange: '3-10',
      screenFree: true,
      duration: '45 min',
    },
  ],
}

export const dailyRhythms = [
  {
    id: 1,
    name: 'Morning Anchor',
    time: 'Morning',
    suggestions: ['Gentle wake-up routine', 'Stretching or dancing', 'Shared breakfast ritual'],
  },
  {
    id: 2,
    name: 'Midday Transition',
    time: 'Midday',
    suggestions: ['Lunch preparation together', 'Quiet rest time', 'Light creative work'],
  },
  {
    id: 3,
    name: 'Afternoon Wind-Down',
    time: 'Afternoon',
    suggestions: ['Outdoor play', 'Art or craft project', 'Close with storytelling'],
  },
  {
    id: 4,
    name: 'Evening Ritual',
    time: 'Evening',
    suggestions: ['Dinner together', 'Family walk', 'Bedtime story circle'],
  },
]

export const craftsAndPrompts = [
  {
    id: 1,
    title: 'Beeswax Crayons & Nature Art',
    category: 'Craft',
    description: 'Create vibrant, natural artwork with sustainably sourced materials',
    ages: '3-10',
  },
  {
    id: 2,
    title: 'Wooden Block Building',
    category: 'Play',
    description: 'Open-ended architectural play with natural wood blocks',
    ages: '2-8',
  },
  {
    id: 3,
    title: 'Storytelling Prompts',
    category: 'Story',
    description: 'Gentle, age-appropriate tale starters for family bonding',
    ages: '3-10',
  },
]
