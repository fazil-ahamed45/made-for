import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || 'social_media_dashboard';

const client = mongoUri
  ? new MongoClient(mongoUri, {
      serverApi: {
        version: '1',
        strict: true,
        deprecationErrors: true,
      },
    })
  : null;

const seedPosts = [
  {
    id: '1',
    author: 'Aisha K.',
    region: 'East',
    platform: 'Instagram',
    text: 'City park reopening boosts local small businesses and tourism.',
    date: '2026-04-01T09:24:00',
    sentiment: 'Positive',
    hashtags: ['#localnews', '#community', '#parkopen'],
    reason: 'Share positive community updates and attract visitors.',
    reelDescription: 'Video walkthrough of the newly reopened park, highlighting vendors and families.',
    videoUrl: 'https://example.com/video/1',
    reach: 15420,
    views: 8920,
    engagement: 245,
  },
  {
    id: '2',
    author: 'Carlos M.',
    region: 'South',
    platform: 'X',
    text: 'Severe weather warning across the southern provinces today.',
    date: '2026-04-02T14:12:00',
    sentiment: 'Negative',
    hashtags: ['#stormalert', '#weatherupdate'],
    reason: 'Inform local followers about urgent weather conditions.',
    reelDescription: 'A short clip showing heavy clouds and recommended safety measures.',
    videoUrl: 'https://example.com/video/2',
    reach: 45200,
    views: 32100,
    engagement: 5670,
  },
  {
    id: '3',
    author: 'Mei L.',
    region: 'North',
    platform: 'Facebook',
    text: 'Local community group is coordinating a cleanup campaign.',
    date: '2026-04-02T10:40:00',
    sentiment: 'Positive',
    hashtags: ['#cleanup', '#northneighbors', '#giveback'],
    reason: 'Raise awareness and recruit volunteers for a community event.',
    reelDescription: 'A quick reel showing the group gathering supplies and meeting volunteers.',
    videoUrl: 'https://example.com/video/3',
    reach: 8900,
    views: 6700,
    engagement: 1450,
  },
  {
    id: '4',
    author: 'John S.',
    region: 'West',
    platform: 'Instagram',
    text: 'Traffic delays near the western highway after a commuter incident.',
    date: '2026-04-03T08:55:00',
    sentiment: 'Neutral',
    hashtags: ['#traffic', '#westernhighway'],
    reason: 'Alert commuters and share a timely update.',
    reelDescription: 'A clip of the highway from a safe distance, showing congestion and detour signs.',
    videoUrl: 'https://example.com/video/4',
    reach: 23400,
    views: 18900,
    engagement: 3200,
  },
  {
    id: '5',
    author: 'Nina A.',
    region: 'East',
    platform: 'TikTok',
    text: 'Volunteers are offering free tutoring for students this weekend.',
    date: '2026-04-04T17:30:00',
    sentiment: 'Positive',
    hashtags: ['#tutoring', '#education', '#freehelp'],
    reason: 'Promote volunteer opportunities and support education.',
    reelDescription: 'A storytelling reel featuring tutors, classrooms, and sign-up information.',
    videoUrl: 'https://example.com/video/5',
    reach: 15600,
    views: 12800,
    engagement: 2890,
  },
  {
    id: '6',
    author: 'Raj P.',
    region: 'South',
    platform: 'Facebook',
    text: 'Neighborhood watch meeting to discuss safety improvements.',
    date: '2026-04-04T12:05:00',
    sentiment: 'Neutral',
    hashtags: ['#safety', '#communitymeeting'],
    reason: 'Share civic engagement and invite neighborhood participation.',
    reelDescription: 'A short clip of the meeting venue and conversation highlights.',
    videoUrl: 'https://example.com/video/6',
    reach: 7800,
    views: 5900,
    engagement: 1230,
  },
  {
    id: '7',
    author: 'Sofia R.',
    region: 'West',
    platform: 'Instagram',
    text: 'New pop-up market opens in the western arts district.',
    date: '2026-04-05T11:10:00',
    sentiment: 'Positive',
    hashtags: ['#popupmarket', '#artdistrict', '#smallbiz'],
    reason: 'Showcase local culture and encourage market attendance.',
    reelDescription: 'A lively video of the market stalls, artists, and weekend crowds.',
    videoUrl: 'https://example.com/video/7',
    reach: 18700,
    views: 14200,
    engagement: 3650,
  },
  {
    id: '8',
    author: 'Aman S.',
    region: 'North',
    platform: 'Facebook',
    text: 'High school students protest leaked exam paper incident ahead of board exams.',
    date: '2026-04-06T09:20:00',
    sentiment: 'Negative',
    hashtags: ['#exampaper', '#leak', '#educationnews'],
    reason: 'Share the latest incident and pressure authorities for transparency.',
    reelDescription: 'A news clip showing student marches and statements from school officials.',
    videoUrl: 'https://example.com/video/8',
    reach: 67800,
    views: 52300,
    engagement: 12400,
  },
  {
    id: '9',
    author: 'Leila P.',
    region: 'South',
    platform: 'X',
    text: 'Tension rises with border incident coverage; eyewitness video from the scene.',
    date: '2026-04-06T13:45:00',
    sentiment: 'Neutral',
    hashtags: ['#borderincident', '#breakingnews', '#warreport'],
    reason: 'Report on the latest incident and share footage from local sources.',
    reelDescription: 'A curated clip of the border area with eyewitness narration and updates.',
    videoUrl: 'https://example.com/video/9',
    reach: 89500,
    views: 67400,
    engagement: 15600,
  },
  {
    id: '10',
    author: 'Zara K.',
    region: 'East',
    platform: 'TikTok',
    text: 'Exam preparation tips and live analysis after exam paper controversy in regional schools.',
    date: '2026-04-07T08:30:00',
    sentiment: 'Positive',
    hashtags: ['#examtips', '#education', '#newsupdate'],
    reason: 'Provide study help and capture audience interest after news coverage.',
    reelDescription: 'A short guide video for students with actionable exam strategies.',
    videoUrl: 'https://example.com/video/10',
    reach: 34200,
    views: 28900,
    engagement: 6780,
  },
  {
    id: '11',
    author: 'Maya D.',
    region: 'North',
    platform: 'Instagram',
    text: 'Wildfire containment teams make progress after two days of persistent smoke.',
    date: '2026-04-07T16:00:00',
    sentiment: 'Neutral',
    hashtags: ['#wildfire', '#emergency', '#northnews'],
    reason: 'Share an update on the ongoing natural disaster and response efforts.',
    reelDescription: 'A reel capturing firefighters in action and controlled burn lines.',
    videoUrl: 'https://example.com/video/11',
    reach: 51200,
    views: 41700,
    engagement: 9310,
  },
  {
    id: '12',
    author: 'Tariq Z.',
    region: 'South',
    platform: 'Facebook',
    text: 'Health officials announce new vaccination sites for the upcoming flu season.',
    date: '2026-04-08T10:15:00',
    sentiment: 'Positive',
    hashtags: ['#healthnews', '#vaccinations', '#publicservice'],
    reason: 'Notify the community about expanded access to healthcare services.',
    reelDescription: 'A short informational video showing clinic locations and appointment details.',
    videoUrl: 'https://example.com/video/12',
    reach: 22300,
    views: 17900,
    engagement: 2610,
  },
  {
    id: '13',
    author: 'Nora G.',
    region: 'West',
    platform: 'TikTok',
    text: 'Reporter shares live coverage from the coastal cleanup as volunteers collect tons of waste.',
    date: '2026-04-08T14:05:00',
    sentiment: 'Positive',
    hashtags: ['#coastalcleanup', '#environment', '#reelnews'],
    reason: 'Highlight environmental action and community participation through a visual reel.',
    reelDescription: 'A fast-paced reel of volunteers working on the shore and recovered debris.',
    videoUrl: 'https://example.com/video/13',
    reach: 24700,
    views: 20300,
    engagement: 4210,
  },
  {
    id: '14',
    author: 'Ethan L.',
    region: 'East',
    platform: 'X',
    text: 'Airport delays persist after mechanical issues leave passengers waiting on the tarmac.',
    date: '2026-04-09T07:35:00',
    sentiment: 'Negative',
    hashtags: ['#airportdelay', '#travelnews', '#commuters'],
    reason: 'Report travel disruption and passenger reaction.',
    reelDescription: 'A video snippet showing crowded gates and announcements at the terminal.',
    videoUrl: 'https://example.com/video/14',
    reach: 48600,
    views: 32900,
    engagement: 7200,
  },
  {
    id: '15',
    author: 'Priya S.',
    region: 'North',
    platform: 'Instagram',
    text: 'Local school wins national robotics championship after months of innovation.',
    date: '2026-04-09T13:20:00',
    sentiment: 'Positive',
    hashtags: ['#schoolnews', '#robotics', '#innovation'],
    reason: 'Celebrate student achievement and inspire STEM interest.',
    reelDescription: 'A highlight reel of the team presenting their robot and receiving their award.',
    videoUrl: 'https://example.com/video/15',
    reach: 31200,
    views: 24500,
    engagement: 5980,
  },
  {
    id: '16',
    author: 'Olivia K.',
    region: 'West',
    platform: 'Facebook',
    text: 'City council debates a new transit plan to reduce commute times by 2027.',
    date: '2026-04-10T09:10:00',
    sentiment: 'Neutral',
    hashtags: ['#transit', '#localnews', '#transportation'],
    reason: 'Cover civic discussion and policy updates for local residents.',
    reelDescription: 'A recap video of the council session and community commentary.',
    videoUrl: 'https://example.com/video/16',
    reach: 16800,
    views: 11900,
    engagement: 2120,
  },
  {
    id: '17',
    author: 'Hassan A.',
    region: 'South',
    platform: 'TikTok',
    text: 'Quick reel showing the launch of the new solar park and community energy benefits.',
    date: '2026-04-10T18:25:00',
    sentiment: 'Positive',
    hashtags: ['#solarenergy', '#renewables', '#greennews'],
    reason: 'Promote sustainability and highlight infrastructure progress.',
    reelDescription: 'Drone footage of solar arrays with a voiceover on clean energy impact.',
    videoUrl: 'https://example.com/video/17',
    reach: 27200,
    views: 21600,
    engagement: 4590,
  },
  {
    id: '18',
    author: 'Lena B.',
    region: 'East',
    platform: 'X',
    text: 'Breaking investigation reveals new details about major procurement fraud case.',
    date: '2026-04-11T11:50:00',
    sentiment: 'Negative',
    hashtags: ['#investigation', '#breakingnews', '#fraud'],
    reason: 'Inform followers about ongoing accountability and public sector review.',
    reelDescription: 'A short news reel summarizing the investigation with source documents.',
    videoUrl: 'https://example.com/video/18',
    reach: 91200,
    views: 74900,
    engagement: 18420,
  },
  {
    id: '19',
    author: 'Kai M.',
    region: 'North',
    platform: 'Instagram',
    text: 'Festival organizers share the final line-up for the weekend arts celebration.',
    date: '2026-04-11T15:05:00',
    sentiment: 'Positive',
    hashtags: ['#festival', '#artsnews', '#eventupdate'],
    reason: 'Promote the upcoming festival and drive attendance through social media.',
    reelDescription: 'A teaser reel with featured performers and event highlights.',
    videoUrl: 'https://example.com/video/19',
    reach: 35600,
    views: 29100,
    engagement: 5220,
  },
  {
    id: '20',
    author: 'Avery J.',
    region: 'South',
    platform: 'Facebook',
    text: 'Photojournalist shares a reel from the flood relief distribution center.',
    date: '2026-04-12T08:45:00',
    sentiment: 'Neutral',
    hashtags: ['#floodrelief', '#humanitarian', '#newsreel'],
    reason: 'Document on-the-ground relief efforts and support local communities.',
    reelDescription: 'A compassionate video showing volunteers distributing supplies to affected families.',
    videoUrl: 'https://example.com/video/20',
    reach: 48500,
    views: 37000,
    engagement: 9200,
  },
];

