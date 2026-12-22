import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa03Content() {
  return (
    <>
      <section id="case-counting" className="note-section">
        <h2><span className="sec-num">01</span> Character Counting with <code>dict.get()</code></h2>
        <p>
          Paired with Python Day 11 (dictionaries: <code>.get()</code>,{" "}
          <code>.items()</code>) after Thursday&apos;s rest day. Tally uppercase
          vs lowercase characters in one <code>O(n)</code> pass, and convert to
          uppercase only when uppercase strictly wins (ties go lowercase).
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count &amp; Tie-Break</h3>
            <span className="meta-chip blue">word_case.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/word_case.py
=== Word Case (CF 59A · Counting Dict) ===
HoUse -> house
ViP -> VIP
maTRIx -> matrix`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="dsa-03/word_case.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Warm-up practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 59A · Word (800)",
              meta: "Practice counting with dict.get() and strict tie-breaking",
              href: "https://codeforces.com/problemset/problem/59/A",
            },
          ]}
        />
      </section>

      <section id="complement-map" className="note-section">
        <h2><span className="sec-num">02</span> Brute Force (<code>O(n^2)</code>) vs Complement Dict (<code>O(n)</code>)</h2>
        <p>
          First verify the problem with nested loops so you understand every
          pair check. Then trade <code>O(n)</code> memory for a dictionary
          storing <code>value -&gt; index</code> so each step asks in{" "}
          <code>O(1)</code> average time: &ldquo;Have I already seen{" "}
          <code>target - value</code>?&rdquo;
        </p>
        <SectionFigure
          src="/images/ref-has-duplicate-nested.png"
          alt="Nested for loops comparing array[i] and array[j] across every pair of indices."
          caption="FIG 01 · Nested loops inspect pairs repeatedly in O(n^2) time; replacing the inner scan with a dict lookup cuts time to O(n)."
        />
        <CodeBlock
          title="Pattern · Check Complement BEFORE Storing"
          code={`seen_index: dict[int, int] = {}
for index, value in enumerate(nums):
    complement = target - value
    if complement in seen_index:
        return [seen_index[complement], index]
    seen_index[value] = index`}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Pair-Sum Lookup Comparison</h3>
            <span className="meta-chip blue">two_sum.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/two_sum.py
=== Two Sum (LC #1 · O(n^2) vs O(n) Map) ===
nums=[2, 7, 11, 15], target=9 -> brute=[0, 1] | map=[0, 1]
nums=[3, 2, 4], target=6 -> brute=[1, 2] | map=[1, 2]
nums=[3, 3], target=6 -> brute=[0, 1] | map=[0, 1]`}</div>
          <SleekDrawer title="Reveal Both Solutions (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="dsa-03/two_sum.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-03/check_dsa03.py" />
        <ResourceRowsList
          heading="Core Easy practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1 · Two Sum (Easy)",
              meta: "Compare brute force vs single-pass O(n) complement map",
              href: "https://leetcode.com/problems/two-sum/",
            },
          ]}
        />
      </section>
    </>
  );
}
