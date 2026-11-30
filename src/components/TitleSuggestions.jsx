export default function TitleSuggestions({ field, setIndex, showTags = true, onRegenerate }) {
    const titles = field.titleSets[setIndex];
    const labelFor = (id) =>
        field.conventions.find((c) => c.id === id)?.label ?? id;

    return (
        <section className="title-suggestions">
            <div className="section-header">
                <h2>Suggested titles for {field.name}</h2>
                {field.titleSets.length > 1 && (
                    <button type="button" onClick={onRegenerate}>Regenerate</button>
                )}
            </div>

            <ol className="title-list">
                {titles.map((t) => (
                    <li key={t.title} className="title-card">
                        <p className="title-text" style={showTags ? undefined : { marginBottom: 0 }}>{t.title}</p>
                        {showTags && (
                        <ul className="tags">
                            {t.applies.map((id) => (
                                <li key={id} className="tag">{labelFor(id)}</li>
                            ))}
                        </ul>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}
