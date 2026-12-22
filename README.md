[README.md](https://github.com/user-attachments/files/35885901/README.md)
# Track my application

This is a design exercise for a UX design interview. It is not a real government service, it is not affiliated with GOV.UK, and all applications and data in it are fictional.

## The brief

Design a prototype for a new service called "Track My Application". It should let citizens track and manage the status of their applications for government services. The brief asked for a basic interactive prototype with a couple of screens, built with the Prototype Kit, in about an hour.

I had not used the Prototype Kit before, so I learned the kit and the Design System conventions specifically for this task. I allowed more than an hour to do that properly.

## The problem I designed for

No user research was required, so this is an assumption: people lose confidence and phone helplines when they cannot see where an application stands. The goal was to show three things clearly:

1. Where the application is.
2. What happens next.
3. Whether the person needs to do anything.

## What is in the prototype

Four screens, kept deliberately small so each one could be built properly.

1. **Start page.** Uses the Start using a service pattern. Explains what the service does, has a green start button, and lists what you need before you begin.
2. **Find your application.** A question page with a reference number field and a date of birth field. Includes full validation with an error summary and inline errors.
3. **Your applications.** A list of four sample applications as summary cards, each with a status tag and a plain English "what happens next" line.
4. **Application detail.** One template that serves every application. Shows a notification banner and a button when the user needs to act, a status timeline, and a Details component for an edge case.

## View it online
 
Live prototype: https://track-my-application-rlaj.onrender.com/my-start-page 
 
The prototype is hosted on Render and protected by a password, so nobody mistakes it for a real government service. Please contact me through my portfolio for the password.
 
If the site has not been used for a while, the first page may take a minute to load.

## How to run it locally

You need Node.js installed.

1. Clone this repository.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

To try the full journey, use any reference in the format of two letters and six digits, such as `PA123456`, and any past date of birth, such as 27 3 1985. The prototype does not check the reference against the sample data, so every valid entry shows the same four applications.

## How it is hosted
 
The Prototype Kit is a Node.js app that builds each page on a server, so it cannot run on static hosting such as GitHub Pages. I host it on Render as a web service connected to this repository.
 
| Setting | Value |
| --- | --- |
| Build command | `npm install` |
| Start command | `npm start` |
| `NODE_ENV` | `production` |
| `NODE_VERSION` | `22` |
| `PASSWORD` | Set privately in Render, never stored in this repository |

## How I built it, step by step

1. **Set up the kit.** Created a new kit locally, ran it, edited a template to confirm it worked, and committed a clean starting point.
2. **Wrote content and data first.** Before building any pages I drafted the plain English copy and four sample applications, each with a status, a "what happens next" line and a list of timeline events. One application needs action from the user, which gave me a clear scenario to design around.
3. **Built the start page.** Used the Start using a service pattern and set the service name in the config file so every page header and title updates together.
4. **Built the find page.** Started from the Question page template, added a text input and a date input, then wrote the validation in `routes.js`. Errors appear in an error summary at the top, with matching inline messages beside each field.
5. **Built the applications list.** Rendered the cards from the sample data with a Nunjucks `for` loop. A conditional sets the tag colour and wording from each application's status.
6. **Built the detail page.** Added a route with a parameter (`/application/:id`) so one template serves every application. What appears on the page depends on the status.
7. **Polished and tested.** Clicked through the full journey at desktop and mobile widths, tabbed through it with a keyboard, and ran an automated accessibility check.

## Design decisions and considerations

**Content**
- Plain English, sentence case, and short sentences.
- Every button starts with a verb: "Start now", "Find application", "Upload a new photo".
- Error messages say what to do or what is wrong, without blaming the user.
- "What happens next" appears on the list as well as the detail page, because it is the question people are really asking.

**Patterns and components**
- Start page, Error summary, Error message, Text input, Date input, Summary card, Summary list, Tag, Notification banner, Button, Details and Back link, all from the Design System.
- The timeline is the only custom component, because the Design System does not have one. It uses the Design System spacing and colour tokens rather than custom values.

**Accessibility**
- Status never relies on colour alone. Every tag has text.
- The page title is prefixed with "Error" when validation fails, so screen reader users are told.
- Error summary links move focus to the right field.
- Each View link has hidden text naming the application, so a screen reader user can tell them apart.
- Headings follow a logical order, with one h1 per page.
- Works at narrow mobile widths, and can be used with a keyboard only.

**Technical**
- Sample applications are stored as data and rendered with loops, so adding an application means adding one object and no HTML.
- Validation lives in `app/routes.js`. It checks for missing, badly formatted and impossible values, and it keeps what the user typed after a failed submit.
- Conditional logic changes the tag, banner, button and message based on status.
- Unknown application ids redirect back to the list instead of showing an error.

**A decision I would test**
- The find page asks two questions on one screen. GOV.UK guidance usually favours one question per page. I grouped them because together they identify one record and it reduces steps, but I would test whether splitting them performs better.

## Known limits

- Any valid reference number shows the same sample applications. In a real service this step would authenticate the user and return only their records.
- The upload journey is not built. The upload button is a placeholder.
- There is no sign in, session handling or real data.
- The status tag wraps onto two lines in the summary list at some widths.
- Status logic is repeated on the list and detail pages. With more time I would compute it once in the route or move it to a shared macro.

## What I would do next

1. Build the upload journey, including confirmation and a check your answers step.
2. Add sign in, so the list shows only the signed in person's applications.
3. Test whether people find the "what happens next" section, and whether splitting the find page into two questions helps.
4. Add email or text notifications when a status changes.
5. Review against the GDS Service Standard, starting with understanding users and their needs, and making the service simple to use.

## Built with

- GOV.UK Prototype Kit
- GOV.UK Design System
- Nunjucks, HTML, CSS (Sass) and JavaScript

## Author

Stefan Lewis. Portfolio: https://www.skl-design.co.uk/
