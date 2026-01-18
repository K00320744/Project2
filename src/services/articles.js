// ================================
// In-memory article store (Mock API)
// ================================

let articles = [
  {
    id: 1,
    title: "New Anime Season Highlights - Winter 2025",
    summary: "Discover the most anticipated anime releases this winter season, from action-packed shonen to heartwarming slice-of-life.",
    tag: "ANIME",
    content: "The winter 2025 anime season brings an impressive lineup of new and returning series...",
    author: "ACG Nexus Editorial Team",
    date: "2025-01-10",
    views: 1250,
    image: "https://picsum.photos/seed/anime1/1200/600",
    category: "anime"
  },
  {
    id: 2,
    title: "Top 10 Indie Games You Missed in 2024",
    summary: "Hidden gems that deserve your attention - from innovative puzzle games to narrative masterpieces.",
    tag: "GAMES",
    content: "2024 was an incredible year for indie gaming. Here are the top 10 titles that flew under the radar...",
    author: "Gaming Weekly",
    date: "2025-01-09",
    views: 890,
    image: "https://picsum.photos/seed/game1/1200/600",
    category: "games"
  },
  {
    id: 3,
    title: "Anime Expo 2025 - What to Expect",
    summary: "Your complete guide to the biggest anime convention of the year, including guest announcements and exclusive events.",
    tag: "EVENTS",
    content: "Anime Expo 2025 is shaping up to be the biggest event yet...",
    author: "Event Coverage Team",
    date: "2025-01-08",
    views: 2100,
    image: "https://picsum.photos/seed/event1/1200/600",
    category: "events"
  },
  {
    id: 4,
    title: "Must-Read Manga of January 2025",
    summary: "From classic shonen to experimental seinen, here are this month's top manga recommendations.",
    tag: "MANGA",
    content: "January brings fresh releases and exciting continuing series...",
    author: "Manga Review Team",
    date: "2025-01-07",
    views: 670,
    image: "https://picsum.photos/seed/manga1/1200/600",
    category: "manga"
  },
  {
    id: 5,
    title: "Breaking: New Studio Ghibli Film Announced",
    summary: "Miyazaki returns with another masterpiece - everything we know so far about the upcoming fantasy epic.",
    tag: "ANIME",
    content: "In a surprise announcement, Studio Ghibli revealed their next feature film...",
    author: "ACG Nexus Editorial Team",
    date: "2025-01-06",
    views: 3400,
    image: "https://picsum.photos/seed/anime2/1200/600",
    category: "anime"
  },
  {
    id: 6,
    title: "Elden Ring DLC Review - Shadow of the Erdtree",
    summary: "FromSoftware's massive expansion delivers challenging new content and unforgettable boss battles.",
    tag: "GAMES",
    content: "Shadow of the Erdtree expands the Elden Ring universe in spectacular fashion...",
    author: "Gaming Weekly",
    date: "2025-01-05",
    views: 1580,
    image: "https://picsum.photos/seed/game2/1200/600",
    category: "games"
  },
  {
    id: 7,
    title: "Comiket 99 Highlights and Trends",
    summary: "A comprehensive look at the latest doujinshi trends and standout circles from Tokyo's biggest fan convention.",
    tag: "EVENTS",
    content: "Comiket 99 brought together thousands of creators and fans...",
    author: "Event Coverage Team",
    date: "2025-01-04",
    views: 950,
    image: "https://picsum.photos/seed/event2/1200/600",
    category: "events"
  },
  {
    id: 8,
    title: "One Piece Chapter 1100 - Analysis and Theories",
    summary: "Breaking down the latest revelations and what they mean for the final saga.",
    tag: "MANGA",
    content: "Chapter 1100 delivers shocking revelations about the world government...",
    author: "Manga Review Team",
    date: "2025-01-03",
    views: 2240,
    image: "https://picsum.photos/seed/manga2/1200/600",
    category: "manga"
  },
  {
    id: 9,
    title: "Voice Actor Spotlight: Rising Stars of 2025",
    summary: "Meet the talented newcomers bringing fresh voices to your favorite characters.",
    tag: "ANIME",
    content: "The anime industry continues to discover incredible new talent...",
    author: "ACG Nexus Editorial Team",
    date: "2025-01-02",
    views: 780,
    image: "https://picsum.photos/seed/anime3/1200/600",
    category: "anime"
  },
  {
    id: 10,
    title: "Final Fantasy XVI PC Port - Performance Analysis",
    summary: "Comprehensive testing reveals how the PC version stacks up against PS5.",
    tag: "GAMES",
    content: "Square Enix's PC port of Final Fantasy XVI has finally arrived...",
    author: "Gaming Weekly",
    date: "2025-01-01",
    views: 1120,
    image: "https://picsum.photos/seed/game3/1200/600",
    category: "games"
  },
  {
    id: 11,
    title: "Cosplay Competition Winners - Winter Con 2025",
    summary: "Celebrating the incredible craftsmanship and creativity of this year's cosplay champions.",
    tag: "EVENTS",
    content: "This year's cosplay competition featured stunning entries...",
    author: "Event Coverage Team",
    date: "2024-12-30",
    views: 1340,
    image: "https://picsum.photos/seed/event3/1200/600",
    category: "events"
  },
  {
    id: 12,
    title: "Chainsaw Man Part 2 - Where the Story Goes Next",
    summary: "Exploring the themes and character development in Fujimoto's ongoing masterpiece.",
    tag: "MANGA",
    content: "Chainsaw Man Part 2 continues to push boundaries...",
    author: "Manga Review Team",
    date: "2024-12-29",
    views: 1890,
    image: "https://picsum.photos/seed/manga3/1200/600",
    category: "manga"
  },
  {
    id: 13,
    title: "Demon Slayer Season 4 - Production Updates",
    summary: "Behind the scenes with Ufotable as they prepare the next arc for animation.",
    tag: "ANIME",
    content: "Ufotable continues to set new standards for anime production...",
    author: "ACG Nexus Editorial Team",
    date: "2024-12-28",
    views: 2670,
    image: "https://picsum.photos/seed/anime4/1200/600",
    category: "anime"
  },
  {
    id: 14,
    title: "Hades 2 Early Access Impressions",
    summary: "Supergiant Games returns with another roguelike masterpiece featuring Melinoë.",
    tag: "GAMES",
    content: "Hades 2 builds upon everything that made the original special...",
    author: "Gaming Weekly",
    date: "2024-12-27",
    views: 1450,
    image: "https://picsum.photos/seed/game4/1200/600",
    category: "games"
  },
  {
    id: 15,
    title: "Anime NYC 2025 - Panel Schedule Released",
    summary: "Mark your calendars - here's everything happening at this year's East Coast celebration.",
    tag: "EVENTS",
    content: "Anime NYC has unveiled an exciting lineup of panels and events...",
    author: "Event Coverage Team",
    date: "2024-12-26",
    views: 820,
    image: "https://picsum.photos/seed/event4/1200/600",
    category: "events"
  }
]

