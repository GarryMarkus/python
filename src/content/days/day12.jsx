import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  CodeReveal,
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day12Content() {
  return (
    <>
      <section id="sets" className="note-section">
        <h2><span className="sec-num">01</span> Sets &amp; Math Operators</h2>
        <p>
          <strong>Sets</strong> store unique hashable elements with{" "}
          <code>O(1)</code> average membership tests and mathematical set
          operators. Note: write <code>set()</code> for an empty set because{" "}
          <code>&#123;&#125;</code> creates an empty dict.
        </p>
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams comparing A | B (union), A & B (intersection), A - B (difference), and A ^ B (symmetric difference)."
          caption="FIG 01 · Visual map of Python's four infix set operators: | union, & intersection, - only in A, ^ in either but not both."
        />
        <ResourceRowsList
          heading="Official tuples & sets reference"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Data Structures (Tuples & Sets)",
              meta: "Official guide to tuple packing/unpacking, immutability, and set operations",
              href: "https://docs.python.org/3/tutorial/datastructures.html",
            },
          ]}
        />
      </section>

      <section id="tuples" className="note-section">
        <h2><span className="sec-num">02</span> Tuples, Immutability &amp; Unpacking</h2>
        <p>
          <strong>Tuples</strong> are immutable, fixed-length sequences ideal
          for records (coordinates, database rows, multi-value returns). Use{" "}
          <strong>unpacking</strong> instead of magic numeric indexes—and
          capture leftover elements into a list with <code>*rest</code>.
        </p>
        <SectionFigure
          src="/images/ref-tuple-unpacking.png"
          alt="Interactive Python session unpacking lax_coordinates = (33.9425, -118.408056) into latitude, longitude."
          caption="FIG 02 · Parallel assignment unpacks a 2-tuple directly into named variables without writing [0] and [1]."
        />
        <div className="callout warn">
          <strong>Relative immutability of tuples</strong>
          A tuple’s slots can never be reassigned, but if a slot holds a mutable
          list (like <code>t = (1, [2, 3])</code>), that inner list can still
          be mutated—making <code>t</code> unhashable (<code>TypeError</code>).
        </div>
        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Set Math &amp; Tuple Unpacking</h3>
            <span className="meta-chip blue">sets_and_tuples.py</span>
          </div>
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-12/sets_and_tuples.py
=== Sets & Tuples (Day 12) ===
Union       : ['dicts', 'functions', 'git', 'lists', 'loops', 'sets', 'strings', 'venv']
Intersection: ['functions']
Only Week 1 : ['git', 'strings', 'venv']
Either only : ['dicts', 'git', 'lists', 'loops', 'sets', 'strings', 'venv']
Grace (1906) -> New York, Compilers`}</div>
          <SleekDrawer title="Reveal Reference Solution (Try Coding First!)" pill="SOLUTION">
            <ProjectCode file="day-12/sets_and_tuples.py" />
          </SleekDrawer>
        </article>

        <CodeReveal
          label="Local test suite — run python projects/day-12/check_day12.py"
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-12/check_day12.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 04</strong>
          Set uniqueness, distinct parity, and duplicate detection are paired in{" "}
          <Link href="/days/dsa-04-set-uniqueness-duplicates/">
            DSA 04: Sets &amp; Duplicates
          </Link>
          .
        </div>
      </section>
    </>
  );
}
