import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa02Content() {
  return (
    <>
      <section id="hash-map" className="note-section">
        <h2><span className="sec-num">01</span> Build <code>SimpleHashMap</code> (Buckets + Chaining)</h2>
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
          caption="FIG 01 · Separate chaining: when 'dab' collides with 'bad' at bucket 8, both [key, value] pairs sit inside bucket 8's list."
        />
        <SectionFigure
          src="/images/ref-hash-chaining-lookup.png"
          alt="Lookup diagram checking the first entry bad, skipping it, matching dab, and circling its value pat."
          caption="FIG 02 · Looking up 'dab' hashes straight to bucket 8, then scans only that bucket's pairs linearly to return 'pat'."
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
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/simple_hash_map.py
=== SimpleHashMap (Day 10) ===
size=3, load_factor=0.75
get('ab')='first', get('ba')='second'
bucket[0] -> [['cat', 'meow']]
bucket[1] -> []
bucket[2] -> []
bucket[3] -> [['ab', 'first'], ['ba', 'second']]`}</div>
          <SleekDrawer title="Reveal Reference Implementation (Try Building First!)" pill="SOLUTION">
            <ProjectCode file="dsa-02/simple_hash_map.py" />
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
        <h2><span className="sec-num">02</span> LeetCode #242: Valid Anagram</h2>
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
            <h3>DSA Lab 2: Verify #242 Valid Anagram</h3>
            <span className="meta-chip blue">valid_anagram.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-02/valid_anagram.py
=== LeetCode #242 Valid Anagram ===
'anagram' vs 'nagaram' -> True
'rat' vs 'car' -> False
'aacc' vs 'ccac' -> False`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Solving First!)" pill="SOLUTION">
            <ProjectCode file="dsa-02/valid_anagram.py" />
          </SleekDrawer>
        </article>

        <ProjectCode file="dsa-02/check_dsa02.py" />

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
