# PaySplit Developer Learning Journal

## Day 1 — Project Foundation

**Date:** December 8, 2026

### Learning objectives

- Understand the software development environment.
- Install and configure essential development tools.
- Understand package managers and dependencies.
- Create a Next.js application.
- Learn basic terminal commands.
- Troubleshoot installation errors.
- Run a local development server.

### Development environment

| Tool | Version |
|---|---|
| Operating system | Windows 11 |
| Code editor | Visual Studio Code |
| Node.js | v26.14.0 |
| npm | 11.21.3 |
| Git | 2.56.1.windows.2 |
| Next.js setup tool | 16.5.1 |

### Concepts learned

**Node.js:** A JavaScript runtime that allows JavaScript to execute outside a browser.

**npm:** A package manager used to install and manage software dependencies.

**Git:** A version control system used to track changes in source code.

**Next.js:** A React framework for building full-stack web applications.

**TypeScript:** A programming language that extends JavaScript with type checking.

**Tailwind CSS:** A utility-first CSS framework for styling interfaces.

**Development server:** A local server that allows developers to preview and test an application during development.

### Important commands

| Command | Purpose |
|---|---|
| `node -v` | Check Node.js version |
| `npm.cmd -v` | Check npm version on Windows |
| `git --version` | Check Git version |
| `cd` | Change directory |
| `mkdir` | Create a directory |
| `Get-ChildItem` | List directory contents |
| `Test-Path package.json` | Check if a file exists |
| `npx.cmd create-next-app@latest paysplit` | Create a Next.js application |
| `npm.cmd install` | Install dependencies |
| `npm.cmd run dev` | Start the development server |
| `code .` | Open the current directory in VS Code |

### Errors encountered and solutions

#### Error 1: PowerShell execution policy

**Problem:** PowerShell prevented npm.ps1 from running.

**Cause:** Windows PowerShell script execution restrictions.

**Solution:** Use npm.cmd instead of npm.

**Lesson:** Understand the cause of a security restriction before attempting to disable it.

#### Error 2: ECONNRESET

**Problem:** Dependency installation failed during project creation.

**Cause:** The network connection was interrupted during package downloads.

**Solution:** Retry dependency installation using npm with additional retry and timeout settings.

**Lesson:** An installation failure does not necessarily mean the application configuration is incorrect.

#### Error 3: ENOENT

**Problem:** npm could not locate package.json.

**Cause:** The command was executed from the parent directory instead of the PaySplit project directory.

**Solution:** Navigate into the paysplit directory and confirm that package.json exists before running npm install.

**Lesson:** The current working directory matters when executing terminal commands.

### Achievements

- [x] Installed Node.js.
- [x] Verified npm.
- [x] Installed Git.
- [x] Configured Git identity.
- [x] Created PaySplit Next.js application.
- [x] Installed project dependencies.
- [x] Resolved installation errors.
- [x] Successfully launched the development server.
- [ ] Organise project structure.
- [ ] Create GitHub repository.
- [ ] Configure Supabase.
- [ ] Establish the design system.

### Key takeaway

Software engineering is not just about writing code. It also involves understanding tools, identifying problems, reading error messages, troubleshooting and making informed technical decisions.


## Creating the First PaySplit React Component

### Objective

Replace the default Next.js homepage with a custom PaySplit welcome screen and verify that React, JSX and Tailwind CSS are working correctly.

### File modified

`src/app/page.tsx`

### Concepts learned

- **React component:** A reusable piece of a user interface.
- **JSX:** A syntax extension that allows HTML-like markup to be written inside JavaScript or TypeScript.
- **TSX:** A TypeScript file that supports JSX syntax.
- **File-based routing:** A system where files and folders determine application routes.
- **Tailwind CSS:** A styling framework that uses utility classes.
- **Fast Refresh:** A development feature that updates the application when source code changes.
- **Default export:** A mechanism for exporting the primary value or component from a module.

### Tailwind CSS classes used

| Class | Purpose |
|---|---|
| `flex` | Enables Flexbox layout |
| `min-h-screen` | Sets minimum height to the viewport height |
| `flex-col` | Arranges elements vertically |
| `items-center` | Centres elements along the cross axis |
| `justify-center` | Centres elements along the main axis |
| `bg-white` | Sets a white background |
| `text-5xl` | Sets a large font size |
| `font-bold` | Makes text bold |
| `mt-4` | Adds top margin |
| `rounded-full` | Creates fully rounded corners |
| `px-4` | Adds horizontal padding |
| `py-2` | Adds vertical padding |

