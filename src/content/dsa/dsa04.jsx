import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa04Content() {
  return (
    <>
      <section id="distinct-counting" className="note-section">
        <h2><span className="sec-num">01</span> Deduplicating with <code>set()</code> &amp; Distinct Parity</h2>
        <p>
          Paired with Python Day 12 (sets &amp; tuples). Whenever a problem asks
          &ldquo;how many unique items exist?&rdquo; or &ldquo;are there any
          repeats?&rdquo;, converting to a <code>set</code> collapses duplicates
          in one line at <code>O(n)</code> average cost.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Count Needed Unique Items</h3>
            <span className="meta-chip blue">horseshoe.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/horseshoe.py
=== Horseshoe (CF 228A · Set Uniqueness) ===
[1, 7, 3, 3] -> buy 1
[7, 7, 7, 7] -> buy 3
[1, 2, 3, 4] -> buy 0`}</div>
          <SleekDrawer title="Reveal Reference Solution" pill="SOLUTION">
            <ProjectCode file="dsa-04/horseshoe.py" />
          </SleekDrawer>
        </article>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Distinct Character Parity</h3>
            <span className="meta-chip blue">boy_or_girl.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/boy_or_girl.py
=== Boy or Girl (CF 236A · Distinct Parity) ===
wjmzbmr      (6 distinct) -> CHAT WITH HER!
xiaodao      (5 distinct) -> IGNORE HIM!
sevenkplus   (8 distinct) -> CHAT WITH HER!`}</div>
          <SleekDrawer title="Reveal Reference Solution" pill="SOLUTION">
            <ProjectCode file="dsa-04/boy_or_girl.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Set uniqueness warm-ups"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 228A · Is your horseshoe on the other hoof? (800)",
              meta: "Compute 4 - len(set(colors))",
              href: "https://codeforces.com/problemset/problem/228/A",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 236A · Boy or Girl (800)",
              meta: "Check whether len(set(username)) is even or odd",
              href: "https://codeforces.com/problemset/problem/236/A",
            },
          ]}
        />
      </section>

      <section id="duplicate-detection" className="note-section">
        <h2><span className="sec-num">02</span> Duplicate Detection with a Seen Set (<code>O(n)</code>)</h2>
        <p>
          Unlike pair-sum lookup (which needs indices), duplicate detection only
          needs yes/no membership. Check <code>if value in seen: return True</code>{" "}
          to exit early on the very first repeat.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 3: Early-Exit Seen Set</h3>
            <span className="meta-chip blue">contains_duplicate.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-04/contains_duplicate.py
=== Contains Duplicate (LC #217 · Seen Set) ===
[1, 2, 3, 1] -> True
[1, 2, 3, 4] -> False
[1, 1, 1, 3, 3, 4] -> True`}</div>
          <SleekDrawer title="Reveal Reference Solution" pill="SOLUTION">
            <ProjectCode file="dsa-04/contains_duplicate.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-04/check_dsa04.py" />
        <ResourceRowsList
          heading="Core Easy practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #217 · Contains Duplicate (Easy)",
              meta: "Submit your O(n) seen-set solution",
              href: "https://leetcode.com/problems/contains-duplicate/",
            },
          ]}
        />
      </section>
    </>
  );
}
