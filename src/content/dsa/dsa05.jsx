import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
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
        <p>
          Update <code>x</code> by <code>+1</code> or <code>-1</code> per
          command, raising <code>ValueError</code> on unknown tokens so typos
          never hide silently.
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
          caption="FIG 02 · Start every problem here: match the question type to the simplest O(1)/O(n) tool."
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
