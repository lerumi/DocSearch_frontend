// src/api/searchApi.ts

import { API_URL } from "./api";

export async function search(query: string) {
    const url = `${API_URL}/search?query=${encodeURIComponent(query)}`;
    console.log('🔍 Search URL:', url);
    console.log('🔍 Search method: POST');

    try {
        const res = await fetch(url, {
            method: "POST",
            headers: {
                'Accept': 'application/json',
            }
        });

        console.log('🔍 Response status:', res.status);
        console.log('🔍 Response headers:', [...res.headers.entries()]);

        if (!res.ok) {
            const text = await res.text();
            console.error('🔍 Error response:', text);
            throw new Error(`Search failed: ${res.status} - ${text}`);
        }

        const data = await res.json();
        console.log('🔍 Response data:', data);
        return data;

    } catch (error) {
        console.error('🔍 Fetch error:', error);
        throw error;
    }
}