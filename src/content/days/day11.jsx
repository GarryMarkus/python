import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  CodeReveal,
  ResourceRowsList,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day11Content() {
  return (
    <>
      <section id="dicts" className="note-section">
        <h2><span className="sec-num">01</span> Dictionary Views &amp; <code>.get()</code></h2>
        <p>
          A Python <code>dict</code> maps unique hashable keys to values in{" "}
          <code>O(1)</code> average time. Four view and lookup methods power
          almost every real script:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Method</th><th>What it returns</th><th>Everyday use</th></tr>
            </thead>
            <tbody>
              <tr><td><code>d.get(k, 0)</code></td><td><code>d[k]</code> if present, else <code>0</code></td><td>Increment counts without <code>KeyError</code></td></tr>
              <tr><td><code>d.items()</code></td><td>View of <code>(key, value)</code> pairs</td><td>Loop over or sort entries by count</td></tr>
              <tr><td><code>d.keys()</code></td><td>View of keys</td><td>Count unique words (<code>len(d.keys())</code>)</td></tr>
              <tr><td><code>d.values()</code></td><td>View of values</td><td>Total words (<code>sum(d.values())</code>)</td></tr>
            </tbody>
          </table>
        </div>
        <ResourceRowsList
          heading="Python dictionaries reference"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 2: Loops & Dictionaries",
              meta: "Walkthrough of key-value lookups and iteration over dicts",
              href: "https://youtu.be/-7xg8pGcP6w",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Data Structures (Dictionaries)",
              meta: "Official guide to dict operations, views, and looping idioms",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <section id="word-freq" className="note-section">
        <h2><span className="sec-num">02</span> Compact Word-Frequency Lab</h2>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Compact Word-Frequency Script</h3>
            <span className="meta-chip blue">word_frequency.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              Normalize text with <code>text.casefold().split()</code>, strip
              punctuation keeping <code>ch.isalnum()</code>, and accumulate via{" "}
              <code>counts[word] = counts.get(word, 0) + 1</code>.
            </li>
            <li>
              Rank results with{" "}
              <code>sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))</code>{" "}
              (highest count first, then alphabetical tie-break).
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-11/word_frequency.py
=== Word-Frequency Counter (Day 11) ===
Unique: 8 | Total: 11
  code: 3
  fast: 2
  data: 1
  into: 1
  scales: 1`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-11/word_frequency.py" />
          </SleekDrawer>
        </article>

        <CodeReveal
          label="Local test suite — run python projects/day-11/check_day11.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-11/check_day11.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 03</strong>
          Character counting and <code>O(n^2)</code> vs <code>O(n)</code>{" "}
          dictionary lookup are paired in{" "}
          <Link href="/days/dsa-03-counting-dict-lookup/">
            DSA 03: Dictionary Lookup
          </Link>
          .
        </div>
      </section>
    </>
  );
}
