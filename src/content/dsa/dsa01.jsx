import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa01Content() {
  return (
    <>
      <section id="big-o" className="note-section">
        <h2><span className="sec-num">01</span> Big-O Complexity &amp; <code>list</code> vs <code>set</code> vs <code>dict</code></h2>
        <p>
          <strong>Big-O notation</strong> measures how an algorithm’s step count
          grows as input size <code>n</code> increases—ignoring constant factors
          and focusing on long-term shape. An <code>O(n^2)</code> algorithm
          eventually falls behind even <code>100 * n</code> work.
        </p>
        <SectionFigure
          src="/images/ref-big-o-quadratic-vs-linear.png"
          alt="Coordinate grid comparing steep quadratic n^2 growth curve against linear lines n, 2n, 3n, and 4n."
          caption="FIG 01 · Even 4n stays straight while n^2 curves sharply upward—why dropping constants still separates O(n) from O(n^2)."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Big-O</th><th>Name</th><th>Steps at n = 1,000</th><th>Typical example</th></tr>
            </thead>
            <tbody>
              <tr><td><code>O(1)</code></td><td>Constant</td><td>~1</td><td><code>nums[i]</code>, <code>x in my_set</code>, <code>my_dict[k]</code></td></tr>
              <tr><td><code>O(log n)</code></td><td>Logarithmic</td><td>~10</td><td>Binary search / 7-guess game on 1–100</td></tr>
              <tr><td><code>O(n)</code></td><td>Linear</td><td>1,000</td><td>Single <code>for</code> loop, <code>x in my_list</code></td></tr>
              <tr><td><code>O(n log n)</code></td><td>Linearithmic</td><td>~10,000</td><td>Python’s built-in <code>sorted()</code></td></tr>
              <tr><td><code>O(n^2)</code></td><td>Quadratic</td><td>1,000,000</td><td>Nested loops checking all pairs</td></tr>
            </tbody>
          </table>
        </div>
        <h3>Python Container Lookup Speed (Average Case)</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Container</th><th><code>x in c</code></th><th>Insert</th><th>Key property</th></tr>
            </thead>
            <tbody>
              <tr><td><code>list</code></td><td><code>O(n)</code></td><td><code>O(1)</code> append / <code>O(n)</code> front</td><td>Ordered, allows duplicates, indexable</td></tr>
              <tr><td><code>set</code></td><td><code>O(1)</code></td><td><code>O(1)</code> average</td><td>Hash-based, unique items only</td></tr>
              <tr><td><code>dict</code></td><td><code>O(1)</code> (keys)</td><td><code>O(1)</code> average</td><td>Hash-based key → value mapping</td></tr>
            </tbody>
          </table>
        </div>
        <ResourceRowsList
          heading="DSA study roadmap"
          items={[
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "Structured topic sequence starting with Arrays & Hashing",
              href: "https://neetcode.io/roadmap",
            },
          ]}
        />
      </section>

      <section id="contains-duplicate" className="note-section">
        <h2><span className="sec-num">02</span> LeetCode #217: Contains Duplicate</h2>
        <p>
          Given an integer list <code>nums</code>, return <code>True</code> if
          any value appears at least twice, and <code>False</code> if every
          element is distinct.
        </p>
        <SectionFigure
          src="/images/ref-has-duplicate-nested.png"
          alt="Nested for loops comparing array[i] and array[j] across every index pair to detect duplicates."
          caption="FIG 02 · Nested loops compare pairs repeatedly (O(n^2) time, O(1) space). Replacing the inner loop with a set drops time to O(n)."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab: Compare <code>O(n^2)</code> Brute Force vs <code>O(n)</code> Set</h3>
            <span className="meta-chip blue">contains_duplicate.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              <strong>Brute force:</strong> compare every pair{" "}
              <code>(i, j)</code> where <code>j &gt; i</code> (<code>O(n^2)</code>{" "}
              time, <code>O(1)</code> extra space).
            </li>
            <li>
              <strong>Hash set:</strong> maintain <code>seen: set[int] = set()</code>.
              For each number, check <code>if value in seen: return True</code>{" "}
              (<code>O(1)</code> average), otherwise <code>seen.add(value)</code>.
            </li>
            <li>
              Run <code>python projects/dsa-01/contains_duplicate.py</code> to
              watch worst-case step counts diverge.
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/contains_duplicate.py
=== LeetCode #217 Contains Duplicate: Step Growth ===
n=10   -> brute: 45     checks | set: 10 checks
n=50   -> brute: 1225   checks | set: 50 checks
n=200  -> brute: 19900  checks | set: 200 checks`}</div>
          <SleekDrawer title="Reveal Both Solutions (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="dsa-01/contains_duplicate.py" />
          </SleekDrawer>
        </article>

        <ProjectCode file="dsa-01/check_dsa01.py" />

        <ResourceRowsList
          heading="Practice problem & walkthrough"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #217: Contains Duplicate",
              meta: "Submit your O(n) set solution and verify runtime & memory",
              href: "https://leetcode.com/problems/contains-duplicate/",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Stoney Codes · 70 LeetCode Problems (Full Course)",
              meta: "Guided walkthrough starting with Arrays & Hashing (#217)",
              href: "https://www.youtube.com/watch?v=pkYVOmU3MgA",
            },
          ]}
        />
      </section>
    </>
  );
}
