import { ChangeEvent, MouseEvent, useEffect, useMemo, useState } from 'react';

type SocialPost = {
  id: string;
  author: string;
  region: string;
  platform: 'Instagram' | 'Facebook' | 'X' | 'TikTok' | 'Reddit';
  text: string;
  date: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  hashtags: string[];
  reason: string;
  reelDescription: string;
  videoUrl: string;
  reach: number;
  views: number;
  engagement: number;
};

const regions = ['All', 'East', 'West', 'North', 'South'];
const platforms = ['All', 'Instagram', 'Facebook', 'X', 'TikTok', 'Reddit'];

const groupByRegion = (items: SocialPost[]) =>
  items.reduce<Record<string, number>>((acc, item) => {
    acc[item.region] = (acc[item.region] || 0) + 1;
    return acc;
  }, {});

const groupByPlatform = (items: SocialPost[]) =>
  items.reduce<Record<string, number>>((acc, item) => {
    acc[item.platform] = (acc[item.platform] || 0) + 1;
    return acc;
  }, {});

const App = () => {
  const [region, setRegion] = useState('All');
  const [platform, setPlatform] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [sortAsc, setSortAsc] = useState(false);
  const [activeTab, setActiveTab] = useState<'search' | 'results' | 'add-video'>('search');
  const [videoUrl, setVideoUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [postsState, setPostsState] = useState<SocialPost[]>([]);
  const [formData, setFormData] = useState({
    platform: '',
    region: '',
    author: '',
    text: '',
    hashtags: [] as string[],
    reason: '',
    reelDescription: '',
    reach: 0,
    views: 0,
    engagement: 0
  });

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPostsState(data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleVideoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);

    // Simulate video analysis
    setTimeout(() => {
      const mockAnalysis = analyzeVideoFile(file);
      setFormData(mockAnalysis);
      setAnalyzing(false);
    }, 2000);
  };

  const analyzeVideoUrl = async () => {
    if (!videoUrl) return;

    setAnalyzing(true);

    // Simulate URL analysis
    setTimeout(() => {
      const mockAnalysis = analyzeVideoUrlData(videoUrl);
      setFormData(mockAnalysis);
      setAnalyzing(false);
    }, 2000);
  };

  const analyzeVideoFile = (file: File) => {
    // Mock analysis based on file name and metadata
    const fileName = file.name.toLowerCase();

    // Extract hashtags from filename (mock)
    const extractedHashtags = [];
    if (fileName.includes('sunrise')) extractedHashtags.push('#sunrise', '#nature');
    if (fileName.includes('traffic')) extractedHashtags.push('#traffic', '#update');
    if (fileName.includes('market')) extractedHashtags.push('#market', '#local');
    if (fileName.includes('exam')) extractedHashtags.push('#education', '#study');

    // Mock platform detection
    let platform = 'Instagram';
    if (fileName.includes('tweet') || fileName.includes('x')) platform = 'X';
    if (fileName.includes('facebook') || fileName.includes('fb')) platform = 'Facebook';
    if (fileName.includes('tiktok') || fileName.includes('reel')) platform = 'TikTok';
    if (fileName.includes('reddit')) platform = 'Reddit';

    // Mock region detection
    let region = 'East';
    if (fileName.includes('south')) region = 'South';
    if (fileName.includes('west')) region = 'West';
    if (fileName.includes('north')) region = 'North';

    return {
      platform,
      region,
      author: 'Auto-detected Author',
      text: `Video content about ${fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ")}`,
      hashtags: extractedHashtags,
      reason: 'Automatically detected from video content and metadata',
      reelDescription: `Video file: ${file.name} (${(file.size / 1024 / 1024).toFixed(1)}MB)`,
      reach: Math.floor(Math.random() * 50000) + 1000,
      views: Math.floor(Math.random() * 30000) + 500,
      engagement: Math.floor(Math.random() * 5000) + 100
    };
  };

  const analyzeVideoUrlData = (url: string) => {
    const urlLower = url.toLowerCase();

    // Extract platform from URL
    let platform = 'Instagram';
    if (urlLower.includes('twitter.com') || urlLower.includes('x.com')) platform = 'X';
    if (urlLower.includes('facebook.com')) platform = 'Facebook';
    if (urlLower.includes('tiktok.com')) platform = 'TikTok';
    if (urlLower.includes('reddit.com')) platform = 'Reddit';

    // Mock content analysis based on URL patterns
    const extractedHashtags = [];
    if (urlLower.includes('sunrise')) extractedHashtags.push('#sunrise', '#nature');
    if (urlLower.includes('traffic')) extractedHashtags.push('#traffic', '#update');
    if (urlLower.includes('market')) extractedHashtags.push('#market', '#local');
    if (urlLower.includes('exam')) extractedHashtags.push('#education', '#study');

    let region = 'East';
    if (urlLower.includes('south')) region = 'South';
    if (urlLower.includes('west')) region = 'West';
    if (urlLower.includes('north')) region = 'North';

    let text = 'Automatically extracted post content from video URL';
    let reason = 'Content analysis from video metadata and URL patterns';
    let reelDescription = 'Video content extracted from provided URL';

    // Specific content based on URL patterns
    if (urlLower.includes('sunrise')) {
      text = 'Beautiful sunrise over the mountains this morning!';
      reason = 'Sharing personal experience and promoting local tourism';
      reelDescription = 'Short video clip of the sunrise with calming music';
    } else if (urlLower.includes('traffic')) {
      text = 'Traffic delays due to ongoing incident';
      reason = 'Real-time traffic updates for commuters';
      reelDescription = 'Live traffic camera footage';
    } else if (urlLower.includes('market')) {
      text = 'New pop-up market opening in the arts district';
      reason = 'Promoting local businesses and cultural events';
      reelDescription = 'Market tour with vendor interviews';
    }

    return {
      platform,
      region,
      author: 'Auto-detected Author',
      text,
      hashtags: extractedHashtags,
      reason,
      reelDescription,
      reach: Math.floor(Math.random() * 50000) + 1000,
      views: Math.floor(Math.random() * 30000) + 500,
      engagement: Math.floor(Math.random() * 5000) + 100
    };
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const newPost: SocialPost = {
      id: `${Date.now()}`,
      author: formData.author,
      region: formData.region as 'East' | 'West' | 'North' | 'South',
      platform: formData.platform as 'Instagram' | 'Facebook' | 'X' | 'TikTok' | 'Reddit',
      text: formData.text,
      date: new Date().toISOString(),
      sentiment: 'Neutral',
      hashtags: formData.hashtags,
      reason: formData.reason,
      reelDescription: formData.reelDescription,
      videoUrl: videoUrl || '#',
      reach: formData.reach,
      views: formData.views,
      engagement: formData.engagement
    };

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newPost)
      });

      if (!response.ok) {
        throw new Error('Failed to save post');
      }

      const savedPost = await response.json();
      setPostsState((currentPosts) => [...currentPosts, savedPost]);
      alert('Video post added successfully!');
    } catch (error) {
      console.error('Failed to save post:', error);
      alert('Unable to add video post.');
    }

    // Reset form
    setFormData({
      platform: '',
      region: '',
      author: '',
      text: '',
      hashtags: [],
      reason: '',
      reelDescription: '',
      reach: 0,
      views: 0,
      engagement: 0
    });
    setVideoUrl('');
  };

  const availableDates = useMemo(() => {
    const dates = Array.from(
      new Set(postsState.map((post) => post.date.slice(0, 10)))
    ).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    return dates;
  }, [postsState]);

  const chronologicalPosts = useMemo(() => {
    return [...postsState].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [postsState]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const isHashtagSearch = normalizedQuery.startsWith('#');

    if (!normalizedQuery && !selectedDate) {
      return [];
    }

    return postsState
      .filter((post) => {
        const matchesRegion = region === 'All' || post.region === region;
        const matchesPlatform = selectedDate ? true : (platform === 'All' || post.platform === platform);
        const matchesDate = selectedDate === '' || post.date.startsWith(selectedDate);
        const matchesHashtag = post.hashtags.some((tag) => tag.toLowerCase().includes(normalizedQuery));
        const matchesText =
          post.text.toLowerCase().includes(normalizedQuery) ||
          post.author.toLowerCase().includes(normalizedQuery) ||
          post.reason.toLowerCase().includes(normalizedQuery) ||
          post.reelDescription.toLowerCase().includes(normalizedQuery);

        if (selectedDate && normalizedQuery) {
          return matchesRegion && matchesPlatform && matchesDate && (isHashtagSearch ? matchesHashtag : matchesText || matchesHashtag);
        }

        if (selectedDate) {
          return matchesRegion && matchesDate;
        }

        return matchesRegion && matchesPlatform && (isHashtagSearch ? matchesHashtag : matchesText || matchesHashtag);
      })
      .sort((a, b) =>
        sortAsc
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime()
      );
  }, [region, platform, query, selectedDate, sortAsc]);

  const regionCounts = useMemo(() => groupByRegion(filteredPosts), [filteredPosts]);
  const platformCounts = useMemo(() => groupByPlatform(filteredPosts), [filteredPosts]);

  return (
    <div className="app-shell">
      <header className="hero hero-search">
        <div>
          <p className="eyebrow">Social Media Search Database</p>
          <h1>Search by hashtag, keyword, or reel intent</h1>
          <div className="search-bar">
            <input
              type="search"
              placeholder="Search hashtags like #exampaper, #warreport, or #incident"
              value={query}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)}
            />
            <button
              className="sort-button"
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                event.preventDefault();
                setSortAsc((value: boolean) => !value);
              }}
            >
              {sortAsc ? 'Oldest first' : 'Newest first'}
            </button>
          </div>
          <div className="hint-row">
            <span>Hint:</span> search with hashtags or keywords, or click a date to see all platform news for that day in chronological order.
          </div>
        </div>
      </header>

      <nav className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          Search & Filters
        </button>
        <button
          className={`tab-button ${activeTab === 'results' ? 'active' : ''}`}
          onClick={() => setActiveTab('results')}
        >
          Results ({filteredPosts.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'add-video' ? 'active' : ''}`}
          onClick={() => setActiveTab('add-video')}
        >
          Add Video
        </button>
      </nav>

      {activeTab === 'search' && (
        <section className="filters-panel">
          <div className="filter-card">
            <label>Region</label>
            <select value={region} onChange={(event: ChangeEvent<HTMLSelectElement>) => setRegion(event.target.value)}>
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-card">
            <label>Platform</label>
            <select value={platform} onChange={(event: ChangeEvent<HTMLSelectElement>) => setPlatform(event.target.value)}>
              {platforms.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-card filter-calendar-card">
            <label>Choose a day</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setSelectedDate(event.target.value)}
            />
            <div className="date-calendar">
              {availableDates.map((date) => (
                <button
                  key={date}
                  type="button"
                  className={selectedDate === date ? 'calendar-day selected' : 'calendar-day'}
                  onClick={() => setSelectedDate(date)}
                >
                  {new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'results' && (
        <section className="results-panel">
          {query === '' && selectedDate === '' ? (
            <div className="empty-state">
              <h2>Search-ready social media database</h2>
              <p>Use the search bar or click a date to filter posts by hashtag, keyword, or day.</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="empty-state">
              <h2>No matching posts found</h2>
              <p>Try a different hashtag, keyword, or date to broaden your search.</p>
            </div>
          ) : (
            <>
              <div className="results-summary">
                <div>
                  <strong>{filteredPosts.length}</strong> results found
                </div>
                <div className="summary-tags">
                  <span>{region}</span>
                  <span>{selectedDate ? 'All Platforms' : platform}</span>
                  {selectedDate && <span>{new Date(selectedDate).toLocaleDateString()}</span>}
                </div>
              </div>
              <div className="posts-grid">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="post-card">
                    <div className="post-header">
                      <div>
                        <h3>{post.platform}</h3>
                        <p>{new Date(post.date).toLocaleDateString()} • {new Date(post.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        <p>{post.region} region</p>
                      </div>
                      <span className={`sentiment-pill ${post.sentiment.toLowerCase()}`}>
                        {post.sentiment}
                      </span>
                    </div>

                    <p className="post-text">{post.text}</p>
                    <div className="post-meta">
                      <p><strong>Posted by:</strong> {post.author}</p>
                      <p><strong>Why posted:</strong> {post.reason}</p>
                      <p><strong>Reel:</strong> {post.reelDescription}</p>
                      <p><strong>Hashtags:</strong> {post.hashtags.join(' ')}</p>
                    </div>
                    <div className="video-row">
                      <span className="video-chip">Video relevant</span>
                      <a href={post.videoUrl} target="_blank" rel="noreferrer" className="video-link">
                        Open video source
                      </a>
                    </div>
                    <div className="analytics-row">
                      <div className="metric">
                        <span className="metric-label">Reach</span>
                        <span className="metric-value">{post.reach.toLocaleString()}</span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Views</span>
                        <span className="metric-value">{post.views.toLocaleString()}</span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">Engagement</span>
                        <span className="metric-value">{post.engagement.toLocaleString()}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {activeTab === 'add-video' && (
        <section className="add-video-panel">
          <div className="add-video-form">
            <h2>Add New Video Post</h2>
            <div className="upload-section">
              <div className="upload-options">
                <div className="upload-option">
                  <h3>Upload Video File</h3>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="file-input"
                  />
                  <p>Supported formats: MP4, MOV, AVI, WebM</p>
                </div>
                <div className="upload-option">
                  <h3>Or Enter Video URL</h3>
                  <input
                    type="url"
                    placeholder="https://example.com/video"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="url-input"
                  />
                  <button
                    type="button"
                    onClick={analyzeVideoUrl}
                    className="analyze-button"
                    disabled={!videoUrl}
                  >
                    Analyze Video
                  </button>
                </div>
              </div>
              {analyzing && (
                <div className="analyzing-status">
                  <div className="spinner"></div>
                  <p>Analyzing video and extracting details...</p>
                </div>
              )}
            </div>

            <form className="video-form" onSubmit={handleSubmit}>
              <p className="backend-note">
                Only the video file or URL is required. The remaining details will be populated by the backend.
              </p>

              {formData.platform && (
                <div className="analysis-preview">
                  <h3>Extracted Post Details</h3>
                  <div className="analysis-grid">
                    <div>
                      <strong>Platform:</strong> {formData.platform}
                    </div>
                    <div>
                      <strong>Region:</strong> {formData.region}
                    </div>
                    <div>
                      <strong>Author:</strong> {formData.author}
                    </div>
                    <div>
                      <strong>Hashtags:</strong> {formData.hashtags.join(' ')}
                    </div>
                    <div>
                      <strong>Reason:</strong> {formData.reason}
                    </div>
                    <div>
                      <strong>Reel Description:</strong> {formData.reelDescription}
                    </div>
                    <div>
                      <strong>Reach:</strong> {formData.reach.toLocaleString()}</div>
                    <div>
                      <strong>Views:</strong> {formData.views.toLocaleString()}</div>
                    <div>
                      <strong>Engagement:</strong> {formData.engagement.toLocaleString()}</div>
                  </div>
                </div>
              )}

              <button type="submit" className="submit-button" disabled={!formData.platform || analyzing}>
                Add Video Post
              </button>
            </form>
              <section className="chronology-panel">
                <h3>All Videos in Chronological Order</h3>
                <div className="chronology-list">
                  {chronologicalPosts.map((post) => (
                    <article key={post.id} className="chronology-item">
                      <div className="chronology-header">
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                        <strong>{post.platform}</strong>
                      </div>
                      <p>{post.text}</p>
                      <div className="chronology-meta">
                        <span>{post.region}</span>
                        <span>{post.hashtags.join(' ')}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
        </section>
      )}

    </div>
  );
};

export default App;
