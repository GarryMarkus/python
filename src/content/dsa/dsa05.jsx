import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa05Content() {
  return (
    <>
      <section id="top-k-buckets" className="note-section">
        <h2><span className="sec-num">01</span> Frequency Bucket Sort (Top-K Selection)</h2>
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
          caption="FIG 01 · collections.Counter tallies hashable items, supports update() to add more, and returns the top n (item, count) pairs."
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
          caption="FIG 02 · Buckets are indexed by frequency (0..n), so negative or arbitrarily large values still run in O(n) time and space."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab: #347 Bucket Sort vs Counter</h3>
            <span className="meta-chip blue">top_k_frequent.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/top_k_frequent.py
=== #347 Top K Frequent Elements (Day 13) ===
Input  : nums=[1, 1, 1, 2, 2, 3], k=2
Buckets: [1, 2]
Counter: [1, 2]
Negs   : [2, -1]`}</div>
          <SleekDrawer title="Reveal Reference Solution (Code First!)" pill="SOLUTION">
            <ProjectCode file="dsa-05/top_k_frequent.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-05/check_dsa05.py" />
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
        <h2><span className="sec-num">02</span> Up Next: Prefix Products &amp; Consecutive Sequences</h2>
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
