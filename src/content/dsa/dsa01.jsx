import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa01Content() {
  return (
    <>
      <section id="steps-big-o" className="note-section">
        <h2><span className="sec-num">01</span> Measuring Speed: Steps &amp; Big-O Basics</h2>
        <p>
          Never measure speed in seconds — hardware changes. Count{" "}
          <strong>steps</strong> instead. <strong>Big-O</strong> asks one
          question: <strong>as <code>n</code> grows, how fast does the step count grow?</strong>
        </p>
        <SectionFigure
          src="/images/dsa-complexity-bars.svg"
          alt="Log-scaled horizontal bars comparing steps at n = 1,000: O(1) ~1, O(log n) ~10, O(n) 1,000, O(n log n) ~10,000, and O(n^2) 1,000,000."
          caption="FIG 01 · At n = 1,000, switching from nested loops O(n^2) to one pass O(n) cuts roughly 999,000 steps."
        />
        <SectionFigure
          src="/images/ref-big-o-quadratic-vs-linear.png"
          alt="Coordinate grid comparing steep quadratic n^2 growth curve against straight linear lines n, 2n, 3n, and 4n."
          caption="FIG 02 · Why constants drop: even 4n grows in a straight line while n^2 bends sharply upward and overtakes it."
        />
        <div className="callout tip">
          <strong>O(log n) in one line</strong>
          Count how many times you can halve <code>n</code> until reaching{" "}
          <code>1</code> (<code>8 → 4 → 2 → 1</code> = 3 steps). Doubling data
          adds just <strong>one extra step</strong>.
        </div>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "NeetCode · Big-O Notation for Coding Interviews",
              meta: "Visual walkthrough of O(1), O(log n), O(n), O(n log n), and O(n^2)",
              href: "https://www.youtube.com/watch?v=BgLTDT03QtU",
            },
            {
              badgeLabel: "Reference",
              badgeVariant: "article",
              title: "Big-O Cheat Sheet",
              meta: "Quick visual chart of common data structures and sorting speeds",
              href: "https://www.bigocheatsheet.com/",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Time Complexity Wiki",
              meta: "Official average/worst-case speeds for Python list, set, and dict ops",
              href: "https://wiki.python.org/moin/TimeComplexity",
            },
          ]}
        />
      </section>

      <section id="approach" className="note-section">
        <h2><span className="sec-num">02</span> 3-Step Habit Before Coding</h2>
        <ol className="lab-req-list">
          <li><strong>Say the rule:</strong> 2 plain sentences — input, output, decision.</li>
          <li><strong>Try tiny edge cases:</strong> Test <code>0</code>, <code>1</code>, <code>2</code>, empty input, or exact cutoffs on paper.</li>
          <li><strong>Estimate steps:</strong> Fixed math (<code>O(1)</code>), one pass (<code>O(n)</code>), or nested loops (<code>O(n^2)</code>)?</li>
        </ol>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Day</th><th>Python Pair</th><th>DSA Focus</th><th>Schedule</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Tue Dec 22</strong></td><td><code>for</code> loops &amp; slicing</td><td>Complexity basics</td><td>Half-day</td></tr>
              <tr><td><strong>Wed Dec 23</strong></td><td>Lists &amp; comprehensions</td><td>List indexing</td><td>Half-day</td></tr>
              <tr><td><strong>Thu Dec 24</strong></td><td>Rest (<code>0h</code>)</td><td>Recovery (<code>0m</code>)</td><td>Coaching / Rest</td></tr>
              <tr><td><strong>Fri Dec 25</strong></td><td>Dicts (<code>.get()</code>, <code>.items()</code>)</td><td>Dictionary lookup</td><td>Half-day</td></tr>
              <tr><td><strong>Sat Dec 26</strong></td><td>Sets &amp; Tuples</td><td>Sets &amp; duplicates</td><td>AM only</td></tr>
              <tr><td><strong>Sun Dec 27</strong></td><td>Error handling</td><td>Simulation &amp; recall</td><td>AM only</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="parity-check" className="note-section">
        <h2><span className="sec-num">03</span> Parity &amp; Boundary Checks (<code>O(1)</code>)</h2>
        <ul className="lab-req-list">
          <li><strong>Rule:</strong> Split <code>w</code> into two positive even parts only if <code>w % 2 == 0</code> <strong>and</strong> <code>w &gt; 2</code>.</li>
          <li><strong>Trap:</strong> <code>w = 2</code> is even, but <code>1 + 1</code> uses odd parts → <code>NO</code>.</li>
        </ul>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Constant-Time Parity Check</h3>
            <span className="meta-chip blue">watermelon.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/watermelon.py
