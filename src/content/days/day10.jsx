import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day10Content() {
  return (
    <>
      <section id="lists" className="note-section">
        <h2><span className="sec-num">01</span> Lists, Methods &amp; Comprehensions</h2>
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

      <section id="watchlist" className="note-section">
        <h2><span className="sec-num">02</span> Watchlist Helper Lab</h2>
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

        <CodeReveal
          label="Local test suite — run python projects/day-10/check_day10.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-10/check_day10.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 02</strong>
          1D list indexing, row summing, and threshold counting are paired in{" "}
          <Link href="/days/dsa-02-1d-list-indexing-counting/">
            DSA 02: List Indexing
          </Link>
          .
        </div>
      </section>
    </>
  );
}
