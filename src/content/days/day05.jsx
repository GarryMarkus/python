import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day05Content() {
  return (
    <>
      <section id="plan" className="note-section">
        <h2><span className="sec-num">01</span> Plan the functions</h2>
        <p>
          Can you change a greeting without opening the terminal? Can you prove
          that three friends paid exactly what they owed? Both tasks get easier
          when a function takes values and returns a result you can inspect.
        </p>
        <p>
          Start in the repository root with Python 3.9 or newer. Write your
          versions in a separate practice folder or compare the supplied scripts
          in <code>projects/day-05/</code>. Both use only built-in Python features.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Function</th><th>Input</th><th>Result</th></tr>
            </thead>
            <tbody>
              <tr><td><code>first_name</code></td><td>Raw text</td><td>One name or a fallback</td></tr>
              <tr><td><code>greet</code></td><td>Name, time, goal</td><td>A complete message</td></tr>
              <tr><td><code>tip_cents</code></td><td>Bill in cents and whole percent</td><td>Tip in cents</td></tr>
              <tr><td><code>split_bill</code></td><td>Total cents and people</td><td>Base share and extra cents</td></tr>
              <tr><td><code>main</code></td><td>Keyboard input</td><td>Prints the result and returns <code>None</code></td></tr>
            </tbody>
          </table>
        </div>
        <h3>Trace one value across a function call</h3>
        <CodeBlock
          title="Try this before writing the prompts"
          code={`def first_name(raw_name: str) -> str:
    """Return the first word in title case or a friendly fallback."""
    words = raw_name.split()
    return words[0].title() if words else "Friend"


def main() -> None:
    name = "  aDA   Lovelace "
    print(first_name(name))


if __name__ == "__main__":
    main()`}
        />
        <p>
          The caller knows the value as <code>name</code>. Inside the helper,
          the same string has the local name <code>raw_name</code>.
          The list <code>words</code> belongs to that call. Trying to print
          it inside <code>main()</code> would raise <code>NameError</code>.
          Return the value the caller needs instead.
        </p>
        <div className="callout tip">
          <strong>Make the file safe to import</strong>
          The guard at the bottom runs <code>main()</code> when you launch the
          file directly. Importing the functions for tests skips the prompts.
        </div>
        <ResourceRowsList
          heading="Review the foundations"
          items={[
            {
              badgeLabel: "Video", badgeVariant: "video",
              title: "CS50P · Functions, Variables",
              meta: "Full lecture on input, string methods, scope and return values",
              href: "https://www.youtube.com/watch?v=JP7ITIXGpHk",
            },
            {
              badgeLabel: "Notes", badgeVariant: "article",
              title: "CS50P Week 0 · Lecture notes",
              meta: "Follow the progression from a greeting to a reusable function",
              href: "https://cs50.harvard.edu/python/2022/notes/0/",
            },
            {
              badgeLabel: "Docs", badgeVariant: "article",
              title: "Python · Defining functions",
              meta: "Check parameter binding, local names and default arguments",
              href: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">BUILD BOTH PROGRAMS · 02 TO 03</div>

      <section id="greeter" className="note-section">
        <h2><span className="sec-num">02</span> Smart Greeter CLI</h2>
        <article className="lab-card">
          <div className="lab-card-head">
            <h3>Greet a learner by first name</h3>
            <span className="meta-chip blue">LAB 01</span>
          </div>
          <p>
            Your greeter should handle extra spaces, an empty answer and a time
            it does not recognize. Predict the result of each case before coding.
          </p>
          <ol className="lab-req-list">
            <li>
              Start with <code>first_name</code> above. A blank string splits
              into an empty list, so check it before reading the first word.
              Give the fallback a module constant named <code>DEFAULT_NAME</code>.
            </li>
            <li>
              Write <code>greet</code> with a required name and two optional
              strings. Use <code>period.strip().lower()</code> to recognize
              morning, afternoon or evening. Use “Hello” for any other answer.
            </li>
            <li>
              Append a second line only when the trimmed goal has text.
              Return the entire message. Put the three prompts and the single
              print call inside <code>main()</code>.
            </li>
          </ol>
          <CodeBlock
            title="Start with the signature"
            code={`def greet(name: str, period: str = "", goal: str = "") -> str:
    """Return a greeting with an optional second line for today's goal."""
    # Build the opening, call first_name, then add the goal.
    raise NotImplementedError`}
          />
          <p>
            Replace the last two lines with your implementation. The defaults
            let you call <code>greet("Ada")</code> with no time or goal.
          </p>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-05/smart_greeter.py
Name:   aDA   Lovelace
Time (morning, afternoon, evening): MORNING
Goal (optional): Test a function
Good morning, Ada!
Today's goal: Test a function`}</div>
          <SleekDrawer title="Compare your smart greeter" pill="SOLUTION">
            <ProjectCode file="day-05/smart_greeter.py" />
          </SleekDrawer>
        </article>
        <p>
          <strong>Try a change.</strong> Add “night” as a fourth recognized
          period. Check that a blank name still produces “Friend” and that an
          empty goal leaves no trailing newline.
        </p>
      </section>

      <section id="calculator" className="note-section">
        <h2><span className="sec-num">03</span> Interactive Split &amp; Tip Calculator</h2>
        <p>
          The Day 2 calculator displays a rounded share. Try collecting $3.83
          from each of three friends for an $11.50 bill. You’ll be one cent
          short. This version shows how many people pay one extra cent.
        </p>
        <SectionFigure
          src="/images/python-split-cents.svg"
          alt="A 1,000-cent bill plus 150 cents of tip splits into payments of 384, 383 and 383 cents."
          caption="FIG 01 // The quotient is the base share. The remainder counts diners who pay one more cent."
        />
        <article className="lab-card">
          <div className="lab-card-head">
            <h3>Keep the total exact</h3>
            <span className="meta-chip blue">LAB 02</span>
          </div>
          <ol className="lab-req-list">
            <li>
              <code>parse_bill</code> accepts dollars with an optional dollar
              sign and up to two decimal places. Remove the prefix and
              use <code>partition(".")</code> to separate the parts. In
              {" "}<code>"$8.5"</code>, the fractional digit means 50 cents.
              Pad on the right with <code>ljust(2, "0")</code>.
            </li>
            <li>
              Ask for a whole tip percentage. Accept <code>15</code> or
              {" "}<code>15%</code>. Pressing Enter selects 15%, while
              entering <code>0</code> keeps the tip at zero.
            </li>
            <li>
              Compute the tip once. For a nonnegative bill in cents,
              {" "}<code>(bill * percent + 50) // 100</code> rounds a half cent
              up. For example, 15% of 10 cents is 1.5 cents, so the tip is 2 cents.
            </li>
            <li>
              Add the tip to the bill. Require a positive whole number of
              diners before calling <code>divmod(total, people)</code>.
              The first result is the whole share and the second is the
              number of cents left over.
            </li>
          </ol>
          <CodeBlock
            title="Check the arithmetic before adding prompts"
            code={`total = 1000 + 150
people = 3
base, extra = divmod(total, people)
print(base, extra)  # 383 1
assert base * people + extra == total`}
          />
          <p>
            Format cents only when printing. For 305 cents,
            {" "}<code>divmod(305, 100)</code> gives 3 dollars and 5 cents.
            The format <code>02d</code> pads that 5 to two digits, giving $3.05.
          </p>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-05/split_tip_calculator.py
Bill: $10.00
Tip % (Enter for 15):
People: 3
Tip: $1.50
Total: $11.50
1 x $3.84
2 x $3.83`}</div>
          <div className="callout warn">
            <strong>Check the input before dividing</strong>
            A type hint cannot stop someone from typing “two”.
            Converting that text with <code>int()</code> raises
            {" "}<code>ValueError</code>. Raise the same error for zero diners,
            then catch it in <code>main()</code> to print a message and end
            the run cleanly.
          </div>
          <SleekDrawer title="Compare your split and tip calculator" pill="SOLUTION">
            <ProjectCode file="day-05/split_tip_calculator.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Practice parsing and validation"
          items={[
            {
              badgeLabel: "Practice", badgeVariant: "practice",
              title: "CS50P · Tip Calculator",
              meta: "Practice converting dollar and percent strings before adding the split",
              href: "https://cs50.harvard.edu/python/psets/0/tip/",
            },
            {
              badgeLabel: "Video", badgeVariant: "video",
              title: "CS50P · Exceptions",
              meta: "Full lecture on ValueError, try, except and raising errors",
              href: "https://www.youtube.com/watch?v=LW7g1169v7w",
            },
            {
              badgeLabel: "Docs", badgeVariant: "article",
              title: "Python · divmod",
              meta: "Compare the quotient and remainder with // and %",
              href: "https://docs.python.org/3/library/functions.html#divmod",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">REVIEW YOUR WORK · 04 TO 05</div>

      <section id="review" className="note-section">
        <h2><span className="sec-num">04</span> Test and review</h2>
        <p>
          A useful test changes one thing at a time. Day 4’s show_count helper
          receives a large count, one and zero. Each call exercises a different
          wording rule. Use that pattern for the greeter and the split.
        </p>
        <SectionFigure
          src="/images/ref-function-cases.png"
          alt="Three calls to show_count produce 99 birds, 1 bird and no birds."
          caption="FIG 02 // Cover the output lines. Which count uses the singular? Which one replaces the number with the word no?"
        />
        <SectionFigure
          src="/images/ref-count-zero-test.png"
          alt="test_show_count_zero saves show_count(0, 'part') as got and asserts that it equals 'no parts'."
          caption="FIG 03 // Turn the zero case into a test. Changing bird to part checks whether the function uses the supplied noun."
        />
        <p>
          Apply that pattern to the receipt. Start with{" "}
          <code>assert split_bill(1150, 3) == (383, 1)</code>. Change only
          the diner count to 1 and expect <code>(1150, 0)</code>. With zero
          diners, check for <code>ValueError</code>. Zero is a valid number
          of birds, but a bill needs someone to pay it.
        </p>
        <p>
          Run <code>python projects/day-05/check_day05.py</code> from the
          repository root. To test your own copies, put the check file beside
          both programs and run it from that folder. An assertion stops at the first
          unexpected result. The loops check small totals across ten group sizes,
          then confirm that bad inputs raise errors. If a check fails, read the
          failing line, fix one function and run again.
        </p>
        <ProjectCode file="day-05/check_day05.py" />
        <h3>Review both files before committing</h3>
        <ul>
          <li><strong>Scope.</strong> Keep answers local. Use uppercase names for shared defaults such as <code>DEFAULT_TIP</code>.</li>
          <li><strong>Docstrings.</strong> Put a short instruction like <code>{'"""Return the tip in cents."""'}</code> first inside the function. Describe both parts of a pair.</li>
          <li><strong>Type hints.</strong> Read <code>tuple[int, int]</code> as a pair of integers. Use <code>-&gt; None</code> for a function that only handles prompts and printing.</li>
          <li><strong>PEP 8.</strong> Use four spaces per level, two blank lines between top-level functions and names like <code>split_bill</code>. Write typed defaults as <code>percent: int = 15</code>.</li>
        </ul>
        <p>
          <strong>Stretch task.</strong> Give the calculator a bill of $0.02,
          zero tip and three diners. Predict the two output lines. Then explain
          why the smaller share can be zero even when the bill is positive.
        </p>
        <ResourceRowsList
          heading="Check your work against the guides"
          items={[
            {
              badgeLabel: "Video", badgeVariant: "video",
              title: "CS50P · Unit Tests",
              meta: "Full lecture on assertions, test cases and separating side effects",
              href: "https://www.youtube.com/watch?v=tIrcxwLqzjQ",
            },
            {
              badgeLabel: "Docs", badgeVariant: "article",
              title: "Python · Type hints",
              meta: "Review annotations and runtime behavior",
              href: "https://docs.python.org/3/library/typing.html",
            },
            {
              badgeLabel: "Docs", badgeVariant: "article",
              title: "PEP 257 · Docstring conventions",
              meta: "Check the opening line of each helper",
              href: "https://peps.python.org/pep-0257/",
            },
            {
              badgeLabel: "Docs", badgeVariant: "article",
              title: "PEP 8 · Style guide",
              meta: "Review names, spacing and line length",
              href: "https://peps.python.org/pep-0008/",
            },
          ]}
        />
      </section>
    </>
  );
}
