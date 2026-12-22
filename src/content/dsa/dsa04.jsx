import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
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
          A <strong>set</strong> enforces one rule: <strong>no duplicates</strong>.
          Array-based sets scan all <code>n</code> items before inserting (
          <code>n + 1</code> steps). Python backs its <code>set</code> with a
          hash table for <strong><code>O(1)</code> average checks</strong>.
        </p>
        <SectionFigure
          src="/images/ref-set-check-before-insert.png"
          alt="Set containing apples, bananas, cucumbers, dates, and elderberries with an arrow checking index 0 before allowing figs to be inserted."
          caption="FIG 01 · Without hashing, every insert scans existing items first (O(n)) to stop duplicates."
        />
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams comparing union, intersection, difference, and symmetric difference on sets A and B."
          caption="FIG 02 · Python's four infix operators: | union, & intersection, - only in A, ^ either only."
        />
        <div className="callout tip">
          <strong>Empty set gotcha</strong>
          Write <code>set()</code> — <code>&#123;&#125;</code> creates an empty dict!
        </div>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "NeetCode · Contains Duplicate & Hash Sets (Python)",
              meta: "Visual comparison of brute force, sorting, and O(n) hash sets",
              href: "https://www.youtube.com/watch?v=3OamzN90kPg",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Sets",
              meta: "Official guide to uniqueness, membership tests, and set math",
              href: "https://docs.python.org/3/tutorial/datastructures.html#sets",
            },
          ]}
        />
      </section>

      <section id="distinct-counting" className="note-section">
        <h2><span className="sec-num">02</span> Deduplicating with <code>set()</code> &amp; Parity</h2>
        <ProblemBrief
          tag="QUESTIONS 01 & 02"
          title="Collapse Duplicates, Then Count What Matters"
          prompt="Two quick puzzles: (1) Given 4 horseshoe colors, how many must be replaced so all 4 are distinct? (2) Given a username string, decide whether the count of DISTINCT letters is even (CHAT) or odd (IGNORE)."
          samples={[
            { in: "[1,7,3,3]", out: "buy 1" },
            { in: "[7,7,7,7]", out: "buy 3" },
            { in: "xiaodao (5 unique)", out: "IGNORE HIM!" },
          ]}
          twist="Total length lies whenever letters repeat — deduplicate FIRST."
        />
        <SectionFigure
          src="/images/dsa-flow-set-patterns.svg"
          alt="Left: unique guestbook collapsing duplicates into 4 - k missing slots or even/odd turnstile. Right: bouncer loop checking clipboard seen set with emergency EXIT True hatch."
          caption="FIG 03 · Guestbook passport (Labs 1 & 2) and bouncer exit hatch (Lab 3)."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Needed Unique Items</h3>
            <span className="meta-chip blue">horseshoe.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Ticket-Stub · Missing Slots"
            complexity="O(1) for 4 · O(n) general"
            steps={[
              <>Stamp all 4 colors into a <code>set</code> so duplicates bounce.</>,
              <>Read <code>k = len(unique)</code> — how many distinct colors remain.</>,
              <>Return <code>4 - k</code> replacements needed.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/horseshoe.py
=== Horseshoe (CF 228A · Set Uniqueness) ===
[1, 7, 3, 3] -> buy 1
[7, 7, 7, 7] -> buy 3
[1, 2, 3, 4] -> buy 0`}</div>
          <CodeReveal label="Try the one-line formula before peeking">
            <ProjectCode file="dsa-04/horseshoe.py" />
          </CodeReveal>
        </article>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Distinct Character Parity</h3>
            <span className="meta-chip blue">boy_or_girl.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Ticket-Stub · Even/Odd Gate"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Convert the username string into a <code>set</code> of unique characters.</>,
              <>Send <code>len(unique)</code> through the parity gate (<code>% 2 == 0</code>).</>,
              <>Even returns <code>CHAT WITH HER!</code>; odd returns <code>IGNORE HIM!</code>.</>,
            ]}
            trap="'xiaodao' has 7 characters total, yet only 5 unique -> IGNORE HIM!"
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/boy_or_girl.py
=== Boy or Girl (CF 236A · Distinct Parity) ===
wjmzbmr      (6 distinct) -> CHAT WITH HER!
xiaodao      (5 distinct) -> IGNORE HIM!
sevenkplus   (8 distinct) -> CHAT WITH HER!`}</div>
          <CodeReveal label="Trace with 'xiaodao' first, then reveal code">
            <ProjectCode file="dsa-04/boy_or_girl.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Set warm-up problems"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 228A · Horseshoe (800)",
              meta: "Compute 4 - len(set(colors))",
              href: "https://codeforces.com/problemset/problem/228/A",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 236A · Boy or Girl (800)",
              meta: "Test whether len(set(username)) is even or odd",
              href: "https://codeforces.com/problemset/problem/236/A",
            },
          ]}
        />
      </section>

      <section id="duplicate-detection" className="note-section">
        <h2><span className="sec-num">03</span> Duplicate Checks: Time vs Space</h2>
        <ProblemBrief
          tag="QUESTION 03"
          title="Does Any Number Appear at Least Twice?"
          prompt="Given an integer list nums, return True as soon as you spot any repeated value, and False only if every single item is unique."
          samples={[
            { in: "[1,2,3,1]", out: "True" },
            { in: "[1,2,3,4]", out: "False" },
            { in: "[1,1,1,3,3,4]", out: "True" },
          ]}
          twist="Decide whether you want to spend extra RAM for O(n) speed — or sort to save memory."
        />
        <SectionFigure
          src="/images/dsa-duplicate-tradeoffs.svg"
          alt="Three cards comparing Nested Loops (O(n^2) time, O(1) space), Sort + Neighbors (O(n log n) time, O(log n) space), and Seen Hash Set (O(n) time, O(n) space)."
          caption="FIG 04 · Every optimization trades a resource: hash sets spend O(n) RAM to win O(n) speed."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 3: Early-Exit Seen Set</h3>
            <span className="meta-chip blue">contains_duplicate.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Ticket-Stub · Bouncer Exit Hatch"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Start an empty clipboard: <code>seen = set()</code>.</>,
              <>Check each arriving value against the clipboard in <code>O(1)</code> avg.</>,
              <>If it is already stamped, pull the exit hatch and return <code>True</code> immediately.</>,
              <>Otherwise stamp it in <code>seen</code>; finish with <code>False</code> only if zero repeats appeared.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/contains_duplicate.py
