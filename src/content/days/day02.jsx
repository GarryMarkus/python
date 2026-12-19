import { assetUrl } from "@/lib/assets";
import { CodeBlock } from "@/components/CodeBlock";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day02Content() {
  return (
    <>
      <section id="types" className="note-section">
        <h2>
          <span className="sec-num">01</span>
          <svg className="ico" viewBox="0 0 24 24">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M9 9h6v6H9z" />
          </svg>
          Numeric Types (<code>int</code> vs <code>float</code>) &amp; Type
          Casting
        </h2>
        <p>
          Python separates numbers into two everyday types:{" "}
          <strong>
            <code>int</code>
          </strong>{" "}
          (integers—whole numbers without a decimal point, like <code>-5</code>,{" "}
          <code>0</code>, or <code>42</code>) and{" "}
          <strong>
            <code>float</code>
          </strong>{" "}
          (floating-point numbers with a decimal point, like <code>19.99</code>,{" "}
          <code>3.14</code>, or <code>5.0</code>).
        </p>
        <p>
          The biggest beginner trap is mixing text with numbers. Because{" "}
          <code>input()</code>{" "}
          <strong>
            always gives back a string (<code>str</code>)
          </strong>
          , typing <code>10</code> and <code>5</code> produces{" "}
          <code>&quot;10&quot; + &quot;5&quot; == &quot;105&quot;</code> instead of <code>15</code>! To do
          real math, convert the text first using <strong>type casting</strong>:{" "}
          <code>int(...)</code> for whole counts, or <code>float(...)</code> for
          prices and measurements.
        </p>

        <SectionFigure
          src="/images/python-int-vs-float.svg"
          alt="Type casting diagram from input() str to int() and float()"
          caption="FIG 01 // Cast user text into int() or float() right when reading input()."
        />

        <CodeBlock
          title="Python · Type Casting Safely"
          code={`# Without casting, + glues two strings together:
raw_a = input("First number: ")     # "10" (str)
raw_b = input("Second number: ")    # "5"  (str)
print(raw_a + raw_b)                # "105"

# Cast immediately so Python treats them as numbers:
people = int(input("People: "))     # whole count (int)
bill   = float(input("Bill ($): ")) # decimal price (float)
print(type(people), type(bill))     # <class 'int'> <class 'float'>`}
        />

        <SectionFigure
          src="/images/ref-aliasing-identity-labels.png"
          alt="Diagram showing two labels bound to the same object versus a separate object with equal value"
          caption="OBJECT IDENTITY // Two variable labels can point to the exact same object (== and is), while another object can hold equal values at a different memory address (== only)."
        />

        <div className="callout">
          <strong>UNDER THE HOOD · Numbers Are Immutable Objects</strong>
          Every number in Python is a real object in memory (not just a raw C
          value): a <code>float</code> object carries metadata like a reference
          count and type tag alongside its numeric value. Because numbers are
          immutable, running <code>x = int(x)</code> or <code>x = x + 1</code>{" "}
          creates a new numeric object and moves your variable label{" "}
          <code>x</code> to it without modifying the original value.
        </div>

        <SleekDrawer
          title={
            <>
              Quick Practice: Compare <code>==</code> vs <code>is</code> in
              Python REPL
            </>
          }
          pill="PRACTICE"
          style={{ marginBottom: "1.1rem" }}
        >
          <p>
            Open Python in your terminal and run:{" "}
            <code>a = 1000.5; b = a; c = 1000.5</code>. Check{" "}
            <code>b == c</code> vs <code>b is c</code> and <code>id(a)</code>{" "}
            vs <code>id(b)</code>.
          </p>
          <p style={{ marginBottom: 0 }}>
            <strong>Takeaway:</strong> <code>==</code> checks whether two objects
            have the same <strong>value</strong>, while <code>is</code> checks
            whether both labels point to the <strong>exact same object</strong> in
            memory.
          </p>
        </SleekDrawer>

        <div className="callout warn">
          <strong>
            WATCH OUT · <code>int(&quot;3.5&quot;)</code> raises a{" "}
            <code>ValueError</code>
          </strong>
          <code>int()</code> only parses whole-number text (like{" "}
          <code>&quot;42&quot;</code>). If the user might type a decimal like{" "}
          <code>&quot;3.5&quot;</code>, convert with <code>float(&quot;3.5&quot;)</code> first—and
          remember <code>int(3.9)</code> chops off the <code>.9</code> to give{" "}
          <code>3</code> without rounding up.
        </div>

        <ResourceRowsList
          heading="Study Resources for Types & Casting"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 0: int, float & Calculator",
              meta: "Watch the int(), calculator, and float() walkthrough in Lecture 0",
              href: "https://www.youtube.com/watch?v=nLRL_NcnK-4",
            },
            {
              badgeLabel: "Notes",
              badgeVariant: "article",
              title: "CS50P Week 0 Official Notes",
              meta: "Written examples for int(), float(), and casting input()",
              href: "https://cs50.harvard.edu/python/2022/weeks/0/",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Built-in Docs: int() & float()",
              meta: "Official rules for converting strings and numbers",
              href: "https://docs.python.org/3/library/functions.html#int",
            },
          ]}
        />
      </section>

      <section id="arithmetic" className="note-section">
        <h2>
          <span className="sec-num">02</span>
          <svg className="ico" viewBox="0 0 24 24">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Arithmetic Operators (<code>+</code>, <code>-</code>, <code>*</code>,{" "}
          <code>/</code>, <code>//</code>, <code>%</code>, <code>**</code>)
        </h2>
        <p>
          Python supports 7 core arithmetic operators. Basic <code>+</code>,{" "}
          <code>-</code>, and <code>*</code> behave like a normal calculator,
          while division and powers have a few smart rules worth knowing up
          front:
        </p>
        <ul>
          <li>
            <strong>
              <code>/</code> (True Division)
            </strong>{" "}
            always returns a <code>float</code>, even when numbers divide evenly
            (so <code>10 / 2</code> gives <code>5.0</code>, not <code>5</code>).
          </li>
          <li>
            <strong>
              <code>//</code> (Floor Division)
            </strong>{" "}
            gives only the whole-number quotient (<code>17 // 5 == 3</code>—how
            many full groups of 5 fit into 17).
          </li>
          <li>
            <strong>
              <code>%</code> (Modulo)
            </strong>{" "}
            gives the <strong>remainder</strong> left over after division (
            <code>17 % 5 == 2</code>). It is super useful for checking even/odd
            numbers (<code>n % 2 == 0</code>) or wrapping clocks/lists.
          </li>
          <li>
            <strong>
              <code>**</code> (Exponent / Power)
            </strong>{" "}
            raises a number to a power (<code>2 ** 3 == 8</code>). Note: do not
            use <code>^</code> for powers in Python—<code>^</code> means bitwise
            XOR!
          </li>
        </ul>

        <SectionFigure
          src="/images/python-division-operators.svg"
          alt="Comparison of /, //, %, and ** operators"
          caption="FIG 02 // 17 / 5 = 3.4, 17 // 5 = 3 (whole groups), and 17 % 5 = 2 (remainder)."
        />

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Op</th>
                <th>Name</th>
                <th>Example</th>
                <th>Result</th>
                <th>Everyday Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>+</code>
                </td>
                <td>Addition</td>
                <td>
                  <code>8 + 2</code>
                </td>
                <td>
                  <code>10</code>
                </td>
                <td>Totals and sums</td>
              </tr>
              <tr>
                <td>
                  <code>-</code>
                </td>
                <td>Subtraction</td>
                <td>
                  <code>8 - 2</code>
                </td>
                <td>
                  <code>6</code>
                </td>
                <td>Differences</td>
              </tr>
              <tr>
                <td>
                  <code>*</code>
                </td>
                <td>Multiplication</td>
                <td>
                  <code>8 * 2</code>
                </td>
                <td>
                  <code>16</code>
                </td>
                <td>
                  Scaling (also repeats strings like <code>&quot;-&quot; * 10</code>)
                </td>
              </tr>
              <tr>
                <td>
                  <code>/</code>
                </td>
                <td>True Division</td>
                <td>
                  <code>10 / 2</code>
                </td>
                <td>
                  <code>5.0</code>
                </td>
                <td>
                  Exact decimal division (always <code>float</code>)
                </td>
              </tr>
              <tr>
                <td>
                  <code>//</code>
                </td>
                <td>Floor Division</td>
                <td>
                  <code>17 // 5</code>
                </td>
                <td>
                  <code>3</code>
                </td>
                <td>Whole items per person / group</td>
              </tr>
              <tr>
                <td>
                  <code>%</code>
                </td>
                <td>Modulo</td>
                <td>
                  <code>17 % 5</code>
                </td>
                <td>
                  <code>2</code>
                </td>
                <td>Leftover items / even-odd checks</td>
              </tr>
              <tr>
                <td>
                  <code>**</code>
                </td>
                <td>Power</td>
                <td>
                  <code>2 ** 3</code>
                </td>
                <td>
                  <code>8</code>
                </td>
                <td>Squares, cubes, compound growth</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout">
          <strong>UNDER THE HOOD · Special Methods Behind Operators</strong>
          Python maps every math symbol to an internal dunder method on numbers
          (and any custom class you build later): <code>+</code> calls{" "}
          <code>__add__</code>, <code>/</code> calls <code>__truediv__</code>,{" "}
          <code>//</code> calls <code>__floordiv__</code>, <code>%</code> calls{" "}
          <code>__mod__</code>, and <code>**</code> calls <code>__pow__</code>.
          Python also follows standard PEMDAS order (<code>(...)</code> -&gt;{" "}
          <code>**</code> -&gt; <code>* / // %</code> -&gt; <code>+ -</code>),
          so use parentheses whenever you want math order to be unmistakable.
        </div>

        <ResourceRowsList
          heading="Study & Practice for Arithmetic"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer: Integers & Floats (Deep Dive)",
              meta: "Step-by-step guide to +, -, *, /, //, %, **, PEMDAS, and +=",
              href: "https://www.youtube.com/watch?v=khKv-8q7YmY",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Intro: Using Python as a Calculator",
              meta: "Official tutorial Section 3.1.1 on numeric operators",
              href: "https://docs.python.org/3/tutorial/introduction.html",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "CS50P Problem Set 0: Einstein (E = mc^2)",
              meta: "Practice int() and ** exponentiation on a classic physics formula",
              href: "https://cs50.harvard.edu/python/2022/psets/0/",
            },
          ]}
        />
      </section>

      <section id="rounding" className="note-section">
        <h2>
          <span className="sec-num">03</span>
          <svg className="ico" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M9 12h6" />
          </svg>
          <code>round()</code> vs Money Formatting (<code>:.2f</code>)
        </h2>
        <p>
          Dividing numbers often produces long trailing decimals like{" "}
          <code>100 / 3 = 33.333333333333336</code>. Python gives you two clean
          tools depending on whether you want to <strong>calculate</strong> a
          rounded number or <strong>display</strong> a formatted price:
        </p>
        <ul>
          <li>
            <strong>
              <code>round(number, ndigits)</code>
            </strong>{" "}
            rounds the actual numeric value. Leave out <code>ndigits</code> to
            round to the nearest integer (<code>round(3.7) == 4</code>), or pass{" "}
            <code>2</code> for two decimal places (
            <code>round(3.678, 2) == 3.68</code>).
          </li>
          <li>
            <strong>
              <code>f&quot;{"{value:.2f}"}&quot;</code>
            </strong>{" "}
            keeps a fixed number of digits when printing text. Why does this
            matter? <code>round(12.50, 2)</code> still prints as{" "}
            <code>12.5</code>, whereas <code>f&quot;${"{12.50:.2f}"}&quot;</code> always
            prints <code>$12.50</code>!
          </li>
        </ul>

        <SectionFigure
          src="/images/ref-float-range-precision-bits.png"
          alt="Floating-point bit layout showing sign, range, and precision bits across FP32, FP16, BF16, and TF32"
          caption="FIG 03 // Floats store numbers using fixed sign, range, and precision bits—explaining tiny decimal rounding limits and why round() or :.2f locks clean display digits."
        />

        <CodeBlock
          title="Python · round() & :.2f Precision"
          code={`each = 100 / 3               # 33.333333333333336
print(round(each))           # 33
print(round(each, 2))        # 33.33

# For receipts & currency, :.2f keeps trailing zeros:
price = 12.5
print(f"Pay: \${price:.2f}")  # Pay: $12.50

# Halfway ties (.5) use round-to-even:
print(round(2.5), round(3.5))  # 2 4`}
        />

        <div className="callout">
          <strong>
            NOTE · Why <code>round(2.5)</code> Is <code>2</code> (Round-to-Even)
          </strong>
          When a number sits exactly halfway (<code>.5</code>), Python rounds to
          the nearest <strong>even</strong> number (banker&apos;s rounding)—so{" "}
          <code>round(2.5)</code> is <code>2</code> and <code>round(3.5)</code>{" "}
          is <code>4</code>. Under the hood, <code>round()</code> calls the
          object&apos;s <code>__round__</code> method.
        </div>

        <ResourceRowsList
          heading="Study & Practice for Rounding & Formatting"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Built-in Docs: round(number, ndigits)",
              meta: "Official details on round-to-even ties and binary float behavior",
              href: "https://docs.python.org/3/library/functions.html#round",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Tutorial: f-string Format Specifiers",
              meta: "How :.2f, :.3f, and column widths format numeric output",
              href: "https://docs.python.org/3/tutorial/inputoutput.html#formatted-string-literals",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "CS50P Problem Set 0: Tip Calculator",
              meta: "Convert $ and % strings into floats and print a formatted tip",
              href: "https://cs50.harvard.edu/python/2022/psets/0/",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">BUILD &amp; CHECK · 04 TO 05</div>

      <section id="projects" className="note-section">
        <h2>
          <span className="sec-num">04</span>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="m8 10 3 3-3 3m5 0h3" />
          </svg>
          Build 2 Scripts From Scratch
        </h2>
        <p>
          Build both calculators from scratch and test them with numbers,
          decimals, and edge cases like dividing by zero. Only reveal the
          reference solution after you try coding it yourself.
        </p>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Interactive Calculator</h3>
            <span className="meta-chip">calculator.py</span>
          </div>
          <p>
            Create a command-line calculator that handles all 7 Python
            arithmetic operators safely.
          </p>
          <ul>
            <li>
              <strong>Ask 3 inputs:</strong> first number (convert with{" "}
              <code>float()</code>), operator symbol (<code>+</code>,{" "}
              <code>-</code>, <code>*</code>, <code>/</code>, <code>//</code>,{" "}
              <code>%</code>, <code>**</code>, cleaned with{" "}
              <code>.strip()</code>), and second number (<code>float()</code>).
            </li>
            <li>
              <strong>Guard edge cases:</strong> if the operator is{" "}
              <code>/</code>, <code>//</code>, or <code>%</code> and the second
              number is <code>0</code>, print a clear error instead of crashing
              with <code>ZeroDivisionError</code>. Also handle unknown operators
              cleanly.
            </li>
            <li>
              <strong>Format output:</strong> round numeric results to 4 decimal
              places using <code>round(result, 4)</code>.
            </li>
          </ul>
          <CodeBlock
            title="Example Run · Expected Output"
            code={`Enter first number: 17
Choose operator (+, -, *, /, //, %, **): //
Enter second number: 5

------------------------------------
17.0 // 5.0 = 3.0
------------------------------------`}
          />
          <SleekDrawer
            title="Reveal Reference Solution (Try Coding First!)"
            pill="SOLUTION"
          >
            <CodeBlock
              title="projects/day-02/calculator.py"
              style={{ margin: 0 }}
              code={`print("=== Interactive Calculator ===")

num1 = float(input("Enter first number: "))
op = input("Choose operator (+, -, *, /, //, %, **): ").strip()
num2 = float(input("Enter second number: "))

if op == "+":
    result = num1 + num2
elif op == "-":
    result = num1 - num2
elif op == "*":
    result = num1 * num2
elif op == "/":
    result = "Error: cannot divide by 0" if num2 == 0 else num1 / num2
elif op == "//":
    result = "Error: cannot divide by 0" if num2 == 0 else num1 // num2
elif op == "%":
    result = "Error: cannot modulo by 0" if num2 == 0 else num1 % num2
elif op == "**":
    result = num1 ** num2
else:
    result = f"Unknown operator: {op}"

print("\\n" + "-" * 36)
if isinstance(result, str):
    print(result)
else:
    print(f"{num1} {op} {num2} = {round(result, 4)}")
print("-" * 36)`}
            />
          </SleekDrawer>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: Split &amp; Tip Calculator</h3>
            <span className="meta-chip">split_tip_calculator.py</span>
          </div>
          <p>
            Build a bill splitter that calculates the tip, total bill, and each
            person&apos;s share formatted like real currency.
          </p>
          <ul>
            <li>
              <strong>Ask 3 inputs:</strong> total bill (strip any{" "}
              <code>$</code> sign and cast to <code>float()</code>), tip
              percentage (strip any <code>%</code> sign and cast to{" "}
              <code>float()</code>), and number of people (cast to{" "}
              <code>int()</code>).
            </li>
            <li>
              <strong>Validate:</strong> make sure <code>people</code> is at
              least <code>1</code> before dividing.
            </li>
            <li>
              <strong>Compute &amp; format:</strong> calculate{" "}
              <code>tip_amount = bill * (tip_percent / 100)</code>,{" "}
              <code>total_bill = bill + tip_amount</code>, and{" "}
              <code>per_person = round(total_bill / people, 2)</code>. Print all
              dollar amounts with <code>:.2f</code>.
            </li>
          </ul>
          <CodeBlock
            title="Example Run · Expected Output"
            code={`Total bill amount ($): $84.50
Tip percentage (e.g. 15): 15%
How many people are splitting? 3

======================================
Subtotal      : $84.50
Tip (15%)     : $12.67
Total Bill    : $97.17
Each Person   : $32.39 (split by 3)
======================================`}
          />
          <SleekDrawer
            title="Reveal Reference Solution (Try Coding First!)"
            pill="SOLUTION"
          >
            <CodeBlock
              title="projects/day-02/split_tip_calculator.py"
              style={{ margin: 0 }}
              code={`print("=== Split & Tip Calculator ===")

bill = float(input("Total bill amount ($): ").strip().replace("$", ""))
tip_percent = float(input("Tip percentage (e.g. 15): ").strip().replace("%", ""))
people = int(input("How many people are splitting? "))

if people <= 0:
    print("Number of people must be at least 1.")
else:
    tip_amount = bill * (tip_percent / 100)
    total_bill = bill + tip_amount
    per_person = round(total_bill / people, 2)

    print("\\n" + "=" * 38)
    print(f"Subtotal      : \${bill:.2f}")
    print(f"Tip ({tip_percent:g}%)     : \${tip_amount:.2f}")
    print(f"Total Bill    : \${total_bill:.2f}")
    print(f"Each Person   : \${per_person:.2f} (split by {people})")
    print("=" * 38)`}
            />
          </SleekDrawer>
        </article>
      </section>
    </>
  );
}
