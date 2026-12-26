import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day06Content() {
  return (
    <>
      <section id="dicts" className="note-section">
        <h2><span className="sec-num">01</span> Dictionaries &amp; Safe Lookup (<code>.get()</code>, <code>.items()</code>)</h2>
        <p>
          A Python <strong>dictionary</strong> (<code>dict</code>) stores pairs
          of <code>key: value</code> entries so you can look up a value by its
          name in <code>O(1)</code> average time. Keys must be{" "}
          <strong>hashable</strong> (unchanging values such as strings, numbers,
          or tuples). Use <code>d.get(key, 0)</code> to read a missing key
          safely without triggering a <code>KeyError</code>, and use{" "}
          <code>d.items()</code> to loop over every <code>(key, value)</code>{" "}
          pair together.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Method</th><th>What it gives you</th><th>Common use</th></tr>
            </thead>
            <tbody>
              <tr><td><code>d.get(k, 0)</code></td><td>Value if present, otherwise <code>0</code></td><td>Increment counters safely</td></tr>
              <tr><td><code>d.items()</code></td><td>View of <code>(key, value)</code> pairs</td><td>Loop or sort entries by count</td></tr>
              <tr><td><code>d.keys()</code></td><td>View of all unique keys</td><td>Count unique items</td></tr>
              <tr><td><code>d.values()</code></td><td>View of all stored values</td><td>Compute totals with <code>sum()</code></td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-py4e-list-vs-dict.png"
          alt="Side-by-side interactive Python output comparing a list indexed by position 0 with a dictionary indexed by string keys age and course."
          caption="FIG 01 · Lists organize values by numeric position (0, 1, 2), while dictionaries label and look up values by meaningful keys."
        />
        <CodeBlock
          title="Python · Safe Lookup, Loop Over Items & Counting Pattern"
          code={`student = {"name": "Asha", "age": 22, "courses": ["Python", "SQL"]}
print(student.get("phone", "Not listed"))  # Not listed (no KeyError!)

for key, value in student.items():
    print(f"{key} -> {value}")

# Classic counting pattern in 3 lines
counts = {}
for letter in "brontosaurus":
    counts[letter] = counts.get(letter, 0) + 1
print(counts["s"], counts["o"])  # 2 2`}
        />
        <ResourceRowsList
          heading="Official data structures guide"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Data Structures",
              meta: "Official reference for dictionaries, sets, tuples, and list methods",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <section id="sets-tuples" className="note-section">
        <h2><span className="sec-num">02</span> Sets &amp; Tuples (Uniqueness &amp; Unpacking)</h2>
        <p>
          A <strong>set</strong> stores only unique items and supports fast math
          operators: <strong>union</strong> (<code>|</code>, items in either
          group) and <strong>intersection</strong> (<code>&amp;</code>, items in
          both groups). Always write <code>set()</code> for an empty set because{" "}
          <code>&#123;&#125;</code> creates an empty dictionary.
        </p>
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams showing union, intersection, difference, and symmetric difference."
          caption="FIG 02 · Use | for union, & for intersection, - for difference, and ^ for items in either set but not both."
        />
        <p>
          A <strong>tuple</strong> is an ordered collection that cannot be
          changed once created (<strong>immutability</strong>). Tuples are ideal
          for fixed records and <strong>unpacking</strong> directly into clear
          variable names instead of repeating numeric indexes like{" "}
          <code>record[0]</code>.
        </p>
        <SectionFigure
          src="/images/ref-tuple-unpacking.png"
          alt="Unpacking lax_coordinates tuple directly into latitude and longitude variables."
          caption="FIG 03 · Unpacking assigns tuple items straight into readable variable names in one clean line."
        />
        <CodeBlock
          title="Python · Swapping, Starred Unpacking & Unhashable Trap"
          code={`a, b = 10, 20
a, b = b, a              # swap with tuple packing/unpacking (20, 10)

head, *middle, tail = (1, 2, 3, 4, 5)
print(head, middle, tail)  # 1 [2, 3, 4] 5

# Keys and set elements must be hashable (immutable):
# {[1, 2]: "bad"} -> TypeError: unhashable type: 'list'
valid = {(1, 2): "grid cell"}  # tuples of immutables work!`}
        />
      </section>

      <section id="word-freq" className="note-section">
        <h2><span className="sec-num">03</span> Word-Frequency Analyzer CLI</h2>
        <p>
          <strong>Word frequency</strong> counts how often each distinct word
          appears in text. This lab combines dictionary counting (
          <code>.get()</code>), sorting pairs (<code>.items()</code>), and set
          comparisons (<code>|</code> and <code>&amp;</code>) in one tool.
        </p>

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Count, Rank, and Compare Words Across Text"
          prompt="Normalize text to lowercase, strip punctuation, count each word with dict.get(), rank entries by (-count, word), and compare shared words between two sentences using set intersection."
          samples={[
            { in: "'Code fast, fast code!'", out: "code: 2, fast: 2" },
            { in: "'python lists dicts' & 'python sets dicts'", out: "['dicts', 'python']" },
          ]}
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab: Word-Frequency Analyzer</h3>
            <span className="meta-chip blue">word_frequency.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["CLEAN", "COUNT", "RANK", "SET"]}
            title="Algorithm · Word-Frequency Analyzer"
            steps={[
              <>Lowercase the text with <code>.casefold()</code>, split on whitespace, and keep only letters/digits.</>,
              <>Tally each word safely using <code>counts[word] = counts.get(word, 0) + 1</code>.</>,
              <>Sort <code>counts.items()</code> with <code>key=lambda pair: (-pair[1], pair[0])</code>.</>,
              <>Compare vocabulary sets using <code>|</code> (union) and <code>&amp;</code> (intersection).</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-06/word_frequency.py
=== Word-Frequency Analyzer (Day 6) ===
Unique: 8 | Total: 11
  code: 3
  fast: 2
  data: 1
  into: 1
  scales: 1
Shared words: ['dicts', 'python']`}</div>
          <CodeReveal label="Try coding count_words() and shared_and_unique_words() before peeking.">
            <ProjectCode file="day-06/word_frequency.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite when ready."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-06/check_day06.py" />
        </CodeReveal>
      </section>
    </>
  );
}
