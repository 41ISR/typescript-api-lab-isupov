import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { musicApi } from "../api/spotifyApi"
import type { Track } from "../types"

export default function TrackDetailPage() {
    const { id } = useParams<{ id: string }>()
    const [track, setTrack] = useState<Track | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchTrack = async () => {
            if (!id) return

            setLoading(true)
            setError(null)

            try {
                const data = await musicApi.getTrack(Number(id))
                if (data.results.length > 0) {
                    setTrack(data.results[0])
                } else {
                    setError("Track not found")
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load track")
            } finally {
                setLoading(false)
            }
        }

        fetchTrack()
    }, [id])

    if (loading) {
        return (
            <div className="loader-container">
                <div className="loader"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container">
                <div className="error-message">{error}</div>
            </div>
        )
    }

    if (!track) {
        return (
            <div className="container">
                <div className="error-message">Track not found</div>
            </div>
        )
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
                <Link to="/" className="back-button">
                    <span className="back-icon">←</span>
                    Back to Search
                </Link>

                <div className="detail-page">
                    <div className="detail-container">
                        <div className="detail-image-section">
                            <img
                                src={track.artworkUrl100.replace('100x100', '600x600')}
                                alt={track.trackName}
                                className="detail-main-image"
                            />
                        </div>

                        <div className="detail-content-section">
                            <div className="detail-header">
                                <h1 className="detail-title">{track.trackName}</h1>
                                <p className="detail-subtitle">{track.artistName}</p>
                            </div>

                            <div className="detail-section">
                                <h2 className="section-title">Album</h2>
                                <div className="detail-description">
                                    <p>{track.collectionName}</p>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h2 className="section-title">Genre</h2>
                                <div className="detail-description">
                                    <p>{track.primaryGenreName}</p>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h2 className="section-title">Release Date</h2>
                                <div className="detail-description">
                                    <p>{new Date(track.releaseDate).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h2 className="section-title">Duration</h2>
                                <div className="detail-description">
                                    <p>{Math.floor(track.trackTimeMillis / 60000)}:{Math.floor((track.trackTimeMillis % 60000) / 1000).toString().padStart(2, '0')}</p>
                                </div>
                            </div>

                            {track.previewUrl && (
                                <div className="detail-section">
                                    <h2 className="section-title">Preview</h2>
                                    <audio controls style={{ width: '100%' }}>
                                        <source src={track.previewUrl} type="audio/mpeg" />
                                        Your browser does not support audio
                                    </audio>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
