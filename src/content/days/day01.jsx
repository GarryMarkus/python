import { assetUrl } from "@/lib/assets";
import { CodeBlock } from "@/components/CodeBlock";
import {
  ResourceRowsList,
  SectionFigure,
  SleekDrawer,
} from "@/components/LessonPrimitives";

export default function Day01Content() {
  return (
    <>
      <section id="terminal" className="note-section">
        <h2>
          <span className="sec-num">01</span>
          <svg className="ico" viewBox="0 0 24 24">
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
          Terminal Basics
        </h2>
        <p>
          When you open a <strong>terminal</strong> (PowerShell on Windows,
          Terminal on Mac/Linux), you are looking at one specific folder on your
          computer—just like opening a folder in File Explorer, except you type
          short commands instead of clicking.
        </p>
        <p>
          Every command has two parts: the <strong>program</strong> you want to
          run (like <code>cd</code> or <code>python</code>) and the{" "}
          <strong>target</strong> you want it to act on (like a folder name or a{" "}
          <code>.py</code> file). Before running any Python or Git command,
          glance at your prompt path to make sure you are inside the right
          project folder.
        </p>

        <SectionFigure
          src="/images/ref-terminal-python-run.png"
          alt="Terminal window running python3 ramanujan.py and printing script output before returning to the $ prompt"
          caption="FIG 01 // Running python3 ramanujan.py in the terminal: prompt ($), program (python3), target file (ramanujan.py), and live output before returning to the prompt."
        />

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Action</th>
                <th>Windows (PowerShell)</th>
                <th>Mac / Linux</th>
                <th>What it actually means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Where am I?</td>
                <td>
                  <code>pwd</code>
                </td>
                <td>
                  <code>pwd</code>
                </td>
                <td>Print Working Directory (current folder path)</td>
              </tr>
              <tr>
                <td>See files here</td>
                <td>
                  <code>dir</code> or <code>ls</code>
                </td>
                <td>
                  <code>ls</code>
                </td>
                <td>List everything inside the current folder</td>
              </tr>
              <tr>
                <td>Create folder</td>
                <td>
                  <code>mkdir my-app</code>
                </td>
                <td>
                  <code>mkdir my-app</code>
                </td>
                <td>
                  Make Directory named <code>my-app</code>
                </td>
              </tr>
              <tr>
                <td>Enter folder</td>
                <td>
                  <code>cd my-app</code>
                </td>
                <td>
                  <code>cd my-app</code>
                </td>
                <td>
                  Change Directory into <code>my-app</code>
                </td>
              </tr>
              <tr>
                <td>Go back up</td>
                <td>
                  <code>cd ..</code>
                </td>
                <td>
                  <code>cd ..</code>
                </td>
                <td>Move up one parent folder</td>
              </tr>
              <tr>
                <td>Clear screen</td>
                <td>
                  <code>cls</code>
                </td>
                <td>
                  <code>clear</code>
                </td>
                <td>Wipe old output so the window stays clean</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout tip">
          <strong>TIP · Use Tab Autocomplete</strong>
          Start typing the first two letters of any folder or filename and press{" "}
          <code>Tab</code>. The terminal fills in the rest automatically,
          preventing spelling mistakes.
        </div>

        <ResourceRowsList
          heading="Study & Practice for Terminal"
          items={[
            {
              badgeLabel: "Guide",
              badgeVariant: "article",
              title: "MDN: Command Line Crash Course",
              meta: "Short, beginner-friendly walkthrough of navigating folders and running tools",
              href: "https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line",
            },
          ]}
        />
      </section>

      <section id="git" className="note-section">
        <h2>
          <span className="sec-num">02</span>
          <svg className="ico" viewBox="0 0 24 24">
            <line x1="6" y1="3" x2="6" y2="15" />
            <circle cx="18" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M18 9a9 9 0 0 1-9 9" />
          </svg>
          Git &amp; GitHub (<code>init</code>, <code>add</code>,{" "}
          <code>commit</code>, <code>push</code>, <code>.gitignore</code>)
        </h2>
        <p>
          Think of <strong>Git</strong> as a save-game system for your code on
          your laptop, and <strong>GitHub</strong> as the online cloud drive
          where you back up those save points. Instead of naming files{" "}
          <code>final_v2_fixed.py</code>, Git lets you record clean snapshots
          with short messages explaining what changed.
        </p>
        <p>
          Saving happens in two deliberate steps: <code>git add .</code> packs
          your edited files into a temporary <strong>Staging Area</strong> (like
          putting items in a shipping box), and{" "}
          <code>git commit -m &quot;...&quot;</code> seals the box into permanent
          history. Running <code>git push</code> uploads those sealed commits to
          GitHub.
        </p>

        <SectionFigure
          src="/images/git-workflow-diagram.svg"
          alt="Git 4-stage workflow diagram"
          caption="FIG 02 // Edit -> Stage (git add .) -> Save Snapshot (git commit) -> Upload (git push)."
        />

        <CodeBlock
          title="Terminal · Everyday Git Flow"
          code={`git init                     # turn a normal folder into a Git repo (once per project)
git status                   # check which files changed or are staged (run often!)
git add .                    # stage all modified files for the next snapshot
git commit -m "add day 1"    # save a permanent snapshot in local history
git push                     # upload committed snapshots to GitHub`}
        />

        <p>
          Before your very first <code>git add .</code>, always create a plain
          file named <code>.gitignore</code>. Any folder or file listed inside
          it (like <code>.venv/</code>, Python cache <code>__pycache__/</code>,
          or secret API keys in <code>.env</code>) is skipped by Git so your
          repository stays clean and lightweight.
        </p>

        <SleekDrawer title="Essential Python .gitignore Template" pill=".GITIGNORE">
          <CodeBlock
            title=".gitignore"
            style={{ margin: 0 }}
            code={`.venv/
__pycache__/
*.pyc
.env
.DS_Store`}
          />
        </SleekDrawer>

        <ResourceRowsList
          heading="Study & Practice for Git & GitHub"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "freeCodeCamp: Git & GitHub for Beginners",
              meta: "Visual walkthrough of init, add, commit, push, and GitHub repos",
              href: "https://www.youtube.com/watch?v=RGOj5yH7evk",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer: Git Tutorial (Deep Dive)",
              meta: "Thorough command-line fundamentals and fixing common mistakes",
              href: "https://www.youtube.com/watch?v=HVjjoMvutj4",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "GitHub Docs: Ignoring Files (.gitignore)",
              meta: "Patterns for keeping .venv, logs, and secrets out of Git",
              href: "https://docs.github.com/en/get-started/git-basics/ignoring-files",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "Learn Git Branching (Interactive Game)",
              meta: "Practice Git commands in your browser with live commit trees",
              href: "https://pcottle.github.io/learnGitBranching/",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "GitHub Skills",
              meta: "Hands-on beginner courses inside real GitHub repositories",
              href: "https://skills.github.com/",
            },
          ]}
        />
      </section>

      <section id="venv" className="note-section">
        <h2>
          <span className="sec-num">03</span>
          <svg className="ico" viewBox="0 0 24 24">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
          Virtual Environments (<code>python -m venv .venv</code>)
        </h2>
        <p>
          As you build more projects, you will install third-party Python
          packages. If every project shares your computer&apos;s single global
          Python folder, upgrading a package for Project B can accidentally
          break Project A.
        </p>
        <p>
          A <strong>virtual environment</strong> solves this by creating a
          private, self-contained <code>.venv</code> folder right inside your
          project. When you activate it, <code>python</code> and{" "}
          <code>pip</code> use only that project&apos;s isolated copy—keeping
          everything clean and reproducible.
        </p>

        <SectionFigure
          src="/images/python-venv-isolation.svg"
          alt="Global Python conflict vs isolated .venv boxes"
          caption="FIG 03 // Each project keeps its own packages inside .venv so versions never clash."
        />

        <CodeBlock
          title="Terminal · Create, Activate & Exit .venv"
          code={`python -m venv .venv          # create a private .venv folder (once per project)

# Activate it (pick the command for your OS):
.venv\\Scripts\\Activate.ps1    # Windows PowerShell
.venv\\Scripts\\activate.bat    # Windows Command Prompt
source .venv/bin/activate     # Mac / Linux

# Your prompt now starts with (.venv). To turn it off later:
deactivate`}
        />

        <div className="callout">
          <strong>NOTE · If PowerShell Blocks Activate.ps1</strong>
          Windows PowerShell sometimes restricts local scripts by default. You
          can either use Command Prompt (<code>.venv\Scripts\activate.bat</code>
          ) or allow local user scripts once with:{" "}
          <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>.
        </div>

        <ResourceRowsList
          heading="Study Resources for Virtual Environments"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer: Python VENV (Windows)",
              meta: "Step-by-step setup and package management on Windows",
              href: "https://www.youtube.com/watch?v=APOPm01BVrk",
            },
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer: Python VENV (Mac & Linux)",
              meta: "Full Unix terminal workflow for virtual environments",
              href: "https://www.youtube.com/watch?v=Kg1Yvry_Ydk",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Virtual Environments & Packages",
              meta: "Official reference on venv, pip install, and requirements.txt",
              href: "https://docs.python.org/3/tutorial/venv.html",
            },
          ]}
        />
      </section>

      <section id="python-basics" className="note-section">
        <h2>
          <span className="sec-num">04</span>
          <svg className="ico" viewBox="0 0 24 24">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          <code>print()</code>, Variables, <code>input()</code> &amp; f-strings
        </h2>
        <p>These four core pieces let a Python script interact with a person:</p>
        <ul>
          <li>
            <strong>
              <code>print(...)</code>
            </strong>{" "}
            — Shows text on the screen. Everything inside quotes (
            <code>&quot;hello&quot;</code> or <code>&apos;hello&apos;</code>) is a{" "}
            <strong>string</strong> (<code>str</code>).
          </li>
          <li>
            <strong>
              <code>input(&quot;prompt&quot;)</code>
            </strong>{" "}
            — Prints a question, pauses the script until the user presses Enter,
            and hands back what they typed <strong>as text (<code>str</code>)</strong>.
          </li>
          <li>
            <strong>Variables</strong> — Names you attach to values so you can
            reuse them later (use lowercase words separated by underscores, like{" "}
            <code>first_name</code>).
          </li>
          <li>
            <strong>
              f-strings (<code>f&quot;...&quot;</code>)
            </strong>{" "}
            — Putting an <code>f</code> right before the opening quote lets you
            drop variables straight inside <code>{"{curly_braces}"}</code>{" "}
            instead of awkwardly gluing pieces with <code>+</code>.
          </li>
        </ul>

        <SectionFigure
          src="/images/ref-variables-labels-not-boxes.png"
          alt="Diagram showing variables are sticky-note labels attached to objects rather than separate storage boxes"
          caption="MENTAL MODEL // Variables are sticky-note labels stuck onto objects in memory—assigning b = a attaches a second label to the same value."
        />

        <div className="callout">
          <strong>MENTAL MODEL · Variables Are Labels, Not Boxes</strong>
          When Python runs <code>name = input(...)</code>, it creates the text
          object on the right side first, then sticks the label <code>name</code>{" "}
          onto it (so assignment always means &quot;bind label to object&quot;).
          That is also why f-strings work so naturally: putting variables directly
          inside <code>{"{name}"}</code> makes code far cleaner than older
          string-formatting styles.
        </div>

        <SleekDrawer
          title="Quick Practice: Sticky-Notes Binding Check"
          pill="PRACTICE"
          style={{ marginBottom: "1.1rem" }}
        >
          <p>
            Trace <code>a = &quot;hello&quot;; b = a; a = &quot;world&quot;</code> in your head.
            What does <code>print(b)</code> output and why?
          </p>
          <p style={{ marginBottom: 0 }}>
            <strong>Answer:</strong> It prints <code>hello</code>. Strings are
            immutable—<code>a = &quot;world&quot;</code> simply moves sticky note{" "}
            <code>a</code> onto the new <code>&quot;world&quot;</code> object while{" "}
            <code>b</code> stays stuck on <code>&quot;hello&quot;</code>.
          </p>
        </SleekDrawer>

        <CodeBlock
          title="Python · Input, Variables & f-string Output"
          code={`# 1. input() asks the user and binds their answer to a variable label
name = input("What is your name? ")
topic = input("Today's topic: ")

# 2. f-string drops variables directly inside {braces}
print(f"Welcome, {name}! Have fun learning {topic}.")`}
        />

        <ResourceRowsList
          heading="Study Resources for Python I/O & f-strings"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "CS50P Lecture 0: Functions & Variables",
              meta: "Clear introduction to print(), input(), variables, and f-strings",
              href: "https://www.youtube.com/watch?v=nLRL_NcnK-4",
            },
            {
              badgeLabel: "Notes",
              badgeVariant: "article",
              title: "CS50P Week 0 Official Notes",
              meta: "Concise written summary of Lecture 0 with runnable examples",
              href: "https://cs50.harvard.edu/python/2022/weeks/0/",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python 3 Tutorial: Using the Interpreter",
              meta: "How to launch and run Python interactively in your terminal",
              href: "https://docs.python.org/3/tutorial/interpreter.html",
            },
          ]}
        />
      </section>

      <section id="string-methods" className="note-section">
        <h2>
          <span className="sec-num">05</span>
          <svg className="ico" viewBox="0 0 24 24">
            <path d="M4 7V4h16v3M9 20h6M12 4v16" />
          </svg>
          String Methods (<code>.strip()</code>, <code>.lower()</code>,{" "}
          <code>.title()</code>, <code>.split()</code>)
        </h2>
        <p>
          Real people rarely type cleanly—they accidentally add extra spaces at
          the start or end, type in ALL CAPS, or forget capitals. Python gives
          every string built-in helper tools called <strong>methods</strong>,
          accessed with a dot (<code>.</code>) right after the text.
        </p>
        <p>
          Because strings in Python are <strong>immutable</strong> (cannot be
          edited in place), every string method returns a{" "}
          <strong>brand-new cleaned string</strong>. You can even chain methods
          left-to-right on one line, and attach your variable label to the final
          result: <code>clean = raw.strip().title()</code>.
        </p>

        <SectionFigure
          src="/images/ref-unicode-sandwich.png"
          alt="Unicode sandwich text workflow: decode input bytes to str, process 100 percent str text, encode output"
          caption="FIG 04 // Keep all text cleaning inside pure str: turn raw input into str, run .strip().title().split(), then encode cleanly on output."
        />

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Method</th>
                <th>What it does</th>
                <th>Example</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>.strip()</code>
                </td>
                <td>Removes spaces at the start and end only</td>
                <td>
                  <code>&quot;  hi there  &quot;.strip()</code>
                </td>
                <td>
                  <code>&quot;hi there&quot;</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>.lower()</code>
                </td>
                <td>
                  Converts every letter to lowercase (great for comparing user
                  input)
                </td>
                <td>
                  <code>&quot;MoRnInG&quot;.lower()</code>
                </td>
                <td>
                  <code>&quot;morning&quot;</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>.title()</code>
                </td>
                <td>Capitalizes the first letter of every word</td>
                <td>
                  <code>&quot;ada lovelace&quot;.title()</code>
                </td>
                <td>
                  <code>&quot;Ada Lovelace&quot;</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>.split()</code>
                </td>
                <td>Splits text by whitespace into a list of individual words</td>
                <td>
                  <code>&quot;Ada Lovelace&quot;.split()</code>
                </td>
                <td>
                  <code>[&quot;Ada&quot;, &quot;Lovelace&quot;]</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout">
          <strong>
            UNDER THE HOOD · Native Unicode &amp; <code>len()</code>
          </strong>
          Every Python 3 <code>str</code> stores Unicode characters natively—not
          raw bytes—so international names, accents (<code>&apos;café&apos;</code>), and
          emojis work out of the box. And when you count characters or split
          words with <code>len(words)</code>, <code>len()</code> is a built-in
          function rather than a <code>.len()</code> method because Python reads
          the stored length straight from the object&apos;s internal C header for
          speed.
        </div>

        <ResourceRowsList
          heading="Study & Practice for String Methods"
          items={[
            {
              badgeLabel: "Video",
              badgeVariant: "video",
              title: "Corey Schafer: Python Strings (Deep Dive)",
              meta: "Full guide to indexing, slicing, string methods, and dir()/help()",
              href: "https://www.youtube.com/watch?v=k9TUPpGqYTo",
            },
            {
              badgeLabel: "Docs",
              badgeVariant: "article",
              title: "Python Built-in Docs: String Methods",
              meta: "Official reference for .strip(), .lower(), .title(), .split(), and .replace()",
              href: "https://docs.python.org/3/library/stdtypes.html#string-methods",
            },
            {
              badgeLabel: "Practice",
              badgeVariant: "practice",
              title: "CS50P Problem Set 0: Indoor Voice & Playback Speed",
              meta: "Hands-on string transformation challenges using .lower() and .replace()",
              href: "https://cs50.harvard.edu/python/2022/psets/0/",
            },
          ]}
        />
      </section>

      <div className="wavy-divider">BUILD &amp; CHECK · 06 TO 07</div>

      <section id="projects" className="note-section">
        <h2>
          <span className="sec-num">06</span>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="m8 10 3 3-3 3m5 0h3" />
          </svg>
          Build 2 Scripts From Scratch
        </h2>
        <p>
          Create both files from scratch in your own editor and test them in the
          terminal. Read the requirements and expected output first—only open the
          reference solution if you get stuck or want to compare.
        </p>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 01: Name &amp; Bio Formatter</h3>
            <span className="meta-chip">bio_formatter.py</span>
          </div>
          <p>
            Build a script that cleans messy user profile input and prints a neat
            summary card.
          </p>
          <ul>
            <li>
              <strong>Ask 4 inputs:</strong> full name, what they are
              learning/doing, city, and a short one-line bio.
            </li>
            <li>
              <strong>Clean text:</strong> remove extra outer spaces with{" "}
              <code>.strip()</code> and fix capitalization with{" "}
              <code>.title()</code> on name, role, and city.
            </li>
            <li>
              <strong>Extract details:</strong> split the cleaned name with{" "}
              <code>.split()</code> to grab the first name, build a lowercase
              handle like <code>@alice_smith</code>, and count how many words
              are in the bio.
            </li>
            <li>
              <strong>Display:</strong> print the formatted profile card using
              f-strings.
            </li>
          </ul>
          <CodeBlock
            title="Example Run · Expected Output"
            code={`Enter your full name:   aLiCe   sMiTh
What are you learning or doing (e.g. python beginner):  python beginner
Enter your city:  pune
Write a short one-line bio:  Learning Python and AI every day!

----------------------------------------
Name       : Alice  Smith
First Name : Alice
Handle     : @alice_smith
Role       : Python Beginner
Location   : Pune
Bio        : Learning Python and AI every day!
Bio Words  : 6
----------------------------------------`}
          />
          <SleekDrawer
            title="Reveal Reference Solution (Try Coding First!)"
            pill="SOLUTION"
          >
            <CodeBlock
              title="projects/day-01/bio_formatter.py"
              style={{ margin: 0 }}
              code={`print("=== Name & Bio Formatter ===")

raw_name = input("Enter your full name: ")
raw_role = input("What are you learning or doing (e.g. python beginner): ")
raw_city = input("Enter your city: ")
raw_bio = input("Write a short one-line bio: ")

clean_name = raw_name.strip().title()
clean_role = raw_role.strip().title()
clean_city = raw_city.strip().title()
clean_bio = raw_bio.strip()

name_parts = clean_name.split()
first_name = name_parts[0] if name_parts else "Learner"
handle = "@" + "_".join(clean_name.lower().split()) if name_parts else "@learner"
bio_word_count = len(clean_bio.split())

print("\\n" + "-" * 40)
print(f"Name       : {clean_name}")
print(f"First Name : {first_name}")
print(f"Handle     : {handle}")
print(f"Role       : {clean_role}")
print(f"Location   : {clean_city}")
print(f"Bio        : {clean_bio}")
print(f"Bio Words  : {bio_word_count}")
print("-" * 40)`}
            />
          </SleekDrawer>
        </article>

        <article className="lab-card">
          <div className="lab-head">
            <h3>Lab 02: CLI Greeting Generator</h3>
            <span className="meta-chip">greeting_generator.py</span>
          </div>
          <p>
            Build a friendly CLI welcome banner that adapts to the time of day
            even if the user types uppercase or extra spaces.
          </p>
          <ul>
            <li>
              <strong>Ask 3 inputs:</strong> user&apos;s name, time of day (
              <code>morning</code> / <code>afternoon</code> /{" "}
              <code>evening</code>), and one thing they are studying today.
            </li>
            <li>
              <strong>Normalize input:</strong> clean outer spaces with{" "}
              <code>.strip()</code>, title-case the name with{" "}
              <code>.title()</code> (and grab the first name via{" "}
              <code>.split()</code>), and lowercase the time of day with{" "}
              <code>.lower()</code> so <code>&quot;  MORNING  &quot;</code> still matches.
            </li>
            <li>
              <strong>Display:</strong> print a personalized greeting banner using
              f-strings (fall back to <code>&quot;Hello&quot;</code> if the time of day is
              unrecognized).
            </li>
          </ul>
          <CodeBlock
            title="Example Run · Expected Output"
            code={`What is your name?   rohan verma
Time of day (morning / afternoon / evening):   MORNING
What is one thing you are studying today?   Git and Python strings

============================================
Good morning, Rohan!
Today's focus : Git and Python strings
Quick tip     : Keep going, Rohan Verma — small steps daily!
============================================`}
          />
          <SleekDrawer
            title="Reveal Reference Solution (Try Coding First!)"
            pill="SOLUTION"
          >
            <CodeBlock
              title="projects/day-01/greeting_generator.py"
              style={{ margin: 0 }}
              code={`print("=== CLI Greeting Generator ===")

name_input = input("What is your name? ")
period_input = input("Time of day (morning / afternoon / evening): ")
goal_input = input("What is one thing you are studying today? ")

clean_name = name_input.strip().title()
first_name = clean_name.split()[0] if clean_name.split() else "Friend"
period = period_input.strip().lower()
clean_goal = goal_input.strip()

if period == "morning":
    greeting = "Good morning"
elif period == "afternoon":
    greeting = "Good afternoon"
elif period == "evening":
    greeting = "Good evening"
else:
    greeting = "Hello"

print("\\n" + "=" * 44)
print(f"{greeting}, {first_name}!")
print(f"Today's focus : {clean_goal}")
print(f"Quick tip     : Keep going, {clean_name} — small steps daily!")
print("=" * 44)`}
            />
          </SleekDrawer>
        </article>
      </section>
    </>
  );
}
