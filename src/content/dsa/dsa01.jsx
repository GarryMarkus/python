import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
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
        <AlgoSteps
          variant="stamp"
          title="Before Every Problem"
          complexity="Plain English First"
          steps={[
            <><strong>Read the question cold:</strong> 2 plain sentences — input, output, decision.</>,
            <><strong>Try tiny edge cases:</strong> Test <code>0</code>, <code>1</code>, <code>2</code>, empty input, or exact cutoffs on paper.</>,
            <><strong>Estimate steps:</strong> Fixed math (<code>O(1)</code>), one pass (<code>O(n)</code>), or nested loops (<code>O(n^2)</code>)?</>,
          ]}
        />
      </section>

      <section id="parity-check" className="note-section">
        <h2><span className="sec-num">03</span> Parity &amp; Boundary Checks (<code>O(1)</code>)</h2>
        <ProblemBrief
          tag="QUESTION 01"
          title="Can You Split the Weight Into Two Positive Even Parts?"
          prompt="Given a whole-number weight w, decide whether it can be divided into two strictly positive integers that are both even. (They do not need to be equal.)"
          samples={[
            { in: "w = 8", out: "YES (2 + 6)" },
            { in: "w = 5", out: "NO" },
            { in: "w = 2", out: "NO" },
          ]}
          twist="Check the smallest even number before writing a single line of code!"
        />
        <SectionFigure
          src="/images/dsa-flow-parity-abbrev.svg"
          alt="Left: railway gatehouse diamond switch checking w > 2 and w % 2 == 0 with a w=2 trap signpost. Right: paper word-slicer ruler splitting a word into first letter, middle count, and last letter."
          caption="FIG 03 · Gatehouse switches for both Module 01 problems — trace the trap signpost before coding."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Constant-Time Parity Check</h3>
            <span className="meta-chip blue">watermelon.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Punch-Card Trace · Parity Switch"
            complexity="O(1) time · O(1) space"
            steps={[
              <>Read integer weight <code>w</code>.</>,
              <>Gate 1: verify <code>w &gt; 2</code> (smaller numbers cannot split into two positive evens).</>,
              <>Gate 2: verify <code>w % 2 == 0</code>.</>,
              <>Stamp <code>YES</code> if both gates pass; otherwise stamp <code>NO</code>.</>,
            ]}
            trap="w = 2 passes the even test, yet its only positive split is 1 + 1 (both odd)."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/watermelon.py
=== Watermelon (CF 4A · O(1)) ===
w=2   -> NO
w=4   -> YES
w=5   -> NO
w=8   -> YES
w=100 -> YES`}</div>
          <CodeReveal label="Trace the gatehouse first, then write it yourself">
            <ProjectCode file="dsa-01/watermelon.py" />
          </CodeReveal>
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
        <ProblemBrief
          tag="QUESTION 02"
          title="Shorten Only Strictly Too-Long Words"
          prompt="Given a single word w, leave it untouched if it has 10 or fewer letters. If it is strictly longer than 10 letters, compress it into its first letter, the count of letters strictly between first and last, and its last letter."
          samples={[
            { in: "characters (10)", out: "characters" },
            { in: "localization (12)", out: "l10n" },
            { in: "internationalization", out: "i18n" },
          ]}
          twist="Length 10 stays full — only 11+ gets compressed."
        />
        <SectionFigure
          src="/images/python-slice-ruler.svg"
          alt="String bicycle aligned with positive indices 0 through 6 and negative indices -7 through -1."
          caption="FIG 04 · Index 0 grabs the first letter and -1 grabs the last — no need for len(w) - 1."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: String Length &amp; Slicing</h3>
            <span className="meta-chip blue">way_too_long_words.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Punch-Card Trace · Word Slicer"
            complexity="O(n) time · O(1) extra"
            steps={[
              <>Measure <code>n = len(word)</code>.</>,
              <>If <code>n &lt;= 10</code>, stamp <strong>KEEP FULL</strong> and return <code>word</code>.</>,
              <>Otherwise keep <code>word[0]</code>, compute <code>n - 2</code>, and grab <code>word[-1]</code>.</>,
              <>Join those three tiles into one compact string.</>,
            ]}
            trap="Double-check off-by-one: 'localization' has 12 letters -> 10 in the middle -> 'l10n'."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/way_too_long_words.py
=== Way Too Long Words (CF 71A · O(n)) ===
word -> word
characters -> characters
localization -> l10n
internationalization -> i18n
pneumonoultramicroscopicsilicovolcanoconiosis -> p43s`}</div>
          <CodeReveal label="Try coding from the ruler first">
            <ProjectCode file="dsa-01/way_too_long_words.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Local test suite — run python projects/dsa-01/check_dsa01.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-01/check_dsa01.py" />
        </CodeReveal>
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
        <p>Predict each algorithm&apos;s Big-O class from its plain-English rule before peeking at code or answers:</p>
        <ol className="lab-req-list">
          <li><strong>A. Leap year check:</strong> Run fixed remainder checks (<code>4</code>, <code>100</code>, <code>400</code>) on one integer year.</li>
          <li><strong>B. Array sum:</strong> Loop through every item once adding to a running total.</li>
          <li><strong>C. Doubling grains:</strong> Start at <code>1</code> and double each round until reaching <code>n</code>.</li>
          <li><strong>D. Median of sorted array:</strong> Compute <code>mid = len // 2</code> and read 1 or 2 middle cells directly.</li>
        </ol>
        <CodeReveal
          label="Want to read the Python snippets for A–D?"
          revealText="Reveal Drill Code"
          hideText="Hide Drill Code"
        >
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
        </CodeReveal>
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
