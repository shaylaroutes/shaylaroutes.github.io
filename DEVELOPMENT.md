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



### Next Phase
Phase 3 — Gothic Visual Identity

## Phase 3 — Gothic Visual Identity

**Date:** December 27, 2026

### Accomplishments

- Established a dedicated asset directory for backgrounds, borders, fonts, icons, and illustrations.
- Downloaded and implemented locally hosted fonts.
- Preserved the accompanying SIL Open Font License (OFL) documentation.
- Implemented UnifrakturMaguntia for masthead typography.
- Implemented EB Garamond for general website typography.
- Applied background texture using CSS.
- Verified visual changes through local browser testing.

### Technical Concepts Applied

- Asset directory organization
- Relative file paths
- Font licensing and redistribution
- CSS `@font-face` declarations
- CSS font-family assignments
- Background styling
- Local testing and regression troubleshooting

### Challenges and Resolutions

**Challenge 1: Directory organization**

VS Code's Compact Folders setting made it difficult to distinguish individual directories.

**Resolution:** Disabled Compact Folders and verified the correct directory hierarchy.

**Challenge 2: Typography regression**

The Gothic masthead font stopped rendering after modifications to the stylesheet.

**Resolution:** Inspected the CSS and confirmed that the font was registered using `@font-face` but was no longer explicitly assigned to the header. Restored the `font-family` declaration and verified the correction locally.

### Lessons Learned

- Registering a custom font does not automatically apply it to HTML elements.
- Relative paths allow project assets to remain portable across local and hosted environments.
- Font licensing must be considered when distributing font files.
- Incremental testing helps identify and isolate unintended styling changes.

### Remaining Tasks

- Implement decorative borders.
- Incorporate Gothic illustrations and iconography.
- Refine the overall visual identity.
- Verify changes in the  in the production environment.

Outcome

The foundational visual identity of Rip & Route has been established, including custom typography, background texture, and organized visual assets.

### Ornamental Border System

- Integrated transparent Baroque corner assets.
- Implemented reusable ornamental styling across content panels.
- Corrected corner orientation, positioning, and alignment.
- Preserved existing typography and page architecture.
- Verified responsive behavior through browser resizing.

**Status:** Complete

### Ornamental Navigation System

- Created a reusable SVG navigation frame using
  XML and metallic gradients.
- Integrated the SVG asset through CSS backgrounds.
- Implemented beveled borders and gothic button styling.
- Established default, hover, and current-page states.
- Refined button corners using CSS clip-path.
- Implemented aria-current for page identification.
- Verified responsive behavior and visual consistency.

**Status:** Complete

## Phase 3.5 — Antique Surface Textures

**Date:** December 27, 2026

### Accomplishments
- Created reusable parchment and burgundy SVG texture assets.
- Implemented procedural textures using the SVG `feTurbulence` filter.
- Applied parchment textures to content panels.
- Applied burgundy textures to the masthead, panel headings, and footer.
- Preserved existing typography, ornamental borders, and navigation styling.
- Maintained responsive layout behavior.

### Technical Concepts
- Scalable Vector Graphics (SVG)
- Procedural texture generation
- SVG filters
- CSS background images and repetition
- Relative asset paths
- Separation of presentation and document structure

### Design Decisions
- Prioritized readability over excessive visual distressing.
- Utilized locally hosted, reusable texture assets.
- Preserved the existing HTML structure by implementing visual changes exclusively through CSS.

### Outcome

**Phase 3.5: Complete**

### Phase 3.6 — Masthead Illustrations
**Status:** Complete
**Date:** December 27, 2026

#### Implementation
- Integrated two transparent Gothic illustrations into the masthead.
- Positioned skull and burgundy roses artwork on the left.
- Positioned vintage computer artwork on the right.
- Implemented absolute positioning and CSS layering.
- Adjusted illustration sizing and alignment to match the design reference.
- Implemented responsive behavior using CSS media queries.
- Preserved existing typography and ornamental borders.

#### Validation
- Successfully rendered both PNG assets locally.
- Confirmed proper illustration positioning.
- Confirmed responsive behavior during browser resizing.
- Confirmed no interference with masthead typography.
- Confirmed no unintended horizontal scrolling.

#### Technical Concepts
- PNG transparency
- Relative and absolute positioning
- CSS stacking and z-index
- Object fitting and positioning
- Responsive media queries
- Local asset management

#### Next Phase
Phase 3.7 — Anatomical Sidebar Artwork

---

## December 27, 2026 — Continued

### Phase 4 — Creative Direction and Cyber Redesign

**Objective:** Establish a cohesive, retro-inspired visual identity influenced by late-1990s and early-2000s internet culture.

#### Version Control Strategy

- Created the `cyber-redesign` branch to isolate development from the production branch.
- Preserved the original Gothic design in the `gothic-archive` branch.
- Maintained the `main` branch separately to prevent premature deployment of unfinished changes.
- Established development checkpoints through Git commits and remote pushes.

#### Asset Management

Organized cyber-themed graphical assets into dedicated directories:

- `assets/cyber/backgrounds/`
- `assets/cyber/borders/`
- `assets/cyber/branding/`
- `assets/cyber/decorations/`
- `assets/cyber/icons/`
- `assets/cyber/illustrations/`
- `assets/cyber/thumbnails/`

Created a dedicated `cyber.css` stylesheet to separate the new visual implementation from the original Gothic stylesheet.

#### Implementation

- Established reusable CSS custom properties for colors, typography, spacing, shadows, and lighting effects.
- Implemented a metallic masthead with custom branding and illustrations.
- Developed a five-button navigation bar with active-state styling.
- Established a three-column desktop layout.
- Created a directory panel with category-specific icons.
- Designed a hero panel featuring the website's mission statement.
- Developed the Digital Knowledge Archive with article thumbnails, descriptions, and category labels.

#### Challenges and Resolutions

| Challenge | Resolution |
|---|---|
| Masthead illustration positioning | Refined image positioning, dimensions, and alignment. |
| Inconsistent article layout | Restructured article markup to support CSS Grid. |
| Overly elaborate hero illustration | Replaced the original statue with simpler technical imagery. |
| Redundant globe illustrations | Introduced a microchip illustration in the hero while retaining the globe in the sidebar. |
| Visual inconsistency between components | Standardized panel borders, metallic headers, typography, and blue accents. |

**Outcome:** Completed the primary desktop interface and established a consistent visual identity.

### Phase 5 — Sidebar Development

**Objective:** Develop supporting interface components that complement the primary content area.

#### Implementation

- Created a terminal-inspired System Status panel.
- Implemented color-coded website and archive status indicators.
- Created an Archive Development panel using a glowing globe and decorative progress bar.
- Redesigned the Webmaster panel using consistent typography and panel styling.
- Preserved the Webmaster section identifier for internal navigation.

#### Technical Considerations

System status indicators are currently maintained manually. The archive progress bar is decorative and does not represent dynamically calculated development progress.

**Outcome:** Completed the right sidebar and integrated its components into the desktop layout.

### Phase 6 — Footer Implementation

**Objective:** Complete the visual redesign with a compact, cohesive footer.

#### Implementation

- Integrated a custom metallic divider.
- Refined image dimensions using CSS sizing and object-fit properties.
- Adjusted typography, font weight, and spacing.
- Added a Latin language attribute to the footer motto.

#### Challenge and Resolution

The original divider contained excessive transparent padding, resulting in disproportionate vertical spacing. CSS image sizing and cropping were adjusted to preserve its horizontal appearance while reducing the footer's overall height.

#### Project Philosophy
