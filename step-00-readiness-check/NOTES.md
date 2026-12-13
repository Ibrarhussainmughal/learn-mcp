# Step 00: Readiness check notes

## Tool versions

Checked on 2026-12-12.

| Tool | Version |
| --- | --- |
| Node.js | v26.15.0 (newer than the 24.22.1 minimum) |
| npm | 12.2.3 |
| git | 2.47.0.windows.2 |
| Cloudflare CLI (`npx cf --version`) | 1.1.0 |

Bootcamp skills available in my Claude project: `build-mcp-server`, `build-mcp-app`, `build-mcpb`.

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Pending (forked, cloned and synced; commit, tag and push still to do) | |
| 2. The terminal | Yes. All tools print a version. A variable set with `$env:` lives only in that PowerShell window's session, not the whole computer, so a new window doesn't have it | Nothing needed |
| 3. Reading TypeScript | Yes. 2.5 fails `int()`, so validation returns the error before any request; `await` waits for the `fetch` promise; a 404 gives "Stock service answered 404" because `res.ok` is false. Answer 1 was in my own words; answers 2 and 3 matched the README's answers, so I answered a follow-up in my own words, with a hint: without `await`, `res` holds the Promise, not the response, so `res.ok` is `undefined` and `if (!res.ok)` is true; the function would wrongly report "Stock service answered undefined" | To read: [14.8 Async and await, "What does `await` do?"](https://agentfactory.panaversity.org/building-ai-workers/structuring-programs/async-and-await/#what-does-await-do) |
| 4. HTTP, JSON and APIs | Yes. Status `HTTP/2 200` (it worked), `content-type` is `application/json`, `default_branch` is `main`, and a missing repo gives `404 Not Found` | Nothing needed |
| 5. SQL basics | Yes, on the second try. One row, Karachi Foods with 500: `WHERE` drops Lahore Traders' 50 order, and `GROUP BY` folds Karachi Foods' two orders into one row. `orders.customer_id` is a foreign key pointing at the primary key `customers.id` | Hints on `GROUP BY` and which column is the primary key; to read: [19.3, "Block 3. Count rows, or count values"](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/reading-sql/#block-3-count-rows-or-count-values) |
| 6. Keeping secrets safe | Yes. `.gitignore` line 12 (`.dev.vars`) keeps local secrets out of git; locally a Worker reads `NEON_URL` from `.dev.vars`, in production from `cf workers secrets update NEON_URL`; a leaked key is rotated first (new key, old one revoked), because deleting the commit is not enough on a public fork | Nothing needed |
| 7. Working with Claude in a Claude project | Yes. The `build-mcp-server` skill answered "a remote MCP server over streamable HTTP at a public HTTPS URL" without editing files; Claude listed its folder, command and account access and said it never commits or pushes; git history has no commit I didn't make. My GitHub fork is in the project, and my project's connectors (browser, GitHub and the `mcp-server-dev` skills; no Cloudflare, Neon or Stripe) match what Claude said it can use | Nothing needed |

## Reflection

<!-- Write these three lines yourself, in your own words. -->

- What I learned: I learned how to work with GitHub, fork and clone a repository, and understand the basic development environment. I also learned about Git commands, reviewing changes through Diff, and why commits are important. I now understand how to protect sensitive information using .gitignore, .dev.vars, and production secrets.

- What was hard, and how I got past it: Understanding the overall workflow was challenging at first, especially the difference between forking, cloning, committing, and pushing changes. I also needed some clarification about how to test and review changes in Claude. I got past these difficulties by following the steps one by one, asking questions, and practising with simple examples.

- What I will learn next on my own: I will continue learning Git and GitHub workflows, TypeScript basics, APIs, JSON, and SQL. I also want to become more comfortable using Claude for development tasks, reviewing its proposed changes, and understanding the code before approving anything.
