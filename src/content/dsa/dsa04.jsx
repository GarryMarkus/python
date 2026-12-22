import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa04Content() {
  return (
    <>
      <section id="blind-recall" className="note-section">
        <h2><span className="sec-num">01</span> Blind Recall: Re-solve #217, #242, #1 &amp; #49</h2>
        <p>
          Open one blank file, close all notes and AI tools, and write all four
          solutions from memory. Time yourself lightly (aim for ~12–15 min per
          problem), then run <code>check_dsa04.py</code> to verify every edge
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
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/blind_recall_dsa.py
#217: True
#242: True
#1  : [0, 1]
#49 : [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`}</div>
          <SleekDrawer title="Reveal All 4 Reference Solutions (Recall First!)" pill="SOLUTION">
            <ProjectCode file="dsa-04/blind_recall_dsa.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-04/check_dsa04.py" />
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
        <h2><span className="sec-num">02</span> Big-O &amp; Hashing Summary Note</h2>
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
          With Big-O, separate chaining, hashable keys, and your first four
          Arrays &amp; Hashing problems locked in, continue to DSA 05
          (#347 Frequency Buckets).
        </div>
      </section>
    </>
  );
}
