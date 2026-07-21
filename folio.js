<<<<<<< HEAD
const { useState, useEffect, useRef } = React;

const portfolioData = {
  name: "Aavash Poudel",
  title: "Full-Stack Developer & Creative Engineer",
  location: "Kirksville, MO",
  githubUrl: "https://github.com/aavash514",
  skills: ["React", "TypeScript", "Python", "TensorFlow", "Node.js", "SQL", "MongoDB", "AWS"],
  audioTracks: [
    {
      id: "track-2",
      trackNo: "01",
      title: "WasteNot",
      subtitle: "AI Food Waste Analytics Platform",
      tech: ["Python", "TensorFlow", "Flask", "React", "MongoDB"],
      description: "Award-winning application built at Boeing x TruHacks featuring a CNN pipeline for automated food waste categorization.",
      highlights: [
        "Trained CNN achieving 90% accuracy on 5,000+ food images",
        "Flask REST API with JWT auth and real-time analytics",
        "Built and deployed high-performance MVP in 24 hours"
      ],
      github: "https://github.com/aavash514",
      songName: "The Night We Met",
      artist: "Lord Huron",
      albumArt: "./avatar.PNG"
    }
  ]
};

const activeSong = {
  name: "The Night We Met",
  artist: "Lord Huron",
  ytId: "KtlgYxa6BMU"
};

const vinylStylesMap = {
  classic: { bg: 'bg-stone-950', border: 'border-stone-800', label: 'Classic Black' },
  neon: { bg: 'bg-emerald-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]', border: 'border-emerald-600', label: 'Neon Green' },
  glow: { bg: 'bg-amber-900 shadow-[0_0_25px_rgba(245,158,11,0.6)]', border: 'border-amber-400', label: 'Amber Glow' },
  translucent: { bg: 'bg-zinc-900/90 backdrop-blur-md', border: 'border-zinc-500', label: 'Smoke Vinyl' }
};

function PixelBoyIntro({ onAnimationComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let frame = 0;
    let xPos = -30;
    let state = 'walking';
    let animationId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#262626';
      ctx.fillRect(0, 110, canvas.width, 2);
      
      if (state !== 'idle') {
        ctx.fillStyle = '#404040';
        ctx.fillRect(145, 80, 4, 30);
        ctx.fillRect(140, 78, 14, 3);
      }

      if (state === 'walking') {
        xPos += 0.7; 
        if (xPos >= 115) {
          xPos = 115;
          state = 'picking_up';
          setTimeout(() => {
            state = 'idle';
            onAnimationComplete();
          }, 1600);
        }
      }

      const walkCycle = Math.floor(frame / 10) % 4;
      const bodyBounce = (state === 'walking' && (walkCycle === 1 || walkCycle === 3)) ? -2 : 0;
      const idleHeadBounce = (state === 'idle' && Math.floor(frame / 25) % 2 === 0) ? -1 : 0;

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(xPos + 10, 45 + bodyBounce + idleHeadBounce, 16, 16); 
      
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(xPos + 8, 38 + bodyBounce + idleHeadBounce, 20, 10);
      ctx.fillRect(xPos + 6, 42 + bodyBounce + idleHeadBounce, 4, 10);
      ctx.fillRect(xPos + 26, 42 + bodyBounce + idleHeadBounce, 3, 8);

      ctx.fillStyle = '#d97706'; 
      ctx.fillRect(xPos + 8, 61 + bodyBounce, 20, 24);

      ctx.fillStyle = '#b45309';
      if (state === 'picking_up') {
        ctx.fillRect(xPos + 24, 52, 6, 16);
        ctx.fillRect(xPos + 2, 63, 6, 18);
      } else {
        ctx.fillRect(xPos + 2, 63 + bodyBounce, 6, 18);
        ctx.fillRect(xPos + 28, 63 + bodyBounce, 6, 18);
      }

      ctx.fillStyle = '#171717';
      if (state === 'walking') {
        if (walkCycle === 0) {
          ctx.fillRect(xPos + 10, 85, 6, 22);
          ctx.fillRect(xPos + 20, 85, 6, 22);
        } else if (walkCycle === 1) {
          ctx.fillRect(xPos + 6, 85, 6, 20);
          ctx.fillRect(xPos + 22, 85, 6, 20);
        } else if (walkCycle === 2) {
          ctx.fillRect(xPos + 12, 85, 6, 22);
          ctx.fillRect(xPos + 18, 85, 6, 22);
        } else {
          ctx.fillRect(xPos + 22, 85, 6, 20);
          ctx.fillRect(xPos + 6, 85, 6, 20);
        }
      } else {
        ctx.fillRect(xPos + 10, 85, 6, 22);
        ctx.fillRect(xPos + 20, 85, 6, 22);
      }

      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(xPos + 8, 103, 8, 4);
      ctx.fillRect(xPos + 20, 103, 8, 4);

      ctx.fillStyle = '#ef4444';
      if (state === 'walking') {
        ctx.fillRect(142, 70, 10, 3);
        ctx.fillRect(141, 73, 3, 6);
        ctx.fillRect(149, 73, 3, 6);
      } else if (state === 'picking_up') {
        ctx.fillRect(xPos + 8, 38, 20, 3);
        ctx.fillRect(xPos + 6, 41, 4, 8);
        ctx.fillRect(xPos + 26, 41, 4, 8);
      } else if (state === 'idle') {
        ctx.fillRect(xPos + 8, 40 + idleHeadBounce, 20, 4); 
        ctx.fillRect(xPos + 6, 44 + idleHeadBounce, 4, 8); 
        ctx.fillRect(xPos + 26, 44 + idleHeadBounce, 4, 8);

        ctx.fillStyle = '#f59e0b';
        if (Math.floor(frame / 16) % 2 === 0) {
          ctx.fillRect(xPos + 2, 46, 2, 4);
          ctx.fillRect(xPos + 32, 46, 2, 4);
        }
      }

      frame++;
      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      width={240} 
      height={120} 
      className="w-80 h-40 border-2 border-amber-900/60 bg-neutral-900 rounded-2xl box-glow mb-6"
    />
  );
}

