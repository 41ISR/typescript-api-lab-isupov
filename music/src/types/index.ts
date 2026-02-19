export interface Track {
    trackId: number
    trackName: string
    artistName: string
    collectionName: string
    artworkUrl100: string
    previewUrl: string
    trackTimeMillis: number
    releaseDate: string
    primaryGenreName: string
}

export interface iTunesSearchResponse {
    resultCount: number
    results: Track[]
}

export interface ApiError {
    status: number
    message: string
}
