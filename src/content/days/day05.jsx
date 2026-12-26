import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day05Content() {
  return (
    <>
      <section id="while-loops" className="note-section">
        <h2><span className="sec-num">01</span> <code>while</code> Loops, <code>break</code> &amp; <code>continue</code></h2>
        <p>
          A <strong>while loop</strong> repeats its block as long as a condition
          stays true, which is perfect when you do not know how many tries a task needs.
          Always include an <strong>infinite-loop guard</strong> (a counter or
          exit check) so the loop stops cleanly. Use <code>continue</code> to
          skip the rest of the current turn and <code>break</code> to exit the
          loop immediately.
        </p>
        <SectionFigure
          src="/images/ref-py4e-while-break.png"
          alt="Python while True loop jumping out of the loop to print('Done!') when break runs."
          caption="FIG 01 · break ends the current loop immediately and jumps straight to the first line after the loop."
        />
        <SectionFigure
          src="/images/ref-py4e-while-continue.png"
          alt="Python while True loop jumping back to the top when continue runs on a line starting with #."
          caption="FIG 02 · continue skips the rest of the current turn and jumps right back to the top of the loop."
        />
        <p>
          In the second example above, the loop keeps asking for input until the
          user types a special stop word (<code>&quot;done&quot;</code>).
          Programmers often call this stop word a <strong>sentinel</strong>.
          Lines starting with <code>&quot;#&quot;</code> trigger{" "}
          <code>continue</code>, which skips <code>print(line)</code> and goes
          back to ask for the next line. Watch out for one subtle bug: calling{" "}
          <code>line[0]</code> on an empty string raises <code>IndexError</code>,
          so in real scripts write <code>line.startswith(&quot;#&quot;)</code>{" "}
          instead.
        </p>
        <ResourceRowsList
          heading="Watch loops & lists explained"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 2: Loops",
              meta: "Full walkthrough of while, for, break, continue, and lists",
              href: "https://youtu.be/-7xg8pGcP6w",
            },
          ]}
        />
      </section>

      <section id="for-slicing" className="note-section">
        <h2><span className="sec-num">02</span> <code>for</code> Loops, <code>range()</code> &amp; Slicing</h2>
        <p>
          <strong>Iteration</strong> means stepping through a sequence one item
          at a time with a <code>for</code> loop. Both <code>range()</code> and{" "}
          <strong>slicing</strong> (<code>[start:stop:step]</code>) follow the{" "}
          <strong>half-open</strong> rule: <code>start</code> is included and{" "}
          <code>stop</code> is excluded. Leaving <code>start</code> and{" "}
          <code>stop</code> blank with a step of <code>-1</code> reverses a
          string or list cleanly.
        </p>
        <SectionFigure
          src="/images/ref-py4e-slice-monty.png"
          alt="Monty Python indexed 0 through 11 demonstrating s[0:4] gives Mont, s[6:7] gives P, and s[6:20] stops cleanly at Python."
          caption="FIG 03 · s[0:4] stops before index 4 ('Mont'), and giving an end index past the string safely stops at the end."
        />
        <CodeBlock
          title="Python · Negative Indexing & URL Slicing Practice"
          code={`url = "https://example.com"

print(url[::-1])    # moc.elpmaxe//:sptth  (reversed)
print(url[-4:])     # .com                 (top-level domain)
print(url[8:])      # example.com          (drop https://)
print(url[8:-4])    # example              (middle domain name)`}
        />
      </section>

      <section id="lists" className="note-section">
        <h2><span className="sec-num">03</span> Lists, Methods &amp; Comprehensions</h2>
        <p>
          A Python <strong>list</strong> is an ordered,{" "}
          <strong>mutable</strong> collection, meaning you can change it after creating
          it. Methods that modify a list <strong>in place</strong> (like{" "}
          <code>.append()</code> and <code>.sort()</code>) return{" "}
          <code>None</code>, whereas <code>sorted()</code> and{" "}
          <strong>list comprehensions</strong> (<code>[expr for x in items if cond]</code>)
          build and return a brand-new list.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operation</th><th>What it does</th><th>Returns</th></tr>
            </thead>
            <tbody>
              <tr><td><code>items.append(x)</code></td><td>Adds <code>x</code> to the end of the list</td><td><code>None</code> (in place)</td></tr>
              <tr><td><code>items.pop(i)</code></td><td>Removes item at index <code>i</code> (default last)</td><td>Removed item</td></tr>
              <tr><td><code>items.sort(key=str.lower)</code></td><td>Sorts ignoring letter case</td><td><code>None</code> (in place)</td></tr>
              <tr><td><code>enumerate(items, start=1)</code></td><td>Pairs each item with a 1-based counter</td><td><code>(num, item)</code> pairs</td></tr>
              <tr><td><code>[x for x in items if cond]</code></td><td>Builds a filtered or transformed list</td><td>New <code>list</code></td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-listcomp-codes.png"
          alt="List comprehension turning a string of symbols into a list of code points."
          caption="FIG 04 · Use a list comprehension whenever your sole goal is creating a new list cleanly in one line."
        />
        <CodeBlock
          title="Python · Loop vs List Comprehension (Side by Side)"
          code={`nums = [1, 2, 3, 4, 5, 6]

# Classic loop building a filtered list
evens_loop = []
for n in nums:
    if n % 2 == 0:
        evens_loop.append(n * n)

# Equivalent one-line list comprehension
evens_comp = [n * n for n in nums if n % 2 == 0]
print(evens_loop == evens_comp, evens_comp)  # True [4, 16, 36]`}
        />
        <div className="callout tip">
          <strong>Watch out: assigning a list does not copy it</strong>
          Writing <code>backup = items</code> does <strong>not</strong> make a
          separate copy. Both variable names point to the exact same list, so
          changing <code>backup</code> also changes <code>items</code>. Call{" "}
          <code>items.copy()</code> or slice <code>items[:]</code> whenever you
          need your own independent copy.
        </div>
      </section>

      <section id="projects" className="note-section">
        <h2><span className="sec-num">04</span> Number Guessing Game &amp; Watchlist Manager</h2>

        <ProblemBrief
          tag="LAB 01"
          title="Modular Number Guessing Game (1–100)"
          prompt="Pick a secret integer between 1 and 100 and give the player 7 attempts. Skip invalid guesses with continue without consuming an attempt, and break out of the replay loop when they quit."
          samples={[
            { in: "guess = 'bad'", out: "Skipped (attempts unchanged)" },
            { in: "guess == secret", out: "You got it! (return True)" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Number Guessing Game</h3>
            <span className="meta-chip blue">guessing_game.py</span>
          </div>
          <AlgoSteps
            variant="panel"
            verbs={["INIT", "GUARD", "CHECK", "REPLAY"]}
            title="Algorithm · Guessing Game"
            steps={[
              <>Start <code>attempts = 0</code> and loop while <code>attempts &lt; 7</code>.</>,
              <>Parse the input as an integer inside <code>try/except ValueError</code>; use <code>continue</code> if invalid.</>,
              <>Increment <code>attempts</code>, compare against <code>secret</code>, and return <code>True</code> on a match or print a high/low hint.</>,
              <>Wrap rounds in <code>while True:</code> inside <code>main()</code> and <code>break</code> when the player stops.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-05/guessing_game.py
Guess 1/7 (1-100): 50
Too low! 6 left.
Guess 2/7 (1-100): 75
You got 75 in 2 tries!`}</div>
          <CodeReveal label="Try coding play_round() before revealing the solution.">
            <ProjectCode file="day-05/guessing_game.py" />
          </CodeReveal>
        </article>

        <ProblemBrief
          tag="LAB 02"
          title="In-Memory Watchlist Manager"
          prompt="Manage movie titles in a Python list: add cleaned titles, pop by 1-based position, sort ignoring case, search with a list comprehension, and format a numbered list with enumerate()."
          samples={[
            { in: "filter_titles(items, 'dune')", out: "['Dune']" },
            { in: "remove_at(items, 1)", out: "pops first title" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: In-Memory Watchlist Manager</h3>
            <span className="meta-chip blue">watchlist.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["ADD", "POP", "SORT", "FILTER"]}
            title="Algorithm · Watchlist Manager"
            steps={[
              <>Trim extra spaces in <code>add_title</code>, reject blanks, and append to the list.</>,
              <>Remove an entry using <code>.pop(position - 1)</code> after validating bounds.</>,
              <>Sort the list in place using <code>key=str.lower</code> so capital and lowercase titles sort evenly.</>,
              <>Filter matches with a list comprehension and number output with <code>enumerate(items, start=1)</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-05/watchlist.py
1. Arrival
2. Blade Runner 2049
3. Dune
4. Interstellar

Watched & popped: Blade Runner 2049
Matches for 'dune': ['Dune']`}</div>
          <CodeReveal label="Try building each helper before peeking.">
            <ProjectCode file="day-05/watchlist.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite when both scripts are ready."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-05/check_day05.py" />
        </CodeReveal>
      </section>
    </>
  );
}
