import { useRef, useState } from "react";
import references from "./data/references.json";

export default function ConventionsPanel({ field }) {
    const dialogRef = useRef(null);
    const [active, setActive] = useState(null);

    function openInfo(convention) {
        setActive(convention);
        dialogRef.current?.showModal();
    }

    function closeInfo() {
        dialogRef.current?.close();
    }

    return (
        <section className="conventions-panel">
            <h2>{field.name} title conventions</h2>
            <p className="panel-intro">
                Patterns that published bibliometric studies link to how titles perform in this field.
                Greyed-out items are features studies found <em>no</em> clear effect for, so they are not advice.
            </p>

            <ul className="convention-list">
                {field.conventions.map((c) => (
                    <li key={c.id} className={`convention-row${c.neutral ? " neutral" : ""}`}>
                        <span className="tag">{c.label}</span>
                        <span className="convention-finding">
                            {c.finding}
                            <span className="convention-sources">
                                {" "}({c.sources.map((id) => references[id]?.short ?? id).join("; ")})
                            </span>
                        </span>
                        <button
                            type="button"
                            className="info-button"
                            onClick={() => openInfo(c)}
                            aria-label={`More about “${c.label}”`}
                        >
                            i
                        </button>
                    </li>
                ))}
            </ul>

            <dialog
                ref={dialogRef}
                className="convention-dialog"
                onClose={() => setActive(null)}
                onClick={(e) => e.target === dialogRef.current && closeInfo()}
            >
                {active && (
                    <div className="dialog-body">
                        <div className="section-header">
                            <h3>{active.label}</h3>
                            <button type="button" onClick={closeInfo} aria-label="Close">✕</button>
                        </div>

                        <h4>Finding</h4>
                        <p>{active.finding}</p>

                        <h4>Source{active.sources.length > 1 ? "s" : ""}</h4>
                        <ul className="reference-list">
                            {active.sources.map((id) => {
                                const ref = references[id];
                                if (!ref) return <li key={id}>{id}</li>;
                                return (
                                    <li key={id}>
                                        <span>{ref.full}</span>
                                        {ref.url && (
                                            <a href={ref.url} target="_blank" rel="noopener noreferrer">
                                                View paper ↗
                                            </a>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>

                        {active.examples?.length > 0 && (
                            <>
                                <h4>Example{active.examples.length > 1 ? "s" : ""} from {field.name}</h4>
                                <ul>
                                    {active.examples.map((ex) => (
                                        <li key={ex.title}>
                                            “{ex.title}”
                                            {ex.source && <span className="muted"> — {ex.source}</span>}
                                            {ex.citations != null && (
                                                <span className="muted"> ({ex.citations.toLocaleString()} citations)</span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                )}
            </dialog>
        </section>
    );
}
