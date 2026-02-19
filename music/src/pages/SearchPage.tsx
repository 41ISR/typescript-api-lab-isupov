import { useState } from "react"
import { Link } from "react-router-dom"
import { musicApi } from "../api/spotifyApi"
import type { Track } from "../types"

export default function SearchPage() {
    const [query, setQuery] = useState("")
    const [tracks, setTracks] = useState<Track[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSearch = async () => {
        if (!query.trim()) return

        setLoading(true)
        setError(null)

        try {
            const response = await musicApi.searchTracks(query)
            setTracks(response.results)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <header className="header">
                <div className="header-content">
                    <Link to="/" className="logo">
                        MusicApp
                    </Link>
                    <nav className="header-nav">
                        <Link to="/" className="nav-link">
                            Search
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="container">
                <section className="search-filter-section">
                    <div className="search-bar">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search for tracks..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        />
                        <button className="search-button" onClick={handleSearch}>
                            Search
                        </button>
                    </div>
                </section>

                {loading && (
                    <div className="loader-container">
                        <div className="loader"></div>
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {!loading && !error && tracks.length > 0 && (
                    <div className="cards-grid">
                        {tracks.map((track) => (
                            <Link to={`/track/${track.trackId}`} key={track.trackId} className="card">
                                <div className="card-image-wrapper">
                                    <img
                                        src={track.artworkUrl100}
                                        alt={track.trackName}
                                        className="card-image"
                                    />
                                </div>
                                <div className="card-content">
                                    <h3 className="card-title">{track.trackName}</h3>
                                    <p className="card-description">
                                        {track.artistName}
                                    </p>
                                    <div className="card-tags">
                                        <span className="tag">{track.collectionName}</span>
                                    </div>
                                    <div className="card-footer">
                                        <div className="card-stats">
                                            <span className="stat-item">
                                                <span>⏱️</span>
                                                <span>{Math.floor(track.trackTimeMillis / 60000)}:{Math.floor((track.trackTimeMillis % 60000) / 1000).toString().padStart(2, '0')}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {!loading && !error && query && tracks.length === 0 && (
                    <div className="error-message">
                        No tracks found
                    </div>
                )}
            </div>
        </>
    )
}
