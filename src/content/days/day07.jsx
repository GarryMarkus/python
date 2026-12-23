import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day07Content() {
  return (
    <>
      <section id="branching" className="note-section">
        <h2><span className="sec-num">01</span> Branching with <code>if</code>, <code>elif</code> &amp; <code>else</code></h2>
        <p>
          <strong>Branching</strong> (also called control flow) simply means
          teaching your script to choose one path over another based on a true
          or false condition. Python evaluates an{" "}
          <code>if</code> / <code>elif</code> / <code>else</code> chain from top
          to bottom, executes the <strong>first</strong> branch whose condition
          is truthy, and skips the rest.
        </p>
        <p>
          Because Python stops at the first match, branch order changes behavior.
          Always test the most specific condition (such as <code>score &gt;= 90</code>)
          before broader ones (such as <code>score &gt;= 60</code>).
        </p>
        <SectionFigure
          src="/images/ref-if-elif-branching.png"
          alt="Mutually exclusive if, elif, elif block comparing search_value to value_at_midpoint."
          caption="FIG 01 · Only one of the three branches runs on any call: equal returns early, less shrinks upper_bound, greater raises lower_bound."
        />
        <CodeBlock
          title="Python · Ordered if / elif / else Chain"
          code={`score = 92

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "Below C"

print(grade)  # A (stops after the first match)`}
        />
        <div className="callout tip">
          <strong>Write mutually exclusive branches with <code>elif</code></strong>
          Using three separate <code>if</code> statements checks every condition
          even after finding a match. Linking them with <code>elif</code> guarantees
          at most one branch runs and communicates intent clearly.
        </div>
        <ResourceRowsList
          heading="Short visual video on conditionals"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Visually Explained: Booleans & Conditionals",
              meta: "Animated walkthrough of if, elif, else, and comparison logic (9 min)",
              href: "https://www.youtube.com/watch?v=3wkrYGmUqMk",
            },
          ]}
        />
      </section>

      <section id="comparisons" className="note-section">
        <h2><span className="sec-num">02</span> Comparison Operators &amp; Chaining</h2>
        <p>
          <strong>Comparison operators</strong> test relationships between
          values (such as smaller, larger, or equal) and produce{" "}
          <code>True</code> or <code>False</code>. <strong>Chaining</strong>{" "}
          means linking two comparisons together in one readable expression like{" "}
          <code>0 &lt;= score &lt;= 100</code>. Never confuse{" "}
          <code>=</code> (binding a label) with <code>==</code> (comparing two
          values).
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operator</th><th>Meaning</th><th>Example</th><th>Result</th></tr>
            </thead>
            <tbody>
              <tr><td><code>==</code></td><td>Equal value</td><td><code>10 == 10.0</code></td><td><code>True</code></td></tr>
              <tr><td><code>!=</code></td><td>Not equal</td><td><code>&quot;hi&quot; != &quot;HI&quot;</code></td><td><code>True</code></td></tr>
              <tr><td><code>&lt;</code> / <code>&lt;=</code></td><td>Less / at most</td><td><code>5 &lt;= 5</code></td><td><code>True</code></td></tr>
              <tr><td><code>&gt;</code> / <code>&gt;=</code></td><td>Greater / at least</td><td><code>89.9 &gt;= 90</code></td><td><code>False</code></td></tr>
              <tr><td><code>is</code> / <code>is not</code></td><td>Same object identity</td><td><code>x is None</code></td><td>Use for <code>None</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Python also lets you chain comparisons just like math notation:
          write <code>0 &lt;= score &lt;= 100</code> instead of{" "}
          <code>score &gt;= 0 and score &lt;= 100</code>. Python checks both
          sides while evaluating <code>score</code> only once.
        </p>
        <SectionFigure
          src="/images/ref-is-none-check.png"
          alt="Recommended identity checks for None: x is None and x is not None."
          caption="FIG 02 · Reserve is and is not for singletons like None; use == and != when comparing numbers or strings."
        />
        <ResourceRowsList
          heading="Official control flow documentation"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: More Control Flow Tools",
              meta: "Official reference for if statements, comparisons, and match",
              href: "https://docs.python.org/3/tutorial/controlflow.html",
            },
          ]}
        />
      </section>

      <section id="logic" className="note-section">
        <h2><span className="sec-num">03</span> Logical Operators (<code>and</code>, <code>or</code>, <code>not</code>) &amp; Truthiness</h2>
        <p>
          <strong>Logical operators</strong> combine multiple true-or-false
          tests using <code>and</code>, <code>or</code>, and <code>not</code>,
          while <strong>truthiness</strong> describes how Python treats non-boolean
          values like empty strings or <code>0</code> as <code>False</code>{" "}
          inside an <code>if</code> check. Precedence runs{" "}
          <code>not</code> → <code>and</code> → <code>or</code>, so add
          parentheses whenever mixing <code>and</code> with <code>or</code> so
          readers never have to guess.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operator</th><th>When it succeeds</th><th>Short-circuit rule</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><code>a and b</code></td>
                <td>Both <code>a</code> and <code>b</code> are truthy</td>
                <td>Stops at <code>a</code> if <code>a</code> is falsy (never evaluates <code>b</code>)</td>
              </tr>
              <tr>
                <td><code>a or b</code></td>
                <td>At least one side is truthy</td>
                <td>Returns <code>a</code> if <code>a</code> is truthy; otherwise evaluates and returns <code>b</code></td>
              </tr>
              <tr>
                <td><code>not a</code></td>
                <td><code>a</code> is falsy</td>
                <td>Always returns a strict <code>bool</code> (<code>True</code> or <code>False</code>)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Any Python object can sit inside an <code>if</code> condition. Values
          like <code>0</code>, <code>0.0</code>, <code>&quot;&quot;</code>,{" "}
          <code>[]</code>, and <code>None</code> are <strong>falsy</strong>;
          non-zero numbers and non-empty strings/collections are{" "}
          <strong>truthy</strong>. Note a subtle rule: <code>or</code> and{" "}
          <code>and</code> return one of their actual operands—not always a{" "}
          <code>bool</code>—so <code>&quot;&quot; or &quot;Learner&quot;</code>{" "}
          evaluates to <code>&quot;Learner&quot;</code>.
        </p>
        <CodeBlock
          title="Python · Pythonic Boolean Returns & Short-Circuit Guard"
          code={`# Return the boolean expression directly (no redundant if/else):
def is_even(n: int) -> bool:
    return n % 2 == 0

# Short-circuiting prevents ZeroDivisionError when count == 0:
count, total = 0, 50
if count > 0 and total / count > 10:
    print("High average")

# Parentheses make combined logic unmistakable:
year = 2024
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print(is_even(4), is_leap)  # True True`}
        />
        <ResourceRowsList
          heading="Concise written notes on Week 1 conditionals"
          items={[
            {
              badgeLabel: "Notes",
              badgeVariant: "article",
              title: "CS50P Week 1 Notes: Conditionals",
              meta: "Quick recap of comparisons, elif, or/and, modulo parity, and match",
              href: "https://cs50.harvard.edu/python/2022/weeks/1/",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">BUILD 2 BRANCHING CLIS · 04 TO 05</div>

      <section id="projects" className="note-section">
        <h2><span className="sec-num">04</span> Build 2 CLI Scripts Using Branching Logic</h2>
        <p>
          Build both scripts with pure typed helper functions and keep all{" "}
          <code>input()</code> / <code>print()</code> calls inside{" "}
          <code>main()</code>. Test boundary values before peeking at the
          reference solutions.
        </p>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Grade Evaluator</h3>
            <span className="meta-chip blue">grade_evaluator.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              Write <code>letter_grade(score: float) -&gt; str</code>. First
              guard the range with <code>if not (0 &lt;= score &lt;= 100):</code>{" "}
              and raise <code>ValueError</code>.
            </li>
            <li>
              Return <code>A</code> (&ge; 90), <code>B</code> (&ge; 80),{" "}
              <code>C</code> (&ge; 70), <code>D</code> (&ge; 60), or{" "}
              <code>F</code> (below 60) using an ordered{" "}
              <code>if / elif / else</code> chain.
            </li>
            <li>
              Write <code>grade_status(score: float) -&gt; str</code> using a
              conditional expression (<code>&quot;Pass&quot; if grade != &quot;F&quot; else &quot;Needs Retry&quot;</code>).
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-07/grade_evaluator.py
Enter score (0-100): 89.9
Score 89.9 -> Grade B (Pass)`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-07/grade_evaluator.py" />
          </SleekDrawer>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: Parity &amp; Leap-Year Checker</h3>
            <span className="meta-chip blue">parity_leap_checker.py</span>
          </div>
          <p>
            Follow the century rule from right to left on{" "}
            <code>1900</code> vs <code>2000</code> before writing your boolean
            expression:
          </p>
          <SectionFigure
            src="/images/python-leap-year-tree.svg"
            alt="Decision tree testing divisibility by 400, 100, and 4 with example years 2000, 1900, 2024, and 2025."
            caption="FIG 03 · 2000 stops at % 400 (Leap), 1900 stops at % 100 (Common), 2024 passes % 4 (Leap), 2025 fails all three."
          />
          <ol className="lab-req-list">
            <li>
              Write <code>is_even(number: int) -&gt; bool</code> returning{" "}
              <code>number % 2 == 0</code> directly, and{" "}
              <code>describe_number(number)</code> combining parity with sign
              (<code>positive</code>, <code>negative</code>, or{" "}
              <code>zero</code>).
            </li>
            <li>
              Write <code>is_leap_year(year: int) -&gt; bool</code> rejecting{" "}
              <code>year &lt; 1</code> with <code>ValueError</code> and returning{" "}
              <code>(year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)</code>.
            </li>
            <li>
              Build a 2-option menu in <code>main()</code> and verify both
              scripts with <code>python projects/day-07/check_day07.py</code>.
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-07/parity_leap_checker.py
Choose (1) Number parity, (2) Leap year: 2
Enter a year (e.g. 2024): 2024
2024 is a leap year (366 days).`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-07/parity_leap_checker.py" />
          </SleekDrawer>
        </article>

        <CodeReveal
          label="Local test suite — run python projects/day-07/check_day07.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-07/check_day07.py" />
        </CodeReveal>

        <ResourceRowsList
          heading="Extra branching practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "CS50P Problem Set 1: Conditionals",
              meta: "Practice Deep Thought, Home Federal Savings Bank, and File Extensions",
              href: "https://cs50.harvard.edu/python/2022/psets/1/",
            },
          ]}
        />
      </section>
    </>
  );
}
