import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day03Content() {
  return (
    <>
      <section id="branching" className="note-section">
        <h2><span className="sec-num">01</span> Branching with <code>if</code>, <code>elif</code> &amp; <code>else</code></h2>
        <p>
          <strong>Branching</strong> (also called control flow) means teaching
          your script to choose one path over another based on a true or false
          condition. Python evaluates an <code>if</code> / <code>elif</code> /{" "}
          <code>else</code> chain from top to bottom, runs only the{" "}
          <strong>first</strong> branch whose condition is true, and skips every
          remaining branch.
        </p>
        <p>
          Because Python stops at the first match, the order of your checks
          matters. Always place narrower rules (such as{" "}
          <code>score &gt;= 90</code>) before broader rules (such as{" "}
          <code>score &gt;= 60</code>).
        </p>
        <SectionFigure
          src="/images/ref-pl-elif-flow.png"
          alt="Flowchart checking x < y, then x > y, then printing equal when both are false."
          caption="FIG 01 · Each condition is tested top to bottom, and only the first true branch executes before continuing."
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

print(grade)  # A (stops at first match)`}
        />
        <ResourceRowsList
          heading="Watch conditionals in action"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 1: Conditionals",
              meta: "Walkthrough of if, elif, else, comparisons, and modulo parity",
              href: "https://youtu.be/_b6NgY_pMdw",
            },
          ]}
        />
      </section>

      <section id="comparisons" className="note-section">
        <h2><span className="sec-num">02</span> Comparison Operators &amp; Chaining</h2>
        <p>
          <strong>Comparison operators</strong> test how two values relate (such
          as equal, smaller, or larger) and always produce <code>True</code> or{" "}
          <code>False</code>. <strong>Chaining</strong> lets you join two
          comparisons into one readable expression like{" "}
          <code>0 &lt;= score &lt;= 100</code>. Remember that a single{" "}
          <code>=</code> assigns a variable, while <code>==</code> checks
          whether two values are equal.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operator</th><th>What it checks</th><th>Example</th><th>Result</th></tr>
            </thead>
            <tbody>
              <tr><td><code>==</code> / <code>!=</code></td><td>Equal or not equal value</td><td><code>10 == 10.0</code></td><td><code>True</code></td></tr>
              <tr><td><code>&lt;</code> / <code>&lt;=</code></td><td>Less than or at most</td><td><code>5 &lt;= 5</code></td><td><code>True</code></td></tr>
              <tr><td><code>&gt;</code> / <code>&gt;=</code></td><td>Greater than or at least</td><td><code>89.9 &gt;= 90</code></td><td><code>False</code></td></tr>
              <tr><td><code>is</code> / <code>is not</code></td><td>Same object identity (use for <code>None</code>)</td><td><code>x is None</code></td><td><code>True</code> / <code>False</code></td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-is-none-check.png"
          alt="Using is None instead of == None for singleton checks."
          caption="FIG 02 · Reserve is and is not for None checks; use == and != when comparing numbers or strings."
        />
      </section>

      <section id="logic" className="note-section">
        <h2><span className="sec-num">03</span> Logical Operators &amp; Truthiness</h2>
        <p>
          <strong>Logical operators</strong> (<code>and</code>, <code>or</code>,{" "}
          <code>not</code>) combine multiple true-or-false checks into a single
          rule. <strong>Truthiness</strong> describes how Python treats empty
          values like <code>0</code>, <code>&quot;&quot;</code>, <code>[]</code>,
          and <code>None</code> as <code>False</code> inside an <code>if</code>{" "}
          statement. Add parentheses whenever you mix <code>and</code> and{" "}
          <code>or</code> so readers never have to guess which rule runs first
          (this order is called <strong>precedence</strong>).
        </p>
        <CodeBlock
          title="Python · Direct Boolean Return, Guard Pattern & Leap-Year Rule"
          code={`def is_even(n):
    return n % 2 == 0

# Safe check (short-circuit): if x == 0, Python skips y / x!
x, y = 0, 10
safe_check = x != 0 and (y / x) > 2

year = 2024
is_leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
print(is_even(4), safe_check, is_leap)  # True False True`}
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Expression</th><th><code>bool(value)</code></th><th>Why it matters</th></tr>
            </thead>
            <tbody>
              <tr><td><code>False</code>, <code>None</code></td><td><code>False</code></td><td>Explicit off / missing markers</td></tr>
              <tr><td><code>0</code>, <code>0.0</code></td><td><code>False</code></td><td>Zero counts as false in an <code>if</code> check</td></tr>
              <tr><td><code>&quot;&quot;</code>, <code>[]</code>, <code>&#123;&#125;</code>, <code>set()</code></td><td><code>False</code></td><td>Empty strings and collections are falsy</td></tr>
              <tr><td><code>&quot;Test&quot;</code>, <code>[0]</code>, <code>-1</code></td><td><code>True</code></td><td>Any non-empty value or non-zero number is truthy</td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <strong>Cleaner matching for exact choices with <code>match</code> / <code>case</code></strong>
          When checking one variable against several exact text choices (like
          menu options or day names), Python 3.10+ lets you use{" "}
          <code>match</code> with <code>case &quot;1&quot; | &quot;a&quot;:</code>{" "}
          and a catch-all <code>case _:</code> instead of repeating{" "}
          <code>elif choice == ...</code>.
        </div>
        <CodeBlock
          title="Python · match / case for Exact Choices"
          code={`role = input("Role: ").strip().lower()

match role:
    case "admin" | "owner":
        print("Full access")
    case "editor":
        print("Edit access")
    case _:
        print("Read-only access")`}
        />
      </section>

      <section id="projects" className="note-section">
        <h2><span className="sec-num">04</span> Build 2 Branching CLI Scripts</h2>
        <p>
          A <strong>CLI</strong> (command-line interface) is a program you run
          directly inside your terminal. Below are two small branching programs:
          a Grade Evaluator and a Parity / Leap-Year Checker. Try coding both
          from the steps before revealing the solutions.
        </p>

        <ProblemBrief
          tag="LAB 01"
          title="Grade Evaluator (0 to 100)"
          prompt="Read a numeric score between 0 and 100, reject out-of-range values with ValueError, assign A/B/C/D/F in strict descending order, and display Pass or Needs Retry."
          samples={[
            { in: "89.9", out: "Score 89.9 -> Grade B (Pass)" },
            { in: "59.9", out: "Score 59.9 -> Grade F (Needs Retry)" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Grade Evaluator</h3>
            <span className="meta-chip blue">grade_evaluator.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Algorithm · Grade Evaluator"
            steps={[
              <>Reject any score outside <code>0 &lt;= score &lt;= 100</code> by raising <code>ValueError</code>.</>,
              <>Check thresholds from highest to lowest: <code>90</code> (A), <code>80</code> (B), <code>70</code> (C), <code>60</code> (D), else F.</>,
              <>Build the summary message using <code>&quot;Pass&quot;</code> for A–D and <code>&quot;Needs Retry&quot;</code> for F.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-03/grade_evaluator.py
Enter score (0-100): 89.9
Score 89.9 -> Grade B (Pass)`}</div>
          <CodeReveal label="Try writing letter_grade() before revealing the code.">
            <ProjectCode file="day-03/grade_evaluator.py" />
          </CodeReveal>
        </article>

        <p>
          Try tracing the Gregorian leap-year rule step by step: divisible by{" "}
          <code>400</code> is always a leap year (<code>2000</code>), otherwise
          divisible by <code>100</code> is a common year (<code>1900</code>),
          otherwise divisible by <code>4</code> is a leap year (<code>2024</code>).
        </p>

        <ProblemBrief
          tag="LAB 02"
          title="Parity & Leap-Year Checker"
          prompt="Offer a two-option menu: check whether an integer is even/odd and positive/negative/zero, or decide whether a positive year is a Gregorian leap year."
          samples={[
            { in: "year = 1900", out: "common year (365 days)" },
            { in: "year = 2024", out: "leap year (366 days)" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: Parity &amp; Leap-Year Checker</h3>
            <span className="meta-chip blue">parity_leap_checker.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["EVEN", "SIGN", "LEAP", "MENU"]}
            title="Algorithm · Parity & Leap Year"
            steps={[
              <>Return <code>number % 2 == 0</code> directly from <code>is_even()</code>.</>,
              <>Check <code>&gt; 0</code>, <code>&lt; 0</code>, or <code>else</code> to label the number as positive, negative, or zero.</>,
              <>Return <code>(year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)</code> for years <code>&gt;= 1</code>.</>,
              <>Route menu choice <code>&quot;1&quot;</code> or <code>&quot;2&quot;</code> inside <code>main()</code> and catch bad numeric input cleanly.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-03/parity_leap_checker.py
Choose (1) Number parity, (2) Leap year: 2
Enter a year (e.g. 2024): 2024
2024 is a leap year (366 days).`}</div>
          <CodeReveal label="Try coding the leap-year rule before peeking.">
            <ProjectCode file="day-03/parity_leap_checker.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite once both scripts work."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-03/check_day03.py" />
        </CodeReveal>
      </section>
    </>
  );
}
