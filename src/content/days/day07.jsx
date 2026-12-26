import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day07Content() {
  return (
    <>
      <section id="exceptions" className="note-section">
        <h2><span className="sec-num">01</span> Error Handling: <code>try</code>, <code>except</code>, <code>else</code> &amp; <code>finally</code></h2>
        <p>
          <strong>Exceptions</strong> (runtime errors) happen when valid Python
          syntax runs into bad data. For example, <code>float(&quot;abc&quot;)</code>{" "}
          raises <code>ValueError</code>, dividing by zero raises{" "}
          <code>ZeroDivisionError</code>, and opening a missing file raises{" "}
          <code>FileNotFoundError</code>. Catch specific exception types instead
          of a bare <code>except:</code> so real bugs stay visible.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Clause</th><th>When it runs</th><th>Best used for</th></tr>
            </thead>
            <tbody>
              <tr><td><code>try:</code></td><td>Always starts here</td><td>Only the minimal risky lines that may fail</td></tr>
              <tr><td><code>except ValueError:</code></td><td>Only on that matching error</td><td>Showing a clear message or returning a fallback</td></tr>
              <tr><td><code>else:</code></td><td>Only if <code>try</code> raised nothing</td><td>Follow-up work that should not be swallowed</td></tr>
              <tr><td><code>finally:</code></td><td>Every time (pass or fail)</td><td>Logging history or closing resources</td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-try-except-else.png"
          alt="Python try, except OSError, and else block keeping risky calls narrow inside try."
          caption="FIG 01 · Keep try blocks narrow so except only catches the error you actually expect."
        />
        <div className="callout tip">
          <strong>Two styles: check first vs try and catch</strong>
          Some programmers check every detail with <code>if</code> statements
          before running an action (called <strong>LBYL</strong>, &ldquo;Look
          Before You Leap&rdquo;). Python prefers trying the action directly and
          catching the specific error if something goes wrong (called{" "}
          <strong>EAFP</strong>, &ldquo;Easier to Ask Forgiveness than
          Permission&rdquo;), because files can change right after you check
          them. Always list narrower errors (like <code>FileNotFoundError</code>)
          <strong>before</strong> broader ones (like <code>OSError</code>).
        </div>
        <CodeBlock
          title="Python · Reprompting Helper Pattern (get_int)"
          code={`def get_int(prompt: str) -> int:
    """Keep prompting until the user enters a valid integer."""
    while True:
        try:
            return int(input(prompt))
        except ValueError:
            print("Please enter a whole number.")`}
        />
        <ResourceRowsList
          heading="Watch exceptions & file I/O"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 3: Exceptions",
              meta: "Full walkthrough of try, except, else, and reprompting safely",
              href: "https://youtu.be/LW7g1169v7w",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 6: File I/O",
              meta: "Reading, writing, appending text files, and using with open()",
              href: "https://youtu.be/KD-Yoel6EVQ",
            },
          ]}
        />
      </section>

      <section id="file-io" className="note-section">
        <h2><span className="sec-num">02</span> Text File I/O (<code>with open()</code> &amp; <code>pathlib</code>)</h2>
        <p>
          <strong>File I/O</strong> (input/output) saves data on disk so it
          survives after your Python script finishes. Wrapping{" "}
          <code>open()</code> inside a <strong>with</strong> block (a context
          manager) guarantees Python closes the file automatically even if an
          error interrupts execution. <code>pathlib.Path</code> builds clean,
          cross-platform file paths that work identically on Windows, macOS, and
          Linux.
        </p>
        <SectionFigure
          src="/images/ref-pl-file-handle.png"
          alt="Diagram showing a Python program using a file handle with open, close, read, and write operations to access a text file on disk."
          caption="FIG 02 · open() returns a file handle rather than loading the entire file at once; you read, write, and close through that handle."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Mode</th><th>Behavior</th><th>When to use</th></tr>
            </thead>
            <tbody>
              <tr><td><code>&quot;r&quot;</code></td><td>Read existing file (error if missing)</td><td>Parsing logs or reports safely</td></tr>
              <tr><td><code>&quot;w&quot;</code></td><td>Overwrite file (or create new)</td><td>Generating fresh summary output</td></tr>
              <tr><td><code>&quot;a&quot;</code></td><td>Append to end (or create new)</td><td>Keeping history logs across runs</td></tr>
              <tr><td><code>&quot;x&quot;</code></td><td>Create new only (fails if exists)</td><td>Preventing accidental overwrites</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          For large files, loop directly with <code>for line in file:</code>{" "}
          instead of calling <code>file.read()</code>: streaming processes one
          line at a time without loading gigabytes into memory.
        </p>
        <CodeBlock
          title="Python · Appending & Reading Text Safely with pathlib"
          code={`from pathlib import Path

log_file = Path("history.txt")

with open(log_file, "a", encoding="utf-8") as file:
    file.write("10 + 5 = 15\\n")

with open(log_file, "r", encoding="utf-8") as file:
    for line in file:
        print(line.rstrip())`}
        />
      </section>

      <section id="projects" className="note-section">
        <h2><span className="sec-num">03</span> Upgrade 2 Scripts With <code>.txt</code> Persistence</h2>

        <ProblemBrief
          tag="LAB 01"
          title="Safe Calculator With Persistent History Log"
          prompt="Accept raw string operands, catch ValueError and ZeroDivisionError narrowly, build the success line in else, and append every result or error to calc_history.txt inside finally."
          samples={[
            { in: "('100', '/', '4')", out: "100.0 / 4.0 = 25.0 (logged)" },
            { in: "('10', '/', '0')", out: "Error: cannot divide by zero. (logged)" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Safe Calculator + Log</h3>
            <span className="meta-chip blue">safe_calculator.py</span>
          </div>
          <AlgoSteps
            variant="panel"
            verbs={["TRY", "CATCH", "ELSE", "LOG"]}
            title="Algorithm · Safe Calculator"
            steps={[
              <>Convert raw strings and compute inside <code>try:</code>.</>,
              <>Catch <code>ValueError</code> and <code>ZeroDivisionError</code> separately with clear messages.</>,
              <>Format the successful equation inside <code>else:</code>.</>,
              <>Append the entry to <code>calc_history.txt</code> using <code>with open(..., &quot;a&quot;)</code> inside <code>finally:</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-07/safe_calculator.py
100.0 / 4.0 = 25.0
Error: cannot divide by zero.
Error: could not convert string to float: 'oops'
Saved history to calc_history.txt`}</div>
          <CodeReveal label="Try adding try/except/else/finally logging before peeking.">
            <ProjectCode file="day-07/safe_calculator.py" />
          </CodeReveal>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: Word-Frequency File I/O</h3>
            <span className="meta-chip blue">word_frequency_io.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Algorithm · File-Backed Report"
            steps={[
              <>Read UTF-8 text from <code>input_path</code> with <code>Path.read_text()</code> and handle <code>FileNotFoundError</code> clearly.</>,
              <>Count and rank words by <code>(-count, word)</code>.</>,
              <>Write one <code>word: count</code> line per entry into <code>output_path</code> using <code>with open(..., &quot;w&quot;)</code>.</>,
            ]}
          />
          <CodeReveal label="Reveal word_frequency_io.py after trying it yourself.">
            <ProjectCode file="day-07/word_frequency_io.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite using isolated temp folders."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-07/check_day07.py" />
        </CodeReveal>
      </section>
    </>
  );
}
