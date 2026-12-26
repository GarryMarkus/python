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
          one helper against expected outputs—saving you from re-typing prompts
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
          <strong>fixture</strong> is a reusable helper parameter injected by
          pytest—the built-in <code>tmp_path</code> fixture gives each test a
          fresh, disposable directory so file and JSON tests never touch your
          real data.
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
