export default function FieldSelector({ fields, value, onChange }) {
    return (
        <label className="field-selector">
            Field
            <select value={value} onChange={(e) => onChange(e.target.value)}>
                {fields.map((f) => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                ))}
            </select>
        </label>
    );
}