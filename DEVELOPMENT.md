# Rip & Route — Development Journal

## December 27, 2026

### Phase 1 — Infrastructure and Initial Deployment

**Objective:** Establish a local development environment and successfully deploy a static website using GitHub Pages.

### Implementation

1. Installed Git and Visual Studio Code.
2. Created a public GitHub repository.
3. Authenticated Visual Studio Code with GitHub.
4. Cloned the remote repository to the local computer.
5. Configured workspace trust.
6. Created the initial HTML document.
7. Verified local rendering through a web browser.
8. Configured Git author identity.
9. Staged and committed the initial HTML file.
10. Authenticated Git operations through Git Credential Manager.
11. Synchronized the local and remote repositories.
12. Verified successful GitHub Pages deployment over HTTPS.

### Troubleshooting

#### Issue 001 — Incorrect File Type

**Problem:** Created a directory named `index.html` instead of an HTML file.

**Resolution:** Removed the directory and created the correct HTML file in the repository root.

#### Issue 002 — Git Author Identity

**Problem:** Git rejected the initial commit because the author username and email were not configured.

**Resolution:** Configured `user.name` and `user.email` using Git's global configuration commands. Used a GitHub-provided noreply email address for privacy.

#### Issue 003 — Git Executable Not Recognized

**Problem:** PowerShell returned a CommandNotFoundException when executing Git commands.

**Probable root cause:** Visual Studio Code was using an outdated PATH environment following Git installation.

**Resolution:** Restarted Visual Studio Code and verified Git availability using `git --version`.

### Technical Knowledge Acquired

- Local versus remote repositories
- Workspace trust
- Environment variables and PATH
- Git author identity versus authentication
- Staging, committing, pushing, pulling and fetching
- Local file rendering versus web hosting
- Static website deployment

### Outcome

Successfully deployed the initial Rip & Route homepage to a publicly accessible HTTPS endpoint.

**Phase 1: Complete**

## Phase 2 — Homepage Architecture
**Date:** December 27, 2026

### Accomplishments
- Established the project directory structure.
- Developed the homepage using semantic HTML.
- Created and linked an external CSS stylesheet.
- Implemented a three-column layout using CSS Grid.
- Implemented flexible navigation using CSS Flexbox.
- Established the preliminary burgundy, black, and parchment color palette.
- Implemented responsive breakpoints using media queries.
- Verified desktop rendering and responsive layout behavior through local browser testing.

### Technical Concepts Learned
- HTML structure and CSS styling
- CSS classes and element IDs
- Relative file paths
- CSS Grid and Flexbox
- CSS cascade and specificity
- Responsive web design
- Local development versus production environments

### Challenges and Resolutions
- Initially refreshed the production website instead of the local HTML file.
- Identified the distinction between saving, committing, pushing, and deploying changes.
- Established a local testing workflow before production deployment.

### Known Limitations
- Article content and some navigation destinations remain placeholders.
- Site status indicators are static.
- Gothic artwork, custom typography, and decorative textures have not been implemented.
- Full mobile compatibility requires additional testing.

### Troubleshooting

**Issue:** The live website displayed an outdated
version after deployment.

**Investigation:**
- Verified local changes were committed and pushed
  to GitHub.
- Confirmed successful build and deployment through
  GitHub Actions.
- Identified stale browser content as the likely cause.

**Resolution:** Performed a hard refresh using
Ctrl + Shift + R.

**Lesson Learned:** A successful deployment does not
guarantee that the browser immediately displays the
latest content. Verify each stage of the deployment
pipeline before modifying application code.

**Phase 2: Complete**

### Next Phase
Phase 3 — Gothic Visual Identity