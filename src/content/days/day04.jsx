import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day04Content() {
  return (
    <>
      <section id="functions" className="note-section">
        <h2><span className="sec-num">01</span> Functions (<code>def</code>, <code>return</code> &amp; Default Args)</h2>
        <p>
          A <strong>function</strong> is a named, reusable block of code defined
          with <code>def</code>. <strong>Parameters</strong> are the input names
          inside the parentheses, <strong>default arguments</strong> let callers
          omit optional values, and <code>return</code> hands a computed result
          back to the caller so other code (and automated tests) can inspect it
          without reading printed text.
        </p>
        <SectionFigure
          src="/images/ref-py4e-func-io.png"
          alt="Diagram showing max('Hello world') accepting a string input and returning 'w' as output."
          caption="FIG 01 · A function is stored code that accepts input values, runs its body, and returns an output value you can reuse."
        />
        <SectionFigure
          src="/images/python-return-vs-print.svg"
          alt="Comparison showing return sends a reusable value back to the caller while print only writes text to the screen and returns None."
          caption="FIG 02 · A function without return always gives back None, which causes surprises when you try to do math on its result."
        />
        <div className="callout tip">
          <strong>Never use a list as a default argument</strong>
          Never write <code>def add_item(item, bucket=[]):</code> because
          Python creates that default list <strong>once</strong> when it first
          reads the function, so every future call ends up sharing the same
          list! Use <code>None</code> as the default instead, and create a fresh
          list inside the body: <code>if bucket is None: bucket = []</code>.
        </div>
        <CodeBlock
          title="Python · Reusable Helper Composition (Month Length Example)"
          code={`MONTH_DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

def is_leap(year: int) -> bool:
    """Return True for Gregorian leap years."""
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

def days_in_month(year: int, month: int) -> int:
    """Return number of days in the given month (1-12)."""
    if not 1 <= month <= 12:
        raise ValueError("Month must be between 1 and 12.")
    if month == 2 and is_leap(year):
        return 29
    return MONTH_DAYS[month]

print(days_in_month(2024, 2))  # 29`}
        />
      </section>

      <section id="scope" className="note-section">
        <h2><span className="sec-num">02</span> Local vs Global Scope</h2>
        <p>
          <strong>Scope</strong> decides where a variable name exists and can be
          read. Names created inside a function are <strong>local</strong> to
          that function call, while names at the top of a file live in{" "}
          <strong>global (module) scope</strong>. Python resolves names using
          the <strong>LEGB</strong> order: Local, Enclosing, Global, then
          Built-in.
        </p>
        <SectionFigure
          src="/images/python-scope-legb.svg"
          alt="Nested boxes showing Python's LEGB scope lookup order: Local, Enclosing, Global, and Built-in."
          caption="FIG 03 · Define unchanging constants like DEFAULT_USD_TO_INR in UPPER_CASE at the top of the file, and keep changing variables inside functions."
        />
        <CodeBlock
          title="Python · Tracing LEGB Scope Lookup"
          code={`label = "global"

def outer():
    label = "enclosing"

    def inner():
        label = "local"
        print("inner sees:", label)   # local

    inner()
    print("outer sees:", label)       # enclosing

outer()
print("module sees:", label)          # global`}
        />
      </section>

      <section id="pep8" className="note-section">
        <h2><span className="sec-num">03</span> Docstrings, Type Hints &amp; PEP 8</h2>
        <p>
          A <strong>docstring</strong> is a triple-quoted note right beneath{" "}
          <code>def</code> explaining what a function does.{" "}
          <strong>Type hints</strong> document expected input and output types
          (such as <code>amount: float -&gt; float</code>), and{" "}
          <strong>PEP 8</strong> is Python&apos;s official style guide for clean
          spacing, naming, and readability.
        </p>
        <SectionFigure
          src="/images/python-type-hints-pep8.svg"
          alt="Annotated Python function showing snake_case naming, type hints, docstring, and 4-space indentation."
          caption="FIG 04 · Python does not enforce type hints at runtime, yet they make your code clearer for editors, linters, and teammates."
        />
        <CodeBlock
          title="Python · Clean Typed Function Following PEP 8"
          code={`DEFAULT_USD_TO_INR: float = 83.5


def usd_to_inr(amount: float, rate: float = DEFAULT_USD_TO_INR) -> float:
    """Convert USD to INR using the given or default exchange rate."""
    if rate <= 0:
        raise ValueError("Exchange rate must be greater than zero.")
    return round(amount * rate, 2)`}
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Item</th><th>PEP 8 Convention</th><th>Example</th></tr>
            </thead>
            <tbody>
              <tr><td>Functions &amp; variables</td><td><code>snake_case</code></td><td><code>days_in_month</code></td></tr>
              <tr><td>Module constants</td><td><code>UPPER_SNAKE_CASE</code></td><td><code>DEFAULT_USD_TO_INR</code></td></tr>
              <tr><td>Classes</td><td><code>PascalCase</code></td><td><code>ExpenseRecord</code></td></tr>
              <tr><td>Indentation</td><td>4 spaces (no tabs)</td><td>4-space blocks</td></tr>
              <tr><td>Blank lines</td><td>2 around top-level <code>def</code></td><td>Visual breathing room</td></tr>
            </tbody>
          </table>
        </div>
        <ResourceRowsList
          heading="Official style & typing guides"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "PEP 8: Style Guide for Python Code",
              meta: "Official conventions for naming, indentation, whitespace, and line length",
              href: "https://peps.python.org/pep-0008/",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Documentation: typing Module",
              meta: "Official reference for function annotations and type hints",
              href: "https://docs.python.org/3/library/typing.html",
            },
          ]}
        />
      </section>

      <section id="projects" className="note-section">
        <h2><span className="sec-num">04</span> Converter, Geometry Helper &amp; Day 2 Refactor</h2>
        <p>
          <strong>Refactoring</strong> means reorganizing working code so it
          is cleaner and easier to test without changing what it does. Here you
          build two fresh typed CLI helpers and refactor your Day 2 Calculator
          and Split &amp; Tip scripts into pure functions guarded by{" "}
          <code>main()</code>.
        </p>

        <ProblemBrief
          tag="LAB 01"
          title="Unit & Currency Converter (Typed + main())"
          prompt="Write pure typed conversion helpers for km to miles, Celsius to Fahrenheit, and USD to INR (with a default rate), keeping all prompts inside main()."
          samples={[
            { in: "km_to_miles(10)", out: "6.21" },
            { in: "usd_to_inr(10)", out: "835.0" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Unit &amp; Currency Converter</h3>
            <span className="meta-chip blue">unit_currency_converter.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["CONST", "PURE", "CHECK", "MAIN"]}
            title="Algorithm · Typed Converter"
            steps={[
              <>Store <code>KM_TO_MILES_FACTOR</code> and <code>DEFAULT_USD_TO_INR</code> as UPPER_CASE constants.</>,
              <>Write <code>km_to_miles</code>, <code>celsius_to_fahrenheit</code>, and <code>usd_to_inr</code> returning rounded floats.</>,
              <>Raise <code>ValueError</code> if an exchange rate is zero or negative.</>,
              <>Keep menu selection, <code>input()</code>, and <code>print()</code> inside <code>main()</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-04/unit_currency_converter.py
=== Unit & Currency Converter ===
10 km   = 6.21 miles
100 C   = 212.0 F
$25 USD = INR 2087.5`}</div>
          <CodeReveal label="Try writing the typed helpers before revealing the code.">
            <ProjectCode file="day-04/unit_currency_converter.py" />
          </CodeReveal>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: Geometry Helper</h3>
            <span className="meta-chip blue">geometry_helper.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Algorithm · Geometry Helper"
            steps={[
              <>Create pure typed helpers for rectangle, circle, triangle, and box volume using a default height.</>,
              <>Reject negative dimensions with a clear <code>ValueError</code>.</>,
              <>Collect dimensions and print formatted answers inside <code>main()</code>.</>,
            ]}
          />
          <CodeReveal label="Reveal geometry_helper.py after trying it yourself.">
            <ProjectCode file="day-04/geometry_helper.py" />
          </CodeReveal>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 03: Refactored Day 2 Calculators</h3>
            <span className="meta-chip blue">calculator_refactored.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Algorithm · Pure Calculator & Split-Tip"
            steps={[
              <>Extract arithmetic logic into <code>calculate(num1, op, num2) -&gt; float</code> raising <code>ZeroDivisionError</code> or <code>ValueError</code> on bad calls.</>,
              <>Extract tip logic into <code>split_bill(bill, tip_percent=15.0, people=1)</code> returning a 3-tuple of floats.</>,
              <>Catch both exceptions inside <code>main()</code> so your helpers remain cleanly testable on Day 9.</>,
            ]}
          />
          <CodeReveal label="Reveal calculator_refactored.py after refactoring Day 2.">
            <ProjectCode file="day-04/calculator_refactored.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite covering all Day 4 helpers."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-04/check_day04.py" />
        </CodeReveal>
      </section>
    </>
  );
}
