import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Dsa05Content() {
  return (
    <>
      <section id="state-validation" className="note-section">
        <h2><span className="sec-num">01</span> State Tracing &amp; Narrow Guards</h2>
        <p>
          Trace a quick table on paper (<code>step | op | before | after</code>),
          and <strong>fail loudly</strong> on invalid inputs using narrow{" "}
          <code>try / except / else</code> blocks.
        </p>
        <SectionFigure
          src="/images/ref-try-except-else.png"
          alt="Python try, except OSError, and else block isolating dangerous_call inside try and follow-up work in else."
          caption="FIG 01 · Keep try narrow: guard only the risky call and run clean follow-up code in else."
        />
        <div className="callout tip">
          <strong>EAFP mindset</strong>
          Try the direct operation and catch <code>ValueError</code> or{" "}
          <code>KeyError</code> instead of stacking fragile pre-checks.
        </div>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 3: Exceptions",
              meta: "Walkthrough of try, except, else, and safe validation loops",
              href: "https://youtu.be/LW7g1169v7w",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Errors and Exceptions",
              meta: "Official reference for ValueError, ZeroDivisionError, and else/finally",
              href: "https://docs.python.org/3/tutorial/errors.html",
            },
          ]}
        />
      </section>

      <section id="light-simulation" className="note-section">
        <h2><span className="sec-num">02</span> Guarded State Simulation</h2>
        <SectionFigure
          src="/images/dsa-flow-state-sim.svg"
          alt="Flowchart initializing x = 0, stripping each command, adding 1 for ++X or X++, subtracting 1 for --X or X--, and raising ValueError on any invalid command."
          caption="FIG 02 · Every unknown token fails loudly with ValueError instead of silently skipping."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Guarded Statement Simulation</h3>
            <span className="meta-chip blue">bit_plus_plus.py</span>
          </div>
          <AlgoSteps
            title="Algorithm · Guarded State Loop"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Initialize state variable <code>x = 0</code>.</>,
              <>For each raw operation, strip whitespace to clean it.</>,
              <>If it matches <code>&quot;++X&quot;</code> or <code>&quot;X++&quot;</code>, add <code>1</code>; if <code>&quot;--X&quot;</code> or <code>&quot;X--&quot;</code>, subtract <code>1</code>.</>,
              <>For any other token, raise <code>ValueError</code> immediately so bugs never hide.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/bit_plus_plus.py
=== Bit++ Simulation (CF 282A) ===
['++X', 'X++', '--X'] -> 1
Caught invalid op cleanly: Unsupported statement: 'BAD'`}</div>
          <CodeReveal label="Trace the state flowchart first, then reveal code">
            <ProjectCode file="dsa-05/bit_plus_plus.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 282A · Bit++ (800)",
              meta: "Practice clean state updates with strict validation",
              href: "https://codeforces.com/problemset/problem/282/A",
            },
          ]}
        />
      </section>

      <section id="decision-guide" className="note-section">
        <h2><span className="sec-num">03</span> Pick the Right Structure</h2>
        <SectionFigure
          src="/images/dsa-structure-picker.svg"
          alt="Decision flowchart mapping problem questions to list, set, dict, or guarded state loop."
          caption="FIG 03 · Start every problem here: match the question type to the simplest O(1)/O(n) tool."
        />
        <ResourceRowsList
          heading="Visual roadmap"
          items={[
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "See how Arrays & Hashing leads into Two Pointers, Sliding Window, and Stacks",
              href: "https://neetcode.io/roadmap",
            },
          ]}
        />
      </section>

      <section id="blind-recall" className="note-section">
        <h2><span className="sec-num">04</span> Blind Recall (2 Core Patterns)</h2>
        <p>Close notes and AI tools — re-solve both cold from a blank file:</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Pattern</th><th>Pick</th><th>Speed</th><th>Invariant</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Pair-Sum Lookup</strong></td><td><code>dict</code></td><td><code>O(n)</code></td><td>Check <code>target - value</code> before inserting</td></tr>
              <tr><td><strong>Duplicate Check</strong></td><td><code>set</code></td><td><code>O(n)</code></td><td>Check <code>value in seen</code> before <code>.add()</code></td></tr>
            </tbody>
          </table>
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Blank-File Recall Verification</h3>
            <span className="meta-chip blue">blind_recall_dsa.py</span>
          </div>
          <AlgoSteps
            title="Recall Check · Write From Memory"
            complexity="Both O(n) time · O(n) space"
            steps={[
              <><strong>Two Sum:</strong> Loop <code>(i, v)</code> → check <code>target - v in seen</code> → return <code>[seen[need], i]</code> → else store <code>seen[v] = i</code>.</>,
              <><strong>Contains Duplicate:</strong> Loop <code>v</code> → check <code>v in seen</code> → return <code>True</code> → else <code>seen.add(v)</code>; end with <code>False</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/blind_recall_dsa.py
=== Blind Recall Check (Day 5) ===
Two Sum           : [0, 1]
Contains Duplicate: True`}</div>
          <CodeReveal label="Only peek after finishing both from a blank file!">
            <ProjectCode file="dsa-05/blind_recall_dsa.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Local test suite — run python projects/dsa-05/check_dsa05.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-05/check_dsa05.py" />
        </CodeReveal>
        <div className="callout tip">
          <strong>Deferred to Week 3</strong>
          Anagram frequency checks (LC #242) and 2D grid movement (CF 263A)
          start Week 3 so retention stays high with zero burnout.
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
