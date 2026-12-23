import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day13Content() {
  return (
    <>
      <section id="exceptions" className="note-section">
        <h2><span className="sec-num">01</span> Error Handling: try, except, else &amp; finally</h2>
        <p>
          Even when your Python syntax is completely correct, unexpected input
          can still crash a program while it runs—these are called{" "}
          <strong>runtime errors</strong> or <strong>exceptions</strong>. For
          example, converting <code>&quot;abc&quot;</code> into a number raises
          a <code>ValueError</code>, and dividing by zero raises a{" "}
          <code>ZeroDivisionError</code>.
        </p>
        <p>
          <strong>Error handling</strong> lets you catch specific exceptions
          gracefully and respond with a clear message instead of crashing. Always
          name the exact exception type you expect rather than using a bare{" "}
          <code>except:</code>, because catching everything hides real bugs that
          you actually need to see and fix.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Clause</th><th>When it runs</th><th>Best used for</th></tr>
            </thead>
            <tbody>
              <tr><td><code>try:</code></td><td>Python always runs this block first.</td><td>Only the single risky line that might raise an error.</td></tr>
              <tr><td><code>except ValueError:</code></td><td>Runs only if that exact error occurs.</td><td>Recovering safely or printing a helpful message.</td></tr>
              <tr><td><code>else:</code></td><td>Runs only if <code>try</code> succeeded without error.</td><td>Follow-up logic that should not be hidden by <code>except</code>.</td></tr>
              <tr><td><code>finally:</code></td><td>Runs every time, whether it passed or failed.</td><td>Cleanup tasks, closing files, or recording an audit log.</td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-try-except-else.png"
          alt="Python try, except OSError, and else block keeping dangerous_call isolated inside try and after_call in else."
          caption="FIG 01 · Keep your try block narrow so except only guards the risky call and after_call() runs cleanly inside else."
        />
        <div className="callout tip">
          <strong>EAFP vs LBYL: Python&apos;s preferred style</strong>
          Python encourages a mindset called <strong>EAFP</strong> (&ldquo;easier
          to ask for forgiveness than permission&rdquo;), where you try an
          operation directly and catch a specific error like{" "}
          <code>ValueError</code> if it fails. That is usually cleaner and less
          fragile than stacking many <code>if</code> pre-checks ahead of time
          (<strong>LBYL</strong> — &ldquo;look before you leap&rdquo;).
        </div>
        <ResourceRowsList
          heading="Core exceptions lesson & docs"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Visually Explained: Python Error Handling",
              meta: "Short visual guide to try, except, else, and finally (5 min)",
              href: "https://www.youtube.com/watch?v=XN3udSTGAOM",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Errors and Exceptions",
              meta: "Official reference for ValueError, ZeroDivisionError, else, and finally",
              href: "https://docs.python.org/3/tutorial/errors.html",
            },
          ]}
        />
      </section>

      <section id="hardening" className="note-section">
        <h2><span className="sec-num">02</span> Hardening Earlier CLI Scripts</h2>
        <p>
          <strong>Hardening</strong> a command-line script simply means testing
          it against messy, real-world user input and protecting every weak spot
          so it never crashes unexpectedly. Here you take division and
          bill-splitting logic from earlier days and guard both text conversion
          (<code>ValueError</code>) and dividing by zero (
          <code>ZeroDivisionError</code>).
        </p>
        <CodeBlock
          title="Before vs After · Hardening a Division Helper"
          code={`# Fragile: crashes on "abc" or 0
share = float(bill) / int(people)

# Hardened: narrow handlers + else + finally
try:
    share = float(bill) / int(people)
except ValueError:
    print("Enter valid numbers.")
except ZeroDivisionError:
    print("Need at least 1 person.")
else:
    print(f"Each pays {share:.2f}")
finally:
    attempts += 1`}
        />

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Build Crash-Proof Division and Bill-Splitting Helpers"
          prompt="Write safe helper functions that accept raw user text, catch ValueError when text cannot convert to a number, catch ZeroDivisionError when dividing by zero, and log every attempt inside finally."
          samples={[
            { in: "safe_divide('100', '4')", out: "25.0" },
            { in: "safe_divide('100', '0')", out: "clear error message" },
            { in: "safe_divide('oops', '2')", out: "clear error message" },
          ]}
          twist="Put follow-up formatting inside else so your except block only catches errors from the actual conversion and division."
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Safe Inputs &amp; Hardened Split Bill</h3>
            <span className="meta-chip blue">safe_inputs.py</span>
          </div>
          <AlgoSteps
            variant="panel"
            verbs={["TRY", "CATCH", "ELSE", "LOG"]}
            title="Algorithm · Safe Division & Split Bill"
            steps={[
              <>Put only the risky conversion and division lines inside the <code>try:</code> block.</>,
              <>Catch <code>ValueError</code> for invalid numbers and <code>ZeroDivisionError</code> for zero denominators, returning a clear message for each.</>,
              <>Format and return the successful result inside <code>else:</code> so unexpected bugs are never accidentally swallowed.</>,
              <>Record the attempt count inside <code>finally:</code> so logging runs whether the call succeeded or failed.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-13/safe_inputs.py
=== Hardened Input & Error Handling (Day 13) ===
OK: 100 / 4 = 25.0
Error: cannot divide by zero (ZeroDivisionError).
Error: enter valid numbers (ValueError).
Audit entries recorded via finally: 3
$45.00 / 3 = $15.00 each
Invalid input: need at least 1 person to split the bill.
Invalid input: could not convert string to float: 'oops'`}</div>
          <CodeReveal label="Try hardening the functions yourself before revealing the reference code.">
            <ProjectCode file="day-13/safe_inputs.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite when your safe input helpers are ready."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-13/check_day13.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 05</strong>
          Finish this foundation by practicing state tracing, guarded simulation,
          and blind recall inside{" "}
          <Link href="/days/dsa-05-light-simulation-blind-recall/">
            DSA 05: Simulation &amp; Recall
          </Link>
          .
        </div>

        <ResourceRowsList
          heading="Practice notes"
          items={[
            {
              badgeLabel: "Notes",
              badgeVariant: "article",
              title: "CS50P Week 3 Notes: Exceptions",
              meta: "Compact written examples of reprompting and narrow exception handling",
              href: "https://cs50.harvard.edu/python/2022/weeks/3/",
            },
          ]}
        />
      </section>
    </>
  );
}
