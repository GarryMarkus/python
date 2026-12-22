import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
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

      <div className="wavy-divider">PART 02 · DSA DAY 4 — FREQUENCY BUCKETS</div>

      <section id="top-k-buckets" className="note-section">
        <h2><span className="sec-num">03</span> Frequency Buckets: #347 Top K Frequent Elements</h2>
        <p>
          First, Python&apos;s standard library already includes{" "}
          <code>collections.Counter</code> for fast tallying and{" "}
          <code>most_common(k)</code>—handy in everyday scripts. Notice in the
          output below that <code>&apos;b&apos;</code> and{" "}
          <code>&apos;r&apos;</code> tie at count <code>2</code>, yet{" "}
          <code>most_common(3)</code> returns exactly three tuples.
        </p>
        <SectionFigure
          src="/images/ref-counter-most-common.png"
          alt="Interactive Python session counting letters in abracadabra with collections.Counter, calling update, and fetching most_common(3)."
          caption="FIG 02 · collections.Counter tallies hashable items, supports update() to add more, and returns the top n (item, count) pairs."
        />
        <p>
          In interviews, sorting counts takes <code>O(n log n)</code>, whereas{" "}
          <strong>frequency bucket sort</strong> solves #347 in{" "}
          <strong><code>O(n)</code> time</strong>. Because no value can appear
          more than <code>n = len(nums)</code> times, allocate{" "}
          <code>n + 1</code> empty bucket lists indexed by frequency, drop each
          unique number into <code>buckets[freq]</code>, and walk backward from{" "}
          <code>n</code> down to <code>1</code> until you collect <code>k</code>{" "}
          values.
        </p>
        <SectionFigure
          src="/images/python-frequency-buckets.svg"
          alt="Diagram showing nums = [1, 1, 1, 2, 2, 3] mapped to counts dict, placed into buckets indexed by frequency 0 to 6, and scanned backward to return [1, 2]."
          caption="FIG 03 · Buckets are indexed by frequency (0..n), so negative or arbitrarily large values still run in O(n) time and space."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab: #347 Bucket Sort vs Counter</h3>
            <span className="meta-chip blue">top_k_frequent.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-13/top_k_frequent.py
=== #347 Top K Frequent Elements (Day 13) ===
Input  : nums=[1, 1, 1, 2, 2, 3], k=2
Buckets: [1, 2]
Counter: [1, 2]
Negs   : [2, -1]`}</div>
          <SleekDrawer title="Reveal Reference Solution (Code First!)" pill="SOLUTION">
            <ProjectCode file="day-13/top_k_frequent.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="day-13/check_day13.py" />
        <ResourceRowsList
          heading="Problem & roadmap links"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "article",
              title: "LeetCode #347 · Top K Frequent Elements",
              meta: "Submit your O(n) bucket-sort solution and test tie/negative edge cases",
              href: "https://leetcode.com/problems/top-k-frequent-elements/",
            },
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "Track your Arrays & Hashing progress",
              href: "https://neetcode.io/roadmap",
            },
          ]}
        />
      </section>

      <section id="next-week-queue" className="note-section">
        <h2><span className="sec-num">04</span> Queued for Next Week (#238 &amp; #128)</h2>
        <p>
          Two Arrays &amp; Hashing classics remain queued to kick off next week.
          Read the prompt for each problem briefly before then, without rushing to
          solve them today.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Problem</th><th>Core Idea to Preview</th><th>Target Time</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>#238 Product of Array Except Self</strong></td><td>Left-prefix and right-suffix products in two passes (no division)</td><td><code>O(n)</code></td></tr>
              <tr><td><strong>#128 Longest Consecutive Sequence</strong></td><td>Convert to a <code>set</code>; only start counting when <code>x - 1</code> is absent</td><td><code>O(n)</code></td></tr>
            </tbody>
          </table>
        </div>
        <ResourceRowsList
          heading="Next week queue"
          items={[
            {
              badgeLabel: "Queue",
              badgeVariant: "article",
              title: "LeetCode #238 · Product of Array Except Self",
              meta: "Preview prefix/suffix multiplication without ZeroDivisionError risks",
              href: "https://leetcode.com/problems/product-of-array-except-self/",
            },
            {
              badgeLabel: "Queue",
              badgeVariant: "article",
              title: "LeetCode #128 · Longest Consecutive Sequence",
              meta: "Preview O(n) streak starts using a Python set",
              href: "https://leetcode.com/problems/longest-consecutive-sequence/",
            },
          ]}
        />
      </section>
    </>
  );
}
