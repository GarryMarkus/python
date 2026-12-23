import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day10Content() {
  return (
    <>
      <section id="lists" className="note-section">
        <h2><span className="sec-num">01</span> Lists, Methods &amp; Comprehensions</h2>
        <p>
          A Python <strong>list</strong> is an ordered container that you can
          freely change after creating it—programmers call that property{" "}
          <strong>mutable</strong>. Because lists can be modified directly,
          Python follows a helpful habit: methods that change a list{" "}
          <strong>in place</strong> (such as <code>.append()</code> and{" "}
          <code>.sort()</code>) return <code>None</code> to remind you the
          original list was updated, whereas functions like <code>sorted()</code>{" "}
          build and return a brand-new list.
        </p>
        <p>
          A <strong>list comprehension</strong> is simply a compact, readable
          one-line shortcut for creating a new list by transforming or filtering
          every item from an existing sequence. Instead of creating an empty
          list and calling <code>.append()</code> inside a multi-line loop, you
          describe the new list directly inside square brackets.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Operation</th><th>What it does</th><th>What it returns</th></tr>
            </thead>
            <tbody>
              <tr><td><code>items.append(x)</code></td><td>Adds <code>x</code> to the very end of the list.</td><td><code>None</code> (changes in place)</td></tr>
              <tr><td><code>items.pop(i)</code></td><td>Removes the item at index <code>i</code> (or the last item if blank).</td><td>The removed item</td></tr>
              <tr><td><code>items.sort(key=str.casefold)</code></td><td>Sorts items alphabetically while ignoring upper/lower case.</td><td><code>None</code> (changes in place)</td></tr>
              <tr><td><code>enumerate(items, start=1)</code></td><td>Pairs each item with a 1-based counter as you loop.</td><td><code>(number, item)</code> pairs</td></tr>
              <tr><td><code>[expr for x in items if cond]</code></td><td>Creates a new filtered or transformed list in one line.</td><td>A brand-new <code>list</code></td></tr>
            </tbody>
          </table>
        </div>
        <SectionFigure
          src="/images/ref-listcomp-codes.png"
          alt="Interactive Python example turning a string of currency symbols into a list of Unicode code points using a list comprehension."
          caption="FIG 01 · A list comprehension makes your goal obvious at a glance: build a brand-new list of results without extra boilerplate."
        />
        <ResourceRowsList
          heading="Python lists & comprehensions"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Visually Explained: Python Lists",
              meta: "Short visual guide to list indexing, methods, and mutations (9 min)",
              href: "https://www.youtube.com/watch?v=spjE6cmV1Cs",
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
        <p>
          In this lab you will build a small <strong>in-memory</strong> movie
          watchlist helper—meaning the titles live inside a Python list while
          the script runs, without needing any files or database yet. This lets
          you practice every core list method together inside one useful tool.
        </p>

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Manage a Clean, Numbered Movie Watchlist"
          prompt="Write small helper functions to add movie titles, remove a title by its 1-based menu number, sort titles without caring about capitalization, search for matching titles, and print a numbered list."
          samples={[
            { in: "remove_at(list, 2)", out: "pops 'Blade Runner 2049'" },
            { in: "filter_titles(list, 'dune')", out: "['Dune']" },
          ]}
          twist="Reject blank movie titles cleanly by raising a ValueError instead of storing empty strings."
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Minimal In-Memory Watchlist</h3>
            <span className="meta-chip blue">watchlist.py</span>
          </div>
          <AlgoSteps
            variant="ledger"
            verbs={["ADD", "POP", "SORT", "SHOW"]}
            title="Algorithm · Watchlist Helpers"
            steps={[
              <>In <code>add_title</code>, trim extra spaces with <code>.strip()</code>, raise a <code>ValueError</code> if the result is empty, and append the clean title.</>,
              <>In <code>remove_at</code>, convert the 1-based menu number to a 0-based index and remove it with <code>.pop(position - 1)</code>.</>,
              <>In <code>sort_titles</code>, sort in place with <code>key=str.casefold</code>; in <code>filter_titles</code>, return matches using a list comprehension.</>,
              <>In <code>format_watchlist</code>, number each movie starting from <code>1</code> using <code>enumerate(watchlist, start=1)</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-10/watchlist.py
=== Watchlist Helper (Day 10) ===
1. Arrival
2. Blade Runner 2049
3. Dune
4. Interstellar

Watched & popped: Blade Runner 2049
Matches for 'dune': ['Dune']`}</div>
          <CodeReveal label="Try building each helper function yourself before revealing the solution.">
            <ProjectCode file="day-10/watchlist.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite to verify every watchlist helper."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-10/check_day10.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 02</strong>
          Now that you can work smoothly with Python lists, explore{" "}
          <Link href="/days/dsa-02-1d-list-indexing-counting/">
            DSA 02: List Indexing
          </Link>{" "}
          to see how lists sit in memory and why front insertions cost more steps.
        </div>
      </section>
    </>
  );
}
