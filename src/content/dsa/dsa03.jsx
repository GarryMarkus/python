import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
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
        <ProblemBrief
          tag="QUESTION 01"
          title="Convert the Whole Word to One Consistent Case"
          prompt="Given a mixed-case word, turn the entire word uppercase if it has more uppercase letters than lowercase letters. Otherwise convert the entire word to lowercase."
          samples={[
            { in: "HoUse", out: "house (2 vs 3)" },
            { in: "ViP", out: "VIP (2 vs 1)" },
            { in: "maTRIx", out: "matrix (3 vs 3)" },
          ]}
          twist="Exact ties ALWAYS fall to lowercase — use strictly greater (>)."
        />
        <SectionFigure
          src="/images/dsa-flow-dict-wordcase.svg"
          alt="Mailroom sorter dropping letters of maTRIx into lower (3) and upper (3) bins, tipping a strict verdict scale toward word.lower() on ties."
          caption="FIG 02 · Twin-bin mailroom sorter: watch the verdict scale tip toward lowercase on a 3–3 tie."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count &amp; Tie-Break</h3>
            <span className="meta-chip blue">word_case.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["OPEN", "SORT", "WEIGH", "STAMP"]}
            title="Mailroom Desk Card · Case Sorter"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Start an empty counter dictionary for <code>&quot;upper&quot;</code> and <code>&quot;lower&quot;</code>.</>,
              <>Drop each letter into its bin using <code>.get(bucket, 0) + 1</code>.</>,
              <>Weigh counts on the scale: is <code>upper &gt; lower</code> strictly?</>,
              <>Stamp <code>word.upper()</code> if yes; stamp <code>word.lower()</code> on loss or tie.</>,
            ]}
            trap="Using >= instead of > breaks the tie test case 'maTRIx'."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/word_case.py
=== Word Case (CF 59A · Counting Dict) ===
HoUse -> house
ViP -> VIP
maTRIx -> matrix`}</div>
          <CodeReveal label="Trace the mailroom scale first, then reveal Python">
            <ProjectCode file="dsa-03/word_case.py" />
          </CodeReveal>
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
        <ProblemBrief
          tag="QUESTION 02"
          title="Find Two Different Indices That Add Up to Target"
          prompt="Given a list of numbers and a target sum, return the indices [i, j] of the two distinct elements whose values sum to target. Can you beat checking every pair?"
          samples={[
            { in: "[2,7,11,15], target=9", out: "[0, 1]" },
            { in: "[3,2,4], target=6", out: "[1, 2]" },
            { in: "[3,3], target=6", out: "[0, 1]" },
          ]}
          twist="You may NEVER reuse the exact same index twice — watch [3, 2, 4] with target 6!"
        />
        <SectionFigure
          src="/images/dsa-two-sum-trace.svg"
          alt="Step-by-step trace of nums = [2, 7, 11, 15], target = 9 returning [0, 1] in one pass."
          caption="FIG 03 · Check the dict BEFORE inserting the current index so an element can never pair with itself."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Pair-Sum Lookup Comparison</h3>
            <span className="meta-chip blue">two_sum.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["INDEX", "NEED", "CHECK", "FILE"]}
            title="Mailroom Desk Card · Complement Lookup"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Keep an open ledger mapping <code>seen_value → index</code>.</>,
              <>For each <code>(index, value)</code>, calculate the missing partner: <code>need = target - value</code>.</>,
              <><strong>Check BEFORE filing:</strong> if <code>need</code> is already on file, return <code>[seen[need], index]</code>.</>,
              <>Only after checking, file <code>seen[value] = index</code> and advance.</>,
            ]}
            trap="Duplicate pair [3, 3] with target 6 succeeds cleanly because index 0 is checked before index 1 is filed."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/two_sum.py
=== Two Sum (LC #1 · O(n^2) vs O(n) Map) ===
nums=[2, 7, 11, 15], target=9 -> brute=[0, 1] | map=[0, 1]
nums=[3, 2, 4], target=6 -> brute=[1, 2] | map=[1, 2]
nums=[3, 3], target=6 -> brute=[0, 1] | map=[0, 1]`}</div>
          <CodeReveal label="Implement both brute force & dict first, then compare">
            <ProjectCode file="dsa-03/two_sum.py" />
          </CodeReveal>
          <CodeReveal
            label="Want to see why nested loops hit O(n^2) in code?"
            revealText="Reveal Contrast"
            hideText="Hide Contrast"
          >
            <SectionFigure
              src="/images/ref-has-duplicate-nested.png"
              alt="Nested for loops comparing array[i] and array[j] across every pair of indices."
              caption="FIG 04 · Nested loops trigger O(n^2) growth because the inner loop re-scans the array every step."
            />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Local test suite — run python projects/dsa-03/check_dsa03.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-03/check_dsa03.py" />
        </CodeReveal>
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
