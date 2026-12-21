import { ProjectCode } from "@/components/ProjectCode";
import { CodeBlock } from "@/components/CodeBlock";
import {
  CompactDeepenList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day04Content() {
  return (
    <>
      <section id="scope" className="note-section">
        <h2>
          <span className="sec-num">01</span>
          <svg className="ico" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <rect x="8" y="8" width="8" height="8" rx="1" />
          </svg>
          Local vs Global Scope &amp; Clean Isolation
        </h2>
        <p>
          <strong>Scope</strong> decides where a variable name exists and can be
          read. Parameters are local to each call. A nested function can keep
          access to names from an enclosing call even after that call returns.
          Variables defined at the top level
          of a file live in <strong>global (module) scope</strong>.
        </p>
        <p>
          Python searches for variable names using the <strong>LEGB rule</strong>{" "}
          in strict order: <strong>L</strong>ocal (inside current function)
          -&gt; <strong>E</strong>nclosing (outer nested function, if any) -&gt;{" "}
          <strong>G</strong>lobal (module top level) -&gt; <strong>B</strong>
          uilt-in (<code>print</code>, <code>round</code>, <code>float</code>).
        </p>

        <CodeBlock
          title="Python · Clean Scope Isolation with UPPER_CASE Constants + main()"
          code={`DEFAULT_USD_TO_INR: float = 83.5   # Module-level constant by convention


def usd_to_inr(amount: float, rate: float = DEFAULT_USD_TO_INR) -> float:
    result = round(amount * rate, 2)   # 'result' is purely local here
    return result


def main() -> None:
    amount = float(input("USD amount: "))   # Local to main(), not global
    print(usd_to_inr(amount))


if __name__ == "__main__":
    main()`}
        />

        <SectionFigure
          src="/images/ref-enclosing-scope-closure.png"
          alt="make_averager returns averager, which appends each new value to the captured series and returns the mean."
          caption="FIG 01 // Follow the free variable arrow. Each call shares series with its enclosing function and gets fresh local names new_value and total."
        />

        <p>
          Run <code>avg = make_averager()</code> once after defining the
          function above. <code>avg(10)</code> gives 10.0. Then{" "}
          <code>avg(20)</code> gives 15.0 because <code>series</code> now
          holds both values. This retained access is a closure.
          The built-ins <code>sum</code> and <code>len</code> calculate the
          total and count. What would <code>avg(30)</code> return next?
        </p>

        <SectionFigure
          src="/images/ref-local-scope-error.png"
          alt="Calling f2(3) prints 3, then reading b before the local assignment b = 9 raises UnboundLocalError."
          caption="FIG 02 // The 3 above the traceback comes from print(a). Which line tried to read b?"
        />

        <div className="callout-box amber">
          <div className="callout-head">
            WATCH OUT · READING AN UNASSIGNED LOCAL
          </div>
          <p>
            Python sees <code>b = 9</code> in the function and treats{" "}
            <code>b</code> as local throughout it. At runtime, <code>print(b)</code>
            {" "}runs before that assignment. The global <code>b = 6</code>
            {" "}cannot supply the missing local value. Move the assignment
            above the print call to see 3 followed by 9.
          </p>
        </div>

        <SleekDrawer
          title="Quick Practice: Debug the Scope Error"
          pill="PRACTICE"
          style={{ marginBottom: "1.1rem" }}
        >
          <p>
            Try predicting what happens when <code>total = 100</code> is at the
            top of a file and you run{" "}
            <code>
              def add_fee(fee: float) -&gt; float: total += fee; return total
            </code>
            .
          </p>
          <p style={{ marginBottom: 0 }}>
            <strong>Answer &amp; Fix:</strong> <code>total += fee</code> means{" "}
            <code>total = total + fee</code>, which makes <code>total</code>{" "}
            local and raises <code>UnboundLocalError</code>! Fix it cleanly by
            passing both inputs as parameters:{" "}
            <code>
              def add_fee(total: float, fee: float) -&gt; float: return total +
              fee
            </code>
            .
          </p>
        </SleekDrawer>

        <CompactDeepenList
          items={[
            {
              tagLabel: "VIDEO",
              tagVariant: "video",
              title: "Corey Schafer: Variable Scope & LEGB Rule",
              description:
                "complete walkthrough of Local, Enclosing, Global, Built-in & traps",
              href: "https://www.youtube.com/watch?v=QVdf0LgmICw",
            },
            {
              tagLabel: "VIDEO",
              tagVariant: "video",
              title: "Corey Schafer: if __name__ == '__main__'",
              description: (
                <>
                  why wrapping script entry logic inside <code>main()</code>{" "}
                  keeps modules importable
                </>
              ),
              href: "https://www.youtube.com/watch?v=Gvwfm29CY6o",
            },
            {
              tagLabel: "PEP 8",
              tagVariant: "docs",
              title: "PEP 8: Constants & Module Scope",
              description: (
                <>
                  why top-level read-only defaults use{" "}
                  <code>UPPER_CASE_WITH_UNDERSCORES</code>
                </>
              ),
              href: "https://peps.python.org/pep-0008/#constants",
            },
          ]}
        />
      </section>

      <section id="docstrings" className="note-section">
        <h2>
          <span className="sec-num">02</span>
          <svg className="ico" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="8" y1="13" x2="16" y2="13" />
            <line x1="8" y1="17" x2="13" y2="17" />
          </svg>
          Docstrings (PEP 257) &amp; Basic Type Hints
        </h2>
        <p>
          <strong>Docstrings</strong> (PEP 257) use triple double-quotes (
          <code>&quot;&quot;&quot;...&quot;&quot;&quot;</code>) right after <code>def</code> or at line 1 of
          a file to document <strong>what</strong> the function does in concise,
          command-style English (for example,{" "}
          <code>&quot;&quot;&quot;Return the area of a circle.&quot;&quot;&quot;</code> rather than{" "}
          <code>&quot;&quot;&quot;This function calculates...&quot;&quot;&quot;</code>). Unlike{" "}
          <code>#</code> comments, docstrings become live metadata accessible
          via <code>help(circle_area)</code> and editor tooltips.
        </p>
        <p>
          <strong>Type hints</strong> (PEP 484) let you label what basic types
          each parameter accepts and what the function returns—starting with
          built-ins like <code>str</code>, <code>int</code>, <code>float</code>,{" "}
          <code>bool</code>, and <code>-&gt; None</code> (when a function prints
          or performs work without returning a value). Because the signature
          already specifies the types, your docstring stays short and focuses
          purely on behavior.
        </p>

        <CodeBlock
          title="Python · Pairing Basic Type Hints with PEP 257 Docstrings"
          code={`def rectangle_area(width: float, height: float) -> float:
    """Return the area of a rectangle rounded to 2 decimal places."""
    return round(width * height, 2)


def show_banner(title: str, repeat: int = 1) -> None:
    """Print the banner title the requested number of times."""
    print(f"=== {title} ===\\n" * repeat)`}
        />

        <p>
          Imagine <code>def show_count(count, singular) -&gt; str:</code>.
          Only the result has a type hint. With{" "}
          <code>--disallow-incomplete-defs</code>, mypy flags the missing
          input types. Try adding <code>count: int</code> and{" "}
          <code>singular: str</code> before checking the full example below.
        </p>
        <SectionFigure
          src="/images/ref-type-check-report.png"
          alt="mypy flags missing parameter annotations at line 14 of messages.py."
          caption="FIG 03 // The command starts with a test file. Read the filename in the diagnostic to find the function that needs editing."
        />

        <div className="callout-box blue">
          <div className="callout-head">HOW GRADUAL TYPING WORKS IN PYTHON</div>
          <p>
            Type hints are <strong>optional</strong> and exist for humans, IDEs,
            and static analyzers (like <code>mypy</code> or Pylance)—Python
            itself remains dynamically typed. Annotations do{" "}
            <strong>not</strong> enforce type errors at runtime (passing{" "}
            <code>&quot;abc&quot;</code> to <code>width: float</code> won&apos;t trigger a
            type-hint check before running) and do <strong>not</strong> speed up
            standard CPython bytecode.
          </p>
        </div>

        <CompactDeepenList
          items={[
            {
              tagLabel: "VIDEO",
              tagVariant: "video",
              title: "Corey Schafer: Python Type Hints",
              description:
                "practical breakdown of annotations, type checking vs runtime validation",
              href: "https://www.youtube.com/watch?v=fM4O9bModsE",
            },
            {
              tagLabel: "DOCS",
              tagVariant: "docs",
              title: "Python 3 Official Docs: typing — Support for Type Hints",
              description: "authoritative reference on annotations and checkers",
              href: "https://docs.python.org/3/library/typing.html",
            },
            {
              tagLabel: "PEP 257",
              tagVariant: "docs",
              title: "PEP 257 — Docstring Conventions",
              description:
                "rules for one-line vs multi-line docstrings and imperative mood",
              href: "https://peps.python.org/pep-0257/",
            },
          ]}
        />
      </section>

      <section id="pep8" className="note-section">
        <h2>
          <span className="sec-num">03</span>
          <svg className="ico" viewBox="0 0 24 24">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="14" y2="12" />
            <line x1="4" y1="18" x2="18" y2="18" />
          </svg>
          PEP 8 Formatting &amp; Spacing Rules
        </h2>
        <p>
          <strong>PEP 8</strong> is Python&apos;s official style guide—designed
          around Guido van Rossum&apos;s observation that code is read far more often
          than it is written. Following consistent spacing, indentation, and
          naming makes every Python project immediately readable across teams
          and open-source repos.
        </p>

        <SectionFigure
          src="/images/ref-typed-default.png"
          alt="show_count takes an integer count, a singular string and an optional plural string, and returns a string."
          caption="FIG 04 // Notice the space after each colon and the spaces around = in the annotated plural default. The arrow gives the return type."
        />

        <p>
          Trace <code>show_count(2, "bird")</code>. The empty default makes
          the function add an s, giving “2 birds”. Passing{" "}
          <code>show_count(2, "child", "children")</code> supplies the
          irregular plural directly. Which line handles a count of 1?
        </p>

        <div className="compare-grid">
          <div className="compare-card">
            <h3>Essential Daily PEP 8 Rules</h3>
            <ul>
              <li>
                <strong>Indentation:</strong> Always 4 spaces per level (never
                tabs).
              </li>
              <li>
                <strong>Line length:</strong> Max <code>79</code> chars for
                code; <code>72</code> chars for docstrings/comments.
              </li>
              <li>
                <strong>Blank lines:</strong> Leave <code>2</code> blank lines
                before/after top-level <code>def</code> functions.
              </li>
              <li>
                <strong>Naming:</strong> Functions/variables use{" "}
                <code>snake_case</code>; module constants use{" "}
                <code>UPPER_CASE</code>.
              </li>
            </ul>
          </div>
          <div className="compare-card">
            <h3>Subtle Spacing With Type Hints</h3>
            <ul>
              <li>
                <strong>Colon in params:</strong> No space before <code>:</code>
                , one space after (<code>amount: float</code>).
              </li>
              <li>
                <strong>Return arrow:</strong> Spaces around <code>-&gt;</code>{" "}
                (<code>) -&gt; float:</code>).
              </li>
              <li>
                <strong>Untyped default:</strong> NO spaces around{" "}
                <code>=</code> (<code>def f(rate=83.5):</code>).
              </li>
              <li>
                <strong>Typed default:</strong> USE spaces around <code>=</code>{" "}
                (<code>def f(rate: float = 83.5):</code>).
              </li>
            </ul>
          </div>
        </div>

        <CompactDeepenList
          items={[
            {
              tagLabel: "PEP 8",
              tagVariant: "docs",
              title: "PEP 8 — Style Guide for Python Code",
              description:
                "the official Python standard for layout, whitespace, and naming",
              href: "https://peps.python.org/pep-0008/",
            },
            {
              tagLabel: "GUIDE",
              tagVariant: "docs",
              title: "Real Python: Beautiful Python Code With PEP 8",
              description:
                "side-by-side beginner examples and linter setup tips",
              href: "https://realpython.com/python-pep8/",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">HANDS-ON REFACTORING LABS · 04</div>

      <section id="projects" className="note-section">
        <h2>
          <span className="sec-num">04</span>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <polyline points="7 15 10 12 7 9" />
            <line x1="12" y1="15" x2="17" y2="15" />
          </svg>
          Refactor Labs (<code>projects/day-04/</code>)
        </h2>
        <p>
          Take the two scripts you wrote on Day 3 and upgrade them cleanly inside{" "}
          <code>projects/day-04/</code> inside your active <code>.venv</code>.
          Read the refactoring checklist first, edit your code locally, test in
          the terminal, and then expand <strong>Reveal Reference Solution</strong>{" "}
          to compare.
        </p>

        <article className="lab-card">
          <div className="lab-card-head">
            <h3>
              Lab 01: Refactor <code>unit_currency_converter.py</code>
            </h3>
            <span className="meta-chip blue">REFACTOR CHALLENGE</span>
          </div>
          <p>
            Refactor your Day 3 converter so conversion factors live cleanly in{" "}
            <code>UPPER_CASE</code> module constants, every helper has PEP 257
            docstrings + type hints, and CLI I/O stays isolated from calculation
            logic.
          </p>
          <ul className="lab-req-list">
            <li>
              Add a 2-line module docstring at the top and read-only module
              constants <code>KM_TO_MILES_FACTOR: float = 0.621371</code> and{" "}
              <code>DEFAULT_USD_TO_INR: float = 83.5</code>.
            </li>
            <li>
              Annotate all parameters and return types on{" "}
              <code>km_to_miles(...) -&gt; float</code>,{" "}
              <code>celsius_to_fahrenheit(...) -&gt; float</code>, and{" "}
              <code>usd_to_inr(...) -&gt; float</code>.
            </li>
            <li>
              Isolate input parsing in a small typed helper{" "}
              <code>read_float(prompt: str) -&gt; float</code> and branch routing
              inside <code>run_converter(choice: str) -&gt; str</code> so{" "}
              <code>main() -&gt; None</code> reads like 4 clear lines.
            </li>
            <li>
              Check every line is <code>&lt;= 79</code> characters with 2 blank
              lines between top-level functions and exact PEP 8 spacing around{" "}
              <code>:</code>, <code>=</code>, and <code>-&gt;</code>.
            </li>
          </ul>
          <div className="terminal-preview">
            <span className="prompt">&gt;</span> python
            projects/day-04/unit_currency_converter.py
            {"\n"}=== Unit &amp; Currency Converter (Day 4 Refactored) ===
            {"\n"}Choose (1) km-&gt;mi, (2) C-&gt;F, (3) USD-&gt;INR: 3
            {"\n"}Enter USD amount: 25
            {"\n"}Exchange rate (press Enter for default 83.5):
            {"\n"}$25.00 USD = INR 2087.50
          </div>

          <SleekDrawer
            title={
              <>
                Reveal Reference Solution (
                <code>unit_currency_converter.py</code>)
              </>
            }
            pill="SOLUTION"
            style={{ marginTop: "0.85rem" }}
          >
            <ProjectCode file="day-04/unit_currency_converter.py" />
          </SleekDrawer>
        </article>

        <article className="lab-card">
          <div className="lab-card-head">
            <h3>
              Lab 02: Refactor <code>geometry_helper.py</code>
            </h3>
            <span className="meta-chip blue">REFACTOR CHALLENGE</span>
          </div>
          <p>
            Refactor your Day 3 geometry helper so math formulas remain pure,
            module-level constants are <code>UPPER_CASE</code>, every function
            signature has PEP 8 spacing and type hints, and{" "}
            <code>main() -&gt; None</code> handles CLI I/O cleanly.
          </p>
          <ul className="lab-req-list">
            <li>
              Define read-only module constants{" "}
              <code>PI: float = 3.14159</code> and{" "}
              <code>DEFAULT_HEIGHT: float = 1.0</code>.
            </li>
            <li>
              Add type annotations (<code>float</code>, <code>str</code>,{" "}
              <code>-&gt; float</code>, <code>-&gt; str</code>,{" "}
              <code>-&gt; None</code>) and crisp imperative PEP 257 docstrings
              to all 4 shape helpers.
            </li>
            <li>
              Keep all user input isolated inside local scopes of{" "}
              <code>read_float(prompt: str) -&gt; float</code>,{" "}
              <code>calculate_shape(shape: str) -&gt; str</code>, and{" "}
              <code>main() -&gt; None</code>—no <code>global</code> keyword
              anywhere.
            </li>
            <li>
              Verify clean wrapping for multi-argument signatures like{" "}
              <code>box_volume(...) -&gt; float</code> so every line stays
              within 79 characters.
            </li>
          </ul>
          <div className="terminal-preview">
            <span className="prompt">&gt;</span> python
            projects/day-04/geometry_helper.py
            {"\n"}=== Geometry Helper (Day 4 Refactored) ===
            {"\n"}Shape (rectangle / circle / triangle / box): box
            {"\n"}Length: 4
            {"\n"}Width: 3
            {"\n"}Height (press Enter for default 1.0):
            {"\n"}Box volume = 12.0
          </div>

          <SleekDrawer
            title={
              <>
                Reveal Reference Solution (<code>geometry_helper.py</code>)
              </>
            }
            pill="SOLUTION"
            style={{ marginTop: "0.85rem" }}
          >
            <ProjectCode file="day-04/geometry_helper.py" />
          </SleekDrawer>
        </article>
      </section>
    </>
  );
}
