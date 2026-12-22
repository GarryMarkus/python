import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day06Content() {
  return (
    <>
      <section id="plan" className="note-section">
        <h2><span className="sec-num">01</span> Closed-book drill plan</h2>
        <p>
          A <strong>closed-book drill</strong> means rebuilding working programs
          from an empty file without peeking at finished notes, and a{" "}
          <strong>pure function</strong> is a helper that takes inputs,
          returns a result, and does not depend on hidden outside state or{" "}
          <code>input()</code> / <code>print()</code>. Reading finished code
          feels easy, but recreating it from scratch is what builds real fluency.
          Today you rebuild three Week 1 command-line programs from memory
          before checking Days 1–5.
        </p>
        <p>
          Create a scratch folder (for example, <code>week1_review/</code>) and
          write all three scripts from scratch using Python 3.9+. Write only the
          function contracts below on a sticky note before closing this page to
          begin each rebuild.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Rebuild</th><th>Pure helpers to recall</th><th>Core Week 1 skills</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>01 · Bio Formatter</strong></td>
                <td><code>format_handle</code>, <code>build_profile</code>, <code>format_card</code></td>
                <td><code>.strip()</code>, <code>.title()</code>, <code>.casefold()</code>, <code>.split()</code>, <code>.join()</code>, blank defaults</td>
              </tr>
              <tr>
                <td><strong>02 · Converter</strong></td>
                <td><code>km_to_miles</code>, <code>celsius_to_fahrenheit</code>, <code>usd_to_inr</code>, <code>run_converter</code></td>
                <td><code>UPPER_CASE</code> constants, keyword-only <code>*</code> args, <code>round()</code>, <code>:.2f</code></td>
              </tr>
              <tr>
                <td><strong>03 · Split &amp; Tip</strong></td>
                <td><code>parse_bill</code>, <code>tip_cents</code>, <code>money</code>, <code>split_bill</code>, <code>format_receipt</code></td>
                <td><code>partition(&quot;.&quot;)</code>, <code>ljust()</code>, integer cents, <code>divmod()</code>, <code>ValueError</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <strong>Three-step recall loop (20–25 min per script)</strong>
          1. Sketch the function signatures and docstrings from memory (add one
          <code>&gt;&gt;&gt;</code> example inside each docstring). 2. Implement
          each helper and guard <code>main()</code> with{" "}
          <code>if __name__ == &quot;__main__&quot;:</code>. 3. Run{" "}
          <code>python -m doctest -v your_file.py</code> before opening the
          reference drawer to compare.
        </div>
        <ResourceRowsList
          heading="Built-in docstring test runner"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Standard Library: doctest Module",
              meta: "Turn >>> interactive examples inside docstrings into executable checks",
              href: "https://docs.python.org/3/library/doctest.html",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">REBUILD ALL THREE FROM MEMORY · 02 TO 04</div>

      <section id="bio-formatter" className="note-section">
        <h2><span className="sec-num">02</span> Name &amp; Bio Formatter</h2>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Upgrade Day 1’s script into pure functions</h3>
            <span className="meta-chip blue">REBUILD 01</span>
          </div>
          <p>
            On Day 1, everything ran directly at the top level of{" "}
            <code>bio_formatter.py</code>. Rebuild it from memory with clean
            helpers so every formatting rule can be tested without typing into a
            prompt.
          </p>
          <ol className="lab-req-list">
            <li>
              Define module constants <code>DEFAULT_NAME</code>,{" "}
              <code>DEFAULT_HANDLE</code>, <code>DEFAULT_ROLE</code>, and{" "}
              <code>DEFAULT_CITY</code> for blank answers.
            </li>
            <li>
              Write <code>format_handle(raw_name: str) -&gt; str</code> using{" "}
              <code>.strip().casefold().split()</code> and{" "}
              <code>&quot;_&quot;.join(...)</code>. Return{" "}
              <code>&quot;@learner&quot;</code> when no words remain.
            </li>
            <li>
              Write <code>build_profile(...)</code> returning a cleaned{" "}
              <code>dict[str, object]</code> containing <code>name</code>,{" "}
              <code>first_name</code>, <code>handle</code>, <code>role</code>,{" "}
              <code>city</code>, <code>bio</code>, and <code>bio_words</code>.
            </li>
            <li>
              Write <code>format_card(profile)</code> returning the dashed
              summary string, and keep all <code>input()</code> /{" "}
              <code>print()</code> calls inside <code>main()</code>.
            </li>
          </ol>
          <SectionFigure
            src="/images/ref-casefold-unicode.png"
            alt="Interactive Python session showing micro.casefold() returning Greek small letter mu and eszett.casefold() turning sharp s into ss."
            caption="FIG 01 · Look at the last two lines: .casefold() converts German ß into 'ss'. Compare that against .lower() on 'Straße'."
          />
          <p>
            Notice how <code>name_parts = raw_name.strip().title().split()</code>{" "}
            also collapses multiple inner spaces when joined back with{" "}
            <code>&quot; &quot;.join(name_parts)</code>—fixing the double-space
            artifact from Day 1’s <code>&quot;Alice  Smith&quot;</code> output.
          </p>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-06/bio_formatter.py
Enter your full name:   aLiCe   sMiTh
What are you learning or doing: python beginner
Enter your city: pune
Write a short one-line bio: Learning Python and AI every day!

----------------------------------------
Name       : Alice Smith
First Name : Alice
Handle     : @alice_smith
Role       : Python Beginner
Location   : Pune
Bio        : Learning Python and AI every day!
Bio Words  : 6
----------------------------------------`}</div>
          <SleekDrawer title="Compare your Name & Bio Formatter" pill="SOLUTION">
            <ProjectCode file="day-06/bio_formatter.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="String normalization reference"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Built-in Docs: String Methods",
              meta: "Official specs for .strip(), .casefold(), .title(), .split(), and .join()",
              href: "https://docs.python.org/3/library/stdtypes.html#string-methods",
            },
          ]}
        />
      </section>

      <section id="converter" className="note-section">
        <h2><span className="sec-num">03</span> Unit &amp; Currency Converter</h2>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Rebuild with constants and keyword-only defaults</h3>
            <span className="meta-chip blue">REBUILD 02</span>
          </div>
          <p>
            Close Day 3 and Day 4 and write the converter from memory. Add one
            small signature upgrade: place a bare <code>*</code> before optional
            conversion rates so callers can never accidentally pass a rate by
            position.
          </p>
          <ol className="lab-req-list">
            <li>
              Define <code>KM_TO_MILES_FACTOR: float = 0.621371</code> and{" "}
              <code>DEFAULT_USD_TO_INR: float = 83.5</code> at module scope.
            </li>
            <li>
              Write <code>km_to_miles(kilometers, *, factor=...)</code>,{" "}
              <code>celsius_to_fahrenheit(celsius)</code>, and{" "}
              <code>usd_to_inr(amount, *, rate=...)</code>, each returning a
              value rounded to 2 decimal places.
            </li>
            <li>
              Raise <code>ValueError</code> inside <code>usd_to_inr</code> when{" "}
              <code>rate &lt;= 0</code>.
            </li>
            <li>
              Route choices <code>&quot;1&quot;</code>, <code>&quot;2&quot;</code>,
              and <code>&quot;3&quot;</code> inside <code>run_converter</code>,
              allow pressing Enter for the default rate, and format currency
              with <code>:.2f</code>. Catch <code>ValueError</code> cleanly in{" "}
              <code>main()</code>.
            </li>
          </ol>
          <SectionFigure
            src="/images/ref-keyword-only-signature.png"
            alt="REPL showing def f(a, *, b): accepting f(1, b=2) and raising TypeError on positional call f(1, 2)."
            caption="FIG 02 · Read the final line: placing * before b makes b keyword-only, so f(1, 2) raises TypeError instead of silently assigning."
          />
          <CodeBlock
            title="Quick check · Why the bare * catches mistakes"
            code={`usd_to_inr(25)              # 2087.5  (uses DEFAULT_USD_TO_INR)
usd_to_inr(25, rate=85.0)   # 2125.0  (explicit and unmistakable)
usd_to_inr(25, 85.0)        # TypeError: rate must be passed by name`}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-06/unit_currency_converter.py
Choose (1) km->mi, (2) C->F, (3) USD->INR: 3
Enter USD amount: 25
Exchange rate (Enter for 83.5):
$25.00 USD = INR 2087.50`}</div>
          <SleekDrawer title="Compare your Unit & Currency Converter" pill="SOLUTION">
            <ProjectCode file="day-06/unit_currency_converter.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Function parameter rules"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Default & Keyword-Only Arguments",
              meta: "Official guide to positional, keyword, and default parameter syntax",
              href: "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values",
            },
          ]}
        />
      </section>

      <section id="split-tip" className="note-section">
        <h2><span className="sec-num">04</span> Split &amp; Tip Calculator</h2>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Rebuild exact integer-cents splitting from memory</h3>
            <span className="meta-chip blue">REBUILD 03</span>
          </div>
          <p>
            No floats for money. Rebuild all five pure helpers so an{" "}
            <code>$11.50</code> total split across <code>3</code> diners proves
            every single cent adds back up to <code>1150</code>.
          </p>
          <ol className="lab-req-list">
            <li>
              <code>parse_bill(text)</code> strips whitespace and an optional{" "}
              <code>$</code>, splits with <code>partition(&quot;.&quot;)</code>,
              rejects more than 2 decimal digits or non-digits, and pads the
              fraction with <code>ljust(2, &quot;0&quot;)</code>.
            </li>
            <li>
              <code>tip_cents(bill, percent=DEFAULT_TIP)</code> validates
              nonnegative inputs and returns{" "}
              <code>(bill * percent + 50) // 100</code>.
            </li>
            <li>
              <code>money(cents)</code> unpacks <code>divmod(cents, 100)</code>{" "}
              and formats change with <code>:02d</code> so <code>305</code>{" "}
              becomes <code>&quot;$3.05&quot;</code>.
            </li>
            <li>
              <code>split_bill(total, people)</code> rejects{" "}
              <code>people &lt; 1</code> and returns{" "}
              <code>divmod(total, people)</code>. Extract receipt formatting
              into <code>format_receipt(bill, tip, people)</code> so tests can
              verify the full output text too.
            </li>
          </ol>
          <SectionFigure
            src="/images/ref-divmod-unpacking.png"
            alt="REPL showing divmod(20, 8) returning (2, 4), divmod(*t) unpacking a tuple argument, and quotient, remainder = divmod(*t)."
            caption="FIG 03 · divmod(20, 8) returns (2, 4). Unpack straight into base, extra = divmod(total, people) so you never lose the remainder."
          />
          <div className="callout warn">
            <strong>Watch for silent shell errors when testing manually</strong>
            In PowerShell, double quotes treat <code>$10</code> as a variable.
            When piping a bill into your script from PowerShell, wrap it in
            single quotes (<code>&apos;$10.00&apos;</code>) or type directly at
            the prompt.
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-06/split_tip_calculator.py
Bill: $10.00
Tip % (Enter for 15):
People: 3
Tip: $1.50
Total: $11.50
1 x $3.84
2 x $3.83`}</div>
          <SleekDrawer title="Compare your Split & Tip Calculator" pill="SOLUTION">
            <ProjectCode file="day-06/split_tip_calculator.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Exact quotient & remainder reference"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Built-in Docs: divmod(a, b)",
              meta: "Official behavior for integer and float quotient-remainder pairs",
              href: "https://docs.python.org/3/library/functions.html#divmod",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">VERIFY ALL THREE REBUILDS · 05 TO 06</div>

      <section id="self-check" className="note-section">
        <h2><span className="sec-num">05</span> Verify all 3 rebuilds</h2>
        <p>
          Once all three files run cleanly from memory, verify every helper in
          one command. <code>check_day06.py</code> executes embedded{" "}
          <code>doctest</code> examples, checks typical and blank inputs across
          all three scripts, confirms the keyword-only guard raises{" "}
          <code>TypeError</code>, and checks 1,010 bill-split combinations.
        </p>
        <CodeBlock
          title="Terminal · Run doctests and full Week 1 check suite"
          code={`python -m doctest -v projects/day-06/bio_formatter.py
python -m doctest -v projects/day-06/unit_currency_converter.py
python -m doctest -v projects/day-06/split_tip_calculator.py
python projects/day-06/check_day06.py`}
        />
        <p>
          Notice how every failure prints the exact function and assumption that
          broke. Fix one helper at a time, re-run until you see{" "}
          <code>All Day 6 checks passed.</code>, and avoid editing the test
          suite to match a bug.
        </p>
        <CodeReveal
          label="Local test suite — run python projects/day-06/check_day06.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-06/check_day06.py" />
        </CodeReveal>
        <div className="callout tip">
          <strong>What this review unlocks for Week 2</strong>
          If you can rebuild these three programs without notes, you have
          solidified terminal commands, Git, <code>.venv</code>, strings,
          numeric casting, pure functions, scope, docstrings, type hints, PEP 8,
          and basic assertions—ready for conditionals, loops, lists, and dicts.
        </div>
        <ResourceRowsList
          heading="Deepen your testing habit"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer · Unit Testing Your Code with unittest",
              meta: "Full walkthrough of test cases, edge cases, and assertRaises",
              href: "https://www.youtube.com/watch?v=6tNS--WetLI",
            },
          ]}
        />
      </section>
    </>
  );
}
