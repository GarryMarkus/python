import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Dsa05Content() {
  return (
    <>
      <section id="state-validation" className="note-section">
        <h2><span className="sec-num">01</span> State Tracing &amp; Narrow Guards</h2>
        <p>
          In programming, <strong>state</strong> means the current values stored
          in your variables at any moment while your code runs, and{" "}
          <strong>state tracing</strong> means writing down how those values
          change step by step in a small table on paper. A{" "}
          <strong>guard</strong> is a safety check that catches bad input right
          away so typos never slip past unnoticed.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Step</th><th>Operation</th><th>x before</th><th>x after</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><code>++X</code></td><td><code>0</code></td><td><code>1</code></td></tr>
              <tr><td>2</td><td><code>X++</code></td><td><code>1</code></td><td><code>2</code></td></tr>
              <tr><td>3</td><td><code>--X</code></td><td><code>2</code></td><td><code>1</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Just as important, your code should fail loudly when it encounters
          unexpected input instead of quietly ignoring typos. In Python, you do
          that with narrow <code>try / except / else</code> blocks that wrap
          only the single risky line inside <code>try</code> and place clean
          follow-up work inside <code>else</code>.
        </p>
        <SectionFigure
          src="/images/ref-try-except-else.png"
          alt="Python try, except OSError, and else block isolating dangerous_call inside try and follow-up work in else."
          caption="FIG 01 · Keep your try block narrow so the except handler only catches the specific failure you actually expect."
        />
        <div className="callout tip">
          <strong>The EAFP style in Python</strong>
          Python encourages a style called <strong>EAFP</strong>, which stands
          for &ldquo;easier to ask for forgiveness than permission.&rdquo;
          Instead of writing long chains of pre-checks, you try the operation
          directly and catch specific exceptions such as{" "}
          <code>ValueError</code> or <code>KeyError</code> if anything goes
          wrong.
        </div>
        <ResourceRowsList
          heading="Learn the concept"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 3: Exceptions",
              meta: "Walkthrough of try, except, else, and safe validation loops",
              href: "https://youtu.be/LW7g1169v7w",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Errors and Exceptions",
              meta: "Official reference for ValueError, ZeroDivisionError, and else/finally",
              href: "https://docs.python.org/3/tutorial/errors.html",
            },
          ]}
        />
      </section>

      <section id="light-simulation" className="note-section">
        <h2><span className="sec-num">02</span> Guarded State Simulation</h2>
        <p>
          A <strong>simulation</strong> simply means following a list of
          instructions step by step, just like acting out a tiny machine. Here
          you combine state tracing with a guard so any unrecognized command
          raises an error loudly instead of being quietly skipped.
        </p>
        <ProblemBrief
          tag="QUESTION 01"
          title="Execute a Tiny Increment / Decrement Machine Safely"
          prompt="Start a variable named x at 0. You are given a list of operation strings where '++X' and 'X++' add 1 to x, and '--X' and 'X--' subtract 1 from x. Compute the final value of x, and raise a clear ValueError if any string is not one of those four valid commands."
          samples={[
            { in: "['++X', 'X++', '--X']", out: "1" },
            { in: "['X++', 'BAD']", out: "ValueError" },
          ]}
          twist="Silently skipping an unknown string hides bugs and typos, so your else branch should fail loudly with ValueError."
        />
        <SectionFigure
          src="/images/dsa-flow-state-sim.svg"
          alt="Hand-drawn diagram initializing x = 0, stripping each command, adding 1 for ++X/X++, subtracting 1 for --X/X--, and raising ValueError on unknown input."
          caption="FIG 02 · Every command is cleaned with strip(), routed to increment or decrement, or stopped immediately with a ValueError."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Guarded Statement Simulation</h3>
            <span className="meta-chip blue">bit_plus_plus.py</span>
          </div>
          <AlgoSteps
            variant="panel"
            verbs={["INIT", "STRIP", "FLIP", "TRIP"]}
            title="Algorithm · Guarded State Loop"
            complexity="O(n) time · O(1) space"
            steps={[
              <>Start by initializing the state variable <code>x = 0</code> before reading any commands.</>,
              <>For each command string in the input list, remove any stray spaces using <code>raw.strip()</code>.</>,
              <>If the cleaned command is <code>&quot;++X&quot;</code> or <code>&quot;X++&quot;</code>, add <code>1</code> to <code>x</code>; if it is <code>&quot;--X&quot;</code> or <code>&quot;X--&quot;</code>, subtract <code>1</code> from <code>x</code>.</>,
              <>If the command matches anything else, raise a <code>ValueError</code> immediately so invalid input can never hide silently.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/bit_plus_plus.py
=== Bit++ Simulation (CF 282A) ===
['++X', 'X++', '--X'] -> 1
Caught invalid op cleanly: Unsupported statement: 'BAD'`}</div>
          <CodeReveal label="Trace the state loop on paper first, then reveal the Python solution.">
            <ProjectCode file="dsa-05/bit_plus_plus.py" />
          </CodeReveal>
        </article>
        <ResourceRowsList
          heading="Practice problem"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 282A · Bit++ (800)",
              meta: "Practice clean state updates with strict validation",
              href: "https://codeforces.com/problemset/problem/282/A",
            },
          ]}
        />
      </section>

      <section id="decision-guide" className="note-section">
        <h2><span className="sec-num">03</span> Pick the Right Structure</h2>
        <p>
          Before solving any new problem, pause and pick the simplest tool that
          matches the question being asked. Choosing the right data structure at
          the start often turns a slow nested loop into a clean single pass.
        </p>
        <SectionFigure
          src="/images/dsa-structure-picker.svg"
          alt="Decision flowchart mapping problem questions to list, set, dict, or guarded state loop."
          caption="FIG 03 · Start every problem by asking what the question needs: order (list), uniqueness (set), lookup or counts (dict), or step-by-step updates (state loop)."
        />
        <ResourceRowsList
          heading="Visual roadmap"
          items={[
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "See how Arrays & Hashing leads into Two Pointers, Sliding Window, and Stacks",
              href: "https://neetcode.io/roadmap",
            },
          ]}
        />
      </section>

      <section id="blind-recall" className="note-section">
        <h2><span className="sec-num">04</span> Blind Recall (2 Core Patterns)</h2>
        <p>
          <strong>Blind recall</strong> means closing your notes and rewriting a
          solution from a blank file with zero hints so you can be sure you
          genuinely understand it. Rather than memorizing exact variable names,
          focus on the <strong>invariant</strong>—the single rule inside the
          loop that must stay true at every step for the algorithm to work.
        </p>
        <ProblemBrief
          tag="RECALL CHALLENGE"
          title="Rebuild Both Core Patterns Cold From a Blank File"
          prompt="Close all notes and hints, then write both solutions from memory. First, implement Two Sum in a single O(n) pass using a complement dictionary. Second, implement Contains Duplicate using an early-exit seen set."
          samples={[
            { in: "two_sum([2,7,11,15], 9)", out: "[0, 1]" },
            { in: "contains_duplicate([1,2,3,1])", out: "True" },
          ]}
          twist="If you get stuck for more than two minutes, focus on recalling the key rule inside the loop rather than memorizing exact variable names."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Pattern</th><th>Structure</th><th>Speed</th><th>Core Rule to Remember</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Pair-Sum Lookup</strong></td><td><code>dict</code></td><td><code>O(n)</code></td><td>Check whether <code>target - value</code> is already stored before inserting the current index.</td></tr>
              <tr><td><strong>Duplicate Check</strong></td><td><code>set</code></td><td><code>O(n)</code></td><td>Check whether <code>value</code> is already in <code>seen</code> before calling <code>.add(value)</code>.</td></tr>
            </tbody>
          </table>
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Blank-File Recall Verification</h3>
            <span className="meta-chip blue">blind_recall_dsa.py</span>
          </div>
          <AlgoSteps
            variant="panel"
            verbs={["DICT", "SET"]}
            title="Recall Check · Core Invariants"
            complexity="Both O(n) time · O(n) space"
            steps={[
              <>For Pair-Sum Lookup, compute <code>need = target - v</code> and check whether <code>need</code> is already in your dictionary before saving <code>seen[v] = i</code>.</>,
              <>For Duplicate Check, verify whether <code>v</code> is already inside your set so you can return <code>True</code> immediately; otherwise add <code>v</code> and return <code>False</code> only after the loop ends.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-05/blind_recall_dsa.py
=== Blind Recall Check ===
Two Sum           : [0, 1]
Contains Duplicate: True`}</div>
          <CodeReveal label="Only peek at the solutions after you have attempted both from a blank file.">
            <ProjectCode file="dsa-05/blind_recall_dsa.py" />
          </CodeReveal>
        </article>
        <CodeReveal
          label="Run the local test suite once both recall functions are written."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="dsa-05/check_dsa05.py" />
        </CodeReveal>
        <div className="callout tip">
          <strong>What to explore next</strong>
          Once you can write both of these patterns smoothly from memory, you
          are ready to move on to 2D grid indexing and anagram frequency
          counting.
        </div>
        <ResourceRowsList
          heading="Recall targets"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Blind Re-solve)",
              meta: "Re-write from scratch without peeking at notes",
              href: "https://leetcode.com/problems/two-sum/",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #217 · Contains Duplicate (Blind Re-solve)",
              meta: "Re-write from scratch without peeking at notes",
              href: "https://leetcode.com/problems/contains-duplicate/",
            },
          ]}
        />
      </section>
    </>
  );
}
