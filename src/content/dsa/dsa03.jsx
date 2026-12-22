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
      <section id="two-sum" className="note-section">
        <h2><span className="sec-num">01</span> LeetCode #1: Two Sum (<code>O(n)</code> Complement Map)</h2>
        <p>
          Given <code>nums</code> and <code>target</code>, return the indices of
          two <strong>distinct</strong> elements that add up to{" "}
          <code>target</code>. Instead of nested loops (<code>O(n^2)</code>),
          store each seen number’s index in a dict and ask: “Have I already seen{" "}
          <code>target - value</code>?”
        </p>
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
            <h3>DSA Lab 1: One-Pass Complement Lookup</h3>
            <span className="meta-chip blue">two_sum.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/two_sum.py
=== LeetCode #1 Two Sum ===
nums=[2, 7, 11, 15], target=9 -> [0, 1]
nums=[3, 2, 4], target=6 -> [1, 2]
nums=[3, 3], target=6 -> [0, 1]`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="dsa-03/two_sum.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Practice #1 Two Sum"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #1: Two Sum",
              meta: "Submit your single-pass O(n) complement dict solution",
              href: "https://leetcode.com/problems/two-sum/",
            },
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "Track Arrays & Hashing progress from #217 → #242 → #1 → #49",
              href: "https://neetcode.io/roadmap",
            },
          ]}
        />
      </section>

      <section id="group-anagrams" className="note-section">
        <h2><span className="sec-num">02</span> LeetCode #49: Group Anagrams (26-Char Tuple Key)</h2>
        <p>
          Two lowercase words are anagrams iff their 26 letter counts match.
          Because Python dict keys must be <strong>hashable</strong>, a mutable{" "}
          <code>list</code> cannot be a key—convert it with{" "}
          <code>tuple(counts)</code> first.
        </p>
        <SectionFigure
          src="/images/ref-hashable-tuple-vs-list.png"
          alt="REPL demonstrating hash((1, 2, (30, 40))) succeeding while hash((1, 2, [30, 40])) raises TypeError: unhashable type list."
          caption="FIG 01 · Any list inside a key makes it unhashable (TypeError). Convert the 26-slot count list to a tuple of ints."
        />
        <SectionFigure
          src="/images/python-group-anagrams-key.svg"
          alt="Diagram showing eat, tea, and ate mapping to the same 26-char count tuple key and grouping into one bucket, while tan maps to a separate key."
          caption="FIG 02 · Every word hashes in O(k) to its 26-int tuple signature, grouping anagrams together without sorting each word."
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Group Anagrams &amp; Verify</h3>
            <span className="meta-chip blue">group_anagrams.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-03/group_anagrams.py
=== LeetCode #49 Group Anagrams ===
[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="dsa-03/group_anagrams.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-03/check_dsa03.py" />
        <ResourceRowsList
          heading="Practice #49 & guided walkthrough"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #49: Group Anagrams",
              meta: "Submit your O(n * k) 26-char count tuple solution",
              href: "https://leetcode.com/problems/group-anagrams/",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Stoney Codes · 70 LeetCode Problems (Full Course)",
              meta: "Walkthrough covering Two Sum (#1) and Group Anagrams (#49)",
              href: "https://www.youtube.com/watch?v=pkYVOmU3MgA",
            },
          ]}
        />
      </section>
    </>
  );
}
