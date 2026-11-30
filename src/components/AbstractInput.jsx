export default function AbstractInput({
                                          abstract, onAbstractChange, keywords, onKeywordsChange, onGenerate, onUseSample,
                                      }) {
    return (
        <section className="abstract-input">
            <label htmlFor="abstract">Abstract</label>
            <textarea
                id="abstract"
                rows={8}
                value={abstract}
                onChange={(e) => onAbstractChange(e.target.value)}
                placeholder="Paste your abstract here"
            />

            <label htmlFor="keywords">Keywords to include (coming soon)</label>
            <input
                id="keywords"
                type="text"
                value={keywords}
                onChange={(e) => onKeywordsChange(e.target.value)}
                placeholder="Not available in this prototype"
                disabled
            />

            <div className="actions">
                <button type="button" onClick={onUseSample}>Use sample abstract</button>
                <button type="button" onClick={onGenerate} disabled={!abstract.trim()}>
                    Generate titles
                </button>
            </div>
        </section>
    );
}