### Verification

The browser successfully displayed the PaySplit heading, tagline and development status indicator.

### Result

- React component rendering: Successful.
- Tailwind CSS styling: Successful.
- Local development server: Working.
- Custom homepage: Successfully implemented.

### Key takeaway

A React component defines what appears on the screen, while Tailwind CSS controls its visual presentation. Next.js provides the application structure and development environment.

## Git Initialisation and Version Control

### Objective

Set up local version control for PaySplit to track source code changes and maintain a reliable development history.

### Problem encountered

Running `git status` returned:

`fatal: not a git repository`

### Cause

The Git repository had not been initialised in the project directory, likely because the original Next.js installation was interrupted.

### Solution

Manually initialise a Git repository, verify the ignore rules, stage project files and create an initial commit.

### Commands introduced

| Command | Purpose |
|---|---|
| `git init -b main` | Initialise a Git repository with the main branch |
| `git status` | Inspect the current repository status |
| `git add .` | Stage all non-ignored changes |
| `git commit -m "message"` | Save staged changes as a commit |
| `git log --oneline` | Display a concise commit history |
| `Get-Content .gitignore` | Inspect Git ignore rules |

### Concepts learned

- **Repository:** A collection of project files and their version history.
- **Branch:** An independent line of development.
- **Staging area:** A preparation area for the next commit.
- **Commit:** A recorded snapshot of selected project changes.
- **Commit hash:** A unique identifier associated with a commit.
- **Gitignore:** A file that defines which untracked files Git should ignore.
- **Conventional Commits:** A structured approach to writing descriptive commit messages.

### Engineering decisions

- Use `main` as the primary branch.
- Adopt Conventional Commits.
- Exclude dependencies, generated files and confidential environment variables from version control.

### Security lesson

Passwords, API keys, payment provider credentials and sensitive customer information must never be committed to a repository.

### Key takeaway

Version control allows developers to track progress, recover earlier versions of their code and collaborate without losing important development history.


### Understanding Git Line-Ending Warnings

**Problem encountered:**

While staging project files using `git add .`, Git displayed warnings stating that LF would be replaced by CRLF the next time Git touched the files.

**Cause:**

Different operating systems use different line-ending conventions. Linux and macOS commonly use LF, while Windows traditionally uses CRLF.

Git supports automatic line-ending conversion to maintain compatibility across operating systems.

**Concepts learned:**

- LF (Line Feed)
- CRLF (Carriage Return and Line Feed)
- Cross-platform compatibility
- Git line-ending normalisation
- `core.autocrlf` configuration
- Difference between warnings and errors

**Command introduced:**

`git config --get core.autocrlf`

This command displays the current Git line-ending conversion setting, if configured.

**Engineering decision:**

Retain the existing Git configuration for now and consider introducing a `.gitattributes` file for consistent cross-platform development.

**Resolution:**

No corrective action was required for the warnings. Proceed with verifying the staged files and creating the initial commit.

**Key takeaway:**

Not every warning indicates a failure. A software engineer should understand the meaning and severity of a message before attempting to fix it.

## Remote Repository and GitHub Integration

### Objective

Connect the local PaySplit Git repository to GitHub for remote code storage, collaboration and project submission.

### First commit

- Commit hash: `36b0b3c`
- Branch: `main`
- Commit message: `chore: initialize PaySplit project`

### Commands introduced

| Command | Purpose |
|---|---|
| `git remote add origin <url>` | Connect a local repository to a remote repository |
| `git remote -v` | Display configured remote repositories |
| `git push -u origin main` | Upload commits and establish upstream tracking |
| `git push` | Upload subsequent local commits |
| `git fetch` | Retrieve remote changes without integrating them |
| `git pull` | Retrieve and integrate remote changes |

### Concepts learned

- Local and remote repositories
- Repository visibility
- GitHub authentication
- Remote origin
- Upstream tracking
- Pushing and fetching changes
- Distributed version control

### Engineering decisions

- Use GitHub for remote source code management.
- Use the main branch as the primary development branch.
- Keep the repository private during initial development.
- Use descriptive Conventional Commit messages.
- Commit and push changes after significant development milestones.

### Key takeaway

Git manages the history of a software project locally, while GitHub provides remote hosting and collaboration capabilities. Together, they support a reliable and traceable software development workflow.

