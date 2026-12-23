import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
} from "@/components/LessonPrimitives";

export default function Day11Content() {
  return (
    <>
      <section id="dicts" className="note-section">
        <h2><span className="sec-num">01</span> Dictionary Views &amp; <code>.get()</code></h2>
        <p>
          A Python <strong>dictionary</strong> (<code>dict</code>) stores pairs
          of information as <code>key: value</code> entries—just like a real
          word dictionary pairs each word with its meaning. Because keys must be{" "}
          <strong>hashable</strong> (unchanging values such as strings, numbers,
          or tuples), Python can jump straight to any key&apos;s value in{" "}
          <code>O(1)</code> average time without scanning everything inside.
        </p>
        <p>
          When you want to inspect what is inside a dictionary, Python gives you
          three live <strong>view</strong> methods—<code>.keys()</code>,{" "}
          <code>.values()</code>, and <code>.items()</code>—plus a safe lookup
          method called <code>.get()</code> that returns a default value instead
          of crashing with a <code>KeyError</code> when a key is missing.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Method</th><th>What it gives you</th><th>Everyday beginner use</th></tr>
            </thead>
            <tbody>
              <tr><td><code>d.get(k, 0)</code></td><td>Returns <code>d[k]</code> if present, or <code>0</code> if missing.</td><td>Count items safely without crashing on a new key.</td></tr>
              <tr><td><code>d.items()</code></td><td>A view of all <code>(key, value)</code> pairs together.</td><td>Loop over or sort entries by their counts.</td></tr>
              <tr><td><code>d.keys()</code></td><td>A view containing every unique key in the dict.</td><td>Count unique words with <code>len(d.keys())</code>.</td></tr>
              <tr><td><code>d.values()</code></td><td>A view containing every stored value.</td><td>Add up all counts using <code>sum(d.values())</code>.</td></tr>
            </tbody>
          </table>
        </div>
        <ResourceRowsList
          heading="Python dictionaries reference"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Visually Explained: Python Dictionaries",
              meta: "Short visual guide to key-value pairs, lookup, and dict methods (10 min)",
              href: "https://www.youtube.com/watch?v=4t10v2QmTHU",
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
        <p>
          <strong>Word frequency</strong> simply means counting how many times
          each distinct word appears inside a piece of text. This classic
          beginner project puts <code>.get()</code>, <code>.items()</code>, and
          custom sorting together in one clean script.
        </p>

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Count and Rank Words From Most Frequent to Least"
          prompt="Given a sentence that may contain punctuation and mixed capitalization, count how often each word appears, ignore punctuation marks, and return the results sorted from highest count to lowest count (breaking ties alphabetically)."
          samples={[
            { in: "'Code fast, fast code!'", out: "code: 2, fast: 2" },
          ]}
          twist="Sorting by (-count, word) places larger counts first while keeping equal-count words in A-to-Z order."
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Compact Word-Frequency Script</h3>
            <span className="meta-chip blue">word_frequency.py</span>
          </div>
          <AlgoSteps
            variant="desk"
            verbs={["SPLIT", "CLEAN", "COUNT", "RANK"]}
            title="Algorithm · Word Frequency"
            steps={[
              <>Lowercase the text with <code>text.casefold()</code> and split it into raw words using <code>.split()</code>.</>,
              <>For each raw token, keep only letters and digits (<code>ch.isalnum()</code>) so commas and periods do not create duplicate words.</>,
              <>Update the dictionary safely using <code>counts[word] = counts.get(word, 0) + 1</code>.</>,
              <>Sort <code>counts.items()</code> by <code>(-pair[1], pair[0])</code> so the highest counts appear first and ties are ordered alphabetically.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-11/word_frequency.py
=== Word-Frequency Counter (Day 11) ===
Unique: 8 | Total: 11
  code: 3
  fast: 2
  data: 1
  into: 1
  scales: 1`}</div>
          <CodeReveal label="Try writing the word counter yourself before revealing the code.">
            <ProjectCode file="day-11/word_frequency.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite when your counter is working."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-11/check_day11.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 03</strong>
          When you are comfortable using dictionaries, visit{" "}
          <Link href="/days/dsa-03-counting-dict-lookup/">
            DSA 03: Dictionary Lookup
          </Link>{" "}
          to see how hashing achieves <code>O(1)</code> lookups and solves Two Sum
          in a single pass.
        </div>
      </section>
    </>
  );
}
