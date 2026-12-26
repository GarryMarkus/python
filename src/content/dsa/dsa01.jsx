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
          When developers ask how fast an algorithm is, they do not measure it in
          seconds. A brand-new laptop will always finish faster than an older
          phone, so timing in seconds depends on the hardware instead of the
          code. Instead, we count how many basic <strong>steps</strong> the
          algorithm performs from start to finish.
        </p>
        <p>
          <strong>Big-O notation</strong> gives us a simple way to compare how
          those step counts grow as the input size <code>n</code> gets larger.
          Whenever you see a Big-O label, ask yourself one plain question: if
          there are <code>n</code> items in the input, roughly how many steps
          will my code take?
        </p>
        <SectionFigure
          src="/images/ref-mit-big-o-table.png"
          alt="Table comparing constant, logarithmic, linear, n log n, quadratic, and exponential step counts and rough runtimes at n = 1,000."
          caption="FIG 01 · At n = 1,000, constant takes 1 step (~1 ns), linear takes 1,000 steps (~1 us), and quadratic jumps to 1,000,000 steps (~1 ms)."
        />
        <SectionFigure
          src="/images/ref-big-o-quadratic-vs-linear.png"
          alt="Coordinate grid comparing steep quadratic n^2 growth curve against straight linear lines n, 2n, 3n, and 4n."
          caption="FIG 02 · Even a line like 4n still grows at a steady straight-line pace, whereas n^2 bends sharply upward and eventually overtakes it."
        />
        <p>
          You might wonder why Big-O ignores numbers like <code>2</code> or{" "}
          <code>4</code> in front of <code>n</code>. Because Big-O describes the{" "}
          <strong>shape</strong> of growth over large inputs, both{" "}
          <code>n</code> and <code>4n</code> form straight lines that belong to
          the same linear category called <code>O(n)</code>. A curving{" "}
          <code>O(n^2)</code> algorithm grows so much faster that it quickly
          leaves any straight-line algorithm behind. Even running the exact same
          function multiple times on the same laptop fluctuates because the
          operating system runs background tasks, which is another reason step-counting
          beats raw stopwatch timing.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Code shape</th><th>Big-O</th><th>Quick mental rule</th></tr>
            </thead>
            <tbody>
              <tr><td>Fixed math / index read</td><td><code>O(1)</code></td><td>No loop over input size <code>n</code></td></tr>
              <tr><td>Repeatedly halve <code>n</code></td><td><code>O(log n)</code></td><td>Doubling <code>n</code> adds 1 step</td></tr>
              <tr><td>One loop (or two separate loops)</td><td><code>O(n)</code></td><td>Sequential loops add: <code>n + n = O(n)</code></td></tr>
              <tr><td>Loop inside a loop over <code>n</code></td><td><code>O(n^2)</code></td><td>Nested loops multiply: <code>n * n</code></td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <strong>Understanding O(log n) in plain English</strong>
          To picture <code>O(log n)</code>, count how many times you can cut{" "}
          <code>n</code> in half until you reach <code>1</code>. For example,{" "}
          <code>8</code> becomes <code>4</code>, then <code>2</code>, then{" "}
          <code>1</code>, which takes just 3 steps. That is why doubling your
          input size only adds one single extra step.
        </div>
        <SectionFigure
          src="/images/dsa-log-n-halving.svg"
          alt="Hand-drawn halving diagram comparing n = 8 reaching 1 in 3 steps versus n = 16 reaching 1 in 4 steps."
          caption="FIG 03 · Halving 8 takes 3 steps and halving 16 takes 4 steps, so doubling the input size adds only one extra step."
        />
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Michael Sambol · Big-O Notation in 5 Minutes",
              meta: "Short visual guide to O(1), O(log n), O(n), O(n log n), and O(n^2) (5 min)",
              href: "https://www.youtube.com/watch?v=__vX2sjlpXU",
            },
            {
              badgeLabel: "Reference",
              badgeVariant: "article",
              title: "Big-O Cheat Sheet",
              meta: "Quick visual chart of common data structures and sorting speeds",
              href: "https://www.bigocheatsheet.com/",
            },
            {
              badgeLabel: "Reference",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "Structured topic graph showing what to learn next in Python DSA",
              href: "https://neetcode.io/roadmap",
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
        <h2><span className="sec-num">02</span> The 3-Step Habit Before Coding</h2>
        <p>
          Beginners often jump straight into typing Python before they fully
          understand the puzzle. Taking two minutes to follow the three habits
          below will save you far more time than debugging a rushed solution.
        </p>
        <AlgoSteps
          variant="stamp"
          title="Before Every Problem"
          complexity="Plain English First"
          steps={[
            <>Write out the rule in two plain sentences that clearly name the input, the output, and the main decision you need to make.</>,
            <>Test tiny edge cases on paper first, such as <code>0</code>, <code>1</code>, <code>2</code>, an empty list, or the exact boundary number mentioned in the prompt.</>,
            <>Estimate how your idea scales by asking whether it uses fixed math (<code>O(1)</code>), one loop over the data (<code>O(n)</code>), or a loop inside another loop (<code>O(n^2)</code>).</>,
          ]}
        />
      </section>

      <section id="parity-check" className="note-section">
        <h2><span className="sec-num">03</span> Parity &amp; Boundary Checks (<code>O(1)</code>)</h2>
        <p>
          In plain English, <strong>parity</strong> simply means whether a whole
          number is even or odd, and a <strong>boundary check</strong> tests the
          smallest or trickiest edge input where a simple rule can break. This
          first problem is called <strong>constant-time</strong> (<code>O(1)</code>)
          because whether the input is <code>8</code> or <code>100</code>, your
          code runs the exact same two checks and finishes immediately.
        </p>
        <ProblemBrief
          tag="QUESTION 01"
          title="Can You Split the Weight Into Two Positive Even Parts?"
          prompt="You are given a whole-number weight w. Decide whether you can split w into two strictly positive integers that are both even numbers. The two parts do not have to be equal to each other."
          samples={[
            { in: "w = 8", out: "YES (2 + 6)" },
            { in: "w = 5", out: "NO" },
            { in: "w = 2", out: "NO" },
          ]}
          twist="Be sure to test the smallest even number before you assume every even number works."
        />
        <SectionFigure
          src="/images/dsa-flow-parity-abbrev.svg"
          alt="Hand-drawn flowcharts: left checks w > 2 and w % 2 == 0 with a w=2 trap note; right slices a word into first letter, middle count, and last letter."
          caption="FIG 04 · Sketch flowcharts for both problems. Follow the w = 2 trap path on the left before writing code."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Constant-Time Parity Check</h3>
            <span className="meta-chip blue">watermelon.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Algorithm · Parity Split"
            complexity="O(1) time · O(1) space"
            steps={[
              <>Start by reading the whole-number weight <code>w</code> that you want to split.</>,
              <>Check whether <code>w &gt; 2</code>, because any number smaller than or equal to <code>2</code> cannot be divided into two positive even integers.</>,
              <>Check whether <code>w % 2 == 0</code>, which tells you that <code>w</code> is even with zero remainder.</>,
              <>Return <code>YES</code> when both checks succeed; otherwise return <code>NO</code>.</>,
            ]}
            trap="The number 2 is even, so it passes the remainder check, yet its only positive split is 1 + 1 and neither part is even."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/watermelon.py
NO
YES
NO
YES
YES`}</div>
          <CodeReveal label="Trace the flowchart first, then write your own solution before peeking.">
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
        <p>
          <strong>String slicing and indexing</strong> simply mean picking out
          specific letters from a piece of text using their position numbers,
          such as the first letter or the last letter. We practice this here
          because handling text depends on how many letters a word holds: as a
          word of length <code>n</code> grows longer, the work required to read
          it grows linearly, which is why we describe it as <code>O(n)</code>.
        </p>
        <ProblemBrief
          tag="QUESTION 02"
          title="Shorten Only Strictly Too-Long Words"
          prompt="You are given a single word w. If the word has 10 or fewer letters, leave it exactly as it is. If it has more than 10 letters, replace all the middle letters with the count of how many letters were removed, keeping only the first letter and the last letter around that number."
          samples={[
            { in: "characters (10)", out: "characters" },
            { in: "localization (12)", out: "l10n" },
            { in: "internationalization", out: "i18n" },
          ]}
          twist="A word with exactly 10 letters must stay unchanged, so only words of length 11 or longer are shortened."
        />
        <SectionFigure
          src="/images/ref-py4e-slice-monty.png"
          alt="String slicing ruler showing character indices across Monty Python and example slice ranges."
          caption="FIG 05 · String positions start at 0 and slicing stops before the end index (s[0:4] gives 'Mont', s[6:20] stops cleanly at the end). To grab the final letter directly, Python also supports word[-1]."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: String Length &amp; Slicing</h3>
            <span className="meta-chip blue">way_too_long_words.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Algorithm · Word Slicer"
            complexity="O(n) time · O(1) extra"
            steps={[
              <>Measure the total number of letters in the word and store it as <code>n = len(word)</code>.</>,
              <>Check whether <code>n &lt;= 10</code>, and if so, return the full original word without changing anything.</>,
              <>If the word is longer than 10 letters, grab the first letter with <code>word[0]</code>, calculate how many letters sit in the middle with <code>n - 2</code>, and grab the last letter with <code>word[-1]</code>.</>,
              <>Combine those three pieces into a single shortened string and return it.</>,
            ]}
            trap="Always check for off-by-one mistakes: the word 'localization' has 12 letters in total, which leaves 10 letters between 'l' and 'n', producing 'l10n'."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/way_too_long_words.py
word
characters
l10n
i18n`}</div>
          <CodeReveal label="Try coding your own version from the flowchart before revealing the solution.">
            <ProjectCode file="dsa-01/way_too_long_words.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="When your scripts are ready, run the local test suite to verify every edge case."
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
        <p>
          Recognizing Big-O speed on sight is a skill you build with repetition.
          Read each plain-English description below and try to predict its Big-O
          category before you open the code or the answers.
        </p>
        <ol className="lab-req-list">
          <li><strong>Leap year check:</strong> The function runs three fixed remainder checks (<code>4</code>, <code>100</code>, and <code>400</code>) on a single year number.</li>
          <li><strong>Array sum:</strong> The function loops through every number in a list once and adds each number to a running total.</li>
          <li><strong>Doubling grains:</strong> The function starts at <code>1</code> grain on a chessboard and doubles the count each round until it reaches at least <code>n</code> grains.</li>
          <li><strong>Median of a sorted array:</strong> The function computes the middle index with <code>len // 2</code> and reads one or two middle cells directly.</li>
        </ol>
        <CodeReveal
          label="Click here if you want to inspect the Python functions for drills A through D."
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
            <li><strong>A is <code>O(1)</code>:</strong> The function always does the exact same arithmetic checks regardless of how large the year is.</li>
            <li><strong>B is <code>O(n)</code>:</strong> Because a single loop visits every item once, doubling the list doubles the number of steps.</li>
            <li><strong>C is <code>O(log n)</code>:</strong> Doubling each round reaches <code>n</code> in <code>log2(n)</code> steps, which is the reverse of halving <code>n</code> until you reach <code>1</code>.</li>
            <li><strong>D is <code>O(1)</code>:</strong> Jumping straight to <code>array[mid]</code> takes a fixed number of steps without any loop.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
