import { ProjectCode } from "@/components/ProjectCode";
import { SiteLink as Link } from "@/components/SiteLink";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
  SectionFigure,
} from "@/components/LessonPrimitives";

export default function Day12Content() {
  return (
    <>
      <section id="sets" className="note-section">
        <h2><span className="sec-num">01</span> Sets &amp; Math Operators</h2>
        <p>
          A Python <strong>set</strong> is an unordered collection that never
          allows duplicate items. That makes sets ideal whenever you want to
          remove repeats, test whether an item is present in <code>O(1)</code>{" "}
          average time, or compare two groups using familiar math operators like
          union (everything in either group) and intersection (only items in
          both groups).
        </p>
        <p>
          Be careful when creating an empty set: always write{" "}
          <code>set()</code>, because writing empty curly braces{" "}
          <code>&#123;&#125;</code> creates an empty dictionary in Python
          instead.
        </p>
        <SectionFigure
          src="/images/python-set-operations.svg"
          alt="Four Venn diagrams comparing A | B (union), A & B (intersection), A - B (difference), and A ^ B (symmetric difference)."
          caption="FIG 01 · Use | for union (all items), & for intersection (shared items), - for difference (only in A), and ^ for items in either group but not both."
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
          A <strong>tuple</strong> is an ordered collection that cannot be
          changed once created—a property called <strong>immutability</strong>.
          Because their contents stay fixed, tuples are perfect for small
          records whose fields belong together, such as GPS coordinates,
          database rows, or returning multiple values from a function.
        </p>
        <p>
          <strong>Unpacking</strong> means assigning every item in a tuple
          straight into clearly named variables on a single line instead of
          writing cryptic index numbers like <code>point[0]</code> and{" "}
          <code>point[1]</code>. If a tuple has extra items at the end, you can
          capture them cleanly into a list using a starred name such as{" "}
          <code>*rest</code>.
        </p>
        <SectionFigure
          src="/images/ref-tuple-unpacking.png"
          alt="Interactive Python session unpacking lax_coordinates = (33.9425, -118.408056) into latitude, longitude."
          caption="FIG 02 · Unpacking assigns both values from the tuple directly into readable variable names in one single line."
        />
        <div className="callout warn">
          <strong>A subtle detail about tuple immutability</strong>
          A tuple&apos;s own slots can never be reassigned to different objects.
          However, if one of those slots holds a mutable list—such as{" "}
          <code>t = (1, [2, 3])</code>—the inner list can still be modified,
          which makes that tuple unhashable and triggers a{" "}
          <code>TypeError</code> if you try to put it inside a set or use it as
          a dictionary key.
        </div>

        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Compare Two Topic Lists and Unpack Record Tuples"
          prompt="Given two sets of study topics, compute their union, intersection, difference, and symmetric difference. Then unpack a record tuple containing a person's name, birth year, city, and specialty into a clean summary line."
          samples={[
            { in: "{'git','func'} & {'func','lists'}", out: "{'func'}" },
            { in: "('Grace', 1906, 'New York', 'Compilers')", out: "Grace (1906) -> New York, Compilers" },
          ]}
        />

        <article className="lab-card">
          <div className="lab-head">
            <h3>Python Lab: Set Math &amp; Tuple Unpacking</h3>
            <span className="meta-chip blue">sets_and_tuples.py</span>
          </div>
          <AlgoSteps
            variant="ticket"
            title="Algorithm · Set Comparison & Record Unpacking"
            steps={[
              <>Store both topic groups inside Python <code>set</code> objects so duplicates disappear automatically.</>,
              <>Compute union (<code>|</code>), intersection (<code>&amp;</code>), difference (<code>-</code>), and symmetric difference (<code>^</code>), sorting the results when displaying them.</>,
              <>Unpack each record tuple straight into named variables (<code>name, year, city, field</code>) instead of indexing with <code>[0]</code> and <code>[1]</code>.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` python projects/day-12/sets_and_tuples.py
=== Sets & Tuples (Day 12) ===
Union       : ['dicts', 'functions', 'git', 'lists', 'loops', 'sets', 'strings', 'venv']
Intersection: ['functions']
Only Week 1 : ['git', 'strings', 'venv']
Either only : ['dicts', 'git', 'lists', 'loops', 'sets', 'strings', 'venv']
Grace (1906) -> New York, Compilers`}</div>
          <CodeReveal label="Try writing the set comparisons and tuple unpacking before revealing the code.">
            <ProjectCode file="day-12/sets_and_tuples.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Run the local test suite when both parts are complete."
          revealText="Reveal Tests"
          hideText="Hide Tests"
        >
          <ProjectCode file="day-12/check_day12.py" />
        </CodeReveal>

        <div className="callout tip">
          <strong>Continue in Track 02 · DSA 04</strong>
          Next, practice applying sets to uniqueness counting and fast duplicate
          detection in{" "}
          <Link href="/days/dsa-04-set-uniqueness-duplicates/">
            DSA 04: Sets &amp; Duplicates
          </Link>
          .
        </div>
      </section>
    </>
  );
}
