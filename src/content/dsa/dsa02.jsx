import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa02Content() {
  return (
    <>
      <section id="memory-reading" className="note-section">
        <h2><span className="sec-num">01</span> Contiguous Memory &amp; <code>O(1)</code> Reading</h2>
        <p>
          A list reserves <strong>cells side by side</strong> and remembers the
          starting address (<code>1010</code>). To read any index, the computer
          just adds and jumps once.
        </p>
        <SectionFigure
          src="/images/ref-array-memory-addresses.png"
          alt="Shopping list array with apples, bananas, cucumbers, dates, and elderberries mapped to memory addresses 1010 through 1014 and indices 0 through 4."
          caption="FIG 01 · Reading index 3 computes 1010 + 3 = 1013 in one step — O(1) at any list size."
        />
        <ul className="lab-req-list">
          <li><strong>0-based rule:</strong> 1st item is index <code>0</code> → <code>k</code>-th item (1-based) lives at <code>scores[k - 1]</code>.</li>
          <li><strong>Instant jump:</strong> <code>scores[999_999]</code> is just as fast as <code>scores[0]</code>.</li>
        </ul>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer · Python Lists, Tuples & Sets",
              meta: "Beginner-friendly deep dive into indexing, slicing, and list methods",
              href: "https://www.youtube.com/watch?v=W8KRzm-HUcc",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Lists & Data Structures",
              meta: "Official reference for append, pop, insert, and list comprehensions",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <section id="search-shift" className="note-section">
        <h2><span className="sec-num">02</span> Searching &amp; Shifting Costs</h2>
        <p>
          Unlike index reads, <strong>searching by value</strong> checks cells
          one by one from <code>0</code>. Inserting or deleting at the{" "}
          <strong>start</strong> forces every remaining item to shift.
        </p>
        <SectionFigure
          src="/images/ref-linear-search-step.png"
          alt="Linear search checking index 1 (bananas) while indices 2, 3, and 4 remain unknown question marks."
          caption="FIG 02 · Linear search checks index 0, then 1, moving right up to n steps — O(n)."
        />
        <SectionFigure
          src="/images/dsa-array-shift.svg"
          alt="Comparison of list.append taking 1 step with no shifts versus list.insert(0) shifting every item right in n + 1 steps."
          caption="FIG 03 · Always prefer append()/pop() at the end (O(1)) over insert(0)/pop(0) at the front (O(n))."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operation (n = 100)</th><th>Steps</th><th>Big-O</th></tr>
            </thead>
            <tbody>
              <tr><td>Read at index <code>i</code></td><td>1</td><td><code>O(1)</code></td></tr>
              <tr><td>Search (missing value)</td><td>100</td><td><code>O(n)</code></td></tr>
              <tr><td><code>.append(x)</code> / <code>.pop()</code></td><td>1</td><td><code>O(1)</code> avg</td></tr>
              <tr><td><code>.insert(0, x)</code> / <code>.pop(0)</code></td><td>101 / 100</td><td><code>O(n)</code></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="row-counting" className="note-section">
        <h2><span className="sec-num">03</span> Row Sums &amp; Counting</h2>
        <ProblemBrief
          tag="QUESTION 01"
          title="How Many Problems Will the Team Actually Solve?"
          prompt="Each problem has 3 friends voting 1 (sure) or 0 (unsure). A team solves a problem only if at least 2 friends are sure. Count how many rows pass."
          samples={[
            { in: "[[1,1,0], [1,1,1], [1,0,0]]", out: "2" },
            { in: "[[0,0,0], [1,0,1]]", out: "1" },
          ]}
        />
        <SectionFigure
          src="/images/dsa-flow-list-counting.svg"
          alt="Blueprint showing top 3-vote ballot conveyor feeding a sum >= 2 diamond into KEEP/SKIP bins, and bottom leaderboard strip locking cutoff at scores[k-1] with a zero blocker."
          caption="FIG 04 · Ballot conveyor (Lab 1) and leaderboard cutoff laser (Lab 2) — trace both lanes."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Solvable Rows</h3>
            <span className="meta-chip blue">team.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["INIT", "SCAN", "KEEP", "OUT"]}
            title="Blueprint Ledger · Ballot Conveyor"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Set running counter <code>count = 0</code>.</>,
              <>Roll each 3-vote row <code>[a, b, c]</code> through the sum check.</>,
              <>If <code>a + b + c &gt;= 2</code>, tick <code>count += 1</code>; else drop the card.</>,
              <>Return the final tally after the belt finishes.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/team.py
=== Team (CF 231A · 1D List Counting) ===
Rows    : [[1, 1, 0], [1, 1, 1], [1, 0, 0]]
Solvable: 2`}</div>
          <CodeReveal label="Try coding the conveyor loop first">
            <ProjectCode file="dsa-02/team.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 231A · Team (800)",
              meta: "Sum 3-vote rows and count matching entries",
              href: "https://codeforces.com/problemset/problem/231/A",
            },
          ]}
        />
      </section>

      <section id="threshold-index" className="note-section">
        <h2><span className="sec-num">04</span> 1-Based Cutoff Indexing</h2>
        <ProblemBrief
          tag="QUESTION 02"
          title="Who Advances Past the k-th Place Cutoff?"
          prompt="Given descending scores and a 1-based place k, count every contestant who scores at least as high as the k-th place finisher — AND earns a strictly positive score."
          samples={[
            { in: "[10,9,8,7,7,7,5,5], k = 5", out: "6 (ties pass)" },
            { in: "[0,0,0,0], k = 2", out: "0" },
          ]}
          twist="A score of 0 never advances, even when the k-th place score itself is 0!"
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Threshold Cutoff Counting</h3>
            <span className="meta-chip blue">next_round.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["LOCK", "SCAN", "GUARD", "OUT"]}
            title="Blueprint Ledger · Cutoff Laser"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Convert 1-based <code>k</code> to 0-based index: pin <code>cutoff = scores[k - 1]</code> in <code>O(1)</code>.</>,
              <>Walk across every entry in <code>scores</code> once.</>,
              <>Pass only entries clearing both gates: <code>score &gt;= cutoff</code> AND <code>score &gt; 0</code>.</>,
              <>Return the total number of advancing scores.</>,
            ]}
            trap="Forgetting k - 1 shifts the cutoff one spot right (off-by-one bug)."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/next_round.py
=== Next Round (CF 158A · 1D Indexing) ===
Ties example   : 6
All-zero cutoff: 0`}</div>
          <CodeReveal label="Try coding both gates before peeking">
            <ProjectCode file="dsa-02/next_round.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Local test suite — run python projects/dsa-02/check_dsa02.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-02/check_dsa02.py" />
        </CodeReveal>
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
        <h2><span className="sec-num">05</span> Quick Drills: Count the Steps</h2>
        <ol className="lab-req-list">
          <li>How many steps to count <strong>every</strong> <code>&quot;apple&quot;</code> in an <code>n</code>-item list?</li>
          <li>On 100 items, how many steps for <code>.pop()</code> vs <code>.pop(0)</code>?</li>
          <li>How do you find the maximum value in <strong>one</strong> <code>O(n)</code> pass?</li>
        </ol>
        <SleekDrawer title="Reveal Drill Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>1. <code>n</code> steps:</strong> Must inspect every cell — matches could appear at the end.</li>
            <li><strong>2. <code>1</code> vs <code>100</code> steps:</strong> Front removal shifts 99 remaining items left.</li>
            <li><strong>3. Running max:</strong> Track <code>best = nums[0]</code>, update <code>if x &gt; best: best = x</code>.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
