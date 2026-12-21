import { ProjectCode } from "@/components/ProjectCode";
import { CodeBlock } from "@/components/CodeBlock";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day03Content() {
  return (
    <>
      <section id="functions" className="note-section">
        <h2>
          <span className="sec-num">01</span>
          <svg className="ico" viewBox="0 0 24 24">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          Defining Custom Functions (<code>def</code>) &amp; Parameters
        </h2>
        <p>
          You have already used Python&apos;s built-in functions like{" "}
          <code>print()</code>, <code>input()</code>, and <code>round()</code>.
          With the{" "}
          <strong>
            <code>def</code>
          </strong>{" "}
          keyword, you can invent your own functions—giving a named block of
          code a clear job you can call anywhere in your script.
        </p>
        <p>
          Inside the parentheses <code>(...)</code>, you list{" "}
          <strong>parameters</strong>—placeholder names for the inputs your
          function expects. When you actually call the function (like{" "}
          <code>usd_to_inr(25)</code>), the value you pass in (<code>25</code>)
          is called an <strong>argument</strong>. Adding a triple-quoted string
          right under the <code>def</code> line creates a{" "}
          <strong>docstring</strong> explaining what the function does.
        </p>

        <SectionFigure
          src="/images/ref-factorial-definition.png"
          alt="The factorial function takes n, documents its result as returns n!, and calls itself with n minus one."
          caption="FIG 01 // Find the parameter n and the docstring. The prompts and circled number are outside the Python code."
        />

        <p>
          For a positive integer, the exclamation mark means multiply down to 1.
          Trace <code>factorial(3)</code>. Each call lowers the argument by one
          until the function returns 1, giving <code>3 * 2 * 1</code>.
          Now look for the same docstring in the help screen.
        </p>

        <SectionFigure
          src="/images/ref-docstring-help-terminal.png"
          alt="The help screen shows factorial(n) followed by returns n!"
          caption="FIG 02 // help(factorial) shows the signature and docstring. Calling factorial(3) gives the number 6."
        />

        <p>
          Try the same check with the greeting below. Add <code>help(greet)</code>
          after the definition. Which line appears under <code>greet(name)</code>?
        </p>

        <CodeBlock
          title="Python · Defining and Calling a Function"
          code={`def greet(name):
    """Build a friendly greeting string for name."""
    clean = name.strip().title()
    return f"Hello, {clean}!"

# Call the function multiple times with different arguments:
print(greet("  alice "))   # Hello, Alice!
print(greet("ROHAN"))      # Hello, Rohan!`}
        />

        <div className="callout">
          <strong>UNDER THE HOOD · Functions Are First-Class Objects</strong>
          In Python, every function is a real runtime object (
          <code>type(greet)</code> is <code>&lt;class &apos;function&apos;&gt;</code>).
          That triple-quoted docstring you write on line 2 is automatically
          stored in <code>greet.__doc__</code>—which is how Python&apos;s built-in{" "}
          <code>help(greet)</code> generates instant interactive documentation.
          You can even assign a function object to another name (
          <code>say_hi = greet</code>) or pass it into another function!
        </div>

        <SectionFigure
          src="/images/ref-function-alias-call.png"
          alt="Interactive session assigning fact = factorial, calling fact(5) to get 120, and passing factorial to map over range(11)."
          caption="FIG 03 // Notice there are no parentheses in fact = factorial. Without (), you copy the function reference instead of calling it."
        />

        <ResourceRowsList
          heading="Study Reference for Defining Functions"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Defining Functions",
              meta: "Official guide to def syntax, local variables, and docstrings",
              href: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
            },
          ]}
        />
      </section>

      <section id="return-vs-print" className="note-section">
        <h2>
          <span className="sec-num">02</span>
          <svg className="ico" viewBox="0 0 24 24">
            <path d="M9 14 4 9l5-5" />
            <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
          </svg>
          <code>return</code> Values vs Side Effects (<code>print()</code>)
        </h2>
        <p>
          One of the most important habits in clean Python is knowing the
          difference between <strong>returning a value</strong> and{" "}
          <strong>printing to the screen</strong>:
        </p>
        <ul>
          <li>
            <strong>
              <code>print(...)</code> is a side effect:
            </strong>{" "}
            it writes text to your terminal window and sends back{" "}
            <strong>
              <code>None</code>
            </strong>{" "}
            (nothing) to the rest of your program. You cannot multiply or reuse
            what a function only prints.
          </li>
          <li>
            <strong>
              <code>return ...</code> hands a real value back:
            </strong>{" "}
            it exits the function immediately and gives the computed result to
            whatever line called it—so you can save it in a variable, do more
            math, pass it to another function, or print it later inside{" "}
            <code>main()</code>.
          </li>
        </ul>

        <SectionFigure
          src="/images/python-return-vs-print.svg"
          alt="A megaphone displays 68.0 while print returns None. The converter delivers 68.0 to temp_f."
          caption="FIG 04 // Enter 20 below. temp_f holds 68.0, so you can use it again. Assigning the result of print(68.0) would store None."
        />

        <CodeBlock
          title="Python · Modular Pattern: Helpers return, main() prints"
          code={`def c_to_f(celsius):
    return round((celsius * 9 / 5) + 32, 2)

def main():
    temp_c = float(input("Temp in C: "))
    temp_f = c_to_f(temp_c)              # capture returned value
    print(f"{temp_c} C = {temp_f} F")    # main() decides how to show it

if __name__ == "__main__":
    main()`}
        />

        <div className="callout tip">
          <strong>RULE · One Function, One Job</strong>
          If a helper function computes a number or cleans a string, use{" "}
          <code>return</code>—not <code>print()</code>. In Python, returning{" "}
          <code>None</code> signals an in-place change or side effect (like{" "}
          <code>list.sort()</code>), which cannot be chained—whereas functions
          returning a new value (like <code>sorted()</code> or <code>str</code>{" "}
          methods) can be reused, tested, and chained cleanly.
        </div>

        <ResourceRowsList
          heading={
            <>
              Study &amp; Practice for <code>return</code> Values
            </>
          }
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer: Python Functions (Deep Dive)",
              meta: "Clear explanation of DRY code, return values, and positional vs keyword args",
              href: "https://www.youtube.com/watch?v=9Os0o3wzS_I",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "CS50P Problem Set 0: Making Faces & Tip Calculator",
              meta: "Practice writing main() alongside helper functions that return values",
              href: "https://cs50.harvard.edu/python/2022/psets/0/",
            },
          ]}
        />
      </section>

      <section id="defaults" className="note-section">
        <h2>
          <span className="sec-num">03</span>
          <svg className="ico" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
          Default Arguments (<code>rate=83.5</code>)
        </h2>
        <p>
          Sometimes a function parameter has a common everyday value—like an
          exchange rate, <code>pi=3.14159</code>, or a greeting word. By
          writing <code>param=default_value</code> in the <code>def</code> line,
          that argument becomes <strong>optional</strong>: callers can skip it to
          use the default, or pass their own value to override it.
        </p>
        <p>
          One strict Python syntax rule:{" "}
          <strong>
            all parameters with defaults must come AFTER parameters without
            defaults
          </strong>{" "}
          (for example, <code>def box_volume(length, width, height=1.0):</code>{" "}
          works, while putting <code>height=1.0</code> first fails with a{" "}
          <code>SyntaxError</code>).
        </p>

        <CodeBlock
          title="Python · Calling Functions With Default Arguments"
          code={`def usd_to_inr(amount, rate=83.5):
    return round(amount * rate, 2)

print(usd_to_inr(10))          # 835.0  (uses default rate=83.5)
print(usd_to_inr(10, 85.0))    # 850.0  (overrides rate positionally)
print(usd_to_inr(10, rate=84)) # 840.0  (overrides rate by keyword name)`}
        />

        <div className="callout warn">
          <strong>
            WATCH OUT · Never Use Mutable Default Values (<code>[]</code> or{" "}
            <code>{"{}"}</code>)
          </strong>
          Python passes arguments by <strong>call by sharing</strong>{" "}
          (parameters become aliases of the argument references) and evaluates
          default values <strong>only once</strong>—at <code>def</code> time,
          storing them on the function object itself. That is safe for
          immutable numbers, strings, or <code>None</code>, but{" "}
          <strong>
            never use a mutable list or dict as a default
          </strong>{" "}
          (like <code>def add(x, items=[]):</code>), because every call that
          omits the argument mutates the exact same shared list! Use{" "}
          <code>items=None</code> and create <code>[]</code> inside the function
          instead.
        </div>

        <SleekDrawer
          title="Quick Practice: Spot & Fix the Shared Default Bug"
          pill="PRACTICE"
          style={{ marginBottom: "1.1rem" }}
        >
          <p>
            Suppose you write{" "}
            <code>
              def add_item(item, cart=[]): cart.append(item); return cart
            </code>
            . Calling <code>add_item(&quot;pen&quot;)</code> returns{" "}
            <code>[&quot;pen&quot;]</code>—what happens when a second user runs{" "}
            <code>add_item(&quot;book&quot;)</code>?
          </p>
          <p style={{ marginBottom: 0 }}>
            <strong>Answer &amp; Fix:</strong> It returns{" "}
            <code>[&quot;pen&quot;, &quot;book&quot;]</code> because both calls share one list
            created at <code>def</code> time! Fix it with{" "}
            <code>def add_item(item, cart=None):</code> and inside the body
            write <code>if cart is None: cart = []</code>.
          </p>
        </SleekDrawer>

        <ResourceRowsList
          heading="Study Resources for Default Arguments"
          items={[
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Default Argument Values (4.9.1)",
              meta: "Official examples and the mutable default warning",
              href: "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">BUILD &amp; CHECK · 04 TO 05</div>

      <section id="projects" className="note-section">
        <h2>
          <span className="sec-num">04</span>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="m8 10 3 3-3 3m5 0h3" />
          </svg>
          Build 2 Modular Scripts From Scratch
        </h2>
        <p>
          Build both scripts using pure helper functions (<code>def</code> +{" "}
          <code>return</code>) called from a <code>main()</code> function. Read
          the specs and expected output first—only reveal the reference solution
          after trying it yourself.
        </p>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Unit &amp; Currency Converter</h3>
            <span className="meta-chip">unit_currency_converter.py</span>
          </div>
          <p>
            Build a converter with three reusable helper functions that return
            rounded values, plus a <code>main()</code> menu.
          </p>
          <ul>
            <li>
              <strong>Define 3 helpers:</strong>{" "}
              <code>km_to_miles(km, factor=0.621371)</code>,{" "}
              <code>celsius_to_fahrenheit(c)</code>, and{" "}
              <code>usd_to_inr(amount, rate=83.5)</code>—each must{" "}
              <code>return</code> a number rounded to 2 decimal places (no{" "}
              <code>print()</code> inside helpers).
            </li>
            <li>
              <strong>
                Build <code>main()</code>:
              </strong>{" "}
              ask the user to choose <code>1</code>, <code>2</code>, or{" "}
              <code>3</code>; ask for the numeric value; for option{" "}
              <code>3</code>, let the user press Enter to use the default{" "}
              <code>83.5</code> rate or type a custom rate; then print the
              formatted result.
            </li>
            <li>
              <strong>Entry guard:</strong> run <code>main()</code> inside{" "}
              <code>if __name__ == &quot;__main__&quot;:</code>.
            </li>
          </ul>
          <CodeBlock
            title="Example Run · Expected Output"
            code={`Choose (1) km->mi, (2) C->F, (3) USD->INR: 3
Enter USD amount: 25
Exchange rate (press Enter for default 83.5):
$25.00 USD = INR 2087.50`}
          />
          <SleekDrawer
            title="Reveal Reference Solution (Try Coding First!)"
            pill="SOLUTION"
          >
            <ProjectCode file="day-03/unit_currency_converter.py" />
          </SleekDrawer>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: Geometry Helper</h3>
            <span className="meta-chip">geometry_helper.py</span>
          </div>
          <p>
            Build a shape calculator where every geometry formula lives in its
            own clean function.
          </p>
          <ul>
            <li>
              <strong>Define 4 helpers:</strong>{" "}
              <code>rectangle_area(width, height)</code>,{" "}
              <code>circle_area(radius, pi=3.14159)</code>,{" "}
              <code>triangle_area(base, height=1.0)</code>, and{" "}
              <code>box_volume(length, width, height=1.0)</code>—each returning
              the result rounded to 2 decimal places.
            </li>
            <li>
              <strong>
                Build <code>main()</code>:
              </strong>{" "}
              ask for the shape name (<code>rectangle</code>,{" "}
              <code>circle</code>, <code>triangle</code>, or <code>box</code>,
              normalized with <code>.strip().lower()</code>), collect
              dimensions, and for <code>box</code> allow pressing Enter to use
              the default <code>height=1.0</code>.
            </li>
            <li>
              <strong>Verify environment &amp; Git:</strong> run both scripts
              inside your active <code>.venv</code> and push your clean commits
              to GitHub.
            </li>
          </ul>
          <CodeBlock
            title="Example Run · Expected Output"
            code={`Shape (rectangle / circle / triangle / box): circle
Radius: 5
Circle area = 78.54`}
          />
          <SleekDrawer
            title="Reveal Reference Solution (Try Coding First!)"
            pill="SOLUTION"
          >
            <ProjectCode file="day-03/geometry_helper.py" />
          </SleekDrawer>
        </article>
      </section>
    </>
  );
}
