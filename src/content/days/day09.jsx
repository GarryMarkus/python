import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  CodeReveal,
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

        <CodeReveal
          label="Local test suite — run python projects/day-09/check_day09.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-09/check_day09.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 01</strong>
          Plain-English approach, <code>O(1)</code> vs <code>O(n)</code> checks,
          and slicing warm-ups are paired in{" "}
          <Link href="/days/dsa-01-plain-english-complexity/">
            DSA 01: Complexity Basics
          </Link>
          .
        </div>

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
    </>
  );
}
