# To-Do List (JavaScript, Node.js)

A console to-do list application written in plain JavaScript using ES modules.
Homework project for the SoftServe Full Stack Course.

**Run it:**

```
node main.js
```

---

## Application purpose

The application manages a list of tasks from the terminal. Every task is an object
with three properties: a unique `id`, a `title`, and a `completed` flag.

```js
{ id: 1, title: 'Wake up', completed: false }
```

All tasks live in one array, exported from `data.js`. Every other file imports that
array and does exactly one job with it — add, remove, search, count, sort, print.
The purpose of the project is to practise arrays, objects, array methods, string
methods, and splitting a program into small ES modules that import from each other.

`main.js` is the demonstration script. It calls the functions in ten numbered steps,
so the whole feature set can be seen in a single run of the program.

---

## Implemented features

| File | Function | What it does |
|---|---|---|
| `data.js` | `tasks` | The shared array of task objects |
| `addTask.js` | `addTask(title)` | Adds a task, generates the next free id, rejects empty titles |
| `showTasks.js` | `showTasks(tasks)` | Prints the list with `[*]` for done and `[ ]` for open |
| `markCompleted.js` | `markCompleted(id)` | Marks a task as done by its id |
| `removeTask.js` | `removeTask(id)` | Deletes a task by its id |
| `searchTasks.js` | `searchTasks(keyword)` | Finds tasks whose title contains the keyword |
| `sortByName.js` | `sortByName()` | Sorts the tasks alphabetically by title |
| `countTasks.js` | `countTasks(tasks)` | Counts all tasks |
| `countCompletedTasks.js` | `countCompletedTasks()` | Counts finished tasks |
| `countCompletedTasks.js` | `countOpenTasks()` | Counts unfinished tasks |
| `completionRate.js` | `completionRate()` | Shows the percentage of finished tasks |
| `showStatistics.js` | `showStatistics()` | Prints the full statistics block |
| `exportTasks.js` | `exportTasks()` | Converts the array into a JSON string |
| `importTasks.js` | `importTasks(json)` | Converts a JSON string back into objects |

### Details worth noting

- **Ids are generated, never reused.** `addTask` takes the highest existing id and
  adds one, so deleting a task in the middle does not break the remaining ids.
- **Input is validated.** A title that is empty or contains only spaces is refused,
  because `title.trim() === ''` catches both cases.
- **Search is case-insensitive and partial.** Both the title and the keyword are
  lowercased before comparing, so `"WATER"` finds `"Drink water"`.
- **Sorting uses `localeCompare`,** not a plain `>` comparison. Comparing strings
  directly compares character codes, where every capital letter comes before every
  small letter.
- **Every function reports what happened,** including failures: a missing id, an
  empty result, or an empty list each print their own message.

---

## Demonstration

`main.js` runs the following ten steps. Every screenshot below is the real console
output of that step, taken from one run of the program.

### Step 1 — The starting list

The two tasks defined in `data.js`.

![Console output: the starting list with two tasks](screenshots/step-01.png)

### Step 2 — Adding new tasks

Three tasks are added and receive the ids 3, 4 and 5 automatically.

![Console output: three tasks added with generated ids](screenshots/step-02.png)

### Step 3 — Validation

An empty title and a title made only of spaces are both rejected,
and the list stays unchanged.

![Console output: empty and whitespace titles rejected](screenshots/step-03.png)

### Step 4 — Marking tasks as completed

Three different results of the same function: a task that gets marked,
a task that was already done, and an id that does not exist.

![Console output: marked, already completed, and missing id](screenshots/step-04.png)

### Step 5 — Sorting by name

The tasks are printed in alphabetical order of their titles.

![Console output: tasks sorted alphabetically by title](screenshots/step-05.png)

### Step 6 — Searching by keyword

`"WATER"` written in capitals still finds both tasks that contain the word.
`"pizza"` finds nothing and prints a message instead of an empty list.

