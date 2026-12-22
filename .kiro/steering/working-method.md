# Working Method and Cost Control

Every tool call re-reads the whole conversation and the always-on steering, so cost grows with session length.

## Tools

- Edit files with `str_replace` (targeted), `fs_write` (new file or mostly new content), `semantic_rename` (renames). No Python or heredoc scripts to edit files.
- If a dedicated tool fails, retry it or read the file back before switching approach.
- Bash is for running things: tests, lint, git. Filter output (`| tail -n`, `| grep`). Never print full test lists, full diffs or progress bars.
- Do not run dependent steps in parallel (for example an edit and the commit that builds on it).
- For many identical replacements use `semantic_rename` or one `sed` line.

## Reading

- `grep -n` to find lines, then `read_file` with `offset` and `limit`. Do not read a whole large file for one function.
- Do not re-read what is already in the context.

## Scope

- Make the smallest edit that works.
- Propose extra work in one line and ask before doing it.
- One topic per session. Suggest a new session when a task is done. Project knowledge lives in steering and docs, not in the chat.

## Verification

- While iterating, run only the affected test file. Run the full suite once before the commit.
- Do not re-run a check whose result is already known.
- Run long jobs (full cross-browser runs, repeat loops, CI waits) at most once per task unless something changed.

## Debugging

- Check the cheapest fact first: how the tool actually runs, the exact error.
- After two wrong hypotheses, stop and report to the user.

## Reports

- Say what changed, the key numbers and open issues. Do not repeat what the docs say or narrate every step.
