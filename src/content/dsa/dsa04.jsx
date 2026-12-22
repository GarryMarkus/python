import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa04Content() {
  return (
    <>
      <section id="why-sets" className="note-section">
        <h2><span className="sec-num">01</span> How Sets Enforce Uniqueness</h2>
        <p>
          A <strong>set</strong> adds one simple rule to a collection:{" "}
          <strong>no duplicates allowed</strong>. That single rule changes how
          insertion works. In an array-based set, appending <code>&quot;figs&quot;</code>{" "}
          cannot jump straight to the end — it must first scan every existing
          cell to prove <code>&quot;figs&quot;</code> is not already there (
          <code>n + 1</code> steps!).
        </p>
        <SectionFigure
          src="/images/ref-set-check-before-insert.png"
          alt="Set containing apples, bananas, cucumbers, dates, and elderberries with an arrow checking index 0 before allowing figs to be inserted."
          caption="FIG 01 · In an array-based set, every insert first checks for duplicates linearly (O(n)). Python backs its set with a hash table so that check drops to O(1) average."
        />
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams comparing union, intersection, difference, and symmetric difference on sets A and B."
          caption="FIG 02 · Python's built-in set operators combine unique groups declaratively: | union, & intersection, - only in A, ^ in either only."
        />
        <div className="callout tip">
          <strong>Empty set gotcha</strong>
          Write <code>set()</code> for an empty set — <code>&#123;&#125;</code>{" "}
          creates an empty dictionary!
        </div>
      </section>

      <section id="distinct-counting" className="note-section">
        <h2><span className="sec-num">02</span> Deduplicating with <code>set()</code> &amp; Distinct Parity</h2>
        <p>
          Whenever a problem asks &ldquo;how many unique items exist?&rdquo; or
          &ldquo;is the number of distinct characters even?&rdquo;, converting
          with <code>set()</code> removes all duplicates in one clear{" "}
          <code>O(n)</code> pass.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Needed Unique Items</h3>
            <span className="meta-chip blue">horseshoe.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/horseshoe.py
=== Horseshoe (CF 228A · Set Uniqueness) ===
[1, 7, 3, 3] -> buy 1
[7, 7, 7, 7] -> buy 3
[1, 2, 3, 4] -> buy 0`}</div>
          <SleekDrawer title="Reveal Reference Solution" pill="SOLUTION">
            <ProjectCode file="dsa-04/horseshoe.py" />
          </SleekDrawer>
        </article>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Distinct Character Parity</h3>
            <span className="meta-chip blue">boy_or_girl.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/boy_or_girl.py
=== Boy or Girl (CF 236A · Distinct Parity) ===
wjmzbmr      (6 distinct) -> CHAT WITH HER!
xiaodao      (5 distinct) -> IGNORE HIM!
sevenkplus   (8 distinct) -> CHAT WITH HER!`}</div>
          <SleekDrawer title="Reveal Reference Solution" pill="SOLUTION">
            <ProjectCode file="dsa-04/boy_or_girl.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Set uniqueness warm-ups"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 228A · Is your horseshoe on the other hoof? (800)",
              meta: "Compute 4 - len(set(colors))",
              href: "https://codeforces.com/problemset/problem/228/A",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 236A · Boy or Girl (800)",
              meta: "Check whether len(set(username)) is even or odd",
              href: "https://codeforces.com/problemset/problem/236/A",
            },
          ]}
        />
      </section>

      <section id="duplicate-detection" className="note-section">
        <h2><span className="sec-num">03</span> Duplicate Detection: Time vs Space Trade-Offs</h2>
        <p>
          Checking whether a list has any duplicate value is the textbook
          example of choosing between <strong>speed</strong> and{" "}
          <strong>memory</strong>:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Strategy</th><th>Time</th><th>Extra Space</th><th>Best when</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Nested loops</strong> (check all pairs)</td><td><code>O(n^2)</code></td><td><code>O(1)</code></td><td>Tiny inputs or near-zero extra RAM</td></tr>
              <tr><td><strong>Sort + check neighbors</strong></td><td><code>O(n log n)</code></td><td><code>O(log n)</code></td><td>Balanced speed and memory</td></tr>
              <tr><td><strong>Seen hash set</strong> (early exit)</td><td><code>O(n)</code></td><td><code>O(n)</code></td><td>Fastest runtime — standard default</td></tr>
            </tbody>
          </table>
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 3: Early-Exit Seen Set</h3>
            <span className="meta-chip blue">contains_duplicate.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/contains_duplicate.py
=== Contains Duplicate (LC #217 · Seen Set) ===
[1, 2, 3, 1] -> True
[1, 2, 3, 4] -> False
[1, 1, 1, 3, 3, 4] -> True`}</div>
          <SleekDrawer title="Reveal Reference Solution" pill="SOLUTION">
            <ProjectCode file="dsa-04/contains_duplicate.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-04/check_dsa04.py" />
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #217 · Contains Duplicate (Easy)",
              meta: "Submit your O(n) seen-set solution",
              href: "https://leetcode.com/problems/contains-duplicate/",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">04</span> Extra Practice Drills: Sets in Action</h2>
        <ol className="lab-req-list">
          <li><strong>First duplicate value:</strong> Given <code>[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;, &quot;d&quot;, &quot;c&quot;, &quot;e&quot;, &quot;f&quot;]</code>, return <code>&quot;c&quot;</code> (the first string seen twice) in <code>O(n)</code>.</li>
          <li><strong>Array-based set math:</strong> On a 100-item <strong>array-based</strong> set (no hashing), how many steps take place to insert a new item at index <code>0</code>?</li>
        </ol>
        <SleekDrawer title="Reveal Drill Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>1. First duplicate:</strong> Maintain <code>seen = set()</code>; on the first <code>if item in seen: return item</code>. Stops immediately at the second <code>&quot;c&quot;</code>.</li>
            <li><strong>2. <code>201</code> steps:</strong> Scan <code>100</code> cells to confirm uniqueness, shift <code>100</code> cells right, then write <code>1</code> new value.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
