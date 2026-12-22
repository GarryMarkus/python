import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day10Content() {
  return (
    <>
      <section id="lists" className="note-section">
        <h2><span className="sec-num">01</span> Lists, Methods, Comprehensions &amp; Watchlist</h2>
        <p>
          A Python <code>list</code> is an ordered, mutable container. Remember
          the mutability signal: methods that change a list in place (like{" "}
          <code>.append()</code> and <code>.sort()</code>) return{" "}
          <code>None</code>, whereas <code>sorted()</code> and list
          comprehensions build and return a brand-new list.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operation</th><th>What it does</th><th>Return value</th></tr>
            </thead>
            <tbody>
              <tr><td><code>items.append(x)</code></td><td>Adds <code>x</code> to the end</td><td><code>None</code> (in place)</td></tr>
              <tr><td><code>items.pop(i)</code></td><td>Removes item at index <code>i</code> (default last)</td><td>The removed item</td></tr>
              <tr><td><code>items.sort(key=str.casefold)</code></td><td>Sorts in place (case-insensitive)</td><td><code>None</code> (in place)</td></tr>
              <tr><td><code>enumerate(items, start=1)</code></td><td>Yields <code>(number, item)</code> pairs</td><td>Iterator of tuples</td></tr>
              <tr><td><code>[expr for x in items if cond]</code></td><td>Builds a transformed/filtered list</td><td>New <code>list</code></td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-listcomp-codes.png"
          alt="Interactive Python example turning a string of currency symbols into a list of Unicode code points using a list comprehension."
          caption="FIG 01 · A list comprehension makes intent explicit: its sole job is building a new list (codes) without manual .append() boilerplate."
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Minimal In-Memory Watchlist</h3>
            <span className="meta-chip blue">watchlist.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              <code>add_title(watchlist, title)</code> cleans spaces and appends
              via <code>.append()</code> (raising <code>ValueError</code> on
              blanks).
            </li>
            <li>
              <code>remove_at(watchlist, position)</code> pops a 1-based item
              via <code>.pop(position - 1)</code>.
            </li>
            <li>
              <code>sort_titles</code> sorts in place with{" "}
              <code>key=str.casefold</code>; <code>filter_titles</code> matches
              queries with a list comprehension; <code>format_watchlist</code>{" "}
              numbers entries using <code>enumerate(..., start=1)</code>.
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-10/watchlist.py
=== Watchlist Helper (Day 10) ===
1. Arrival
2. Blade Runner 2049
3. Dune
4. Interstellar

Watched & popped: Blade Runner 2049
Matches for 'dune': ['Dune']`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-10/watchlist.py" />
          </SleekDrawer>
        </article>

        <ResourceRowsList
          heading="Python lists & comprehensions"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 2: Loops & Lists",
              meta: "Walkthrough of list iteration, indexing, and everyday list patterns",
              href: "https://youtu.be/-7xg8pGcP6w",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Data Structures (Lists)",
              meta: "Official reference for .append(), .pop(), .sort(), and listcomps",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">PART 02 · DSA DAY 2: HASH MAPS &amp; #242</div>

      <section id="hash-map" className="note-section">
        <h2><span className="sec-num">02</span> Build <code>SimpleHashMap</code> (Buckets + Chaining)</h2>
        <p>
          Under the hood, a hash map allocates a list of <strong>buckets</strong>{" "}
          and runs a hash function modulo <code>capacity</code> to pick a bucket
          index. When two distinct keys land in the same bucket (a{" "}
          <strong>collision</strong>), <strong>separate chaining</strong> stores
          both <code>[key, value]</code> pairs inside that bucket’s list.
        </p>
        <SectionFigure
          src="/images/ref-hash-chaining-bucket.png"
          alt="Hash table array showing cell 8 holding a nested list of two key-value pairs: bad->evil and dab->pat."
          caption="FIG 02 · Separate chaining: when 'dab' collides with 'bad' at bucket 8, both [key, value] pairs sit inside bucket 8's list."
        />
        <SectionFigure
          src="/images/ref-hash-chaining-lookup.png"
          alt="Lookup diagram checking the first entry bad, skipping it, matching dab, and circling its value pat."
          caption="FIG 03 · Looking up 'dab' hashes straight to bucket 8, then scans only that bucket's pairs linearly to return 'pat'."
        />

        <div className="callout tip">
          <strong>Rule of thumb: Load factor &le; 0.7</strong>
          If every key lands in one bucket, lookups degrade from{" "}
          <code>O(1)</code> average to <code>O(n)</code> worst case. Real hash
          tables resize when <code>size / capacity</code> grows past roughly{" "}
          <code>0.7</code> (7 elements per 10 buckets) to keep chains short.
        </div>

        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Implement <code>SimpleHashMap</code> From Scratch</h3>
            <span className="meta-chip blue">simple_hash_map.py</span>
          </div>
          <ol className="lab-req-list">
            <li>
              Initialize <code>buckets = [[] for _ in range(capacity)]</code>{" "}
              (never <code>[[]] * capacity</code>, which aliases one shared
              list across every bucket!).
            </li>
            <li>
              Implement <code>put(key, value)</code> (overwrite if key exists,
              else append <code>[key, value]</code>), <code>get(key, default)</code>,
              <code>delete(key)</code>, <code>load_factor()</code>,{" "}
              <code>__len__</code>, and <code>__contains__</code>.
            </li>
            <li>
              Verify forced collision handling with <code>&quot;ab&quot;</code>{" "}
              and <code>&quot;ba&quot;</code> (same character-code sum).
            </li>
          </ol>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-10/simple_hash_map.py
=== SimpleHashMap (Day 10) ===
size=3, load_factor=0.75
get('ab')='first', get('ba')='second'
bucket[0] -> [['cat', 'meow']]
bucket[1] -> []
bucket[2] -> []
bucket[3] -> [['ab', 'first'], ['ba', 'second']]`}</div>
          <SleekDrawer title="Reveal Reference Implementation (Try Building First!)" pill="SOLUTION">
            <ProjectCode file="day-10/simple_hash_map.py" />
          </SleekDrawer>
        </article>

        <ResourceRowsList
          heading="DSA roadmap"
          items={[
            {
              badgeLabel: "Roadmap",
              badgeVariant: "article",
              title: "NeetCode Roadmap",
              meta: "Continue Arrays & Hashing after building your first hash map",
              href: "https://neetcode.io/roadmap",
            },
          ]}
        />
      </section>

      <section id="valid-anagram" className="note-section">
        <h2><span className="sec-num">03</span> LeetCode #242: Valid Anagram</h2>
        <p>
          Two strings <code>s</code> and <code>t</code> are anagrams when they
          use the exact same characters with the exact same frequencies. Return{" "}
          <code>False</code> immediately if <code>len(s) != len(t)</code>.
        </p>
        <CodeBlock
          title="Pattern · Frequency Counting with dict.get()"
          code={`counts: dict[str, int] = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1

for ch in t:
    if ch not in counts:
        return False
    counts[ch] -= 1
    if counts[ch] == 0:
        del counts[ch]

return not counts  # True iff every count balanced back to zero`}
        />
        <p>
          Sorting both strings (<code>sorted(s) == sorted(t)</code>) is clean
          and short, but runs in <code>O(n log n)</code> time. Counting with a
          hash map runs in <code>O(n)</code> time using <code>O(k)</code> extra
          space (where <code>k</code> is the number of distinct characters).
        </p>

        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: Verify Watchlist, SimpleHashMap &amp; #242</h3>
            <span className="meta-chip blue">valid_anagram.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-10/valid_anagram.py
=== LeetCode #242 Valid Anagram ===
'anagram' vs 'nagaram' -> True
'rat' vs 'car' -> False
'aacc' vs 'ccac' -> False`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="day-10/valid_anagram.py" />
          </SleekDrawer>
        </article>

        <ProjectCode file="day-10/check_day10.py" />

        <ResourceRowsList
          heading="Practice problem & walkthrough"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "LeetCode #242: Valid Anagram",
              meta: "Submit your O(n) frequency-count solution on LeetCode",
              href: "https://leetcode.com/problems/valid-anagram/",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Stoney Codes · 70 LeetCode Problems (Full Course)",
              meta: "Arrays & Hashing walkthrough covering frequency maps",
              href: "https://www.youtube.com/watch?v=pkYVOmU3MgA",
            },
          ]}
        />
      </section>
    </>
  );
}