let nextId = 16

/* ================================
   Utils
================================ */

const delay = (ms = 300) =>
  new Promise(resolve => setTimeout(resolve, ms))

const clone = (data) => JSON.parse(JSON.stringify(data))

const sortByDateDesc = (list) =>
  [...list].sort((a, b) => new Date(b.date) - new Date(a.date))

const getCategoryFromTag = (tag) => {
  const map = {
    ANIME: 'anime',
    GAMES: 'games',
    EVENTS: 'events',
    MANGA: 'manga'
  }
  return map[tag] || 'general'
}

/* ================================
   Read APIs
================================ */

export async function getArticles(options = {}) {
  await delay()

  let result = [...articles]

  if (options.category) {
    result = result.filter(a => a.category === options.category)
  }

  if (options.tag) {
    result = result.filter(a => a.tag === options.tag)
  }

  return sortByDateDesc(result).map(clone)
}

export async function getArticle(id) {
  await delay(200)

  const article = articles.find(a => a.id == id)
  if (!article) return null

  article.views += 1

  return clone(article)
}

export async function searchArticles(query = '') {
  await delay()

  const q = query.toLowerCase().trim()
  if (!q) return getArticles()

  return sortByDateDesc(
    articles.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.tag.toLowerCase().includes(q)
    )
  ).map(clone)
}

export async function getArticlesByTag(tag) {
  await delay()
  return sortByDateDesc(
    articles.filter(a => a.tag === tag)
  ).map(clone)
}

export async function getArticlesByCategory(category) {
  await delay()
  return sortByDateDesc(
    articles.filter(a => a.category === category)
  ).map(clone)
}

/* ================================
   Write APIs
================================ */

export async function createArticle(data) {
  await delay(400)

  if (!data?.title || !data?.summary) {
    throw new Error('Title and summary are required')
  }

  const article = {
    id: nextId++,
    title: data.title,
    summary: data.summary,
    tag: data.tag || 'GENERAL',
    content: data.content || '',
    author: data.author || 'ACG Nexus Editorial Team',
    date: new Date().toISOString().split('T')[0],
    views: 0,
    image: data.image || `https://picsum.photos/seed/article${nextId}/1200/600`,
    category: data.category || getCategoryFromTag(data.tag)
  }

  articles.unshift(article)
  return clone(article)
}

export async function updateArticle(id, updates = {}) {
  await delay(400)

  const index = articles.findIndex(a => a.id == id)
  if (index === -1) {
    throw new Error(`Article ID ${id} not found`)
  }

  const current = articles[index]

  articles[index] = {
    ...current,
    ...updates,
    id: current.id,
    views: current.views,
    category:
      updates.category ||
      getCategoryFromTag(updates.tag) ||
      current.category
  }

  return clone(articles[index])
}

export async function deleteArticle(id) {
  await delay(300)

  const index = articles.findIndex(a => a.id == id)
  if (index === -1) {
    throw new Error(`Article ID ${id} not found`)
  }

  const removed = articles.splice(index, 1)[0]
  return clone(removed)
}

/* ================================
   Upload (Mock)
================================ */

export async function uploadImage(file) {
  await delay(800)

  if (!(file instanceof File)) {
    throw new Error('Invalid file')
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = e => resolve(e.target.result)
    reader.onerror = () => reject(new Error('Image upload failed'))

    reader.readAsDataURL(file)
  })
}

/* ================================
   Statistics
================================ */

export async function getStatistics() {
  await delay(200)

  const totalViews = articles.reduce((sum, a) => sum + a.views, 0)
  const avgViews = articles.length
    ? Math.round(totalViews / articles.length)
    : 0

  const categoryStats = articles.reduce((acc, a) => {
    const cat = a.category || 'general'
    acc[cat] = (acc[cat] || 0) + 1
    return acc
  }, {})

  return {
    totalArticles: articles.length,
    totalViews,
    avgViews,
    categoryStats,
    recentArticles: articles.slice(0, 5).map(clone)
  }
}