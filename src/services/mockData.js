// Mock data for development/testing when backend is unavailable
export const mockStories = [
  {
    id: 1,
    authorName: "Sarah Johnson",
    content: "A young hero embarks on an epic quest to save their kingdom from an ancient darkness. With nothing but courage and determination, they journey through dangerous lands, meeting allies and facing formidable enemies.",
  },
  {
    id: 2,
    authorName: "Marcus Chen",
    content: "A mysterious artifact transports someone to a different era. They must navigate unfamiliar customs and technology while trying to find a way back home. Along the way, they discover that the past is not what history books taught them.",
  },
  {
    id: 3,
    authorName: "Elena Rodriguez",
    content: "Explorers discover a legendary city hidden beneath the clouds. Inside, they find advanced technology and civilizations that challenge everything they believed about human history. But the city holds dangerous secrets.",
  },
  {
    id: 4,
    authorName: "James Wilson",
    content: "A person begins hearing voices from their dreams. As they investigate, they realize these voices belong to people from parallel universes trying to communicate. What do they want, and why did they choose this person?",
  },
  {
    id: 5,
    authorName: "Amara Okafor",
    content: "In a world ravaged by environmental collapse, one person discovers a garden that shouldn't exist. The garden holds the key to saving humanity, but powerful forces will stop at nothing to keep it hidden.",
  },
];

// Simulate API delay
export const delay = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));
