import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa05Content() {
  return (
    <>
      <section id="light-simulation" className="note-section">
        <h2><span className="sec-num">01</span> Light Simulation with Safe Error Guards</h2>
        <p>
          Paired with Python Day 13 (<code>try</code> / <code>except</code> error
          handling). Walk through statement strings updating <code>x</code> by{" "}
          <code>+1</code> or <code>-1</code>, and raise a clear{" "}
          <code>ValueError</code> on unrecognized input instead of silently
          skipping mistakes.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Guarded Statement Simulation</h3>
            <span className="meta-chip blue">bit_plus_plus.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/bit_plus_plus.py
=== Bit++ Simulation (CF 282A) ===
['++X', 'X++', '--X'] -> 1
Caught invalid op cleanly: Unsupported statement: 'BAD'`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="dsa-05/bit_plus_plus.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Warm-up practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 282A · Bit++ (800)",
              meta: "Practice clean state updates with strict input validation",
              href: "https://codeforces.com/problemset/problem/282/A",
            },
          ]}
        />
      </section>

      <section id="blind-recall" className="note-section">
        <h2><span className="sec-num">02</span> Retention Drill: Blind Recall (2 Core Patterns)</h2>
        <p>
          Close all notes and AI tools, open a blank file, and re-solve both
          core Week 2 patterns cold:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Pattern</th><th>Structure</th><th>Complexity</th><th>Key Invariant</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Pair-Sum Complement Lookup</strong></td><td><code>dict</code> (val → idx)</td><td><code>O(n)</code> / <code>O(n)</code></td><td>Check <code>target - value</code> before storing <code>index</code></td></tr>
              <tr><td><strong>Duplicate Detection</strong></td><td><code>set</code></td><td><code>O(n)</code> / <code>O(n)</code></td><td>Check <code>value in seen</code> before <code>seen.add(value)</code></td></tr>
            </tbody>
          </table>
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Blank-File Recall Verification</h3>
            <span className="meta-chip blue">blind_recall_dsa.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/blind_recall_dsa.py
=== Blind Recall Check (Day 5) ===
Two Sum           : [0, 1]
Contains Duplicate: True`}</div>
          <SleekDrawer title="Reveal Reference Solutions (Recall First!)" pill="SOLUTION">
            <ProjectCode file="dsa-05/blind_recall_dsa.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-05/check_dsa05.py" />
        <div className="callout tip">
          <strong>Deferred to Week 3</strong>
          Anagram frequency checks (LC #242) and 2D grid movement (CF 263A) are
          intentionally deferred to Week 3 so you cement these fundamentals with
          high retention and zero burnout.
        </div>
        <ResourceRowsList
          heading="Recall targets"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Blind Re-solve)",
              meta: "Re-write from scratch without peeking at notes",
              href: "https://leetcode.com/problems/two-sum/",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #217 · Contains Duplicate (Blind Re-solve)",
              meta: "Re-write from scratch without peeking at notes",
              href: "https://leetcode.com/problems/contains-duplicate/",
            },
          ]}
        />
      </section>
    </>
  );
}