## Backend Infrastructure and Supabase Setup

### Objective

Establish the backend infrastructure required for PaySplit's authentication, database management and financial operations.

### Previous milestone

Successfully connected the local Git repository to GitHub and established upstream tracking between the local main branch and origin/main.

### Concepts learned

- **Frontend:** The part of an application users see and interact with.
- **Backend:** The part responsible for processing requests, enforcing business rules and managing data.
- **Database:** An organised system for storing and retrieving information.
- **PostgreSQL:** A relational database management system.
- **BaaS:** Backend-as-a-Service, a cloud-based approach to providing backend infrastructure.
- **Authentication:** Verifying a user's identity.
- **Authorization:** Determining what an authenticated user is permitted to do.
- **Row Level Security:** Database rules that control access to individual records.
- **SDK:** A software development kit that simplifies interaction with a platform.
- **SSR:** Server-side rendering.

### Installation command

`npm.cmd install @supabase/supabase-js @supabase/ssr`

### Engineering decisions

- Use Supabase as the managed backend infrastructure.
- Use PostgreSQL as the relational database.
- Use Supabase Auth for authentication.
- Implement PaySplit's financial business logic independently.
- Use the free development plan.
- Store credentials securely and exclude them from version control.

### Key takeaway

Using managed backend infrastructure allows developers to focus on application-specific business logic without having to build and maintain every foundational service from scratch.

### Supabase Data Access and Security Configuration

**Concepts learned:**

- Data API
- Row Level Security (RLS)
- Database permissions
- Principle of least privilege
- Database migration automation

**Engineering decisions:**

- Defer Supabase GitHub integration to reduce initial complexity.
- Enable the Data API for application connectivity.
- Disable automatic API access grants for newly created tables.
- Enable automatic Row Level Security where available.
- Explicitly define database access permissions and security policies.

**Key takeaway:** Users should only have access to the data and operations necessary to perform their authorised activities. This is known as the principle of least privilege.


## Development Server Logs and Troubleshooting

### Concepts introduced

- **HTTP status code 200:** Indicates that an HTTP request was successfully processed.
- **Turbopack:** A bundler used by Next.js to process application code during development and builds.
- **Package lock file:** Records exact dependency versions for reproducible installations.
- **Project root:** The top-level directory containing application configuration and dependencies.
- **Browser extension:** Software that extends browser functionality and may inject scripts into web pages.
- **Unhandled rejection:** An asynchronous operation that failed without an appropriate rejection handler.

### Issues identified

1. Next.js detected an additional package-lock.json outside the PaySplit repository.
2. MetaMask generated browser-side connection errors unrelated to the PaySplit application.
3. The development server started successfully, but environment variable loading still requires verification.

### Commands introduced

| Command | Purpose |
|---|---|
| `Test-Path .env.local` | Check whether the environment file exists |
| `Get-ChildItem -Force -Name ".env*"` | Find environment files |
| `Get-ChildItem .. -Force` | Inspect the parent directory |
| `git check-ignore .env.local` | Verify Git ignore rules |

### Key takeaway

Developers must distinguish between application errors, configuration warnings, dependency issues and external browser errors. Identifying the source of a problem is essential before attempting to resolve it.

## Troubleshooting Environment Configuration and Project Root

### Issues identified

1. The Supabase environment file was not found in the project root.
2. An additional package-lock.json existed outside the PaySplit project.
3. Supabase dependencies were successfully installed.

### Resolution steps

- Create and save .env.local in the project root.
- Configure the Supabase URL and publishable key.
- Verify that Git ignores the environment file.
- Rename the unexpected parent directory lock file as a precaution.
- Restart the development server.

### Concepts learned

| Concept | Meaning |
|---|---|
| Absolute path | The complete location of a file or directory |
| Relative path | A location relative to the current directory |
| `.` | Current directory |
| `..` | Parent directory |
| `.bak` | A conventional backup file extension |
| Environment configuration | Values supplied separately from application source code |

### Commands introduced

- `Get-Location`
- `code .env.local`
- `Test-Path .env.local`
- `git check-ignore .env.local`
- `Rename-Item`

### Engineering principle

Prefer reversible changes when troubleshooting unexpected files. Verify the cause of a problem before permanently deleting files or modifying application configuration.

### Key takeaway

Successfully installing a library does not automatically establish a connection to an external service. Correct configuration and connectivity testing are also necessary.


