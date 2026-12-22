import { ProjectCode } from "@/components/ProjectCode";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Dsa01Content() {
  return (
    <>
      <section id="approach" className="note-section">
        <h2><span className="sec-num">01</span> Plain-English Approach &amp; <code>O(1)</code> vs <code>O(n)</code></h2>
        <p>
          Before writing a single line of Python, write a <strong>2-sentence
          plain-English rule</strong> and test the smallest tricky input on
          paper. Then ask: does this run in constant steps (<code>O(1)</code>)
          or scale with the length of the input (<code>O(n)</code>)?
        </p>
        <SectionFigure
          src="/images/ref-big-o-quadratic-vs-linear.png"
          alt="Coordinate grid comparing steep quadratic n^2 growth curve against linear lines n, 2n, 3n, and 4n."
          caption="FIG 01 · Keep complexity concrete first: O(1) runs a fixed formula, O(n) reads the input linearly, and O(n^2) explodes on nested scans."
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Day</th><th>Python Pair</th><th>DSA Focus</th><th>Schedule Note</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Tue Dec 22</strong></td><td><code>for</code> loops &amp; slicing</td><td>Plain-English + <code>O(1)</code> vs <code>O(n)</code></td><td>Half-day</td></tr>
              <tr><td><strong>Wed Dec 23</strong></td><td>Lists &amp; comprehensions</td><td>1D list indexing &amp; counting</td><td>Half-day (2D deferred)</td></tr>
              <tr><td><strong>Thu Dec 24</strong></td><td>Rest (<code>0h</code>)</td><td>Full recovery (<code>0m</code>)</td><td>Coaching / Rest</td></tr>
              <tr><td><strong>Fri Dec 25</strong></td><td>Dicts (<code>.get()</code>, <code>.items()</code>)</td><td>Counting &amp; dict lookup</td><td>Half-day</td></tr>
              <tr><td><strong>Sat Dec 26</strong></td><td>Sets &amp; Tuples</td><td>Set uniqueness &amp; duplicates</td><td>AM only</td></tr>
              <tr><td><strong>Sun Dec 27</strong></td><td>Error handling (<code>try</code>/<code>except</code>)</td><td>Light simulation &amp; blind recall</td><td>AM only</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="parity-check" className="note-section">
        <h2><span className="sec-num">02</span> Parity &amp; Boundary Checks (<code>O(1)</code>)</h2>
        <p>
          <strong>Plain-English rule:</strong> split a weight into two positive
          even integers only when it is even <strong>and</strong> strictly greater
          than <code>2</code>. Test the trap case <code>w = 2</code> first:
          <code>2 = 1 + 1</code> (both odd), so the answer is <code>NO</code>.
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 1: Constant-Time Parity Check</h3>
            <span className="meta-chip blue">watermelon.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/watermelon.py
=== Watermelon (CF 4A · O(1)) ===
w=2   -> NO
w=4   -> YES
w=5   -> NO
w=8   -> YES
w=100 -> YES`}</div>
          <SleekDrawer title="Reveal Reference Solution (Think First!)" pill="SOLUTION">
            <ProjectCode file="dsa-01/watermelon.py" />
          </SleekDrawer>
        </article>
        <ResourceRowsList
          heading="Warm-up practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 4A · Watermelon (800)",
              meta: "Test your O(1) parity check and the w = 2 boundary case",
              href: "https://codeforces.com/problemset/problem/4/A",
            },
          ]}
        />
      </section>

      <section id="string-abbrev" className="note-section">
        <h2><span className="sec-num">03</span> Length Check &amp; String Abbreviation (<code>O(n)</code>)</h2>
        <p>
          <strong>Plain-English rule:</strong> keep any word of length{" "}
          <code>10</code> or less untouched. For longer words, glue together
          the first character (<code>w[0]</code>), the count of middle
          characters (<code>len(w) - 2</code>), and the last character
          (<code>w[-1]</code>).
        </p>
        <article className="lab-card">
          <div className="lab-head">
            <h3>DSA Lab 2: String Length &amp; Slicing</h3>
            <span className="meta-chip blue">way_too_long_words.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/dsa-01/way_too_long_words.py
=== Way Too Long Words (CF 71A · O(n)) ===
word -> word
characters -> characters
localization -> l10n
internationalization -> i18n
pneumonoultramicroscopicsilicovolcanoconiosis -> p43s`}</div>
          <SleekDrawer title="Reveal Reference Solution (Think First!)" pill="SOLUTION">
            <ProjectCode file="dsa-01/way_too_long_words.py" />
          </SleekDrawer>
        </article>
        <ProjectCode file="dsa-01/check_dsa01.py" />
        <ResourceRowsList
          heading="Warm-up practice"
          items={[
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Codeforces 71A · Way Too Long Words (800)",
              meta: "Check length boundary 10 vs 11 and practice negative indexing",
              href: "https://codeforces.com/problemset/problem/71/A",
            },
          ]}
        />
      </section>
    </>
  );
}
