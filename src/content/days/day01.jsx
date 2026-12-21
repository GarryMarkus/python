import { ProjectCode } from "@/components/ProjectCode";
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
          Look at the first line in the terminal below. The shell displays
          the <code>$</code> prompt. The user types <code>python3 ramanujan.py</code>.
          The first word starts Python and the second names the script.
          On Windows you might use <code>python</code> or <code>py</code> instead.
          Check your current folder before running a script.
        </p>

        <SectionFigure
          src="/images/ref-terminal-python-run.png"
          alt="A shell runs python3 ramanujan.py, displays Text, Numbers and Words, then shows another dollar prompt."
          caption="FIG 01 // Only the first line contains a command. The last $ means the shell is ready again."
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
          Follow one edit through the sketch. <code>git add .</code> stages
          the current changes under your working folder. If you edit a file
          again, stage it again to include that edit. <code>git commit</code>{" "}
          records the staged snapshot locally. Once your branch has a remote
          configured, <code>git push</code> sends the commits there.
        </p>

        <SectionFigure
          src="/images/git-workflow-diagram.svg"
          alt="A marked-up file passes through the staging tray, into local commit history, then up to a remote repository."
          caption="FIG 02 // Where is a commit before you push? It is already in the history on your computer."
        />

        <CodeBlock
          title="Terminal · Everyday Git Flow"
          code={`git init                     # only for a new local repository
git status                   # check which files changed or are staged (run often!)
git add .                    # stage all modified files for the next snapshot
git commit -m "add day 1"    # save a permanent snapshot in local history
git push                     # once the upstream branch is configured`}
        />

        <p>
          Create <code>.gitignore</code> before staging files. Its patterns
          keep untracked files such as <code>.env</code> and the local{" "}
          <code>.venv/</code> directory out of ordinary staging. Adding a
          pattern does not remove files that Git already tracks.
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
          Give each project its own <strong>virtual environment</strong>.
          In the drawing, both folders contain a directory called <code>.venv</code>,
          but their paths differ. Project A can keep version 1 of a package
          while Project B uses version 2. Activating an environment puts its
          Python first on your shell’s search path.
        </p>

        <SectionFigure
          src="/images/python-venv-isolation.svg"
          alt="Two project folders each contain their own .venv. The same package is at version 1 in A and version 2 in B."
          caption="FIG 03 // Run python -m pip --version after activation. Which project’s .venv appears in the path?"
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
          alt="The crossed-out drawing shows two boxes. The correct drawing attaches both a and b to one list containing 1, 2 and 3."
          caption="FIG 04 // After b = a, both names refer to the same list."
        />

        <div className="callout">
          <strong>Follow the two yellow labels</strong>
          Start with <code>a = [1, 2, 3]</code> and then <code>b = a</code>.
          The right side shows one list. If you add a number using{" "}
          <code>b.append(4)</code>, <code>print(a)</code> shows{" "}
          <code>[1, 2, 3, 4]</code> too. Assigning <code>b = []</code> instead
          moves just the label <code>b</code> to a new empty list.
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
          Look at the middle layer of the sandwich. That is where you work
          with a Python string (<code>str</code>). The terminal normally handles
          decoding incoming bytes and encoding outgoing text. With{" "}
          <code>raw = input("Name: ")</code> you already have text.
        </p>

        <SectionFigure
          src="/images/ref-unicode-sandwich.png"
          alt="Three layers show bytes decoded into a string, text processing in the middle, then a string encoded back into bytes."
          caption="FIG 05 // The middle layer is where you trim spaces and change capitalization."
        />

        <p>
          Try <code>raw = "  aDA lovelace  "</code>. Since strings are immutable,{" "}
          <code>clean = raw.strip().title()</code> gives <code>"Ada Lovelace"</code>{" "}
          and leaves <code>raw</code> unchanged. Check the return type before
          chaining another method. <code>clean.split()</code> returns a list
          of words, so calling <code>.title()</code> on that list would fail.
        </p>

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
            <ProjectCode file="day-01/bio_formatter.py" />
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
            <ProjectCode file="day-01/greeting_generator.py" />
          </SleekDrawer>
        </article>
      </section>
    </>
  );
}
