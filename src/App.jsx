import { useState } from "react";
import fields from "./components/data/fields.json";
import FieldSelector from "./components/FieldSelector";
import AbstractInput from "./components/AbstractInput";
import TitleSuggestions from "./components/TitleSuggestions";
import ConventionsPanel from "./components/ConventionsPanel";
import "./App.css";

// Study condition: "test" shows conventions + tags; "baseline" hides them for the other test.
// Open the site with ?condition=baseline for the baseline group.
const condition =
    new URLSearchParams(window.location.search).get("condition") === "baseline"
        ? "baseline"
        : "test";
const showConventions = condition === "test";

export default function App() {
  const [fieldId, setFieldId] = useState(fields[0].id);
  const [abstract, setAbstract] = useState("");
  const [keywords, setKeywords] = useState("");
  const [generated, setGenerated] = useState(false);
  const [setIndex, setSetIndex] = useState(0);

  const field = fields.find((f) => f.id === fieldId);

  function handleFieldChange(id) {
    // Titles belong to the old field, so hide them until the user generates again.
    // Keep the user's own abstract, but drop the previous field's sample abstract.
    if (abstract === field.abstract) setAbstract("");
    setFieldId(id);
    setSetIndex(0);
    setGenerated(false);
  }

  function handleGenerate() {
    setGenerated(true);
    setSetIndex(0);
  }

  return (
      <div className="app">
        <header className="app-header">
          <h1>AI-Assisted Title Assistant</h1>
          <FieldSelector fields={fields} value={fieldId} onChange={handleFieldChange} />
        </header>

        <main>
          <AbstractInput
              abstract={abstract}
              onAbstractChange={setAbstract}
              keywords={keywords}
              onKeywordsChange={setKeywords}
              onGenerate={handleGenerate}
              onUseSample={() => setAbstract(field.abstract)}
          />

          {generated && (
              <>
                <TitleSuggestions
                    field={field}
                    setIndex={setIndex}
                    keywords={keywords}
                    showTags={showConventions}
                    onRegenerate={() => setSetIndex((i) => (i + 1) % field.titleSets.length)}
                />
                {showConventions && <ConventionsPanel field={field} />}
              </>
          )}
        </main>
      </div>
  );
}