import { apiClient } from "./ApiClient"
import type { iTunesSearchResponse, Track } from "../types"

export const musicApi = {
    searchTracks: (query: string) => {
        return apiClient.get<iTunesSearchResponse>("/search", { 
            term: query,
            media: "music",
            entity: "song",
            limit: 20
        })
    },

    getTrack: (id: number) => {
        return apiClient.get<iTunesSearchResponse>("/lookup", {
            id: id
        })
    }
}
