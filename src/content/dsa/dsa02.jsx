import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa02Content() {
  return (
    <>
      <section id="row-counting" className="note-section">
        <h2><span className="sec-num">01</span> Row Sums &amp; Counting</h2>
        <p>
          Paired with Python Day 10 (lists &amp; comprehensions). Each row holds
          three binary votes (<code>0</code> or <code>1</code>). Count how many
          rows have a sum of at least <code>2</code> using a readable generator
          expression in <code>O(n)</code> time.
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
          heading="Warm-up practice"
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
        <h2><span className="sec-num">02</span> 1-Based Cutoff Indexing &amp; Positive Guard</h2>
        <p>
          Look up the <code>k</code>-th place cutoff carefully using{" "}
          <code>scores[k - 1]</code> (because Python lists are 0-indexed). Then
          count every entry that is both <code>&gt;= cutoff</code>{" "}
          <strong>and</strong> strictly greater than <code>0</code> so zero
          scores never advance.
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
          heading="Warm-up practice"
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
    </>
  );
}
