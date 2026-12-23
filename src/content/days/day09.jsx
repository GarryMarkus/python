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

export default function Day09Content() {
  return (
    <>
      <section id="for-loops" className="note-section">
        <h2><span className="sec-num">01</span> <code>for</code> Loops, <code>range()</code> &amp; String Iteration</h2>
        <p>
          <strong>Iteration</strong> simply means stepping through items in a
          sequence one at a time, such as reading each letter of a word or each
          number in a count. You use a <code>for</code> loop when you already
          know what sequence you want to walk through. Unlike a{" "}
          <code>while</code> loop, Python moves on to the next item
          automatically, so you never have to update a counter variable by hand
          or worry about forgetting to stop.
        </p>
        <p>
          When you want a loop to repeat a specific number of times, Python
          gives you the built-in <code>range()</code> function. It generates a
          sequence of whole numbers using a simple rule called{" "}
          <strong>half-open</strong> counting: the starting number is included,
          and the stopping number is always excluded. That way,{" "}
          <code>range(5)</code> produces five numbers (<code>0</code> through{" "}
          <code>4</code>), which lines up naturally with Python&apos;s{" "}
          <code>0</code>-based list indexes.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Expression</th><th>Generated values</th><th>What it means</th></tr>
            </thead>
            <tbody>
              <tr><td><code>range(5)</code></td><td><code>0, 1, 2, 3, 4</code></td><td>Starts at <code>0</code> and stops before <code>5</code>, giving 5 numbers.</td></tr>
              <tr><td><code>range(2, 6)</code></td><td><code>2, 3, 4, 5</code></td><td>Includes the start (<code>2</code>) and stops before the end (<code>6</code>).</td></tr>
              <tr><td><code>range(0, 10, 2)</code></td><td><code>0, 2, 4, 6, 8</code></td><td>Steps forward by <code>2</code> each time instead of <code>1</code>.</td></tr>
              <tr><td><code>range(5, 0, -1)</code></td><td><code>5, 4, 3, 2, 1</code></td><td>A negative step lets you count downward cleanly.</td></tr>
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
              title: "Visually Explained: Python For Loops",
              meta: "Short animated walkthrough of for loops, range(), and iteration (8 min)",
              href: "https://www.youtube.com/watch?v=cAkKalfEPtg",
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
          <strong>Slicing</strong> means cutting out a smaller piece of a string
          or list using three optional numbers: where to <code>start</code>,
          where to <code>stop</code>, and how big a <code>step</code> to jump.
          Slices follow the exact same half-open rule as <code>range()</code>:
          the <code>start</code> position is included and the <code>stop</code>{" "}
          position is excluded. That makes the length of any slice easy to find
          with <code>stop - start</code>, and it lets you split a word cleanly
          at index <code>x</code> using <code>s[:x]</code> and <code>s[x:]</code>{" "}
          without repeating the middle letter.
        </p>
        <SectionFigure
          src="/images/python-slice-ruler.svg"
          alt="String bicycle aligned with positive indices 0 through 6 and negative indices -7 through -1, highlighting s[1:5] and s[::-1]."
          caption="FIG 01 · Because stop=5 is excluded, s[1:5] produces 'icyc' (4 letters). Leaving start and stop blank with step=-1 reverses the whole string."
        />
        <SectionFigure
          src="/images/ref-slice-step-bicycle.png"
          alt="Interactive Python output: s[::3] gives 'bye', s[::-1] gives 'elcycib', and s[::-2] gives 'eccb'."
          caption="FIG 02 · Try predicting s[::3] by picking positions 0, 3, and 6 ('b', 'y', 'e'), then trace s[::-2] stepping backward from index 6."
        />
        <p>
          A <strong>palindrome</strong> is a word or phrase that reads the exact
          same forward and backward once you ignore spaces, punctuation, and
          capitalization—like <code>&quot;racecar&quot;</code> or{" "}
          <code>&quot;A man, a plan, a canal: Panama!&quot;</code>. Building a
          palindrome checker gives you practice combining a <code>for</code>{" "}
          loop, string cleanup, and slice reversal in one small script.
        </p>

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Check Whether Any Phrase Reads the Same Forward and Backward"
          prompt="Write a program that takes any word or sentence, strips out spaces and punctuation while ignoring letter case, and checks whether the cleaned text is a palindrome."
          samples={[
            { in: "A man, a plan, a canal: Panama!", out: "True" },
            { in: "python", out: "False" },
          ]}
          twist="Upper and lowercase letters count as equal, so normalize with .casefold() before comparing."
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Quick Lab: Palindrome Checker</h3>
            <span className="meta-chip blue">palindrome_checker.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Algorithm · Palindrome Checker"
            complexity="O(n) time"
            steps={[
              <>Convert the input text to a consistent lowercase form using <code>text.casefold()</code>.</>,
              <>Walk through every character with a <code>for</code> loop and keep only letters and digits using <code>ch.isalnum()</code>.</>,
              <>Check whether the cleaned string equals its reversed slice (<code>cleaned == cleaned[::-1]</code>).</>,
              <>Also practice writing a second version that compares mirrored positions from the outside inward up to <code>len // 2</code>, returning <code>False</code> on the first mismatch.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-09/palindrome_checker.py
Enter a word or phrase: A man, a plan, a canal: Panama!
Palindrome! Normalized: amanaplanacanalpanama`}</div>
          <CodeReveal label="Try writing both the slice version and the loop version before peeking.">
            <ProjectCode file="day-09/palindrome_checker.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite when your palindrome checker is ready."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-09/check_day09.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 01</strong>
          Once you feel comfortable with <code>for</code> loops and slicing, try{" "}
          <Link href="/days/dsa-01-plain-english-complexity/">
            DSA 01: Complexity Basics
          </Link>{" "}
          to practice measuring code speed in steps and solving slicing warm-ups.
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
