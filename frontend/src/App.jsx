import React, { useState, useEffect } from 'react';

function App() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [randomStats, setRandomStats] = useState([]);

    useEffect(() => {
        // Generate random hex-like stats
        const stats = Array.from({ length: 48 }, () =>
            Math.floor(Math.random() * 255).toString(16).padStart(2, '0').toUpperCase()
        );
        setRandomStats(stats);
    }, []);

    return (
        <div className="min-h-screen p-4 flex items-center justify-center bg-cyber-black relative scanline">

            {/* Main Container Frame */}
            <div className="w-full max-w-4xl border border-cyber-amber p-2 relative shadow-[0_0_15px_rgba(255,204,0,0.3)]">

                {/* Corner Decorators */}
                <div className="absolute top-0 left-0 w-2 h-2 bg-cyber-amber"></div>
                <div className="absolute top-0 right-0 w-2 h-2 bg-cyber-amber"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 bg-cyber-amber"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 bg-cyber-amber"></div>

                {/* Header Section */}
                <div className="border-b border-cyber-amber pb-2 mb-2 flex justify-between items-center">
                    <h1 className="text-2xl tracking-widest pl-2">SUBJECT A-34</h1>
                    <div className="border border-cyber-amber px-2 py-0.5 text-xs animate-pulse">
                        REC ●
                    </div>
                </div>

                {/* Main Grid Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[600px]">

                    {/* Left Column: Video Feed */}
                    <div className="flex flex-col h-full gap-4">
                        {/* Video Area */}
                        <div className="flex-1 border border-cyber-amber relative p-1 overflow-hidden">
                            {/* "Eye" / Video Feed */}
                            {isPlaying ? (
                                <div className="w-full h-full relative">
                                    <img
                                        src="http://127.0.0.1:5001/video_feed"
                                        alt="Subject Feed"
                                        className="w-full h-full object-cover filter sepia brightness-75 contrast-125"
                                    />
                                    {/* Overlay Grid */}
                                    <div className="absolute inset-0 bg-grid-pattern bg-[length:20px_20px] opacity-20 pointer-events-none"></div>
                                </div>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-cyber-amber-dim to-black">
                                    <div className="text-center">
                                        <div className="text-6xl mb-4 opacity-50">👁</div>
                                        <p className="text-sm tracking-widest animate-pulse">SIGNAL LOST</p>
                                    </div>
                                </div>
                            )}

                            <div className="absolute top-2 right-2 text-xs">CAM_01</div>
                            <div className="absolute bottom-2 left-2 text-xs">ISO 800</div>
                        </div>

                        {/* Fingerprint & Bio Section */}
                        <div className="h-48 border border-cyber-amber flex p-2 gap-2">
                            <div className="w-1/3 border border-cyber-amber border-dashed flex items-center justify-center relative overflow-hidden">
                                {/* Fingerprint placeholder */}
                                <div className="w-20 h-24 border-2 border-cyber-amber rounded-full opacity-50 flex items-center justify-center">
                                    <div className="w-16 h-20 border border-cyber-amber rounded-full animate-pulse"></div>
                                </div>
                                <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-cyber-amber"></div>
                                <div className="absolute bottom-1 right-1 w-2 h-2 border-r border-b border-cyber-amber"></div>
                            </div>

                            {/* Character Animation Placeholder */}
                            <div className="flex-1 border border-cyber-amber relative overflow-hidden bg-black p-2">
                                <div className="flex flex-wrap gap-1 text-[10px] text-cyber-amber-dim leading-none opacity-60">
                                    {Array.from({ length: 400 }).map((_, i) => (
                                        <span key={i}>{Math.random() > 0.5 ? '1' : '0'}</span>
                                    ))}
                                </div>
                                {/* Silhouette overlay */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-6xl opacity-80 animate-pulse">👤</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Stats & Circuitry */}
                    <div className="flex flex-col h-full gap-2">

                        {/* Circuit / Tech Visual */}
                        <div className="h-64 border border-cyber-amber p-2 relative overflow-hidden bg-black">
                            <svg className="w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M10 10 H90 V90 H10 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                <path d="M20 20 L40 20 L40 40 L20 40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                <path d="M50 20 L80 20 L80 50 L50 50 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                <path d="M20 50 L40 50 L40 80 L20 80 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                <path d="M50 60 L80 60 L80 80 L50 80 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                <path d="M40 30 H50 M80 35 H90 M10 65 H20" stroke="currentColor" strokeWidth="0.5" />
                            </svg>
                            <div className="absolute top-2 right-2 text-[10px] rotate-90 origin-top-right">SYS_ARCH</div>
                        </div>

                        {/* Data Table */}
                        <div className="flex-1 border border-cyber-amber p-2 text-sm uppercase tracking-wider">
                            <div className="grid grid-cols-2 gap-y-2 border-b border-cyber-amber pb-2 mb-2">
                                <span className="text-cyber-amber-dim">NAME</span>
                                <span className="text-right">TORRA.TAHA</span>

                                <span className="text-cyber-amber-dim">INCEPT DATE</span>
                                <span className="text-right">03/05/2038</span>

                                <span className="text-cyber-amber-dim">FUNCTION</span>
                                <span className="text-right">DESIGNER</span>

                                <span className="text-cyber-amber-dim">MENTAL STATE</span>
                                <span className="text-right animate-pulse text-red-500">UNSTABLE</span>
                            </div>

                            <div className="mb-2">
                                <div className="text-cyber-amber-dim mb-1">LAST KNOWN LOCATION</div>
                                <div className="text-right border-b border-dashed border-cyber-amber pb-1">-----</div>
                            </div>

                            <div className="flex justify-between items-center mb-2">
                                <span className="text-cyber-amber-dim">THREAT ASSESSMENT</span>
                                <span className="text-xl">★ ★ ★</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-cyber-amber-dim">SPECIAL SKILLS</span>
                                <span className="border border-cyber-amber px-1 text-xs">Ps</span>
                            </div>
                        </div>

                        {/* Waveform / Data Burst */}
                        <div className="h-24 border border-cyber-amber p-1 relative">
                            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,204,0,0.1)_50%)] bg-[length:100%_4px]"></div>
                            <div className="grid grid-cols-12 gap-1 text-[8px] h-full content-center opacity-70">
                                {randomStats.map((val, i) => (
                                    <div key={i}>{val}</div>
                                ))}
                            </div>
                            {/* Sine wave overlay */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                                <path d="M0 50 Q 25 20, 50 50 T 100 50" fill="none" stroke="#ffcc00" strokeWidth="2" strokeDasharray="4 2" className="animate-pulse" />
                            </svg>
                        </div>

                        {/* Controls */}
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-full border border-cyber-amber py-2 text-center hover:bg-cyber-amber hover:text-black transition-colors uppercase tracking-widest text-sm"
                        >
                            {isPlaying ? 'TERMINATE FEED' : 'INITIATE LINK'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
