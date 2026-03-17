import React, { useState } from "react";
import { uploadDocument } from "../api/documentsApi";

export const UploadPage: React.FC = () => {

    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState("");

    const upload = async () => {

        if (!file) return;

        setStatus("Uploading...");

        try {

            const res = await uploadDocument(file);

            setStatus(`Uploaded id: ${res.file_id}`);

        } catch {

            setStatus("Upload failed");

        }

    };

    return (

        <div className="content">

            <h2>Загрузить документ</h2>

            <input
                type="file"
                onChange={(e) =>
                    setFile(e.target.files?.[0] || null)
                }
            />

            <button onClick={upload}>
                Upload
            </button>

            <p>{status}</p>

        </div>

    );
};