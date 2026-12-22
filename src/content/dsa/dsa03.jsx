import { CodeBlock } from "@/components/CodeBlock";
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
          A Python <strong>dictionary</strong> (hash table) stores{" "}
          <code>key: value</code> pairs and achieves <strong><code>O(1)</code>{" "}
          average lookup</strong> using a secret weapon: a{" "}
          <strong>hash function</strong>. Given a key, the hash function turns
          it into a cell number deterministically (e.g., <code>&quot;cab&quot; → 6</code>,{" "}
          <code>&quot;bad&quot; → 8</code>, <code>&quot;ace&quot; → 15</code>).
        </p>
        <SectionFigure
          src="/images/ref-hash-table-cells.png"
          alt="Sixteen numbered hash table cells showing taxi stored at cell 6, evil at cell 8, and star at cell 15."
          caption="FIG 01 · Instead of scanning cells 1..16, looking up 'ace' re-computes cell 15 and jumps straight to 'star' in one step."
        />
        <ul className="lab-req-list">
          <li><strong>One strict rule:</strong> A valid hash function must return the <strong>exact same number</strong> for the same key every single time (never random numbers or current time).</li>
          <li><strong>Collisions:</strong> When two keys hash to the same cell, Python resolves them cleanly inside that slot; worst-case lookup is <code>O(n)</code> if everything collides, but good distribution avoids that.</li>
          <li><strong>Load factor rule of thumb:</strong> Keep <code>items / cells &lt;= 0.7</code> (about 7 elements per 10 cells) to balance fast <code>O(1)</code> reads against memory waste. Python resizes dicts automatically when they fill up.</li>
          <li><strong>&ldquo;Dict as an index&rdquo; trick:</strong> Even if your data has no natural pairs (just a list of values), placing items as keys lets you ask <code>x in lookup</code> in <code>O(1)</code> instead of scanning an <code>O(n)</code> list!</li>
        </ul>
      </section>

      <section id="case-counting" className="note-section">
        <h2><span className="sec-num">02</span> Character Counting with <code>dict.get()</code></h2>
        <p>
          Use <code>counts.get(key, 0)</code> whenever you tally occurrences so
          missing keys return <code>0</code> cleanly instead of raising{" "}
          <code>KeyError</code>. For uppercase vs lowercase counts, convert to{" "}
          <code>.upper()</code> only when uppercase <strong>strictly</strong>{" "}
          wins (ties go <code>.lower()</code>).
        </p>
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
              meta: "Practice counting with dict.get() and strict tie-breaking",
              href: "https://codeforces.com/problemset/problem/59/A",
            },
          ]}
        />
      </section>

      <section id="complement-map" className="note-section">
        <h2><span className="sec-num">03</span> Brute Force (<code>O(n^2)</code>) vs Complement Dict (<code>O(n)</code>)</h2>
        <p>
          Whenever you see a nested loop searching for a partner value,{" "}
          <strong><code>O(n^2)</code> alarm bells</strong> should ring. Here
          is the classic upgrade: store each seen number&apos;s index in a dict
          so every step asks in <code>O(1)</code> average time, &ldquo;Have I
          already seen <code>target - value</code>?&rdquo;
        </p>
        <SectionFigure
          src="/images/ref-has-duplicate-nested.png"
          alt="Nested for loops comparing array[i] and array[j] across every pair of indices."
          caption="FIG 02 · Nested loops inspect pairs repeatedly in O(n^2) time; replacing the inner scan with a dict lookup cuts time to O(n)."
        />
        <CodeBlock
          title="Pattern · Check Complement BEFORE Storing"
          code={`seen_index: dict[int, int] = {}
for index, value in enumerate(nums):
    complement = target - value
    if complement in seen_index:
        return [seen_index[complement], index]
    seen_index[value] = index`}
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
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Easy)",
              meta: "Compare brute force vs single-pass O(n) complement map",
              href: "https://leetcode.com/problems/two-sum/",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">04</span> Extra Practice Drills: Think in <code>O(n)</code></h2>
        <p>Pick one or two of these classic hash-table exercises to stretch after completing the main labs:</p>
        <ol className="lab-req-list">
          <li><strong>Array intersection:</strong> Return values shared by two lists (e.g. <code>[1, 2, 3, 4, 5]</code> and <code>[0, 2, 4, 6, 8]</code> → <code>[2, 4]</code>) in <code>O(n + m)</code> without nested loops.</li>
          <li><strong>Missing letter:</strong> Given a sentence containing 25 of the 26 lowercase letters (like <code>&quot;the quick brown box jumps over a lazy dog&quot;</code>), return the missing letter (<code>&quot;f&quot;</code>) in <code>O(n)</code>.</li>
          <li><strong>First non-duplicated character:</strong> In <code>&quot;minimum&quot;</code>, both <code>&quot;n&quot;</code> and <code>&quot;u&quot;</code> appear once — return <code>&quot;n&quot;</code> because it comes first (<code>O(n)</code>).</li>
        </ol>
        <SleekDrawer title="Reveal Hints (Try First!)" pill="HINTS">
          <ul className="lab-req-list">
            <li><strong>Intersection:</strong> Index the larger list in a dict (or set), then loop the smaller list keeping matches.</li>
            <li><strong>Missing letter:</strong> Record every seen letter in a dict, then loop over <code>&quot;abcdefghijklmnopqrstuvwxyz&quot;</code> returning the first absent key.</li>
            <li><strong>First unique char:</strong> Pass 1 counts every character with <code>counts.get(ch, 0) + 1</code>. Pass 2 walks the original string returning the first char with count <code>1</code>.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
