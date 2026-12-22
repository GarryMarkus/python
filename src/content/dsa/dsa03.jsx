import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa03Content() {
  return (
    <>
      <section id="how-hashing-works" className="note-section">
        <h2><span className="sec-num">01</span> How Hash Tables Jump in <code>O(1)</code></h2>
        <p>
          A <strong>hash function</strong> converts a key straight into a cell
          number (<code>&quot;ace&quot; → 15</code>), skipping linear scans
          for <strong><code>O(1)</code> average lookup</strong>.
        </p>
        <SectionFigure
          src="/images/ref-hash-table-cells.png"
          alt="Sixteen numbered hash table cells showing taxi stored at cell 6, evil at cell 8, and star at cell 15."
          caption="FIG 01 · Looking up 'ace' re-computes cell 15 and jumps straight to 'star' in one step."
        />
        <ul className="lab-req-list">
          <li><strong>Deterministic rule:</strong> Same key must always produce the same number.</li>
          <li><strong>Load factor <code>&lt;= 0.7</code>:</strong> ~7 items per 10 cells keeps collisions rare without wasting RAM.</li>
          <li><strong>Dict as an index:</strong> Store unpaired list items as keys to turn <code>O(n)</code> checks into <code>O(1)</code>.</li>
        </ul>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Abdul Bari · Hashing Technique (Simplified)",
              meta: "Visual explanation of hash functions, collisions, and chaining",
              href: "https://www.youtube.com/watch?v=2Bw36XQxslg",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Dictionaries",
              meta: "Official guide to dict keys, lookup, looping, and comprehensions",
              href: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
            },
          ]}
        />
      </section>

      <section id="case-counting" className="note-section">
        <h2><span className="sec-num">02</span> Character Counting with <code>dict.get()</code></h2>
        <ul className="lab-req-list">
          <li><code>counts.get(key, 0)</code> avoids <code>KeyError</code> on unseen keys.</li>
          <li>Return <code>.upper()</code> only if <code>upper &gt; lower</code> (ties go <code>.lower()</code>).</li>
        </ul>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count &amp; Tie-Break</h3>
            <span className="meta-chip blue">word_case.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/word_case.py
=== Word Case (CF 59A · Counting Dict) ===
HoUse -> house
ViP -> VIP
maTRIx -> matrix`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="dsa-03/word_case.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 59A · Word (800)",
              meta: "Practice dict.get() counting and strict tie-breaking",
              href: "https://codeforces.com/problemset/problem/59/A",
            },
          ]}
        />
      </section>

      <section id="complement-map" className="note-section">
        <h2><span className="sec-num">03</span> Brute Force (<code>O(n^2)</code>) vs Complement Dict (<code>O(n)</code>)</h2>
        <p>
          Nested loops compare every pair (<code>O(n^2)</code>). A{" "}
          <strong>complement dict</strong> remembers each seen value&apos;s
          index so every step asks: &ldquo;Have I already seen{" "}
          <code>target - value</code>?&rdquo;
        </p>
        <SectionFigure
          src="/images/dsa-two-sum-trace.svg"
          alt="Step-by-step trace of nums = [2, 7, 11, 15], target = 9 returning [0, 1] in one pass."
          caption="FIG 02 · Check the dict BEFORE inserting the current index so an element can never pair with itself."
        />
        <SectionFigure
          src="/images/ref-has-duplicate-nested.png"
          alt="Nested for loops comparing array[i] and array[j] across every pair of indices."
          caption="FIG 03 · Contrast: nested loops trigger O(n^2) growth because the inner loop re-scans the array every step."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Pair-Sum Lookup Comparison</h3>
            <span className="meta-chip blue">two_sum.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/two_sum.py
=== Two Sum (LC #1 · O(n^2) vs O(n) Map) ===
nums=[2, 7, 11, 15], target=9 -> brute=[0, 1] | map=[0, 1]
nums=[3, 2, 4], target=6 -> brute=[1, 2] | map=[1, 2]
nums=[3, 3], target=6 -> brute=[0, 1] | map=[0, 1]`}</div>
          <SleekDrawer title="Reveal Both Solutions (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="dsa-03/two_sum.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-03/check_dsa03.py" />
        <ResourceRowsList
          heading="Walkthrough & practice"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "NeetCode · Two Sum Walkthrough (Python)",
              meta: "Visual explanation of the one-pass hash map complement trick",
              href: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Easy)",
              meta: "Submit your O(n) complement map solution",
              href: "https://leetcode.com/problems/two-sum/",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">04</span> Quick Drills: Think in <code>O(n)</code></h2>
        <ol className="lab-req-list">
          <li><strong>Intersection:</strong> Common items of <code>[1,2,3,4,5]</code> and <code>[0,2,4,6,8]</code> → <code>[2,4]</code> in <code>O(n + m)</code>.</li>
          <li><strong>Missing letter:</strong> Find the single absent letter in <code>&quot;the quick brown box jumps over a lazy dog&quot;</code> (<code>&quot;f&quot;</code>).</li>
          <li><strong>First unique char:</strong> In <code>&quot;minimum&quot;</code>, return <code>&quot;n&quot;</code> (before <code>&quot;u&quot;</code>) in <code>O(n)</code>.</li>
        </ol>
        <SleekDrawer title="Reveal Hints (Try First!)" pill="HINTS">
          <ul className="lab-req-list">
            <li><strong>Intersection:</strong> Index the larger list in a dict/set, scan the smaller keeping hits.</li>
            <li><strong>Missing letter:</strong> Mark seen letters, then check <code>a..z</code> for the absent key.</li>
            <li><strong>First unique:</strong> Pass 1 counts frequencies; Pass 2 returns the first char with count <code>1</code>.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