=== Contains Duplicate (LC #217 · Seen Set) ===
[1, 2, 3, 1] -> True
[1, 2, 3, 4] -> False
[1, 1, 1, 3, 3, 4] -> True`}</div>
          <CodeReveal label="Write the early-exit loop before revealing">
            <ProjectCode file="dsa-04/contains_duplicate.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Local test suite — run python projects/dsa-04/check_dsa04.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-04/check_dsa04.py" />
        </CodeReveal>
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
        <h2><span className="sec-num">04</span> Quick Drills: Sets in Action</h2>
        <ol className="lab-req-list">
          <li><strong>First duplicate:</strong> Return <code>&quot;c&quot;</code> from <code>[&quot;a&quot;,&quot;b&quot;,&quot;c&quot;,&quot;d&quot;,&quot;c&quot;,&quot;e&quot;,&quot;f&quot;]</code> in <code>O(n)</code>.</li>
          <li><strong>Array-based set cost:</strong> How many steps to insert at index <code>0</code> of a 100-item array-based set?</li>
        </ol>
        <SleekDrawer title="Reveal Drill Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>1. First duplicate:</strong> Use <code>seen = set()</code>; return on the first <code>item in seen</code>.</li>
            <li><strong>2. <code>201</code> steps:</strong> Scan 100 + shift 100 right + write 1.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
