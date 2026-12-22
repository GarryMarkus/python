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
          When we call an algorithm &ldquo;fast,&rdquo; we do{" "}
          <strong>not</strong> measure seconds. Seconds change depending on your
          laptop, battery mode, and background apps. Instead, we count{" "}
          <strong>computational steps</strong>: if Algorithm A takes 5 steps and
          Algorithm B takes 500 steps, A beats B on every computer ever built.
        </p>
        <p>
          <strong>Big-O notation</strong> answers one single question:{" "}
          <strong>if the input has <code>n</code> items, how many steps does this
          algorithm take as <code>n</code> grows?</strong>
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Big-O</th><th>Name</th><th>Steps at n = 1,024</th><th>Mental picture</th></tr>
            </thead>
            <tbody>
              <tr><td><code>O(1)</code></td><td>Constant</td><td>~1 (fixed)</td><td>Direct formula or index jump — ignores <code>n</code></td></tr>
              <tr><td><code>O(log n)</code></td><td>Logarithmic</td><td>~10</td><td>Repeatedly halving the data until 1 item remains</td></tr>
              <tr><td><code>O(n)</code></td><td>Linear</td><td>1,024</td><td>One single pass touching each element once</td></tr>
              <tr><td><code>O(n log n)</code></td><td>Linearithmic</td><td>~10,240</td><td>Python&apos;s built-in <code>sorted()</code></td></tr>
              <tr><td><code>O(n^2)</code></td><td>Quadratic</td><td>~1,048,576</td><td>Nested loop checking every pair</td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-big-o-quadratic-vs-linear.png"
          alt="Coordinate grid comparing steep quadratic n^2 growth curve against straight linear lines n, 2n, 3n, and 4n."
          caption="FIG 01 · Why Big-O drops constants: even 4n climbs in a straight line while n^2 bends sharply upward and overtakes every linear multiple."
        />
        <div className="callout tip">
          <strong>Key intuition: O(log n) means halving</strong>
          How many times can you divide <code>8</code> by <code>2</code> until
          you reach <code>1</code>? Three times (<code>8 → 4 → 2 → 1</code>), so{" "}
          <code>log2(8) = 3</code>. Doubling an input from <code>512</code> to{" "}
          <code>1,024</code> adds only <strong>one extra step</strong>.
        </div>
      </section>

      <section id="approach" className="note-section">
        <h2><span className="sec-num">02</span> Plain-English Planning Before Coding</h2>
        <p>
          Most beginner bugs happen before typing Python — by jumping straight
          into loops without stating the rule clearly. Use this 3-step habit on
          every problem:
        </p>
        <ol className="lab-req-list">
          <li><strong>Restate in 2 plain sentences:</strong> What goes in, what comes out, and what single rule decides the answer?</li>
          <li><strong>Test the smallest tricky input on paper:</strong> Check <code>0</code>, <code>1</code>, <code>2</code>, empty strings, or exact boundary lengths.</li>
          <li><strong>Name the step count:</strong> Does your plan run fixed math (<code>O(1)</code>), one pass (<code>O(n)</code>), or nested passes (<code>O(n^2)</code>)?</li>
        </ol>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Day</th><th>Python Pair</th><th>DSA Focus</th><th>Schedule</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Tue Dec 22</strong></td><td><code>for</code> loops &amp; slicing</td><td>Complexity basics &amp; planning</td><td>Half-day</td></tr>
              <tr><td><strong>Wed Dec 23</strong></td><td>Lists &amp; comprehensions</td><td>List indexing &amp; counting</td><td>Half-day</td></tr>
              <tr><td><strong>Thu Dec 24</strong></td><td>Rest (<code>0h</code>)</td><td>Full recovery (<code>0m</code>)</td><td>Coaching / Rest</td></tr>
              <tr><td><strong>Fri Dec 25</strong></td><td>Dicts (<code>.get()</code>, <code>.items()</code>)</td><td>Dictionary lookup &amp; counting</td><td>Half-day</td></tr>
              <tr><td><strong>Sat Dec 26</strong></td><td>Sets &amp; Tuples</td><td>Sets &amp; duplicate detection</td><td>AM only</td></tr>
              <tr><td><strong>Sun Dec 27</strong></td><td>Error handling (<code>try</code>/<code>except</code>)</td><td>Simulation &amp; blind recall</td><td>AM only</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="parity-check" className="note-section">
        <h2><span className="sec-num">03</span> Parity &amp; Boundary Checks (<code>O(1)</code>)</h2>
        <p>
          <strong>Problem idea:</strong> Split a weight <code>w</code> into two
          positive even integers. Plain-English rule: <code>w</code> must be
          divisible by <code>2</code> <strong>and</strong> strictly greater than{" "}
          <code>2</code>. Watch the classic boundary trap: <code>w = 2</code> is
          even, yet <code>2 = 1 + 1</code> gives two odd parts, so the answer is{" "}
          <code>NO</code>.
        </p>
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
        <p>
          <strong>Plain-English rule:</strong> leave any word of length{" "}
          <code>10</code> or fewer unchanged. For words strictly longer than{" "}
          <code>10</code>, return the first letter (<code>w[0]</code>), the
          count of middle letters (<code>len(w) - 2</code>), and the last letter
          (<code>w[-1]</code>). Reading and trimming a word of length{" "}
          <code>n</code> scales linearly — <code>O(n)</code>.
        </p>
        <SectionFigure
          src="/images/python-slice-ruler.svg"
          alt="String bicycle aligned with positive indices 0 through 6 and negative indices -7 through -1."
          caption="FIG 02 · Positive index 0 grabs the first character and negative index -1 grabs the last — no need to compute len(w) - 1."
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
              meta: "Check length boundary 10 vs 11 and practice negative indexing",
              href: "https://codeforces.com/problemset/problem/71/A",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">05</span> Extra Practice Drills: Classify the Big-O</h2>
        <p>
          Before moving to DSA 02, classify each of these four short functions
          in Big-O notation. Think about how the loop (or lack of one) scales
          as the input size grows.
        </p>
        <CodeBlock
          title="Drills · Predict Big-O for Each Function"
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
        <SleekDrawer title="Reveal Big-O Answers & Reasoning" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>A. <code>O(1)</code>:</strong> Fixed arithmetic checks regardless of how large <code>year</code> is.</li>
            <li><strong>B. <code>O(n)</code>:</strong> Single loop visits every element once.</li>
            <li><strong>C. <code>O(log n)</code>:</strong> Doubling each round reaches <code>n</code> in <code>log2(n)</code> steps.</li>
            <li><strong>D. <code>O(1)</code>:</strong> Jumps straight to <code>array[mid]</code> without looping.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