function VinylPortfolio() {
  const [hasEntered, setHasEntered] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);
  const [activeTrack, setActiveTrack] = useState(portfolioData.audioTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50); // YouTube volume 0-100
  const [vinylStyle, setVinylStyle] = useState('classic');

  // Vinyl scratching physics state
  const [isDragging, setIsDragging] = useState(false);
  const [scratchSpeed, setScratchSpeed] = useState(1);
  const dragCenterRef = useRef(null);
  const lastAngleRef = useRef(0);
  const lastTimeRef = useRef(0);

  const playerRef = useRef(null);

  // Initialize YouTube API Background Player
  useEffect(() => {
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: activeSong.ytId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: activeSong.ytId
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(volume);
          }
        }
      });
    };
  }, []);

  const handleEnterSite = () => {
    setHasEntered(true);
    setIsPlaying(true);
    if (playerRef.current && playerRef.current.playVideo) {
      playerRef.current.playVideo();
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (playerRef.current && playerRef.current.pauseVideo) {
        playerRef.current.pauseVideo();
      }
    } else {
      if (playerRef.current && playerRef.current.playVideo) {
        playerRef.current.playVideo();
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const val = parseInt(e.target.value);
    setVolume(val);
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(val);
    }
  };

  // Vinyl Drag / Scratching handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    dragCenterRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    lastTimeRef.current = Date.now();
    lastAngleRef.current = Math.atan2(e.clientY - dragCenterRef.current.y, e.clientX - dragCenterRef.current.x);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !dragCenterRef.current) return;
    const currentAngle = Math.atan2(e.clientY - dragCenterRef.current.y, e.clientX - dragCenterRef.current.x);
    const currentTime = Date.now();
    
    let deltaAngle = currentAngle - lastAngleRef.current;
    const deltaTime = currentTime - lastTimeRef.current;

    if (deltaTime > 0) {
      const velocity = deltaAngle / (deltaTime / 100);
      const boundedRate = Math.max(0.2, Math.min(3.0, 1 + velocity));
      
      setScratchSpeed(boundedRate);
      if (playerRef.current && playerRef.current.setPlaybackRate) {
        playerRef.current.setPlaybackRate(boundedRate);
      }
    }

    lastAngleRef.current = currentAngle;
    lastTimeRef.current = currentTime;
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setScratchSpeed(1);
    if (playerRef.current && playerRef.current.setPlaybackRate) {
      playerRef.current.setPlaybackRate(1);
    }
  };

  // Refresh Lucide icons when DOM updates
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [hasEntered, animationFinished, activeTrack, isPlaying, vinylStyle]);

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans p-6 md:p-12 flex flex-col justify-between relative z-10">
      
      {/* Hidden YouTube IFrame */}
      <div id="yt-player" className="hidden"></div>

      {/* INTRO LANDING SCREEN */}
      {!hasEntered ? (
        <div className="fixed inset-0 z-50 bg-neutral-950 text-amber-500 flex flex-col items-center justify-center p-6 text-center">
          
          <PixelBoyIntro onAnimationComplete={() => setAnimationFinished(true)} />

          <h1 className="text-4xl md:text-5xl font-bold font-retro tracking-widest uppercase mb-1 glow-amber">
            {portfolioData.name}
          </h1>
          <p className="text-[11px] text-amber-300/70 font-mono tracking-wider max-w-sm mb-8">
            HEADPHONES RECOMMENDED • STEREO AUDIO EXPERIENCE
          </p>

          <button 
            onClick={handleEnterSite}
            disabled={!animationFinished}
            className={`py-3.5 px-8 font-bold font-retro text-2xl rounded-full shadow-2xl transition-all transform uppercase tracking-wider flex items-center gap-3 border-2 ${
              animationFinished 
                ? 'bg-amber-500 hover:bg-amber-400 text-neutral-950 border-amber-300 cursor-pointer hover:scale-105' 
                : 'bg-neutral-900 text-amber-800 border-neutral-800 cursor-not-allowed opacity-50'
            }`}
          >
            <i data-lucide="headphones" className="w-6 h-6"></i>
            {animationFinished ? 'ENTER EXPERIENCE' : 'PUTTING ON HEADPHONES...'}
          </button>
        </div>
      ) : (
        <>
          {/* Header */}
          <header className="flex justify-between items-center border-b border-stone-800 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full inline-block animate-pulse"></span>
                <h1 className="text-3xl font-bold tracking-wider text-amber-500 uppercase">{portfolioData.name}</h1>
              </div>
              <p className="text-stone-400 text-sm mt-1">{portfolioData.title} • {portfolioData.location}</p>
            </div>
            <div className="flex gap-3">
              <a href={portfolioData.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-colors">
                <i data-lucide="github" className="w-4 h-4"></i> GitHub
              </a>
            </div>
          </header>

          {/* Main Grid */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
            
            {/* Left Column: Interactive Vinyl Deck */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              
              <div 
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="w-80 h-80 sm:w-96 sm:h-96 bg-stone-800 rounded-3xl p-6 shadow-2xl border border-stone-700 flex items-center justify-center relative cursor-grab active:cursor-grabbing select-none"
              >
                
                {/* Tone Arm */}
                <div className={`absolute top-4 right-8 w-2 h-36 bg-stone-400 origin-top transition-transform duration-700 z-20 ${isPlaying ? 'rotate-[25deg]' : 'rotate-0'}`}>
                  <div className="w-4 h-6 bg-amber-600 rounded-sm absolute -bottom-2 -left-1 shadow-md"></div>
                </div>

                {/* Vinyl Record */}
                <div 
                  className={`w-full h-full rounded-full ${vinylStylesMap[vinylStyle].bg} border-4 ${vinylStylesMap[vinylStyle].border} flex items-center justify-center relative shadow-inner overflow-hidden animate-spin-slow ${!isPlaying ? 'paused' : ''}`}
                  style={{ animationDuration: `${7 / scratchSpeed}s` }}
                >
                  
                  <div className="absolute inset-2 border border-stone-800/40 rounded-full"></div>
                  <div className="absolute inset-6 border border-stone-800/40 rounded-full"></div>
                  <div className="absolute inset-12 border border-stone-800/40 rounded-full"></div>
                  <div className="absolute inset-16 border border-stone-800/40 rounded-full"></div>

                  {/* 🖼️ Center Vinyl Label Artwork */}
                  <div className="w-28 h-28 rounded-full border-4 border-stone-900 overflow-hidden flex items-center justify-center relative shadow-lg">
                    <img 
                      src={activeTrack.albumArt} 
                      alt={activeSong.name} 
                      className="w-full h-full object-cover"
                    />
                    {/* Center Spindle Hole */}
                    <div className="w-4 h-4 bg-stone-900 rounded-full border border-stone-700 absolute z-10 shadow-inner"></div>
                  </div>

                </div>
              </div>

              {/* Now Playing Banner */}
              <div className="mt-4 text-center">
                <p className="text-xs text-amber-500 font-mono uppercase tracking-widest">Now Playing Audio Track:</p>
                <p className="text-sm font-semibold">{activeSong.name} — <span className="text-stone-400 font-normal">{activeSong.artist}</span></p>
              </div>

              {/* Controls */}
              <div className="mt-4 flex flex-col items-center gap-3 w-full max-w-xs">
                <button 
                  onClick={togglePlay}
                  className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-6 py-2.5 rounded-full shadow-lg transition-all cursor-pointer"
                >
                  <i data-lucide={isPlaying ? "pause" : "play"} className="w-4 h-4"></i>
                  {isPlaying ? 'Pause Vinyl Deck' : 'Spin Vinyl Deck'}
                </button>

                {/* Vinyl Pressing Customizer */}
                <div className="flex flex-col gap-1.5 w-full mt-1">
                  <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest text-center">Pressing Variant:</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {Object.keys(vinylStylesMap).map((key) => (
                      <button
                        key={key}
                        onClick={() => setVinylStyle(key)}
                        className={`text-[9px] font-mono py-1 px-1 rounded border transition-all cursor-pointer ${
                          vinylStyle === key 
                            ? 'bg-amber-600 text-stone-950 font-bold border-amber-400' 
                            : 'bg-stone-800 text-stone-400 border-stone-700 hover:bg-stone-700'
                        }`}
                      >
                        {vinylStylesMap[key].label.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Volume Control */}
                <div className="flex items-center gap-2 w-full px-4 text-stone-400 text-xs mt-1">
                  <i data-lucide="volume-2" className="w-4 h-4"></i>
                  <input 
                    type="range" min="0" max="100" step="1" 
                    value={volume} 
                    onChange={handleVolumeChange}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Tracklist & Project Details */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3 flex items-center gap-2">
                  <i data-lucide="disc" className="w-4 h-4 text-amber-500"></i> Selected Works (Album Tracks)
                </h2>
                <div className="flex flex-col gap-2">
                  {portfolioData.audioTracks.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between p-4 rounded-xl border bg-stone-800 border-amber-500/50 text-stone-100 shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono text-amber-500">{project.trackNo}</span>
                        <div>
                          <h3 className="font-semibold">{project.title}</h3>
                          <p className="text-xs text-stone-400">{project.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-amber-500/80 font-mono">{activeSong.name}</span>
                        <i data-lucide="music" className="w-4 h-4 text-amber-500"></i>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Track Details Card */}
              <div className="bg-stone-800/60 border border-stone-700/60 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-mono text-amber-500 uppercase tracking-widest">Track Detail</span>
                    <h3 className="text-2xl font-bold text-stone-100">{activeTrack.title}</h3>
                  </div>
                  <a href={activeTrack.github} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-amber-500 transition-colors">
                    <i data-lucide="github" className="w-5 h-5"></i>
                  </a>
                </div>

                <p className="text-stone-300 text-sm mb-4">{activeTrack.description}</p>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">Key Highlights</h4>
                  <ul className="list-disc list-inside text-xs text-stone-300 space-y-1">
                    {activeTrack.highlights.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-700/50">
                  {activeTrack.tech.map((tech, index) => (
                    <span key={index} className="text-[11px] font-mono bg-stone-900 text-amber-400 px-2.5 py-1 rounded-md border border-stone-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </main>

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-stone-800 flex justify-between items-center text-xs text-stone-500">
            <p>© {new Date().getFullYear()} Aavash Poudel • Stereo Edition</p>
            <div className="flex gap-2 font-mono">
              HI-FI AUDIO ENGINE • REACT 18
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

// Render component into root element
=======
const { useState, useEffect, useRef } = React;

const portfolioData = {
  name: "Aavash Poudel",
  title: "Full-Stack Developer & Creative Engineer",
  location: "Kirksville, MO",
  githubUrl: "https://github.com/aavash514",
  skills: ["React", "TypeScript", "Python", "TensorFlow", "Node.js", "SQL", "MongoDB", "AWS"],
  audioTracks: [
    {
      id: "track-2",
      trackNo: "01",
      title: "WasteNot",
      subtitle: "AI Food Waste Analytics Platform",
      tech: ["Python", "TensorFlow", "Flask", "React", "MongoDB"],
      description: "Award-winning application built at Boeing x TruHacks featuring a CNN pipeline for automated food waste categorization.",
      highlights: [
        "Trained CNN achieving 90% accuracy on 5,000+ food images",
        "Flask REST API with JWT auth and real-time analytics",
        "Built and deployed high-performance MVP in 24 hours"
      ],
      github: "https://github.com/aavash514",
      songName: "The Night We Met",
      artist: "Lord Huron",
      albumArt: "./avatar.PNG"
    }
  ]
};

const activeSong = {
  name: "The Night We Met",
  artist: "Lord Huron",
  ytId: "KtlgYxa6BMU"
};

function PixelBoyIntro({ onAnimationComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let frame = 0;
    let xPos = -30;
    let state = 'walking';
    let animationId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#262626';
      ctx.fillRect(0, 110, canvas.width, 2);
      
      if (state !== 'idle') {
        ctx.fillStyle = '#404040';
        ctx.fillRect(145, 80, 4, 30);
        ctx.fillRect(140, 78, 14, 3);
      }

      if (state === 'walking') {
        xPos += 0.7; 
        if (xPos >= 115) {
          xPos = 115;
          state = 'picking_up';
          setTimeout(() => {
            state = 'idle';
            onAnimationComplete();
          }, 1600);
        }
      }

      const walkCycle = Math.floor(frame / 10) % 4;
      const bodyBounce = (state === 'walking' && (walkCycle === 1 || walkCycle === 3)) ? -2 : 0;
      const idleHeadBounce = (state === 'idle' && Math.floor(frame / 25) % 2 === 0) ? -1 : 0;

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(xPos + 10, 45 + bodyBounce + idleHeadBounce, 16, 16); 
      
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(xPos + 8, 38 + bodyBounce + idleHeadBounce, 20, 10);
      ctx.fillRect(xPos + 6, 42 + bodyBounce + idleHeadBounce, 4, 10);
      ctx.fillRect(xPos + 26, 42 + bodyBounce + idleHeadBounce, 3, 8);

      ctx.fillStyle = '#d97706'; 
      ctx.fillRect(xPos + 8, 61 + bodyBounce, 20, 24);

      ctx.fillStyle = '#b45309';
      if (state === 'picking_up') {
        ctx.fillRect(xPos + 24, 52, 6, 16);
        ctx.fillRect(xPos + 2, 63, 6, 18);
      } else {
        ctx.fillRect(xPos + 2, 63 + bodyBounce, 6, 18);
        ctx.fillRect(xPos + 28, 63 + bodyBounce, 6, 18);
      }

      ctx.fillStyle = '#171717';
      if (state === 'walking') {
        if (walkCycle === 0) {
          ctx.fillRect(xPos + 10, 85, 6, 22);
          ctx.fillRect(xPos + 20, 85, 6, 22);
        } else if (walkCycle === 1) {
          ctx.fillRect(xPos + 6, 85, 6, 20);
          ctx.fillRect(xPos + 22, 85, 6, 20);
        } else if (walkCycle === 2) {
          ctx.fillRect(xPos + 12, 85, 6, 22);
          ctx.fillRect(xPos + 18, 85, 6, 22);
        } else {
          ctx.fillRect(xPos + 22, 85, 6, 20);
          ctx.fillRect(xPos + 6, 85, 6, 20);
        }
      } else {
        ctx.fillRect(xPos + 10, 85, 6, 22);
        ctx.fillRect(xPos + 20, 85, 6, 22);
      }

      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(xPos + 8, 103, 8, 4);
      ctx.fillRect(xPos + 20, 103, 8, 4);

      ctx.fillStyle = '#ef4444';
      if (state === 'walking') {
        ctx.fillRect(142, 70, 10, 3);
        ctx.fillRect(141, 73, 3, 6);
        ctx.fillRect(149, 73, 3, 6);
      } else if (state === 'picking_up') {
        ctx.fillRect(xPos + 8, 38, 20, 3);
        ctx.fillRect(xPos + 6, 41, 4, 8);
        ctx.fillRect(xPos + 26, 41, 4, 8);
      } else if (state === 'idle') {
        ctx.fillRect(xPos + 8, 40 + idleHeadBounce, 20, 4); 
        ctx.fillRect(xPos + 6, 44 + idleHeadBounce, 4, 8); 
        ctx.fillRect(xPos + 26, 44 + idleHeadBounce, 4, 8);

        ctx.fillStyle = '#f59e0b';
        if (Math.floor(frame / 16) % 2 === 0) {
          ctx.fillRect(xPos + 2, 46, 2, 4);
          ctx.fillRect(xPos + 32, 46, 2, 4);
        }
      }

      frame++;
      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      width={240} 
      height={120} 
      className="w-80 h-40 border-2 border-amber-900/60 bg-neutral-900 rounded-2xl box-glow mb-6"
    />
  );
}

function VinylPortfolio() {
  const [hasEntered, setHasEntered] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);
  const [activeTrack, setActiveTrack] = useState(portfolioData.audioTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50); // YouTube volume 0-100

  const playerRef = useRef(null);

  // Initialize YouTube API Background Player
  useEffect(() => {
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: activeSong.ytId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: activeSong.ytId
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(volume);
          }
        }
      });
    };
  }, []);

  const handleEnterSite = () => {
    setHasEntered(true);
    setIsPlaying(true);
    if (playerRef.current && playerRef.current.playVideo) {
      playerRef.current.playVideo();
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (playerRef.current && playerRef.current.pauseVideo) {
        playerRef.current.pauseVideo();
      }
    } else {
      if (playerRef.current && playerRef.current.playVideo) {
        playerRef.current.playVideo();
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const val = parseInt(e.target.value);
    setVolume(val);
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(val);
    }
  };

  // Refresh Lucide icons when DOM updates
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [hasEntered, animationFinished, activeTrack, isPlaying]);

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans p-6 md:p-12 flex flex-col justify-between relative z-10">
      
      {/* Hidden YouTube IFrame */}
      <div id="yt-player" className="hidden"></div>

      {/* INTRO LANDING SCREEN */}
      {!hasEntered ? (
        <div className="fixed inset-0 z-50 bg-neutral-950 text-amber-500 flex flex-col items-center justify-center p-6 text-center">
          
          <PixelBoyIntro onAnimationComplete={() => setAnimationFinished(true)} />

          <h1 className="text-4xl md:text-5xl font-bold font-retro tracking-widest uppercase mb-1 glow-amber">
            {portfolioData.name}
          </h1>
          <p className="text-[11px] text-amber-300/70 font-mono tracking-wider max-w-sm mb-8">
            HEADPHONES RECOMMENDED • STEREO AUDIO EXPERIENCE
          </p>

          <button 
            onClick={handleEnterSite}
            disabled={!animationFinished}
            className={`py-3.5 px-8 font-bold font-retro text-2xl rounded-full shadow-2xl transition-all transform uppercase tracking-wider flex items-center gap-3 border-2 ${
              animationFinished 
                ? 'bg-amber-500 hover:bg-amber-400 text-neutral-950 border-amber-300 cursor-pointer hover:scale-105' 
                : 'bg-neutral-900 text-amber-800 border-neutral-800 cursor-not-allowed opacity-50'
            }`}
          >
            <i data-lucide="headphones" className="w-6 h-6"></i>
            {animationFinished ? 'ENTER EXPERIENCE' : 'PUTTING ON HEADPHONES...'}
          </button>
        </div>
      ) : (
        <>
          {/* Header */}
          <header className="flex justify-between items-center border-b border-stone-800 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full inline-block animate-pulse"></span>
                <h1 className="text-3xl font-bold tracking-wider text-amber-500 uppercase">{portfolioData.name}</h1>
              </div>
              <p className="text-stone-400 text-sm mt-1">{portfolioData.title} • {portfolioData.location}</p>
            </div>
            <div className="flex gap-3">
              <a href={portfolioData.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-colors">
                <i data-lucide="github" className="w-4 h-4"></i> GitHub
              </a>
            </div>
          </header>

          {/* Main Grid */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
            
            {/* Left Column: Interactive Vinyl Deck */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              
              <div className="w-80 h-80 sm:w-96 sm:h-96 bg-stone-800 rounded-3xl p-6 shadow-2xl border border-stone-700 flex items-center justify-center relative">
                
                {/* Tone Arm */}
                <div className={`absolute top-4 right-8 w-2 h-36 bg-stone-400 origin-top transition-transform duration-700 z-20 ${isPlaying ? 'rotate-[25deg]' : 'rotate-0'}`}>
                  <div className="w-4 h-6 bg-amber-600 rounded-sm absolute -bottom-2 -left-1 shadow-md"></div>
                </div>

                {/* Vinyl Record */}
                <div className={`w-full h-full rounded-full bg-stone-950 border-4 border-stone-800 flex items-center justify-center relative shadow-inner overflow-hidden animate-spin-slow ${!isPlaying ? 'paused' : ''}`}>
                  
                  <div className="absolute inset-2 border border-stone-800/40 rounded-full"></div>
                  <div className="absolute inset-6 border border-stone-800/40 rounded-full"></div>
                  <div className="absolute inset-12 border border-stone-800/40 rounded-full"></div>
                  <div className="absolute inset-16 border border-stone-800/40 rounded-full"></div>

                  {/* 🖼️ Center Vinyl Label Artwork */}
                  <div className="w-28 h-28 rounded-full border-4 border-stone-900 overflow-hidden flex items-center justify-center relative shadow-lg">
                    <img 
                      src={activeTrack.albumArt} 
                      alt={activeSong.name} 
                      className="w-full h-full object-cover"
                    />
                    {/* Center Spindle Hole */}
                    <div className="w-4 h-4 bg-stone-900 rounded-full border border-stone-700 absolute z-10 shadow-inner"></div>
                  </div>

                </div>
              </div>

              {/* Now Playing Banner */}
              <div className="mt-4 text-center">
                <p className="text-xs text-amber-500 font-mono uppercase tracking-widest">Now Playing Audio Track:</p>
                <p className="text-sm font-semibold">{activeSong.name} — <span className="text-stone-400 font-normal">{activeSong.artist}</span></p>
              </div>

              {/* Controls */}
              <div className="mt-4 flex flex-col items-center gap-3 w-full max-w-xs">
                <button 
                  onClick={togglePlay}
                  className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-6 py-2.5 rounded-full shadow-lg transition-all cursor-pointer"
                >
                  <i data-lucide={isPlaying ? "pause" : "play"} className="w-4 h-4"></i>
                  {isPlaying ? 'Pause Vinyl Deck' : 'Spin Vinyl Deck'}
                </button>

                {/* Volume Control */}
                <div className="flex items-center gap-2 w-full px-4 text-stone-400 text-xs">
                  <i data-lucide="volume-2" className="w-4 h-4"></i>
                  <input 
                    type="range" min="0" max="100" step="1" 
                    value={volume} 
                    onChange={handleVolumeChange}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Tracklist & Project Details */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3 flex items-center gap-2">
                  <i data-lucide="disc" className="w-4 h-4 text-amber-500"></i> Selected Works (Album Tracks)
                </h2>
                <div className="flex flex-col gap-2">
                  {portfolioData.audioTracks.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between p-4 rounded-xl border bg-stone-800 border-amber-500/50 text-stone-100 shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono text-amber-500">{project.trackNo}</span>
                        <div>
                          <h3 className="font-semibold">{project.title}</h3>
                          <p className="text-xs text-stone-400">{project.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-amber-500/80 font-mono">{activeSong.name}</span>
                        <i data-lucide="music" className="w-4 h-4 text-amber-500"></i>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Track Details Card */}
              <div className="bg-stone-800/60 border border-stone-700/60 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-mono text-amber-500 uppercase tracking-widest">Track Detail</span>
                    <h3 className="text-2xl font-bold text-stone-100">{activeTrack.title}</h3>
                  </div>
                  <a href={activeTrack.github} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-amber-500 transition-colors">
                    <i data-lucide="github" className="w-5 h-5"></i>
                  </a>
                </div>

                <p className="text-stone-300 text-sm mb-4">{activeTrack.description}</p>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">Key Highlights</h4>
                  <ul className="list-disc list-inside text-xs text-stone-300 space-y-1">
                    {activeTrack.highlights.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-700/50">
                  {activeTrack.tech.map((tech, index) => (
                    <span key={index} className="text-[11px] font-mono bg-stone-900 text-amber-400 px-2.5 py-1 rounded-md border border-stone-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </main>

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-stone-800 flex justify-between items-center text-xs text-stone-500">
            <p>© {new Date().getFullYear()} Aavash Poudel • Stereo Edition</p>
            <div className="flex gap-2 font-mono">
              HI-FI AUDIO ENGINE • REACT 18
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

// Render component into root element
ReactDOM.createRoot(document.getElementById('root')).render(<VinylPortfolio />);