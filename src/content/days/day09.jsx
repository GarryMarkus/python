import { CodeBlock } from "@/components/CodeBlock";
import { ProjectCode } from "@/components/ProjectCode";
import {
  AlgoSteps,
  CodeReveal,
  ProblemBrief,
  ResourceRowsList,
} from "@/components/LessonPrimitives";

export default function Day09Content() {
  return (
    <>
      <section id="why-pytest" className="note-section">
        <h2><span className="sec-num">01</span> Unit Tests &amp; <code>assert</code></h2>
        <p>
          A <strong>unit test</strong> is a small automated function that checks
          one helper against expected outputs, saving you from re-typing prompts
          manually every time you edit code. Python&apos;s built-in{" "}
          <code>assert</code> keyword verifies a condition and raises{" "}
          <code>AssertionError</code> if it fails. <strong>pytest</strong>{" "}
          discovers files named <code>test_*.py</code> and functions named{" "}
          <code>test_*()</code> automatically, reporting exact diffs whenever a
          test fails.
        </p>
        <CodeBlock
          title="Terminal · Installing and Running pytest Inside .venv"
          code={`pip install pytest
pytest projects/day-09/test_helpers.py -v`}
        />
        <div className="callout tip">
          <strong>Test behavior, not implementation (and welcome errors!)</strong>
          Focus every test on what a function returns or raises (not on how its
          internal loop is written), so you can refactor freely without rewriting
          passing tests. When a test catches a bug locally, adopt the{" "}
          <strong>&ldquo;Oh Good, An Error!&rdquo;</strong> mindset: it found
          a flaw safely before real users ever hit it.
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Step</th><th>What you do</th><th>Why it helps</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Red</strong></td><td>Write a failing test first</td><td>Confirms the test really catches missing behavior</td></tr>
              <tr><td><strong>Green</strong></td><td>Write the simplest code to pass</td><td>Avoids over-engineering unneeded features</td></tr>
              <tr><td><strong>Refactor</strong></td><td>Clean duplication while staying green</td><td>Keeps code readable with a safety net</td></tr>
            </tbody>
          </table>
        </div>
        <ResourceRowsList
          heading="Watch unit testing explained"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 5: Unit Tests",
              meta: "Full walkthrough of assert, pytest, edge cases, and test folders",
              href: "https://youtu.be/tIrcxwLqzjQ",
            },
          ]}
        />
      </section>

      <section id="pytest-tools" className="note-section">
        <h2><span className="sec-num">02</span> <code>pytest.raises</code> &amp; <code>tmp_path</code></h2>
        <p>
          Good tests check failure paths as carefully as happy paths.{" "}
          <code>with pytest.raises(ValueError):</code> confirms your helper
          raises the exact error you promised when given bad input. A{" "}
          <strong>fixture</strong> is simply a ready-made helper that pytest
          hands to your test function automatically. The built-in{" "}
          <code>tmp_path</code> fixture gives each test its own clean temporary
          folder so file and JSON tests never touch your real data.
        </p>
        <CodeBlock
          title="Python · Testing Exceptions & Isolated File Writes"
          code={`import pytest

def test_divide_by_zero():
    with pytest.raises(ZeroDivisionError):
        calculate(10, "/", 0)

def test_save_json(tmp_path):
    store = tmp_path / "expenses.json"
    add_expense("Pen", 2.5, "study", store)
    assert total_spent(store) == 2.5`}
        />
        <p>
          Always include edge cases alongside normal numbers: test{" "}
          <strong>positive</strong>, <strong>negative</strong>,{" "}
          <strong>zero</strong>, <strong>decimals</strong> (such as{" "}
          <code>5 / 2 == 2.5</code>), and <strong>invalid inputs</strong>.
          When a project grows beyond a single script, group tests inside a{" "}
          <code>tests/</code> folder (with an empty <code>__init__.py</code> so
          running <code>pytest tests/</code> discovers every module cleanly).
        </p>
      </section>

      <section id="suite" className="note-section">
        <h2><span className="sec-num">03</span> Calculator &amp; Converter Test Suite</h2>
        <ProblemBrief
          tag="LAB CHALLENGE"
          title="Automate Checks for Day 4 & Day 8 Helpers"
          prompt="Write a pytest file verifying normal arithmetic, division by zero, unknown operators, split-bill validation, unit conversions, and JSON persistence using tmp_path."
          samples={[
            { in: "calculate(10, '/', 0)", out: "raises ZeroDivisionError" },
            { in: "tmp_path / 'expenses.json'", out: "total_spent == 5.5" },
          ]}
        />
        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab: Complete pytest Suite</h3>
            <span className="meta-chip blue">test_helpers.py</span>
          </div>
          <AlgoSteps
            variant="stamp"
            title="Algorithm · Test Suite Checklist"
            steps={[
              <>Import <code>calculate</code>, <code>split_bill</code>, converter functions, and JSON helpers.</>,
              <>Assert typical happy-path values across every operator and conversion.</>,
              <>Wrap invalid inputs inside <code>with pytest.raises(...)</code>.</>,
              <>Test JSON saving/loading using <code>tmp_path</code> so the folder cleans itself up.</>,
            ]}
          />
          <div className="terminal-preview"><span className="prompt">&gt;</span>{` pytest projects/day-09/test_helpers.py -v
test_helpers.py::test_calculate_operations PASSED
test_helpers.py::test_calculate_errors PASSED
test_helpers.py::test_split_bill PASSED
test_helpers.py::test_converter_helpers PASSED
test_helpers.py::test_expense_persistence_with_tmp_path PASSED`}</div>
          <CodeReveal label="Try writing the tests first before revealing test_helpers.py.">
            <ProjectCode file="day-09/test_helpers.py" />
          </CodeReveal>
        </article>

        <CodeReveal
          label="Stdlib runner (runs even before pip install pytest)."
          revealText="Reveal Runner"
          hideText="Hide Runner"
        >
          <ProjectCode file="day-09/check_day09.py" />
        </CodeReveal>
      </section>
    </>
  );
}
