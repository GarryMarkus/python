import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa02Content() {
  return (
    <>
      <section id="memory-reading" className="note-section">
        <h2><span className="sec-num">01</span> Contiguous Memory &amp; Why Reading Is <code>O(1)</code></h2>
        <p>
          Think of computer memory as a giant row of numbered mailboxes. When
          you create a list/array of 5 elements, the computer reserves{" "}
          <strong>5 consecutive cells side by side</strong> and remembers only
          the starting address (say <code>1010</code>).
        </p>
        <SectionFigure
          src="/images/ref-array-memory-addresses.png"
          alt="Shopping list array with apples, bananas, cucumbers, dates, and elderberries mapped to memory addresses 1010 through 1014 and indices 0 through 4."
          caption="FIG 01 · Reading index 3 computes 1010 + 3 = 1013 in one addition and jumps straight to 'dates' — O(1) no matter how huge the list grows."
        />
        <p>
          That single fact explains two huge rules for Python problem solving:
        </p>
        <ul className="lab-req-list">
          <li><strong>Zero-based indexing:</strong> Index <code>0</code> sits at offset <code>+0</code> from the start address, so the <code>k</code>-th item (1-based) always lives at <code>scores[k - 1]</code>.</li>
          <li><strong>Constant-time random read:</strong> Looking up <code>scores[999_999]</code> takes the exact same 1 step as reading <code>scores[0]</code>.</li>
        </ul>
      </section>

      <section id="search-shift" className="note-section">
        <h2><span className="sec-num">02</span> Searching, Inserting &amp; Deleting Costs</h2>
        <p>
          Reading jumps by <strong>index</strong>. <strong>Searching</strong> asks for a
          <strong> value</strong> whose index you do not know yet. Because memory cells
          hold hidden values, the computer must inspect cells one by one from
          index <code>0</code> until it finds a match (or hits the end).
        </p>
        <SectionFigure
          src="/images/ref-linear-search-step.png"
          alt="Linear search checking index 1 (bananas) while indices 2, 3, and 4 remain unknown question marks."
          caption="FIG 02 · Searching for 'dates' checks index 0 ('apples'), then index 1 ('bananas'), moving forward cell by cell up to n steps — O(n)."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operation (n = 100 items)</th><th>Worst-case steps</th><th>Big-O</th><th>Why</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Read</strong> at index <code>i</code></td><td>1</td><td><code>O(1)</code></td><td>Direct address jump</td></tr>
              <tr><td><strong>Search</strong> (value missing)</td><td>100</td><td><code>O(n)</code></td><td>Checks every cell left to right</td></tr>
              <tr><td><strong>Insert at end</strong> (<code>.append</code>)</td><td>1</td><td><code>O(1)</code> avg</td><td>No shifting needed</td></tr>
              <tr><td><strong>Insert at start</strong> (<code>.insert(0)</code>)</td><td>101</td><td><code>O(n)</code></td><td>Shifts 100 items right + writes 1</td></tr>
              <tr><td><strong>Delete at start</strong> (<code>.pop(0)</code>)</td><td>100</td><td><code>O(n)</code></td><td>Deletes 1 + shifts 99 items left</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="row-counting" className="note-section">
        <h2><span className="sec-num">03</span> Row Sums &amp; Counting</h2>
        <p>
          Each row holds three binary confidence flags (<code>0</code> or{" "}
          <code>1</code>). Because we must inspect every row to know the total,
          counting matching rows runs in <code>O(n)</code> time. Using a
          generator expression inside <code>sum()</code> keeps memory usage
          constant (<code>O(1)</code> extra space).
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Solvable Rows</h3>
            <span className="meta-chip blue">team.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/team.py
=== Team (CF 231A · 1D List Counting) ===
Rows    : [[1, 1, 0], [1, 1, 1], [1, 0, 0]]
Solvable: 2`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="dsa-02/team.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 231A · Team (800)",
              meta: "Practice summing small vote lists and counting matches",
              href: "https://codeforces.com/problemset/problem/231/A",
            },
          ]}
        />
      </section>

      <section id="threshold-index" className="note-section">
        <h2><span className="sec-num">04</span> 1-Based Cutoff Indexing &amp; Positive Guard</h2>
        <p>
          Fetch the <code>k</code>-th place cutoff score in <code>O(1)</code>{" "}
          using <code>scores[k - 1]</code> (converting 1-based input to 0-based
          indexing). Then scan all entries in <code>O(n)</code> counting scores
          that are both <code>&gt;= cutoff</code> <strong>and</strong> strictly
          positive (<code>score &gt; 0</code>) so zero-scorers never advance.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Threshold Cutoff Counting</h3>
            <span className="meta-chip blue">next_round.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/next_round.py
=== Next Round (CF 158A · 1D Indexing) ===
Ties example   : 6
All-zero cutoff: 0`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="dsa-02/next_round.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-02/check_dsa02.py" />
        <div className="callout tip">
          <strong>Pacing Note · Recovery &amp; Deferred Topic</strong>
          Thu <code>2026-12-24</code> is a full recovery day (<code>0h</code> /{" "}
          <code>0m</code>). 2D grid distance (Codeforces 263A) is intentionally
          deferred to Week 3 so you keep 1D indexing rock-solid first.
        </div>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 158A · Next Round (800)",
              meta: "Test tie-breaking and the all-zero cutoff edge case",
              href: "https://codeforces.com/problemset/problem/158/A",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">05</span> Extra Practice Drills: Count the Steps</h2>
        <p>Answer these on paper without running code:</p>
        <ol className="lab-req-list">
          <li>Normal search stops at the <strong>first</strong> match. If you want to count <strong>every</strong> occurrence of <code>&quot;apple&quot;</code> inside a list of <code>n</code> items, how many steps does it take?</li>
          <li>On a 100-item list, compare steps for <code>.pop()</code> (end) vs <code>.pop(0)</code> (beginning).</li>
          <li>Write a single-pass <code>O(n)</code> function <code>greatest_number(nums)</code> without nested loops.</li>
        </ol>
        <SleekDrawer title="Reveal Drill Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>1. <code>n</code> steps (<code>O(n)</code>):</strong> Even if <code>&quot;apple&quot;</code> is at index 0, another match might sit at the very end, so you must check every cell.</li>
            <li><strong>2. <code>1</code> step vs <code>100</code> steps:</strong> Removing from the end shifts nothing; removing index <code>0</code> shifts the other 99 elements left.</li>
            <li><strong>3. Track a running best:</strong> Start <code>best = nums[0]</code>, loop once updating <code>if x &gt; best: best = x</code>, then return <code>best</code>.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