const localPosts = [...seedPosts];
let postsCollection = null;
let useMongo = false;

const normalizeQueryValue = (value) => {
  if (Array.isArray(value)) return value[0];
  return value || '';
};

const ensureSeeded = async () => {
  if (!postsCollection) return;
  const count = await postsCollection.countDocuments();
  if (count === 0) {
    await postsCollection.insertMany(seedPosts);
    console.log('Seeded initial social post data to MongoDB');
  }
};

const connectMongo = async () => {
  if (!client) {
    console.warn('MONGODB_URI is not configured; using in-memory fallback data.');
    return;
  }

  try {
    await client.connect();
    const db = client.db(dbName);
    postsCollection = db.collection('posts');
    await ensureSeeded();
    useMongo = true;
    console.log('Connected to MongoDB and ready to serve posts.');
  } catch (error) {
    console.warn('MongoDB unavailable, using in-memory fallback data.', error?.message ?? error);
  }
};

await connectMongo();

app.use(cors());
app.use(express.json());

const filterLocalPosts = ({ region, platform, date, q }) => {
  const regionValue = normalizeQueryValue(region);
  const platformValue = normalizeQueryValue(platform);
  const dateValue = normalizeQueryValue(date);
  const queryValue = normalizeQueryValue(q).trim().toLowerCase();
  const isHashtagSearch = queryValue.startsWith('#');

  return localPosts.filter((post) => {
    if (regionValue && regionValue !== 'All' && post.region !== regionValue) return false;
    if (platformValue && platformValue !== 'All' && post.platform !== platformValue) return false;
    if (dateValue && !post.date.startsWith(dateValue)) return false;

    if (!queryValue) return true;

    const matchesHashtag = post.hashtags.some((tag) => tag.toLowerCase().includes(queryValue));
    if (isHashtagSearch) return matchesHashtag;

    const matchesText =
      post.text.toLowerCase().includes(queryValue) ||
      post.author.toLowerCase().includes(queryValue) ||
      post.reason.toLowerCase().includes(queryValue) ||
      post.reelDescription.toLowerCase().includes(queryValue);

    return matchesText || matchesHashtag;
  });
};

