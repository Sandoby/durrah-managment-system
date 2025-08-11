/**
 * Global Music System for Durrah Clinic
 * Provides background music functionality across all pages
 */

class GlobalMusicSystem {
    constructor() {
        this.currentTrack = null;
        this.isPlaying = false;
        this.volume = 0.3;
        this.playlist = [];
        this.currentIndex = 0;
        this.audioElement = null;
        this.init();
    }

    init() {
        console.log('🎵 Initializing Global Music System...');
        
        // Create audio element
        this.audioElement = new Audio();
        this.audioElement.volume = this.volume;
        
        // Load playlist
        this.loadPlaylist();
        
        // Setup event listeners
        this.setupEventListeners();
        
        console.log('✅ Global Music System initialized');
    }

    loadPlaylist() {
        // Default playlist with available music files
        this.playlist = [
            'assets/music/jazz1.mp3',
            'assets/music/jazz2.mp3',
            'assets/music/jazz3.mp3',
            'assets/music/jazz4.mp3',
            'assets/music/jazz5.mp3',
            'assets/music/jazz6.mp3'
        ];
        
        console.log(`🎵 Loaded ${this.playlist.length} tracks`);
    }

    setupEventListeners() {
        // Handle track end
        this.audioElement.addEventListener('ended', () => {
            this.playNext();
        });

        // Handle errors
        this.audioElement.addEventListener('error', (e) => {
            console.warn('🎵 Audio error:', e);
            this.playNext();
        });
    }

    play(trackIndex = 0) {
        if (trackIndex >= 0 && trackIndex < this.playlist.length) {
            this.currentIndex = trackIndex;
            this.currentTrack = this.playlist[trackIndex];
            
            this.audioElement.src = this.currentTrack;
            this.audioElement.play().then(() => {
                this.isPlaying = true;
                console.log(`🎵 Now playing: ${this.currentTrack}`);
            }).catch(error => {
                console.warn('🎵 Could not play track:', error);
                this.playNext();
            });
        }
    }

    pause() {
        this.audioElement.pause();
        this.isPlaying = false;
        console.log('🎵 Music paused');
    }

    resume() {
        if (this.currentTrack) {
            this.audioElement.play().then(() => {
                this.isPlaying = true;
                console.log('🎵 Music resumed');
            });
        }
    }

    stop() {
        this.audioElement.pause();
        this.audioElement.currentTime = 0;
        this.isPlaying = false;
        console.log('🎵 Music stopped');
    }

    playNext() {
        this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
        this.play(this.currentIndex);
    }

    playPrevious() {
        this.currentIndex = this.currentIndex === 0 ? this.playlist.length - 1 : this.currentIndex - 1;
        this.play(this.currentIndex);
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        this.audioElement.volume = this.volume;
        console.log(`🎵 Volume set to: ${Math.round(this.volume * 100)}%`);
    }

    getCurrentTrack() {
        return {
            track: this.currentTrack,
            index: this.currentIndex,
            isPlaying: this.isPlaying,
            volume: this.volume
        };
    }

    // Public API methods
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.resume();
        }
    }

    // Cleanup
    destroy() {
        if (this.audioElement) {
            this.audioElement.pause();
            this.audioElement.src = '';
        }
        console.log('🧹 Global Music System destroyed');
    }
}

// Global instance
window.globalMusicSystem = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.globalMusicSystem = new GlobalMusicSystem();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.globalMusicSystem) {
        window.globalMusicSystem.destroy();
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GlobalMusicSystem;
} 