import { API_URL } from "./api";

export async function uploadDocument(file: File) {

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData
    });

    if (!res.ok) {
        throw new Error("Upload failed");
    }

    return res.json();
}

export async function getDocuments() {
    const res = await fetch(`${API_URL}/documents`);

    if (!res.ok) {
        throw new Error("Cannot fetch documents");
    }

    return res.json();
}

export function getDocumentUrl(id: string) {
    return `${API_URL}/get_document/${id}`;
}