---
title: Use bp in scripts
description: Get JSON, filter it, sign in without anyone there, read the exit codes, and call any route of the API.
sidebar: { order: 14 }
---

A **script** is a file of commands that the computer runs alone. This page is for people who write them, for themselves or for a robot such as a CI (the service that tests and publishes software).

## Get data instead of text

**JSON** is a way to write data that programs read easily. Every command can give it:

| Option     | Gives                                                                              |
| ---------- | ---------------------------------------------------------------------------------- |
| `--json`   | One JSON document, once everything is read                                         |
| `--jsonl`  | One JSON object a line, as soon as it arrives: for long lists, and what never ends |
| `--jq <…>` | The JSON, filtered by a [jq](https://jqlang.org) expression. No need to install jq |
| `--quiet`  | Only the IDs                                                                       |
| `-n`       | Plain text, with a tab between the columns                                         |

```sh
bp tasks list --project open-day --json --jq '.[] | select(.due_date != null) | .name'
```

```text
"Call the florist"
"Order the balloons"
"Fetch the posters"
```

When its output isn't a terminal, `bp` gives plain text and asks no question by itself. The `CI` variable, which most robots set, does the same.

## Say yes in advance

Without anyone to answer, `bp` refuses to delete something for good:

```text
bp: this can't be undone: add --yes to go ahead
```

Add `--yes`, once you are sure of what the command deletes.

## Know if it worked

Each command ends with an **exit code**, a number that the script can read. Errors are written to the standard error output, apart from the data.

| Code | Meaning                                |
| ---- | -------------------------------------- |
| 0    | It worked                              |
| 1    | Another error                          |
| 2    | The command is wrong: option, value    |
| 3    | Not signed in, or the session ended    |
| 4    | Not found                              |
| 5    | You may not                            |
| 6    | Conflict: someone changed it meanwhile |
| 7    | The server is too old for this command |

```sh
if bp calls current "Open day" -n > /dev/null; then
  echo "A call is going on"
fi
```

## Sign in without anyone there

1. On your computer, signed in, get your token:

    ```sh
    bp auth token acme.example.com
    ```

2. Keep it in the secrets of your robot, never in the code.
3. Give the script two variables:

    | Variable       | Value                                   |
    | -------------- | --------------------------------------- |
    | `BP_TOKEN`     | The token                               |
    | `BP_WORKSPACE` | The address, such as `acme.example.com` |

> [!CAUTION]
> Whoever has this token acts as you, everywhere you can. If it leaks, [end the session](../your-account/#where-you-are-signed-in) it comes from.

The token is the one of your session: it stops working when the session ends, or after 31 days, and `bp` doesn't renew it in a script. For a robot that must last, write an [integration](../../developers/integrations/), which has its own account and only the rights it needs.

## Examples

**Tell a channel how the tests went:**

```sh
make test | tail -n 1 | bp messages send general
```

**Create a task when something fails:**

```sh
bp tasks create "The backup failed" --project open-day --assignee me --due tomorrow
```

**Save a page every night:**

```sh
bp docs export "Meetings/Meeting notes" --output "notes-$(date +%F).md"
```

**React to what happens,** as it happens:

```sh
bp notifications watch --jsonl | while read -r line; do
  echo "$line" >> notifications.jsonl
done
```

`bp events stream --jsonl` gives everything the apps receive, not only your notifications.

## Call the API

The **API** is the door that programs use to talk to the server. What `bp` has no command for, it can still call, with your session:

```sh
bp api routes post projects                  # find a route
bp api describe POST /projects/{id}/tasks    # what it takes and answers
bp api ws GET /projects --jq '.list[].name'
bp api ws POST /projects -f name=Website -f private:=true
```

- `-f key=value` sends a text, and `-f key:=value` a number, `true`, a list… `-d @file.json` sends a whole file.
- `--editor` opens a model of what the route takes, with an explanation of each field.
- `--paginate` reads all the pages of a list.
- `bp api admin` uses the session of the [administration](../administer-an-instance/).

## Go further

- **In a fixed language:** add `--lang en`, so that messages don't change with the computer. The names of the JSON fields never do.
- **Slow network:** `--timeout 2m`. It is 30 seconds by default.
- **See what is exchanged:** `--verbose` shows the requests. The token is hidden, not the rest: read it before you share it.

## Where to go next

- [Give bp to a coding agent](../coding-agents/)
- [Integrations and bots](../../developers/integrations/)
- Reference: [`bp api`](../reference/api/), [options of every command](../reference/#flags-of-every-command)