app.get('/api/posts', async (req, res) => {
  const region = normalizeQueryValue(req.query.region);
  const platform = normalizeQueryValue(req.query.platform);
  const date = normalizeQueryValue(req.query.date);
  const q = normalizeQueryValue(req.query.q);

  if (useMongo && postsCollection) {
    const filters = {};
    if (region && region !== 'All') filters.region = region;
    if (platform && platform !== 'All') filters.platform = platform;
    if (date) filters.date = { $regex: `^${date}` };
    if (q) {
      filters.$or = [
        { text: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { reason: { $regex: q, $options: 'i' } },
        { reelDescription: { $regex: q, $options: 'i' } },
        { hashtags: { $regex: q, $options: 'i' } },
      ];
    }

    try {
      const results = await postsCollection.find(filters).sort({ date: -1 }).toArray();
      return res.json(results);
    } catch (error) {
      console.error('MongoDB fetch failed, falling back to local data:', error);
    }
  }

  const results = filterLocalPosts({ region, platform, date, q }).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  res.json(results);
});

app.post('/api/posts', async (req, res) => {
  const post = req.body;
  if (!post || !post.platform || !post.region || !post.text) {
    return res.status(400).json({ message: 'Missing required post data' });
  }

  if (useMongo && postsCollection) {
    const created = await postsCollection.insertOne(post);
    return res.status(201).json({ ...post, _id: created.insertedId });
  }

  localPosts.push(post);
  res.status(201).json(post);
});

app.listen(port, () => {
  console.log(`MongoDB API server running on http://localhost:${port}`);
});
