import * as React from "react";
import { createRoot } from "react-dom/client";
import { SmileyRating } from "../src/index";

function Demo() {
  const [rating, setRating] = React.useState<number | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
      <section>
        <h2>Uncontrolled, default size</h2>
        <SmileyRating showLabel onChange={(v) => console.log("picked", v)} />
      </section>

      <section>
        <h2>Controlled — current value: {rating ?? "none"}</h2>
        <SmileyRating value={rating} onChange={setRating} size={56} showLabel />
        <button onClick={() => setRating(null)} style={{ marginTop: 12 }}>
          Clear
        </button>
      </section>

      <section>
        <h2>Read-only (showing a past rating of 4)</h2>
        <SmileyRating value={4} readOnly size={32} />
      </section>

      <section>
        <h2>Disabled</h2>
        <SmileyRating value={2} disabled size={32} />
      </section>

      <section>
        <h2>All 5 colors, side by side (each shown read-only at its own value)</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
          {[1, 2, 3, 4, 5].map((v) => (
            <SmileyRating key={v} value={v} readOnly size={56} />
          ))}
        </div>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
