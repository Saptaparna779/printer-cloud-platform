# Setup Guide — Fix Validation Workflow (no coding required)

You'll do two things: (1) upload 6 text files to your GitHub repo, (2) build one automation rule in Jira. Neither step requires writing code — just pasting text and clicking through menus.

## Part 1 — Add the agent files to GitHub

Repeat these steps for each of the 6 files (`ticket-fetcher.agent.md`, `requirements-enricher.agent.md`, `fix-validator.agent.md`, `confidence-scorer.agent.md`, `reporter.agent.md`, `qa-orchestrator.agent.md`):

1. Open your repository on github.com.
2. Click **Add file → Create new file** (top right of the file list).
3. In the "Name your file" box, type: `.github/agents/ticket-fetcher.agent.md` (typing the slashes creates the folders automatically). Adjust the filename for each of the 6 files.
4. Paste the full content of that file into the text box below.
5. Scroll down, add a commit message like "Add ticket-fetcher agent," and click **Commit changes** (commit directly to your main branch, or to a new branch and merge it — either is fine for this).
6. Repeat for the other 5 files, all inside the same `.github/agents/` folder.

When done, your repo should have:
```
.github/
  agents/
    ticket-fetcher.agent.md
    requirements-enricher.agent.md
    fix-validator.agent.md
    confidence-scorer.agent.md
    reporter.agent.md
    qa-orchestrator.agent.md
```

## Part 2 — Confirm the GitHub Copilot for Jira app is connected

1. In Jira: **Apps → Explore more apps**, search "GitHub Copilot for Jira," install it (or confirm it's already installed).
2. Follow its setup wizard to connect it to the GitHub org/repo where you just added the agent files. You'll need someone with admin rights on both Jira and GitHub for this one-time step.
3. Open any issue in that project and check the GitHub Copilot panel appears — that confirms the connection works.
4. **Important — verify the exact invocation command:** the app has its own help/documentation panel inside Jira (usually a "?" icon on the Copilot panel) showing you the exact way to mention Copilot and specify which custom agent to use — this exact wording can change as GitHub updates the app, so check it there rather than guessing. It will look something like mentioning `@Copilot` in a comment and specifying the agent name (`qa-orchestrator`), or selecting the agent from a dropdown in the Copilot panel directly.

## Part 3 — Build the Jira Automation rule

1. Go to **Project Settings → Automation → Create rule**.
2. **Trigger:** "Issue transitioned" → From status: `In Development` → To status: `Ready for QA`.
3. **Condition (optional but recommended):** Issue type = Bug (so this doesn't fire on every story type, if you only want it for bugs).
4. **Action:** Depends on what you saw in Part 2, Step 4 — either:
   - "Add comment" with the mention text that invokes Copilot and specifies the `qa-orchestrator` agent, **or**
   - If the app exposes it as a proper Automation action (some versions do — check the action list for something like "Assign to Copilot"), use that instead and select `qa-orchestrator` from the agent dropdown.
5. Save and name the rule, e.g. "Auto-validate fix on Ready for QA."
6. Turn the rule on.

## Part 4 (optional) — Add a Confidence Score field for reporting/dashboards

1. **Project Settings → Fields → Add field** → create a Number field called "Copilot Confidence Score."
2. Add it to the relevant screens.
3. This is manual to start — after each automated run, whoever reviews the report can type the score in. If you want this to populate automatically later, that requires either a small GitHub Action or a Jira Automation "web request" step, which is a bit more technical — worth doing once the basic pipeline is working and you want to level it up.

## Testing it

1. Pick a test ticket that already has a linked PR.
2. Manually move it from "In Development" to "Ready for QA."
3. Watch the ticket — Copilot should post progress and then the final report comment within a few minutes.
4. Read the report. If something looks off (wrong PR picked up, criteria misread), that's a sign to refine the wording in the relevant `.agent.md` file — just edit the text, no code involved.

## A note on trying this locally first

Before wiring it to Jira, you can test the 5 specialist agents interactively for free in VS Code with Copilot: open the "Agents" panel, pick `ticket-fetcher`, and try it on a real PR. Because hand-offs *do* work there, you'll see each agent pass its output to the next with a chance to review in between — a good way to sanity-check the instructions before trusting the unattended Jira version.
