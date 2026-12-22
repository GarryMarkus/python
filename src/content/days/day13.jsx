import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day13Content() {
  return (
    <>
      <section id="exceptions" className="note-section">
        <h2><span className="sec-num">01</span> Error Handling: try, except, else &amp; finally</h2>
        <p>
          Runtime errors happen even when syntax is valid—bad user text triggers{" "}
          <code>ValueError</code>, and dividing by zero triggers{" "}
          <code>ZeroDivisionError</code>. Catch specific exception types instead
          of a bare <code>except:</code> so unexpected bugs still surface loudly.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Clause</th><th>When it runs</th><th>Best used for</th></tr>
            </thead>
            <tbody>
              <tr><td><code>try:</code></td><td>Always starts here</td><td>Only the minimal risky line(s) that might fail</td></tr>
              <tr><td><code>except ValueError:</code></td><td>Only on that error</td><td>Recovering or showing a helpful input message</td></tr>
              <tr><td><code>else:</code></td><td>Only if <code>try</code> succeeded</td><td>Follow-up work that should not be shielded by <code>except</code></td></tr>
              <tr><td><code>finally:</code></td><td>Always (pass, fail, or return)</td><td>Cleanup, closing resources, or audit logging</td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-try-except-else.png"
          alt="Python try, except OSError, and else block keeping dangerous_call isolated inside try and after_call in else."
          caption="FIG 01 · Keep try narrow: only dangerous_call() is guarded by except OSError; after_call() runs in else only when no error occurred."
        />
        <div className="callout tip">
          <strong>EAFP vs LBYL</strong>
          Python favors <strong>EAFP</strong> (Easier to Ask for Forgiveness than
          Permission): try parsing or looking up directly and catch{" "}
          <code>ValueError</code> or <code>KeyError</code>, instead of stacking
          fragile <code>if</code> pre-checks (<strong>LBYL</strong> — Look Before
          You Leap).
        </div>
        <ResourceRowsList
          heading="Core exceptions lesson & docs"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 3: Exceptions",
              meta: "Full walkthrough of try, except, else, pass, and reprompt loops",
              href: "https://youtu.be/LW7g1169v7w",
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
          Take the calculators and prompts from Week 1 and make them crash-proof:
          catch <code>ValueError</code> when converting text to numbers, catch{" "}
          <code>ZeroDivisionError</code> when splitting a bill by <code>0</code>,
          and wrap interactive prompts in a <code>while True</code> loop that
          only returns inside <code>else:</code>.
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
        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Safe Inputs &amp; Hardened Split Bill</h3>
            <span className="meta-chip blue">safe_inputs.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-13/safe_inputs.py
=== Hardened Input & Error Handling (Day 13) ===
OK: 100 / 4 = 25.0
Error: cannot divide by zero (ZeroDivisionError).
Error: enter valid numbers (ValueError).
Audit entries recorded via finally: 3
$45.00 / 3 = $15.00 each
Invalid input: need at least 1 person to split the bill.
Invalid input: could not convert string to float: 'oops'`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-13/safe_inputs.py" />
          </SleekDrawer>
        </article>

        <CodeReveal
          label="Local test suite — run python projects/day-13/check_day13.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-13/check_day13.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 05</strong>
          Light simulation with validation guards and blind recall are paired in{" "}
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
