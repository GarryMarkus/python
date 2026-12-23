import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day08Content() {
  return (
    <>
      <section id="while-basics" className="note-section">
        <h2><span className="sec-num">01</span> <code>while</code> Loops, Counters &amp; Infinite-Loop Guards</h2>
        <p>
          A <strong>while loop</strong> repeats its indented block as long as
          its condition stays true, and an <strong>infinite-loop guard</strong>{" "}
          is the rule or counter update inside the loop that guarantees it
          eventually stops instead of running forever. Use a <code>while</code>{" "}
          loop when you do not know ahead of time how many tries a task
          needs—like prompting a user until they enter a valid number or guess a
          secret value.
        </p>
        <p>
          Every safe <code>while</code> loop needs three parts: an{" "}
          <strong>initial state</strong> before the loop, a{" "}
          <strong>guard condition</strong> in the header, and an{" "}
          <strong>update</strong> inside the body so the condition eventually
          becomes <code>False</code>. Miss the update and you get an infinite
          loop (press <code>Ctrl+C</code> in the terminal to stop one).
        </p>
        <SectionFigure
          src="/images/ref-while-binary-search.png"
          alt="Binary search while loop updating upper_bound or lower_bound until lower_bound <= upper_bound becomes False."
          caption="FIG 01 · Look at the two updates inside the loop: every iteration shrinks upper_bound or raises lower_bound, guaranteeing the guard eventually fails."
        />
        <CodeBlock
          title="Python · Three Parts of a Safe Counter Loop"
          code={`attempts = 0          # 1. Initialize counter
max_attempts = 3

while attempts < max_attempts:   # 2. Loop guard
    attempts += 1                # 3. Progress update
    print(f"Attempt {attempts} of {max_attempts}")

print("Done!")`}
        />
        <div className="callout warn">
          <strong>Watch out for off-by-one bugs</strong>
          Starting at <code>0</code> with <code>attempts &lt; 3</code> runs
          exactly <strong>3</strong> times (<code>1, 2, 3</code>). Changing{" "}
          <code>&lt;</code> to <code>&lt;=</code> runs <strong>4</strong> times—always
          trace the first and last iteration by hand.
        </div>
        <ResourceRowsList
          heading="Short visual video on while loops"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Visually Explained: Python While Loops",
              meta: "Clear animated guide to while loops, counters, and stopping safely (10 min)",
              href: "https://www.youtube.com/watch?v=x6L-QdezfaY",
            },
          ]}
        />
      </section>

      <section id="break-continue" className="note-section">
        <h2><span className="sec-num">02</span> <code>break</code>, <code>continue</code> &amp; <code>while/else</code></h2>
        <p>
          Two keywords give you fine-grained control inside a loop without
          tangled flag variables:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Keyword / Pattern</th><th>What it does</th><th>Everyday use</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><code>continue</code></td>
                <td>Skips the rest of the current iteration and re-checks the guard</td>
                <td>Ignore bad input without incrementing an attempt counter</td>
              </tr>
              <tr>
                <td><code>break</code></td>
                <td>Exits the innermost loop immediately</td>
                <td>Stop early on an exact guess or quit command</td>
              </tr>
              <tr>
                <td><code>while True:</code> + <code>break</code></td>
                <td>Loops until an internal condition succeeds</td>
                <td>Input validation and replay prompts</td>
              </tr>
              <tr>
                <td><code>while ... else:</code></td>
                <td>Runs <code>else:</code> only if the guard turned <code>False</code> (no <code>break</code>)</td>
                <td>Handle “out of attempts” without an extra <code>won = False</code> flag</td>
              </tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/python-while-loop-flow.svg"
          alt="Flowchart of a while loop showing attempts = 0, guard attempts < 7, continue looping straight back to the guard, and break exiting to After Loop."
          caption="FIG 02 · Trace both exits: continue jumps back to attempts < 7 without adding 1; break exits straight to After Loop."
        />
        <CodeBlock
          title="Python · while True Input Validation & while/else"
          code={`# Pattern A: Keep asking until input is valid
while True:
    raw = input("Enter a positive integer: ").strip()
    if raw.isdecimal() and int(raw) > 0:
        number = int(raw)
        break
    print("Please enter a whole number >= 1.")

# Pattern B: while/else runs only when the loop exhausts its counter
tries = 0
while tries < 3:
    tries += 1
    if tries == 99:  # never matches here
        break
else:
    print("Loop finished all 3 tries without breaking.")`}
        />
        <ResourceRowsList
          heading="Official control flow documentation"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: break, continue & Loop else",
              meta: "Official behavior for loop control statements and else clauses",
              href: "https://docs.python.org/3/tutorial/controlflow.html",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">BUILD THE GUESSING GAME CLI · 03 TO 04</div>

      <section id="project" className="note-section">
        <h2><span className="sec-num">03</span> Modular Number Guessing Game CLI</h2>
        <p>
          <strong>Modular</strong> simply means splitting a program into small,
          focused functions instead of cramming everything into one long block,
          and <strong>CLI</strong> stands for command-line interface—a program
          you run and interact with inside your terminal. For a secret integer
          between <code>1</code> and <code>100</code>, guessing the middle
          number cuts the remaining choices in half each turn:{" "}
          <code>100 → 50 → 25 → 13 → 7 → 4 → 2 → 1</code>. That is why{" "}
          <code>MAX_ATTEMPTS = 7</code> makes every round mathematically
          winnable.
        </p>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab: Build the Guessing Game from scratch</h3>
            <span className="meta-chip blue">guessing_game.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              Define module constants <code>MIN_NUMBER = 1</code>,{" "}
              <code>MAX_NUMBER = 100</code>, and <code>MAX_ATTEMPTS = 7</code>.
            </li>
            <li>
              Write <code>parse_guess(raw_text, low=1, high=100) -&gt; int</code>{" "}
              raising <code>ValueError</code> for non-integers or out-of-range
              values.
            </li>
            <li>
              Write pure helpers <code>evaluate_guess(guess, secret)</code>{" "}
              (returning <code>&quot;low&quot;</code>,{" "}
              <code>&quot;high&quot;</code>, or{" "}
              <code>&quot;correct&quot;</code>) and{" "}
              <code>format_hint(result, attempts_left)</code>.
            </li>
            <li>
              Write <code>play_round(secret, *, max_attempts=7, read_input=input, write_output=print) -&gt; bool</code>:
              use <code>continue</code> when parsing fails (do not increment{" "}
              <code>attempts</code>), return <code>True</code> immediately on an
              exact match, and return <code>False</code> when attempts run out.
            </li>
            <li>
              In <code>main()</code>, pick a secret with{" "}
              <code>random.randint(MIN_NUMBER, MAX_NUMBER)</code> inside a{" "}
              <code>while True:</code> replay loop guarded by <code>break</code>.
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-08/guessing_game.py
=== Number Guessing Game (Day 8) ===
Guess 1/7 (1-100): nope
Skipped: invalid literal for int() with base 10: 'nope'
Guess 1/7 (1-100): 50
Too low! 6 attempts left.
Guess 2/7 (1-100): 75
Too high! 5 attempts left.
Guess 3/7 (1-100): 63
You got 63 in 3 tries!
Play again? (y/n): n
Thanks for playing!`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-08/guessing_game.py" />
          </SleekDrawer>
        </article>

        <p>
          Passing <code>read_input</code> and <code>write_output</code> makes{" "}
          <code>play_round</code> completely testable without typing into a
          terminal. Run <code>python projects/day-08/check_day08.py</code> to
          prove invalid guesses do not consume an attempt and both winning and
          losing exits work.
        </p>

        <CodeReveal
          label="Local test suite — run python projects/day-08/check_day08.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-08/check_day08.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Stretch upgrade</strong>
          Track the player’s best (lowest) winning attempt count across rounds
          inside <code>main()</code>, and print a new-record banner whenever a
          player beats it.
        </div>

        <ResourceRowsList
          heading="Concise written notes on loops"
          items={[
            {
              badgeLabel: "Notes",
              badgeVariant: "article",
              title: "CS50P Week 2 Notes: Loops",
              meta: "Quick recap of while loops, counters, break, and continue patterns",
              href: "https://cs50.harvard.edu/python/2022/weeks/2/",
            },
          ]}
        />
      </section>
    </>
  );
}
