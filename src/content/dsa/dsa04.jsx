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
          A <strong>set</strong> behaves like a collection with one strict rule:
          duplicate values are never allowed. That makes sets ideal whenever you
          only care about which unique values exist instead of how many times
          each one repeats.
        </p>
        <p>
          In a plain array-based set, adding a new item forces the computer to
          scan every existing cell first to confirm the value is not already
          present, which costs <code>n + 1</code> steps. Fortunately, Python
          backs its built-in <code>set</code> with a hash table, so checking
          whether an item is already inside takes <code>O(1)</code> average
          time.
        </p>
        <SectionFigure
          src="/images/ref-set-check-before-insert.png"
          alt="Set containing apples, bananas, cucumbers, dates, and elderberries with an arrow checking index 0 before allowing figs to be inserted."
          caption="FIG 01 · Without hashing, adding a new value requires scanning existing items from left to right to prevent duplicates."
        />
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams comparing union, intersection, difference, and symmetric difference on sets A and B."
          caption="FIG 02 · Python also gives you four operators to combine unique groups: | for union, & for intersection, - for difference, and ^ for symmetric difference."
        />
        <div className="callout tip">
          <strong>Remember how to create an empty set</strong>
          Always write <code>set()</code> when you want an empty set, because
          empty curly braces <code>&#123;&#125;</code> create an empty
          dictionary in Python instead.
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
        <p>
          <strong>Deduplicating</strong> means stripping out repeated copies so
          each value appears only once, <strong>distinct</strong> simply means
          unique or different from one another, and <strong>parity</strong>{" "}
          means whether a count is even or odd. Whenever a problem asks how many
          unique items exist, wrapping your list or string in <code>set()</code>{" "}
          removes every duplicate in a single <code>O(n)</code> pass so you can
          measure the size with <code>len()</code>.
        </p>
        <ProblemBrief
          tag="QUESTIONS 01 & 02"
          title="Collapse Duplicates, Then Count What Matters"
          prompt="Try solving two short set puzzles. In the first puzzle, you are given four horseshoe color numbers and must find how many new colors to buy so all four are different. In the second puzzle, you are given a username string and must return 'CHAT WITH HER!' if the number of distinct letters is even, or 'IGNORE HIM!' if it is odd."
          samples={[
            { in: "[1,7,3,3]", out: "buy 1" },
            { in: "[7,7,7,7]", out: "buy 3" },
            { in: "xiaodao (5 unique)", out: "IGNORE HIM!" },
          ]}
          twist="Total string length can mislead you whenever letters repeat, so always convert to a set before counting."
        />
        <SectionFigure
          src="/images/dsa-flow-set-patterns.svg"
          alt="Hand-drawn flowcharts: left deduplicates items with set() into missing count 4 - k or even/odd parity; right checks a seen set and returns True immediately on repeat."
          caption="FIG 03 · The left diagram shows how set() simplifies Labs 1 and 2, while the right diagram maps the early-exit loop for Lab 3."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Needed Unique Items</h3>
            <span className="meta-chip blue">horseshoe.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Algorithm · Missing Count"
            complexity="O(1) for 4 · O(n) general"
            steps={[
              <>Pass the four color numbers into <code>set()</code> so any repeated colors are dropped automatically.</>,
              <>Measure how many unique colors remain by computing <code>k = len(unique)</code>.</>,
              <>Subtract that count from <code>4</code> to find how many new colors must be purchased.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/horseshoe.py
1
3
0`}</div>
          <CodeReveal label="Try writing the one-line formula yourself before peeking at the solution.">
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
            title="Algorithm · Distinct Parity"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Convert the username string into a <code>set</code> so only unique characters are kept.</>,
              <>Check whether <code>len(unique) % 2 == 0</code> to test if the unique count is even or odd.</>,
              <>Return <code>CHAT WITH HER!</code> when the count is even, and return <code>IGNORE HIM!</code> when it is odd.</>,
            ]}
            trap="The username 'xiaodao' contains 7 letters overall, yet it only has 5 distinct letters, so the answer is 'IGNORE HIM!'."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/boy_or_girl.py
CHAT WITH HER!
IGNORE HIM!`}</div>
          <CodeReveal label="Trace 'xiaodao' by hand first, then reveal the Python code.">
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
        <p>
          Detecting duplicates teaches a core idea called a{" "}
          <strong>time-versus-space trade-off</strong>: you can spend less
          memory and take more time (nested loops in <code>O(n^2)</code>), take
          a middle ground by sorting first (<code>O(n log n)</code>), or spend
          extra memory on a hash set to finish in one <code>O(n)</code> pass.
          You will also use an <strong>early exit</strong>, which means stopping
          and returning <code>True</code> the instant you spot a repeat instead
          of checking the rest of the list.
        </p>
        <ProblemBrief
          tag="QUESTION 03"
          title="Does Any Number Appear at Least Twice?"
          prompt="You are given a list of integers called nums. Return True as soon as you find any number that appears at least twice, and return False only after confirming that every single number is unique."
          samples={[
            { in: "[1,2,3,1]", out: "True" },
            { in: "[1,2,3,4]", out: "False" },
            { in: "[1,1,1,3,3,4]", out: "True" },
          ]}
          twist="If you stop the loop the moment you see a repeat, you avoid wasting steps on the rest of the list."
        />
        <SectionFigure
          src="/images/dsa-duplicate-tradeoffs.svg"
          alt="Three cards comparing Nested Loops (O(n^2) time, O(1) space), Sort + Neighbors (O(n log n) time, O(log n) space), and Seen Hash Set (O(n) time, O(n) space)."
          caption="FIG 04 · Every optimization trades one resource for another: a hash set spends extra memory to achieve linear O(n) speed."
        />
        <p>
          Notice how the <strong>same problem</strong> evolves in three clear
          stages, a pattern you will reuse constantly:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Approach</th><th>Big-O Time</th><th>Extra Space</th><th>Key idea</th></tr>
            </thead>
            <tbody>
              <tr><td>Nested loops (<code>j &lt; i</code>)</td><td><code>O(n^2)</code></td><td><code>O(1)</code></td><td>Halving duplicate pair checks cuts work in half, yet stays quadratic</td></tr>
              <tr><td>Sort + neighbors</td><td><code>O(n log n)</code></td><td><code>O(1)</code>–<code>O(n)</code></td><td>After sorting, any equal values sit side by side</td></tr>
              <tr><td>Hash set (<code>seen</code>)</td><td><code>O(n)</code></td><td><code>O(n)</code></td><td>One pass checking <code>n in seen</code> with immediate early exit</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Notice one subtle trap: rewriting a nested loop as a one-line
          expression with <code>any(...)</code> makes the code shorter,{" "}
          <strong>not</strong> faster: it still tests <code>n * (n - 1) / 2</code>{" "}
          pairs. Real speedups come from changing the idea or the data
          structure!
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 3: Early-Exit Seen Set</h3>
            <span className="meta-chip blue">contains_duplicate.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Algorithm · Early-Exit Seen Set"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Start with an empty set named <code>seen = set()</code> to remember values you have already visited.</>,
              <>Loop through each value in <code>nums</code> and check whether it is already inside <code>seen</code> in <code>O(1)</code> average time.</>,
              <>As soon as you find a value that is already in <code>seen</code>, return <code>True</code> immediately without checking the remaining items.</>,
              <>If the value is new, call <code>seen.add(value)</code>; only return <code>False</code> after the entire loop finishes without finding any repeat.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/contains_duplicate.py
True
False`}</div>
          <CodeReveal label="Try writing the early-exit loop yourself before revealing the reference code.">
            <ProjectCode file="dsa-04/contains_duplicate.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Run the local test suite when you are ready to check all three set solutions."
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

      <section id="blind-recall" className="note-section">
        <h2><span className="sec-num">04</span> Blind Recall: Two Sum (<code>O(n)</code> Dict)</h2>
        <p>
          <strong>Blind recall</strong> means closing your notes and re-solving
          a problem from an empty Python file so you know the pattern truly
          stuck. After finishing today&apos;s three set problems, try rewriting{" "}
          <strong>LC #1 Two Sum</strong> from memory using a complement
          dictionary (<code>needed = target - num</code>) in a single pass.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Recall Lab: Two Sum From Scratch</h3>
            <span className="meta-chip blue">two_sum_recall.py</span>
          </div>
          <AlgoSteps
            variant="panel"
            verbs={["DICT", "NEED", "CHECK", "SAVE"]}
            title="Recall Check · One-Pass Complement Map"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Create an empty dictionary <code>seen = &#123;&#125;</code> mapping visited values to their index.</>,
              <>Compute <code>needed = target - nums[i]</code> for each element.</>,
              <>Check <code>if needed in seen:</code> first and return <code>[seen[needed], i]</code> immediately.</>,
              <>Only after the check fails, store <code>seen[nums[i]] = i</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/two_sum_recall.py
[0, 1]
[0, 1]`}</div>
          <CodeReveal label="Only reveal after attempting Two Sum from a blank file.">
            <ProjectCode file="dsa-04/two_sum_recall.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Practice link"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Blind Recall)",
              meta: "Re-solve in one O(n) pass without peeking at DSA 03",
              href: "https://leetcode.com/problems/two-sum/",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">05</span> Quick Drills: Sets in Action</h2>
        <p>
          Think through both questions below before opening the answer drawer.
        </p>
        <ol className="lab-req-list">
          <li><strong>First duplicate:</strong> Given the list <code>[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;, &quot;d&quot;, &quot;c&quot;, &quot;e&quot;, &quot;f&quot;]</code>, how can you return the first repeated string (<code>&quot;c&quot;</code>) in <code>O(n)</code> time?</li>
          <li><strong>Array-based set cost:</strong> On a 100-item array-based set (with no hash table), how many total steps does inserting a brand-new item at index <code>0</code> take?</li>
        </ol>
        <SleekDrawer title="Reveal Drill Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>First duplicate:</strong> Keep a <code>seen = set()</code> as you scan left to right, and return the very first item that is already inside <code>seen</code>.</li>
            <li><strong>201 total steps:</strong> The computer must scan all 100 items to confirm uniqueness, shift all 100 items right to open index <code>0</code>, and write the 1 new item into place.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
