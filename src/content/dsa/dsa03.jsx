import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa03Content() {
  return (
    <>
      <section id="how-hashing-works" className="note-section">
        <h2><span className="sec-num">01</span> How Hash Tables Jump in <code>O(1)</code></h2>
        <p>
          Whenever you have thousands of items and need instant answers by name
          or value, scanning a list from start to finish gets slow. A Python{" "}
          <strong>dictionary</strong> solves this because it is built on a{" "}
          <strong>hash table</strong>: it feeds your key into a{" "}
          <strong>hash function</strong>, which turns that key directly into a
          cell number so Python can jump straight to the answer in{" "}
          <code>O(1)</code> average time.
        </p>
        <SectionFigure
          src="/images/ref-hash-table-cells.png"
          alt="Sixteen numbered hash table cells showing taxi stored at cell 6, evil at cell 8, and star at cell 15."
          caption="FIG 01 · Looking up 'ace' re-computes cell 15 and jumps straight to 'star' without checking cells 1 through 14."
        />
        <p>
          For a hash table to work reliably, its hash function must always obey
          one strict rule: it must return the exact same number every single
          time you give it the same key. If it ever returned a different number,
          Python would look in the wrong cell and lose your data.
        </p>
        <p>
          Sometimes two different keys happen to land on the same cell, which
          is called a <strong>collision</strong>. To keep collisions rare without
          wasting too much memory, hash tables aim for a{" "}
          <strong>load factor</strong> near <code>0.7</code>, meaning roughly 7
          stored items for every 10 available cells. You can also treat a
          dictionary like a fast index: whenever you need to check if something
          exists repeatedly, store those items as dictionary keys so lookups
          take <code>O(1)</code> average time instead of scanning a list in{" "}
          <code>O(n)</code>.
        </p>
        <SectionFigure
          src="/images/dsa-load-factor.svg"
          alt="Hand-drawn comparison of a 10-cell hash table holding 7 items (0.7 load factor, healthy) versus an overcrowded table with collisions."
          caption="FIG 02 · Keeping the load factor near 0.7 leaves empty slots for breathing room, so Python avoids frequent collisions."
        />
        <SectionFigure
          src="/images/ref-mit-hash-ops-table.png"
          alt="Comparison table contrasting static array, sorted array, direct access array, and hash table costs across container, static, dynamic, and order operations."
          caption="FIG 03 · Hash tables trade ordering for speed: find, insert, and delete take expected (e) and amortized (a) O(1) time, while finding values in sorted order still takes O(n)."
        />
        <div className="callout tip">
          <strong>Why a list of pairs cannot match a dictionary</strong>
          If you build a fake dictionary by storing <code>(key, value)</code>{" "}
          entries inside a plain Python list, every lookup and update has to
          scan through the list in <code>O(n)</code> time to verify the key is
          unique. A real hash table trades key ordering for direct slot jumps,
          bringing <code>find</code>, <code>insert</code>, and{" "}
          <code>delete</code> down to expected <code>O(1)</code>, even though
          operations like finding the minimum or next sorted key stay{" "}
          <code>O(n)</code>.
        </div>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Michael Sambol · Hash Tables in 4 Minutes",
              meta: "Short visual guide to hash functions, buckets, and collisions (4 min)",
              href: "https://www.youtube.com/watch?v=knV86FlSXJ8",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Dictionaries",
              meta: "Official guide to dict keys, lookup, looping, and comprehensions",
              href: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
            },
          ]}
        />
      </section>

      <section id="case-counting" className="note-section">
        <h2><span className="sec-num">02</span> Character Counting with <code>dict.get()</code></h2>
        <p>
          Counting how often something appears is one of the most common uses of
          a Python dictionary, and a <strong>tie-break</strong> is simply the
          rule that picks a winner when two counts are equal. Using{" "}
          <code>counts.get(key, 0)</code> safely gives you <code>0</code> when a
          key has never been seen yet, which prevents Python from crashing with
          a <code>KeyError</code>.
        </p>
        <ProblemBrief
          tag="QUESTION 01"
          title="Convert the Whole Word to One Consistent Case"
          prompt="You are given a word that mixes uppercase and lowercase letters. If the word contains strictly more uppercase letters than lowercase letters, convert the whole word to uppercase. Otherwise, convert the whole word to lowercase."
          samples={[
            { in: "HoUse", out: "house (2 vs 3)" },
            { in: "ViP", out: "VIP (2 vs 1)" },
            { in: "maTRIx", out: "matrix (3 vs 3)" },
          ]}
          twist="When uppercase and lowercase tie exactly, the answer must always be lowercase, so use > rather than >=."
        />
        <SectionFigure
          src="/images/dsa-flow-dict-wordcase.svg"
          alt="Hand-drawn diagram sorting letters of maTRIx into lower (3) and upper (3) bins, tipping a strict balance scale toward word.lower() on ties."
          caption="FIG 04 · Every character updates its bucket count, and a 3-to-3 tie tips the scale toward lowercase."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count &amp; Tie-Break</h3>
            <span className="meta-chip blue">word_case.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["INIT", "SORT", "WEIGH", "OUT"]}
            title="Algorithm · Case Sorter"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Create an empty dictionary that will store counts for the keys <code>&quot;upper&quot;</code> and <code>&quot;lower&quot;</code>.</>,
              <>Loop through each character in the word and add <code>1</code> to its matching bucket using <code>counts.get(bucket, 0) + 1</code>.</>,
              <>Compare the two totals to see whether the uppercase count is strictly greater than the lowercase count.</>,
              <>Return <code>word.upper()</code> if uppercase wins, and return <code>word.lower()</code> if lowercase wins or if there is a tie.</>,
            ]}
            trap="If you accidentally write >= instead of >, equal words like 'maTRIx' will come out uppercase instead of lowercase."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/word_case.py
