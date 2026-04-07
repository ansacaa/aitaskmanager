# 1. Project

Represents a long‑term initiative or objective.

Projects may last weeks or months and usually describe **a broader
goal**, not a specific action.

Examples:

-   Build personal productivity AI agent
-   Improve store inventory management
-   Learn PyTorch fundamentals

Projects primarily organize related tasks.

## Fields

  Field             Type       Description
  ----------------- ---------- -------------------------------
  id                UUID       Unique identifier
  name              string     Short project name
  objective         text       Clear description of the goal
  description       text       Optional extended context
  status            enum       Current project state
  start_date        date       Optional start date
  due_date          date       Optional target completion
  estimated_hours   integer    Estimated total effort
  created_at        datetime   Creation timestamp
  updated_at        datetime   Last modification timestamp

## Status Values

draft\
active\
paused\
completed\
archived

------------------------------------------------------------------------

# 2. Task

Tasks represent **the core working unit of the system**.

A task is specific enough to be actionable but still large enough to
require multiple steps.

Examples:

-   Design backend architecture
-   Implement project API
-   Create task planner prompt
-   Review inventory demand data

Tasks are where:

-   reminders exist
-   notes are stored
-   most AI interaction occurs

## Fields

  Field             Type       Description
  ----------------- ---------- -------------------------------
  id                UUID       Unique identifier
  project_id        UUID       Parent project
  name              string     Task title
  objective         text       What this task should achieve
  description       text       Optional additional details
  status            enum       Current task state
  priority          enum       Task importance
  estimated_hours   integer    Estimated effort
  actual_hours      integer    Real effort spent
  start_date        date       Optional start date
  due_date          date       Target completion
  position          integer    Ordering inside project
  created_at        datetime   Creation timestamp
  updated_at        datetime   Last update

## Status Values

pending\
ready\
in_progress\
paused\
completed\
cancelled

## Priority Values

low\
medium\
high\
critical

------------------------------------------------------------------------

# 3. Step

Steps represent **small concrete actions** required to complete a task.

They are intentionally lightweight and granular.

Examples:

Task: Implement Backend API

Steps:

1.  Create Express server\
2.  Add project routes\
3.  Add task routes\
4.  Connect SQLite database

## Fields

  Field               Type       Description
  ------------------- ---------- ----------------------
  id                  UUID       Unique identifier
  task_id             UUID       Parent task
  name                string     Step name
  description         text       Optional explanation
  status              enum       Step state
  position            integer    Order inside task
  estimated_minutes   integer    Estimated effort
  actual_minutes      integer    Time spent
  created_at          datetime   Creation timestamp
  updated_at          datetime   Last update

## Status Values

pending\
in_progress\
completed\
skipped

------------------------------------------------------------------------

# 4. Task Notes

Notes allow storing information, ideas, progress updates, or reflections
related to a task.

These are useful for:

-   Daily summaries
-   Design notes
-   Ideas that appear during execution
-   Context for AI reports

## Fields

  Field        Type       Description
  ------------ ---------- --------------------
  id           UUID       Unique identifier
  task_id      UUID       Associated task
  content      text       Note content
  type         enum       Note category
  created_at   datetime   Creation timestamp

## Note Types

note\
progress\
idea\
decision\
daily_log

------------------------------------------------------------------------

# 5. Task Reminders

Reminders allow the system to notify the user about tasks.

They support:

-   daily reminders for priority tasks
-   reminders when a paused task should resume
-   deadline warnings

## Fields

  Field           Type       Description
  --------------- ---------- ----------------------------
  id              UUID       Unique identifier
  task_id         UUID       Associated task
  type            enum       Reminder purpose
  schedule_type   enum       How the reminder repeats
  day_of_week     integer    Optional weekly trigger
  time_of_day     time       Time to send reminder
  start_date      date       When reminders begin
  end_date        date       Optional stop date
  enabled         boolean    Whether reminder is active
  created_at      datetime   Creation timestamp

## Reminder Types

daily_priority\
resume_task\
deadline_warning\
planning_prompt

## Schedule Types

daily\
weekly\
custom