## Supabase Client and First Database Query

### Objective

Establish and verify communication between the PaySplit frontend and its hosted PostgreSQL database.

### Files created

- `src/lib/supabase/client.ts`
- `src/app/connection-test/page.tsx`

### Database table introduced

`public.connection_test`

The temporary table contains an integer primary key and a text message.

### Concepts learned

- Supabase browser clients
- Software libraries and reusable utility functions
- JavaScript and TypeScript imports and exports
- React Client Components
- React Hooks and useState
- Asynchronous programming
- Promises, async and await
- SQL and database tables
- Primary keys
- Database queries
- Row Level Security
- Database access permissions
- Event handling
- Loading and error states
- Exception handling

### Engineering decisions

- Organise Supabase utilities inside src/lib/supabase.
- Keep environment configuration separate from application logic.
- Use a temporary test table to verify database connectivity.
- Grant only the permissions necessary to retrieve the test message.
- Keep the test interface separate from the main application.

### Verification criteria

- The connection test page loads.
- Clicking the button initiates a database request.
- The loading state appears while the request is pending.
- The expected message is retrieved from Supabase.
- Errors are handled without crashing the application.

### Key takeaway

A full-stack application connects its user interface to backend services through structured requests. Database permissions, error handling and asynchronous programming are essential components of this process.

## Successful Backend Connectivity Test

**Date:** December 9, 2026

### Objective

Verify end-to-end communication between the PaySplit frontend and the Supabase PostgreSQL database.

### Test result

Successful.

The application retrieved and displayed the following message from the remote database:

"PaySplit is successfully connected to Supabase!"

### Knowledge acquired

- Connecting frontend applications to remote databases.
- Configuring and using software development kits.
- Creating database tables using SQL.
- Retrieving database records through an API.
- Managing component state with React.
- Handling asynchronous requests.
- Implementing loading and error states.
- Configuring database access permissions.

### Additional SQL commands

| Command | Purpose |
|---|---|
| CREATE TABLE | Create a database table |
| INSERT INTO | Insert database records |
| SELECT | Retrieve database records |
| ALTER TABLE | Modify a table's configuration |
| DROP TABLE | Permanently remove a database table |

### Engineering decision

Remove the temporary connection test table and page after verification to prevent unnecessary public endpoints and database resources from remaining in the application.

Retain the reusable Supabase client for subsequent development.

### Limitations of the test

The test verifies database connectivity and permitted anonymous read access. It does not establish that authentication, user-specific access controls or financial transaction security are working.

### Key takeaway

Full-stack development involves connecting user interfaces, application logic, APIs and databases into a coordinated system. Individual components must be tested before more complex functionality is introduced.

## Project Architecture and Design System

**Date:** December 9, 2026

### Objective

Establish a maintainable project structure and translate the PaySplit Figma design into reusable frontend styles and components.

### Previous milestone

Supabase connectivity successfully verified and changes synchronised with GitHub.

Commit: `642af18`

### Files created or modified

| File | Purpose |
|---|---|
| `src/app/globals.css` | Centralised design tokens |
| `src/components/ui/button.tsx` | Reusable button component |
| `src/app/page.tsx` | Temporary component preview |

### Concepts learned

- Project architecture
- Separation of concerns
- Design systems
- Design tokens
- CSS custom properties
- Tailwind CSS theme configuration
- Component reusability
- TypeScript types
- Component props
- Optional properties and default values
- Object destructuring
- Rest and spread syntax
- Template literals
- Component variants
- Accessibility and keyboard navigation
- DRY principle

### Engineering decisions

- Use a feature-oriented project structure with shared UI components.
- Derive the colour palette from the supplied Figma design exports.
- Centralise visual styling using Tailwind CSS design tokens.
- Introduce darker action colours for improved text contrast.
- Retain existing typography until the original Figma font is confirmed.
- Avoid unnecessary component dependencies during initial development.

### Verification criteria

- Custom Tailwind theme classes render correctly.
- Primary and secondary button variants are visually distinct.
- Disabled buttons cannot be activated.
- Buttons support visible keyboard focus.
- The preview responds to different browser sizes.

### Key takeaway

A design system connects design decisions to software implementation. Reusable components and centralised design tokens make applications more consistent, maintainable and scalable.


## Design System Verification and Static Code Analysis

**Date:** December 9, 2026

### Objective