=== Watermelon (CF 4A · O(1)) ===
w=2   -> NO
w=4   -> YES
w=5   -> NO
w=8   -> YES
w=100 -> YES`}</div>
          <SleekDrawer title="Reveal Reference Solution (Think First!)" pill="SOLUTION">
            <ProjectCode file="dsa-01/watermelon.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 4A · Watermelon (800)",
              meta: "Test your O(1) parity check and the w = 2 boundary case",
              href: "https://codeforces.com/problemset/problem/4/A",
            },
          ]}
        />
      </section>

      <section id="string-abbrev" className="note-section">
        <h2><span className="sec-num">04</span> Length Check &amp; String Slicing (<code>O(n)</code>)</h2>
        <ul className="lab-req-list">
          <li><strong>Rule:</strong> Keep words of length <code>&lt;= 10</code> unchanged; longer words become <code>w[0] + str(len(w)-2) + w[-1]</code>.</li>
          <li><strong>Cost:</strong> Reading a word of length <code>n</code> scales linearly — <code>O(n)</code>.</li>
        </ul>
        <SectionFigure
          src="/images/python-slice-ruler.svg"
          alt="String bicycle aligned with positive indices 0 through 6 and negative indices -7 through -1."
          caption="FIG 03 · Index 0 grabs the first letter and -1 grabs the last — no need for len(w) - 1."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: String Length &amp; Slicing</h3>
            <span className="meta-chip blue">way_too_long_words.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/way_too_long_words.py
=== Way Too Long Words (CF 71A · O(n)) ===
word -> word
characters -> characters
localization -> l10n
internationalization -> i18n
pneumonoultramicroscopicsilicovolcanoconiosis -> p43s`}</div>
          <SleekDrawer title="Reveal Reference Solution (Think First!)" pill="SOLUTION">
            <ProjectCode file="dsa-01/way_too_long_words.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-01/check_dsa01.py" />
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 71A · Way Too Long Words (800)",
              meta: "Check length boundary 10 vs 11 and negative indexing",
              href: "https://codeforces.com/problemset/problem/71/A",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">05</span> Quick Drills: Name the Big-O</h2>
        <CodeBlock
          title="Drills · Predict Big-O Before Opening Answers"
          code={`# A. Leap year check
def is_leap_year(year):
    return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)

# B. Sum every item in an array
def array_sum(array):
    total = 0
    for number in array:
        total += number
    return total

# C. Doubling grains on a chessboard until reaching n
def chessboard_space(grains):
    spaces, placed = 1, 1
    while placed < grains:
        placed *= 2
        spaces += 1
    return spaces

# D. Median of an already-sorted array
def median(array):
    mid = len(array) // 2
    if len(array) % 2 == 0:
        return (array[mid - 1] + array[mid]) / 2.0
    return array[mid]`}
        />
        <SleekDrawer title="Reveal Big-O Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>A. <code>O(1)</code>:</strong> Fixed math regardless of <code>year</code>.</li>
            <li><strong>B. <code>O(n)</code>:</strong> One loop visits every item once.</li>
            <li><strong>C. <code>O(log n)</code>:</strong> Doubling each round reaches <code>n</code> in <code>log2(n)</code> steps.</li>
            <li><strong>D. <code>O(1)</code>:</strong> Direct index jump to <code>array[mid]</code>.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
