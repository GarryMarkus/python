import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day08Content() {
  return (
    <>
      <section id="csv" className="note-section">
        <h2><span className="sec-num">01</span> CSV Tables (<code>DictReader</code> &amp; <code>DictWriter</code>)</h2>
        <p>
          <strong>CSV</strong> (comma-separated values) stores rows of flat
          tabular data like a lightweight spreadsheet. Splitting lines manually
          with <code>.split(&quot;,&quot;)</code> breaks whenever a field itself
          contains a comma (such as <code>&quot;Tea, Lemon&quot;</code>). Python&apos;s
          built-in <code>csv</code> module handles quoting properly and lets you
          access columns by header name via <code>DictReader</code> and{" "}
          <code>DictWriter</code>.
        </p>
        <CodeBlock
          title="Python · Safe CSV Write & Read (Always Pass newline='')"
          code={`import csv

with open("items.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=["title", "category", "amount"])
    writer.writeheader()
    writer.writerow({"title": "Tea, Lemon", "category": "food", "amount": "3.50"})

with open("items.csv", "r", newline="", encoding="utf-8") as file:
    for row in csv.DictReader(file):
        print(row["title"], row["amount"])`}
        />
        <p>
          When reshaping an existing CSV—for example, dropping a private column
          or changing the separator to tabs (<code>delimiter=&quot;\t&quot;</code>
          )—open both reader and writer with <code>with</code>, delete the
          unwanted key from each row dictionary, and pass the reduced{" "}
          <code>fieldnames</code> list to <code>csv.DictWriter</code>.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Demo Script: Safe CSV Helper</h3>
            <span className="meta-chip blue">csv_demo.py</span>
          </div>
          <CodeReveal label="Try writing the CSV helpers before revealing the code.">
            <ProjectCode file="day-08/csv_demo.py" />
          </CodeReveal>
        </article>
      </section>

      <section id="json" className="note-section">
        <h2><span className="sec-num">02</span> JSON Persistence &amp; <code>JSONDecodeError</code></h2>
        <p>
          <strong>JSON</strong> (JavaScript Object Notation) is the standard
          text format for saving lists, dictionaries, numbers, and booleans—and
          the exact format most web APIs speak. Use <code>json.dump(data, file, indent=2)</code>{" "}
          to save readable files and <code>json.load(file)</code> to load them
          back. Always catch <code>json.JSONDecodeError</code> so a broken or
          partially edited file returns a safe empty list instead of crashing.
        </p>
        <SectionFigure
          src="/images/ref-py4e-json-wire.png"
          alt="Diagram showing a Python dictionary serialized into JSON text and deserialized into another language's hash map."
          caption="FIG 01 · JSON acts as a universal wire format: serialize a Python dict or list into text, save or send it, and deserialize it anywhere."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Function</th><th>Direction</th><th>Works with</th></tr>
            </thead>
            <tbody>
              <tr><td><code>json.dump(obj, file)</code></td><td>Python → JSON</td><td>Open file handle</td></tr>
              <tr><td><code>json.load(file)</code></td><td>JSON → Python</td><td>Open file handle</td></tr>
              <tr><td><code>json.dumps(obj)</code></td><td>Python → JSON</td><td>In-memory <code>str</code> (APIs/logs)</td></tr>
              <tr><td><code>json.loads(text)</code></td><td>JSON → Python</td><td>In-memory <code>str</code> (APIs/tests)</td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <strong>Remember Python ↔ JSON type conversions</strong>
          <code>dict</code> becomes object <code>&#123;&#125;</code>,{" "}
          <code>list</code>/<code>tuple</code> becomes array <code>[]</code>,{" "}
          <code>True</code>/<code>False</code> become lowercase{" "}
          <code>true</code>/<code>false</code>, and <code>None</code> becomes{" "}
          <code>null</code>. Because JSON has no tuple or set type, reloading a
          saved tuple always gives back a <code>list</code>.
        </div>
        <ResourceRowsList
          heading="Official JSON reference"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Standard Library: json Module",
              meta: "Official docs for json.dump(), json.load(), indent, and JSONDecodeError",
              href: "https://docs.python.org/3/library/json.html",
            },
          ]}
        />
      </section>

      <section id="projects" className="note-section">
        <h2><span className="sec-num">03</span> Persistent JSON Expense Helper</h2>
        <p>
          <strong>Persistence</strong> means saving your application&apos;s data
          to disk on every change so reopening the program restores your records
          automatically. You can adapt this exact pattern for either expenses or
          bookmarks.
        </p>

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Save & Reload Structured Expense Records Safely"
          prompt="Load a list of expense dictionaries from expenses.json (returning [] if missing or malformed), validate new title/amount inputs, append the new record, save with indent=2, and compute the total spent."
          samples={[
            { in: "add_expense('Coffee', 4.5, 'food')", out: "persisted in expenses.json" },
            { in: "corrupt '{broken json'", out: "load_records() -> []" },
          ]}
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab: Persistent JSON Expense Helper</h3>
            <span className="meta-chip blue">expense_tracker.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["LOAD", "CHECK", "SAVE", "SUM"]}
            title="Algorithm · JSON Expense Helper"
            steps={[
              <>In <code>load_records</code>, return <code>[]</code> if the file does not exist or triggers <code>json.JSONDecodeError</code>.</>,
              <>Reject blank titles and non-positive amounts with <code>ValueError</code>.</>,
              <>Append the new dictionary record and write the updated list with <code>json.dump(..., indent=2)</code>.</>,
              <>Sum all stored <code>item[&quot;amount&quot;]</code> values rounded to 2 decimal places.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-08/expense_tracker.py
=== JSON Expense Helper (Day 8) ===
Records: [{'id': 1, 'title': 'Coffee', 'amount': 4.5, 'category': 'food'}, ...]
Total  : $29.49`}</div>
          <CodeReveal label="Try coding load_records() and add_expense() before revealing.">
            <ProjectCode file="day-08/expense_tracker.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite covering corrupt JSON and quoted CSV."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-08/check_day08.py" />
        </CodeReveal>
      </section>
    </>
  );
}
