import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa02Content() {
  return (
    <>
      <section id="memory-reading" className="note-section">
        <h2><span className="sec-num">01</span> Contiguous Memory &amp; <code>O(1)</code> Reading</h2>
        <p>
          The word <strong>contiguous</strong> simply means sitting right next
          to each other with no gaps in between. When Python creates a list
          (also called an array), it reserves a row of memory cells side by side
          and only needs to remember the address of the very first cell, such as{" "}
          <code>1010</code> in the diagram below.
        </p>
        <SectionFigure
          src="/images/ref-array-memory-addresses.png"
          alt="Shopping list array with apples, bananas, cucumbers, dates, and elderberries mapped to memory addresses 1010 through 1014 and indices 0 through 4."
          caption="FIG 01 · To read index 3, the computer adds 1010 + 3 to reach address 1013 in one single step, no matter how large the list grows."
        />
        <p>
          Because every slot sits directly beside its neighbor, jumping to any
          position only takes one simple addition. That is why reading{" "}
          <code>scores[999_999]</code> is just as fast as reading{" "}
          <code>scores[0]</code>, making index lookup <code>O(1)</code>.
        </p>
        <p>
          Keep one important rule in mind: Python starts counting positions at{" "}
          <code>0</code> rather than <code>1</code>. That means whenever a
          problem talks about the <code>k</code>-th item in everyday counting,
          its actual Python index is <code>k - 1</code>.
        </p>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Visually Explained · Lists vs Tuples vs Sets",
              meta: "Short visual comparison of Python lists, tuples, and sets (6 min)",
              href: "https://www.youtube.com/watch?v=11WrzU81q68",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Stoney Codes · 70 LeetCode Problems Walkthrough",
              meta: "Beginner-friendly walkthrough of core list and array scan patterns",
              href: "https://www.youtube.com/watch?v=pkYVOmU3MgA",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Lists & Data Structures",
              meta: "Official reference for append, pop, insert, and list comprehensions",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <section id="search-shift" className="note-section">
        <h2><span className="sec-num">02</span> Why Searching &amp; Shifting Cost <code>O(n)</code></h2>
        <p>
          Reading by index is instant because you already know the exact slot
          number. Searching by <strong>value</strong> is different because the
          computer does not know which slot holds your item, so it must check
          each cell one by one from left to right. This step-by-step scan is
          called <strong>linear search</strong>, and in the worst case it checks
          all <code>n</code> cells.
        </p>
        <SectionFigure
          src="/images/ref-linear-search-step.png"
          alt="Linear search checking index 1 (bananas) while indices 2, 3, and 4 remain unknown question marks."
          caption="FIG 02 · Linear search checks index 0, then index 1, continuing until it finds a match or runs out of cells."
        />
        <p>
          Inserting or removing items at the <strong>front</strong> of a list is
          also slow for the same memory reason. Because the cells must stay side
          by side, putting a new item at index <code>0</code> forces every
          existing item to shift one spot to the right. Adding or removing at
          the <strong>end</strong> leaves every other item untouched.
        </p>
        <SectionFigure
          src="/images/ref-mit-array-ops-table.png"
          alt="Comparison table showing worst-case operation costs for static arrays, linked lists, and dynamic arrays across get/set, front insert/delete, end insert/delete, and middle insert/delete."
          caption="FIG 03 · Python lists behave like dynamic arrays: random indexing and end append/pop are O(1) amortized (marked a), while front or middle changes cost O(n)."
        />
        <div className="callout tip">
          <strong>What &ldquo;amortized <code>O(1)</code>&rdquo; means for <code>.append()</code></strong>
          When a dynamic array runs out of spare slots, Python grabs a larger
          block of memory (roughly doubling the space) and copies your existing
          items over once. Because those rare copy steps are spread across many
          instant single-step appends, the average cost per append stays{" "}
          <code>O(1)</code> (that long-run average is what <strong>amortized</strong>{" "}
          means). Also remember that writing <code>value in my_list</code>{" "}
          quietly scans items one by one in <code>O(n)</code> time, so switch to
          a <code>set</code> or <code>dict</code> when checking membership often.
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operation on 100 items</th><th>Worst-case steps</th><th>Big-O</th></tr>
            </thead>
            <tbody>
              <tr><td>Read at a known index <code>i</code></td><td>1 step</td><td><code>O(1)</code></td></tr>
              <tr><td>Search for a missing value</td><td>100 steps</td><td><code>O(n)</code></td></tr>
              <tr><td>Add or remove at the end (<code>.append</code> / <code>.pop</code>)</td><td>1 step</td><td><code>O(1)</code> avg</td></tr>
              <tr><td>Add or remove at the start (<code>.insert(0)</code> / <code>.pop(0)</code>)</td><td>101 / 100 steps</td><td><code>O(n)</code></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="row-counting" className="note-section">
        <h2><span className="sec-num">03</span> Row Sums &amp; Counting</h2>
        <p>
          <strong>Row sums</strong> simply mean adding up the numbers inside one
          small inner list, or row, so you can test a group rule. Many beginner
          problems ask you to walk through a list once and count how many rows
          pass a rule, which runs in <code>O(n)</code> time while only using one
          extra counter variable (<code>O(1)</code> extra space).
        </p>
        <ProblemBrief
          tag="QUESTION 01"
          title="How Many Problems Will the Team Actually Solve?"
          prompt="Three friends are working on a list of problems together. For each problem, a 1 means a friend is sure how to solve it and a 0 means they are unsure. The team only solves a problem if at least two friends are sure. Count how many problems the team will solve."
          samples={[
            { in: "[[1,1,0], [1,1,1], [1,0,0]]", out: "2" },
            { in: "[[0,0,0], [1,0,1]]", out: "1" },
          ]}
        />
        <SectionFigure
          src="/images/dsa-flow-list-counting.svg"
          alt="Hand-drawn flowcharts: top checks 3-vote row sums against 2; bottom pins cutoff at scores[k-1] and filters with score >= cutoff and score > 0."
          caption="FIG 04 · Follow the top diagram for Lab 1 (counting rows) and the bottom diagram for Lab 2 (checking scores against a cutoff)."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Solvable Rows</h3>
            <span className="meta-chip blue">team.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["INIT", "SCAN", "KEEP", "OUT"]}
            title="Algorithm · Row Vote Counter"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Start a running counter at <code>0</code> so you can tally each solvable problem.</>,
              <>Visit every 3-vote row <code>[a, b, c]</code> in the list one by one.</>,
              <>Add the three numbers together, and if the sum is at least <code>2</code>, increase your counter by <code>1</code>.</>,
              <>After the loop finishes visiting every row, return the final counter.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/team.py
2`}</div>
          <CodeReveal label="Try writing the counting loop yourself before revealing the reference code.">
            <ProjectCode file="dsa-02/team.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 231A · Team (800)",
              meta: "Sum 3-vote rows and count matching entries",
              href: "https://codeforces.com/problemset/problem/231/A",
            },
          ]}
        />
      </section>

      <section id="threshold-index" className="note-section">
        <h2><span className="sec-num">04</span> 1-Based Cutoff Indexing</h2>
        <p>
          In everyday life we use <strong>1-based</strong> counting (1st place,
          2nd place, 3rd place), whereas Python lists start at <code>0</code>. A{" "}
          <strong>cutoff</strong> (also called a <strong>threshold</strong>) is
          simply the minimum score required to pass, and <strong>indexing</strong>{" "}
          means reading that exact slot by its position number. This problem
          teaches you how to jump to the cutoff in <code>O(1)</code> time with{" "}
          <code>scores[k - 1]</code> and then scan all scores in{" "}
          <code>O(n)</code> time to count how many qualify.
        </p>
        <ProblemBrief
          tag="QUESTION 02"
          title="Who Advances Past the k-th Place Cutoff?"
          prompt="You are given a list of contest scores sorted from highest to lowest, plus a 1-based rank k. Count how many contestants advance to the next round. A contestant advances only if their score is greater than or equal to the k-th place score and is also strictly greater than zero."
          samples={[
            { in: "[10,9,8,7,7,7,5,5], k = 5", out: "6 (ties pass)" },
            { in: "[0,0,0,0], k = 2", out: "0" },
          ]}
          twist="A score of zero never qualifies to advance, even when the k-th place finisher also scored zero."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Threshold Cutoff Counting</h3>
            <span className="meta-chip blue">next_round.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["LOCK", "SCAN", "GUARD", "OUT"]}
            title="Algorithm · Cutoff Qualifier"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Convert the 1-based rank <code>k</code> to a 0-based index and read <code>cutoff = scores[k - 1]</code> in one constant-time step.</>,
              <>Walk through every score in the <code>scores</code> list once from left to right.</>,
              <>Count a score only when it passes both checks: it must be at least <code>cutoff</code>, and it must be strictly greater than <code>0</code>.</>,
              <>Return the total count of advancing contestants when the scan is complete.</>,
            ]}
            trap="Forgetting to subtract 1 from k shifts your cutoff one position to the right and produces the wrong threshold."
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/next_round.py
6
0`}</div>
          <CodeReveal label="Try coding both checks yourself before peeking at the reference solution.">
            <ProjectCode file="dsa-02/next_round.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Run the local test suite when you are ready to check both solutions."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-02/check_dsa02.py" />
        </CodeReveal>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 158A · Next Round (800)",
              meta: "Test tie-breaking and the all-zero cutoff edge case",
              href: "https://codeforces.com/problemset/problem/158/A",
            },
          ]}
        />
      </section>

      <section id="extra-practice" className="note-section">
        <h2><span className="sec-num">05</span> Quick Drills: Count the Steps</h2>
        <p>
          Try answering these three short questions in your head before opening
          the answers below.
        </p>
        <ol className="lab-req-list">
          <li>If you want to count <strong>every</strong> copy of <code>&quot;apple&quot;</code> in a list with <code>n</code> items, how many steps will it take?</li>
          <li>On a list holding 100 items, how many steps does removing the last item with <code>.pop()</code> take compared to removing the first item with <code>.pop(0)</code>?</li>
          <li>How would you find the largest number in an unsorted list during a single <code>O(n)</code> pass?</li>
        </ol>
        <SleekDrawer title="Reveal Drill Answers" pill="ANSWERS">
          <ul className="lab-req-list">
            <li><strong>It takes <code>n</code> steps:</strong> Even if the first cell contains <code>&quot;apple&quot;</code>, more copies could be hiding later in the list, so you must inspect every cell.</li>
            <li><strong>It takes <code>1</code> step versus <code>100</code> steps:</strong> Removing from the end shifts nothing, whereas removing index <code>0</code> forces all 99 remaining items to shift left.</li>
            <li><strong>Track a running maximum:</strong> Start by assuming <code>best = nums[0]</code>, then loop through each number and update <code>best</code> whenever you see a larger value.</li>
          </ul>
        </SleekDrawer>
      </section>
    </>
  );
}
