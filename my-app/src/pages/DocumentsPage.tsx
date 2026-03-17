import React, { useEffect, useState } from "react";
import { getDocuments, getDocumentUrl } from "../api/documentsApi";

export const DocumentsPage: React.FC = () => {

    const [docs, setDocs] = useState<any[]>([]);

    useEffect(() => {

        async function load() {

            const res = await getDocuments();

            setDocs(res);

        }

        load();

    }, []);

    return (

        <div className="content">

            <h2>Документы</h2>

            {docs.map((doc) => (

                <div key={doc.id}>

                    <span>{doc.filename}</span>

                    <button
                        onClick={() =>
                            window.open(getDocumentUrl(doc.id))
                        }
                    >
                        Открыть
                    </button>

                </div>

            ))}

        </div>
    );
};