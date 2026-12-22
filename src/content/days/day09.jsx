import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day09Content() {
  return (
    <>
      <section id="for-loops" className="note-section">
        <h2><span className="sec-num">01</span> <code>for</code> Loops, <code>range()</code> &amp; String Iteration</h2>
        <p>
          Use a <code>for</code> loop when you know what sequence you are
          walking through. Unlike <code>while</code>, Python advances the loop
          variable automatically—no manual counter to forget.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Expression</th><th>Generated values</th><th>Note</th></tr>
            </thead>
            <tbody>
              <tr><td><code>range(5)</code></td><td><code>0, 1, 2, 3, 4</code></td><td>Stops before <code>5</code> (count is <code>5</code>)</td></tr>
              <tr><td><code>range(2, 6)</code></td><td><code>2, 3, 4, 5</code></td><td><code>start</code> included, <code>stop</code> excluded</td></tr>
              <tr><td><code>range(0, 10, 2)</code></td><td><code>0, 2, 4, 6, 8</code></td><td>Steps forward by <code>2</code></td></tr>
              <tr><td><code>range(5, 0, -1)</code></td><td><code>5, 4, 3, 2, 1</code></td><td>Negative step counts down</td></tr>
            </tbody>
          </table>
        </div>
        <CodeBlock
          title="Python · Direct Character Iteration vs Index Loop"
          code={`word = "python"

# Preferred when you only need each character:
for ch in word:
    print(ch, end=" ")       # p y t h o n

print()

# Use range(len(word)) when you need numeric positions:
for i in range(len(word)):
    print(f"{i}:{word[i]}", end=" ")  # 0:p 1:y 2:t 3:h 4:o 5:n`}
        />
        <ResourceRowsList
          heading="Loop fundamentals"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 2: Loops",
              meta: "Walkthrough of for loops, range(), lists, and iteration idioms",
              href: "https://youtu.be/-7xg8pGcP6w",
            },
            {
              badgeLabel: "Notes",
              badgeVariant: "article",
              title: "CS50P Week 2 Notes: Loops",
              meta: "Compact written reference for for, range(), and iteration",
              href: "https://cs50.harvard.edu/python/2022/weeks/2/",
            },
          ]}
        />
      </section>

      <section id="slicing" className="note-section">
        <h2><span className="sec-num">02</span> Slicing (<code>[start:stop:step]</code>) &amp; Palindrome Checker</h2>
        <p>
          Slices follow the same half-open rule as <code>range()</code>:{" "}
          <code>start</code> is included and <code>stop</code> is excluded. That
          makes slice length easy to compute (<code>stop - start</code>) and lets
          you split a string cleanly at any index <code>x</code> with{" "}
          <code>s[:x]</code> and <code>s[x:]</code> without overlapping.
        </p>
        <SectionFigure
          src="/images/python-slice-ruler.svg"
          alt="String bicycle aligned with positive indices 0 through 6 and negative indices -7 through -1, highlighting s[1:5] and s[::-1]."
          caption="FIG 01 · stop=5 is excluded so s[1:5] yields 'icyc' (length 4). Omitting start and stop with step=-1 reverses the string."
        />
        <SectionFigure
          src="/images/ref-slice-step-bicycle.png"
          alt="Interactive Python output: s[::3] gives 'bye', s[::-1] gives 'elcycib', and s[::-2] gives 'eccb'."
          caption="FIG 02 · Predict s[::3] by picking indices 0, 3, 6 ('b', 'y', 'e'). Then trace s[::-2] walking backward from index 6."
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Quick Lab: Palindrome Checker</h3>
            <span className="meta-chip blue">palindrome_checker.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              Normalize input using a <code>for</code> loop over{" "}
              <code>text.casefold()</code>, keeping only{" "}
              <code>ch.isalnum()</code> characters.
            </li>
            <li>
              Compare <code>cleaned == cleaned[::-1]</code> (slice reverse) and
              also write a half-length <code>for index in range(length // 2)</code>{" "}
              version that exits early on the first mismatch.
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-09/palindrome_checker.py
Enter a word or phrase: A man, a plan, a canal: Panama!
Palindrome! Normalized: amanaplanacanalpanama`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-09/palindrome_checker.py" />
          </SleekDrawer>
        </article>

        <ResourceRowsList
          heading="Official string slicing guide"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Introduction (Strings & Slicing)",
              meta: "Official explanation of indexing, slicing, and string immutability",
              href: "https://docs.python.org/3/tutorial/introduction.html",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">PART 02 · DSA DAY 1: BIG-O &amp; HASH SETS</div>

      <section id="big-o" className="note-section">
        <h2><span className="sec-num">03</span> Big-O Complexity &amp; <code>list</code> vs <code>set</code> vs <code>dict</code></h2>
        <p>
          <strong>Big-O notation</strong> measures how an algorithm’s step count
          grows as input size <code>n</code> increases—ignoring constant factors
          and focusing on long-term shape. An <code>O(n^2)</code> algorithm
          eventually falls behind even <code>100 * n</code> work.
        </p>
        <SectionFigure
          src="/images/ref-big-o-quadratic-vs-linear.png"
          alt="Coordinate grid comparing steep quadratic n^2 growth curve against linear lines n, 2n, 3n, and 4n."
          caption="FIG 03 · Even 4n stays straight while n^2 curves sharply upward—why dropping constants still separates O(n) from O(n^2)."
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
        <h2><span className="sec-num">04</span> LeetCode #217: Contains Duplicate</h2>
        <p>
          Given an integer list <code>nums</code>, return <code>True</code> if
          any value appears at least twice, and <code>False</code> if every
          element is distinct.
        </p>
        <SectionFigure
          src="/images/ref-has-duplicate-nested.png"
          alt="Nested for loops comparing array[i] and array[j] across every index pair to detect duplicates."
          caption="FIG 04 · Nested loops compare pairs repeatedly (O(n^2) time, O(1) space). Replacing the inner loop with a set drops time to O(n)."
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
              Run <code>python projects/day-09/contains_duplicate.py</code> to
              watch worst-case step counts diverge.
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-09/contains_duplicate.py
=== LeetCode #217 Contains Duplicate: Step Growth ===
n=10   -> brute: 45     checks | set: 10 checks
n=50   -> brute: 1225   checks | set: 50 checks
n=200  -> brute: 19900  checks | set: 200 checks`}</div>
          <SleekDrawer title="Reveal Both Solutions (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="day-09/contains_duplicate.py" />
          </SleekDrawer>
        </article>

        <ProjectCode file="day-09/check_day09.py" />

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