Verify the reusable button component, centralized design tokens and component preview before committing the initial design system.

### Concepts learned

- Static code analysis
- Linting
- ESLint
- Type checking
- TypeScript compiler
- Process exit codes
- Component playgrounds
- Visual testing
- Accessibility testing
- Separation of concerns
- Component composition

### Commands introduced

| Command | Purpose |
|---|---|
| `npm.cmd run lint` | Check source code against configured ESLint rules. |
| `npx.cmd tsc --noEmit` | Check TypeScript without generating compiled output. |
| `$LASTEXITCODE` | Retrieve the exit code of the last native command in PowerShell. |
| `git ls-files` | List files currently tracked by Git. |
| `git diff` | Inspect unstaged changes to tracked files. |

### Verification results

- Development server: Successful.
- Design system preview: Successfully rendered.
- Primary button appearance: Verified.
- Secondary button appearance: Verified.
- Disabled button appearance: Verified.
- ESLint: No errors or warnings reported.
- TypeScript: Passed with exit code 0.
- Keyboard accessibility, hover behaviour and responsiveness: Require final confirmation.

### Engineering decisions

- Retain the existing reusable button implementation.
- Continue using centralized Tailwind CSS design tokens.
- Introduce additional reusable components incrementally as required.
- Defer typography refinement until the original Figma font is confirmed.
- Perform static code analysis before committing significant development milestones.

### Key takeaway

A successfully rendered application does not necessarily mean that its source code is correct. Visual testing, interaction testing, linting and type checking serve different purposes and collectively contribute to software quality.

An exit code of 0 indicates successful command execution. A command can complete successfully without displaying a message.

## Reusable Form Components and Component Composition

**Date:** December 9, 2026

### Objective

Establish reusable form controls and content containers for PaySplit's authentication and financial management interfaces.

### Files created or modified

| File | Purpose |
|---|---|
| `src/components/ui/input.tsx` | Reusable input control |
| `src/components/ui/form-field.tsx` | Accessible labels, descriptions and error messages |
| `src/components/ui/card.tsx` | Reusable content container |
| `src/app/page.tsx` | Component verification playground |

### Concepts learned

- Type inheritance and native HTML attributes
- Controlled and uncontrolled inputs
- ReactNode and component composition
- Conditional rendering
- Semantic HTML
- ARIA accessibility attributes
- Native input validation
- Focus, disabled and invalid states
- Separation of presentation and business logic

### Verification results

All ten component verification tests passed:

- Successful rendering of reusable components
- Text input functionality
- Password masking
- Label-to-input association
- Invalid input presentation
- Disabled input behaviour
- Keyboard navigation
- Responsive layout
- ESLint verification
- TypeScript verification with exit code 0

### Engineering decisions

- Extend native HTML attributes instead of redefining standard properties.
- Separate input presentation from validation logic.
- Use component composition to build accessible forms.
- Reuse centralized design tokens.
- Introduce components incrementally according to application requirements.

### Limitations

The component playground does not implement actual form submission, dynamic validation or authentication.

### Key takeaway

Reusable components reduce duplication, improve maintainability and establish consistent behaviour throughout an application. Component composition allows developers to build complex interfaces from smaller, independently testable pieces.

## Database Foundation and User Profiles

### Objective

Establish the first permanent database table and configure user-specific access controls.

### Implementation

- Created a version-controlled SQL migration.
- Created the public.profiles table.
- Established a foreign key relationship with auth.users.
- Enabled Row Level Security.
- Configured explicit database permissions.
- Created profile read and update policies.
- Created automatic profile creation and timestamp update triggers.

### Concepts learned

- Relational databases
- Database normalization
- Primary and foreign keys
- UUID identifiers
- SQL constraints
- Database migrations
- Database transactions
- Authentication and authorization
- Row Level Security
- Database triggers
- Security definer functions
- Principle of least privilege
- Idempotency
- Integer-based monetary storage

### Error encountered

PostgreSQL returned ERROR 42P07: relation "profiles" already exists.

The existing database configuration was inspected using read-only verification queries instead of deleting or recreating the table.

### Verification

All seven database configuration checks returned true.

The expected table, columns, policies and triggers exist. Actual authentication and cross-user authorization behaviour remain to be tested.

### Key takeaway

Database security must be enforced at the database level, not solely through the user interface. Permanent database changes should be version-controlled, and existing database structures should be inspected before migrations are repeated.