export const API_URL = "http://127.0.0.1:8000";

export async function apiFetch(path: string, options?: RequestInit) {
    const res = await fetch(`${API_URL}${path}`, options);

    if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
    }

    return res.json();
}