house
VIP
matrix`}</div>
          <CodeReveal label="Trace the scale diagram first, then reveal the Python solution.">
            <ProjectCode file="dsa-03/word_case.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 59A · Word (800)",
              meta: "Practice dict.get() counting and strict tie-breaking",
              href: "https://codeforces.com/problemset/problem/59/A",
            },
          ]}
        />
      </section>

      <section id="complement-map" className="note-section">
        <h2><span className="sec-num">03</span> Brute Force (<code>O(n^2)</code>) vs Complement Dict (<code>O(n)</code>)</h2>
        <p>
          <strong>Brute force</strong> means trying every possible pair or
          combination one by one until something works, usually with nested
          loops, which takes <code>O(n^2)</code> steps. A{" "}
          <strong>complement</strong> is simply the exact missing partner number
          that completes your target (for example, if your target is{" "}
          <code>9</code> and you hold <code>2</code>, its complement is{" "}
          <code>9 - 2 = 7</code>). By saving numbers you have already seen in a
          dictionary, you can check whether the complement appeared earlier in
          just one <code>O(n)</code> pass.
        </p>
        <ProblemBrief
          tag="QUESTION 02"
          title="Find Two Different Indices That Add Up to Target"
          prompt="You are given a list of numbers and a target sum. Return the indices [i, j] of two different elements in the list whose values add up to target. Try solving it first with nested loops, then speed it up to a single O(n) pass using a dictionary."
          samples={[
            { in: "[2,7,11,15], target=9", out: "[0, 1]" },
            { in: "[3,2,4], target=6", out: "[1, 2]" },
            { in: "[3,3], target=6", out: "[0, 1]" },
          ]}
          twist="You are never allowed to add an element to itself, so watch out for the value 3 when the target is 6."
        />
        <SectionFigure
          src="/images/dsa-two-sum-trace.svg"
          alt="Step-by-step trace of nums = [2, 7, 11, 15], target = 9 returning [0, 1] in one pass."
          caption="FIG 05 · Always check whether the missing partner is in the dictionary before you insert the current number."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Pair-Sum Lookup Comparison</h3>
            <span className="meta-chip blue">two_sum.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["INDEX", "NEED", "CHECK", "FILE"]}
            title="Algorithm · Complement Map"
            complexity="O(n) time · O(n) space"
            steps={[
              <>Start with an empty dictionary that maps each value you have already visited to its list index.</>,
              <>As you visit each <code>(index, value)</code> pair, calculate the missing partner you need: <code>need = target - value</code>.</>,
              <>Check whether <code>need</code> is already stored in the dictionary before saving the current number; if it is, return <code>[seen[need], index]</code> right away.</>,
              <>Only after that check fails, save <code>seen[value] = index</code> and move on to the next item.</>,
            ]}
            trap="For [3, 3] with target 6, checking before inserting ensures index 0 is already saved when you visit index 1, so the function returns [0, 1] without reusing an index."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/two_sum.py
[0, 1]
[0, 1]`}</div>
          <CodeReveal label="Try implementing both the nested-loop version and the dictionary version before comparing.">
            <ProjectCode file="dsa-03/two_sum.py" />
          </CodeReveal>
          <CodeReveal
            label="Click here if you want to see a small example of why nested loops take O(n^2) steps."
            revealText="Reveal Contrast"
            hideText="Hide Contrast"
          >
            <SectionFigure
              src="/images/ref-has-duplicate-nested.png"
              alt="Nested for loops comparing array[i] and array[j] across every pair of indices."
              caption="FIG 06 · Because the inner loop re-scans the entire array on every step of the outer loop, the total steps grow like n * n."
            />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Run the local test suite when you are ready to verify both solutions."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-03/check_dsa03.py" />
        </CodeReveal>
        <ResourceRowsList
          heading="Walkthrough & practice"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "NeetCode · Two Sum Walkthrough (Python)",
              meta: "Visual explanation of the one-pass hash map complement trick",
              href: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Easy)",
              meta: "Submit your O(n) complement map solution",
              href: "https://leetcode.com/problems/two-sum/",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">04</span> Quick Drills: Think in <code>O(n)</code></h2>
        <p>
          &ldquo;Thinking in <code>O(n)</code>&rdquo; means solving a puzzle in
          one or two straight passes over the input instead of nesting one loop
          inside another. Try planning a dictionary solution for each of these
          three short puzzles before revealing the hints.
        </p>
        <ol className="lab-req-list">
          <li><strong>Array intersection:</strong> Return the numbers shared by both <code>[1, 2, 3, 4, 5]</code> and <code>[0, 2, 4, 6, 8]</code> (<code>[2, 4]</code>) in <code>O(n + m)</code> time without nested loops.</li>
          <li><strong>Missing letter:</strong> Given a sentence containing 25 of the 26 English letters, such as <code>&quot;the quick brown box jumps over a lazy dog&quot;</code>, find the missing letter (<code>&quot;f&quot;</code>) in <code>O(n)</code> time.</li>
          <li><strong>First unique character:</strong> In the word <code>&quot;minimum&quot;</code>, find the first character that only appears once (<code>&quot;n&quot;</code>, because it comes before <code>&quot;u&quot;</code>) in <code>O(n)</code> time.</li>
        </ol>
        <SleekDrawer title="Reveal Hints (Try First!)" pill="HINTS">
          <ul className="lab-req-list">
            <li><strong>Intersection:</strong> Store the larger list inside a dictionary or set so lookups take <code>O(1)</code>, then loop through the smaller list and keep every match.</li>
            <li><strong>Missing letter:</strong> Record every letter from the sentence in a dictionary, then loop through <code>a</code> to <code>z</code> and return the first letter that is absent.</li>
            <li><strong>First unique character:</strong> Make one pass to count every letter with <code>counts.get(ch, 0) + 1</code>, then make a second pass through the original string and return the first letter with a count of <code>1</code>.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
