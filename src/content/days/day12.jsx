import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day12Content() {
  return (
    <>
      <section id="sets-tuples" className="note-section">
        <h2><span className="sec-num">01</span> Sets &amp; Tuples (Operations, Immutability &amp; Unpacking)</h2>
        <p>
          <strong>Sets</strong> store unique hashable elements with{" "}
          <code>O(1)</code> average membership tests and mathematical set
          operators. Note: write <code>set()</code> for an empty set because{" "}
          <code>&#123;&#125;</code> creates an empty dict.
        </p>
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams comparing A | B (union), A & B (intersection), A - B (difference), and A ^ B (symmetric difference)."
          caption="FIG 01 · Visual map of Python's four infix set operators: | union, & intersection, - only in A, ^ in either but not both."
        />
        <p>
          <strong>Tuples</strong> are immutable, fixed-length sequences ideal
          for records (coordinates, database rows, multi-value returns). Use{" "}
          <strong>unpacking</strong> instead of magic numeric indexes—and
          capture leftover elements into a list with <code>*rest</code>.
        </p>
        <SectionFigure
          src="/images/ref-tuple-unpacking.png"
          alt="Interactive Python session unpacking lax_coordinates = (33.9425, -118.408056) into latitude, longitude."
          caption="FIG 02 · Parallel assignment unpacks a 2-tuple directly into named variables without writing [0] and [1]."
        />
        <div className="callout warn">
          <strong>Relative immutability of tuples</strong>
          A tuple’s slots can never be reassigned, but if a slot holds a mutable
          list (like <code>t = (1, [2, 3])</code>), that inner list can still
          be mutated—making <code>t</code> unhashable (<code>TypeError</code>).
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Set Math &amp; Tuple Unpacking</h3>
            <span className="meta-chip blue">sets_and_tuples.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-12/sets_and_tuples.py
=== Sets & Tuples (Day 12) ===
Union       : ['dicts', 'functions', 'git', 'lists', 'loops', 'sets', 'strings', 'venv']
Intersection: ['functions']
Only Week 1 : ['git', 'strings', 'venv']
Either only : ['dicts', 'git', 'lists', 'loops', 'sets', 'strings', 'venv']
Grace (1906) -> New York, Compilers`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-12/sets_and_tuples.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Official tuples & sets reference"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Data Structures (Tuples & Sets)",
              meta: "Official guide to tuple packing/unpacking, immutability, and set operations",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">PART 02 · WEEK 2 DSA BLIND RECALL</div>

      <section id="blind-recall" className="note-section">
        <h2><span className="sec-num">02</span> Blind Recall: Re-solve #217, #242, #1 &amp; #49</h2>
        <p>
          Open one blank file, close all notes and AI tools, and write all four
          solutions from memory. Time yourself lightly (aim for ~12–15 min per
          problem), then run <code>check_day12.py</code> to verify every edge
          case.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Problem</th><th>Data structure</th><th>Time / Space</th><th>One-line invariant</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>#217 Contains Duplicate</strong></td><td><code>set</code></td><td><code>O(n)</code> / <code>O(n)</code></td><td>Check <code>x in seen</code> before <code>seen.add(x)</code></td></tr>
              <tr><td><strong>#242 Valid Anagram</strong></td><td><code>dict</code> (counts)</td><td><code>O(n)</code> / <code>O(k)</code></td><td>Reject <code>len(s) != len(t)</code>; balance to 0</td></tr>
              <tr><td><strong>#1 Two Sum</strong></td><td><code>dict</code> (val → idx)</td><td><code>O(n)</code> / <code>O(n)</code></td><td>Check <code>target - x</code> before storing <code>idx</code></td></tr>
              <tr><td><strong>#49 Group Anagrams</strong></td><td><code>dict</code> (tuple → list)</td><td><code>O(n * k)</code> / <code>O(n * k)</code></td><td>Key by hashable 26-int <code>tuple(counts)</code></td></tr>
            </tbody>
          </table>
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Blind Recall Check Sheet</h3>
            <span className="meta-chip blue">blind_recall_dsa.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-12/blind_recall_dsa.py
#217: True
#242: True
#1  : [0, 1]
#49 : [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`}</div>
          <SleekDrawer title="Reveal All 4 Reference Solutions (Recall First!)" pill="SOLUTION">
            <ProjectCode file="day-12/blind_recall_dsa.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="day-12/check_day12.py" />
        <ResourceRowsList
          heading="DSA review links"
          items={[
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "Check off your first 4 Arrays & Hashing problems",
              href: "https://neetcode.io/roadmap",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Stoney Codes · 70 LeetCode Problems (Full Course)",
              meta: "Revisit any step you stumbled on during blind recall",
              href: "https://www.youtube.com/watch?v=pkYVOmU3MgA",
            },
          ]}
        />
      </section>

      <section id="summary-note" className="note-section">
        <h2><span className="sec-num">03</span> Big-O &amp; Hashing Summary Note</h2>
        <p>
          Your standalone Week 2 recall note is saved at{" "}
          <code>notes/dsa/big-o-and-hashing-summary.md</code> (placed under{" "}
          <code>notes/dsa/</code> instead of <code>Resources/DSA/</code> so{" "}
          <code>.gitignore</code>’s <code>resources/</code> rule keeps local
          textbook PDFs safely out of Git).
        </p>
        <CodeBlock
          title="Quick Recall Card · Big-O, Load Factor & Hashing"
          code={`Growth   : O(1) < O(log n) < O(n) < O(n log n) < O(n^2)
Lookup   : list O(n) | set O(1) avg | dict O(1) avg (hashable keys)
Hash Map : index = hash(key) % capacity  +  separate chaining buckets
Health   : load_factor = size / capacity <= 0.7 (keep chains short)
Keys     : str, int, tuple(ints) OK  |  list, dict, set -> TypeError`}
        />
        <div className="callout tip">
          <strong>Week 2 Complete — Next Up</strong>
          Push your commits cleanly when you’re ready! With branching, loops,
          lists, dicts, sets, tuples, Big-O, and hashing locked in, you are
          ready for Two Pointers, Sliding Window, and Python files/errors.
        </div>
      </section>
    </>
  );
}