![Console output: search results for WATER and for pizza](screenshots/step-06.png)

### Step 7 — Removing tasks

One existing task is deleted, and one missing id is reported.

![Console output: one task deleted and one missing id](screenshots/step-07.png)

### Step 8 — Statistics

Total, completed, open, and the completion rate as a rounded percentage.

![Console output: the statistics block with the completion rate](screenshots/step-08.png)

### Step 9 — Export and import

The array becomes a JSON string, and the string becomes objects again.

![Console output: the JSON string and the imported objects](screenshots/step-09.png)

### Step 10 — The empty list

Every task is deleted to show how the application behaves with no data at all.

![Console output: the empty list and empty statistics](screenshots/step-10.png)

---

## Challenges encountered

**Imports failed until the file extension was added.**
The first error of the project was `ERR_MODULE_NOT_FOUND`. In ES modules a relative
import must contain the full file name, so `"./data"` does not work and `"./data.js"`
does. This happened in several files before the habit was formed.

**`for...in` printed `undefined` for every task.**
The first version of `showTasks` used `for (const task in tasks)`. That loop gives the
*keys* of the array — the strings `"0"` and `"1"` — not the objects. Reading `.title`
from a string returns `undefined`, so the list printed a column of `undefined` values
without crashing. Changing it to `for...of` fixed it.

**A completed task did not change.**
`markCompleted` contained `task.completed == true`, with two equals signs. That line
compares instead of assigning, so it quietly did nothing while the success message was
still printed. One missing `=` made the function lie about its own result.

**`slice` did not delete anything.**
`removeTask` used `tasks.slice(index, 1)`. `slice` returns a copy and leaves the
original array untouched, so the task stayed in the list. The correct method is
`splice`, which removes the elements from the array itself. Trying to fix it with
`tasks = tasks.slice(...)` then produced `Assignment to constant variable`, because an
imported binding cannot be reassigned.

**`findIndex` and the index `0`.**
The guard was written as `if (index > 0)`. `findIndex` returns `-1` when nothing is
found, but `0` is a valid position, so the very first task could never be deleted.
The correct check is `if (index !== -1)`.

**`map` returned the wrong count.**
Counting completed tasks with `map` always returned the total number of tasks, because
`map` produces one element for every input. `filter` was the method needed.

**A function used without being called.**
`if (countTasks === 0)` compares the function itself to a number, which is never true.
Without the brackets, the name refers to the function; with them, it refers to its
result. The same mistake appeared later as `JSON.parse(exportTasks)`, which tried to
parse the source code of the function.

**Printing and returning in the same function.**
Several counting functions both printed a message and returned a number. Calling them
inside other functions produced duplicated lines such as `Total tasks: 4` appearing
twice in the statistics block. The demonstration now calls `showStatistics()` once
instead of calling every counter separately.

---

## Lessons learned

- **Read the error message to the end.** Node names the file, the line, and often the
  fix itself. The stack trace also names the *caller*, which is usually where the real
  mistake is, not the line that crashed.
- **`undefined` and "is not defined" are different problems.** The first means the name
  exists but holds no value. The second means the name does not exist at all.
- **Know which array methods change the original.** `push`, `splice` and `sort` modify
  the array. `slice`, `map` and `filter` return a new one and change nothing.
- **`const` protects the binding, not the contents.** `tasks.push(...)` works on a
  `const` array, but `tasks = ...` does not.
- **Use `===` for comparing and `=` for assigning,** and remember that an expression
  like `a == b` on its own line is a valid statement that does nothing.
- **A function should either return a value or print it, not both.** Mixing the two
  makes the output of other functions unpredictable.
- **Compare text with `localeCompare`,** not with `<` and `>`.
- **Verify the result instead of trusting the message.** Several bugs printed
  "deleted!" or "marked completed!" while changing nothing, because the message was not
  connected to the operation actually succeeding.
