# Reflection draft for student review

## From first prompt to release preparation

The first prompt asked for help turning the course brief into a personal website and a complete submission package. The information that followed narrowed the site to three projects, my roles at Khissab, Invento and KBTU Startup, my university program, and two existing digital cards. The visual direction also became specific. The muted background leaves the names and projects easy to read, while the lavender illustration and light green accents give the portfolio a consistent identity. The project cards use original graphics so they can indicate each project's subject without using a screenshot or a logo as an endorsement.

The first working version used separate pages for Kazakh, Russian and English. Keeping their structure in one template made sense because all three versions need the same landmarks and automated grading markers. The build provides a direct way to update shared structure and checks that every page has the strings it needs. Hosting the generated files directly also keeps deployment simple. The trade-off is that changes to the template or dictionary require a rebuild. The instructions and commit history show which files are edited and which files go to the host.

## What the evidence shows

The browser tests cover how to reach the sections, switch languages, load assets, and use the compact menu with a keyboard. The traceability table connects the acceptance criteria to individual results so that a reader can reproduce the checks instead of relying on a general claim about the site. The public project and contact destinations were checked separately. The two app store pages corroborate the platform claim for BekStyle. A small package and few runtime files helped keep the site easy to inspect.

AI helped with implementation and suggested edge cases such as switching languages from an anchored section, using the site without scripts, and testing narrow screens. The prompts, responses and review notes show what was used and where the code changed. An important lesson is that a suggestion has to be checked in context. For example, a mobile menu may appear to work with a mouse while leaving a keyboard user focused on a hidden link. I would include interaction and focus behavior in the requirements if repeating the project.

## Remaining limitations and next improvement

The evidence here covers the local build. The GitHub repository is public. The InfinityFree release, final tag, teacher supervision and a separate participant's usability session still need their own records. The profile uses a learning portfolio because no list of completed courses was available, and the prior school is described through a leadership role. The next improvement would be to observe a participant trying to find a project, change languages and locate a contact route on a real phone. Their observations would help decide whether the navigation and wording are clear. I would then repeat the checks on the final HTTPS address, record the outcome and tag the exact commit that was tested.
