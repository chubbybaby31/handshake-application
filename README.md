# My Jobs Next Steps

A student-side prototype for Handshake’s My jobs tracker. Give any job one personal next step and see it in **Overdue**, **Today**, or **Upcoming**. In the queue, you can snooze a step, complete it, undo the latest action, or download an all-day calendar entry. The **Filter jobs due soon** button narrows the job table to overdue steps and steps due within seven days.

## Run it

Run `python3 -m http.server 8000` from this folder and open <http://localhost:8000>. There are no dependencies or build steps.

1. Open My jobs and click **Snooze 1 day** on the overdue Bluejay Systems follow-up. It moves to **Upcoming**. Click **Undo** to restore its original date.
2. Click **Complete** on the Sundial Works step. It leaves the queue, and the job still shows **Saved**. Click **Undo** to bring the step back.
3. Click **Add to calendar** on the Canopy Circuit interview prep. Open or import the downloaded `.ics` file to see the all-day event.
4. Add a step to Alder Grid and reload to check that it persists.

## Product review

The student Jobs Search screenshot and public My jobs documentation suggest three things to check in a student walkthrough. These are observations from the supplied reference and product documentation, plus hypotheses to validate in the signed-in tracker.

| Moment | What to check |
| --- | --- |
| Scanning search results | The screenshot shows experience and work-authorization shortcuts. Check how many listings still need to be opened to verify eligibility. |
| Opening a role with an external application | The screenshot shows an external apply action. Check what the tracker records after returning from the employer site. |
| Revisiting an application | The documentation lists status and date updated. Check whether a student can also record their own action and when it is due. |

The prototype addresses the third case. It can help across several active roles and can be tested without access to an employer’s systems. Handshake’s public tracker documentation describes statuses, search, sorting, and filters. It does not list personal, dated next steps or a due-soon view. Confirm feature availability in the student account before submitting.

References: [My jobs documentation](https://support.joinhandshake.com/hc/en-us/articles/360004149954-Job-Application-Status-in-Handshake) and [student product updates](https://updates.joinhandshake.com/announcements/handshake-student-product-updates-november-6-2026).

## Implementation and assumptions

The tracker keeps job status and next steps in separate data structures keyed by job ID. The queue is derived from the same steps that appear in the table, so completing or undoing a step updates both views while preserving the job’s recruiting status and update date. Changes use the existing browser storage format. The sample queue starts with overdue, today, and upcoming steps using the browser’s local date.

Each job has room for one current step. Snooze moves an overdue step to tomorrow or moves another step one day past its due date. Undo covers the latest snooze or completion in the current page session. Calendar export uses a date-only, all-day event so the task appears on the intended calendar day. An imported event is a snapshot. To reflect a later snooze, update the calendar entry or remove it and import a new one. Everything runs in the browser, with fictional student, recruiter, company, and listing data. The side-by-side comparison needs a redacted screenshot of the real Saved/My jobs page.

A follow-up usability test could ask students with several applications to find which one needs action next. Compare time and skipped tasks with the existing tracker.
<<<<<<< HEAD

## AI use

ChatGPT Work with Codex reviewed public product documentation, proposed and implemented the feature, and drafted the submission copy. The project rules were to use fictional data, keep the change to one student workflow, distinguish documented behavior from hypotheses, and verify interactions before claiming they work. The student chose to expand the proposal with the prioritized queue, reversible actions, and calendar export while keeping GitHub Pages as the deployment target.

Codex’s initial layout used generic career portal navigation. After seeing the real Jobs screenshot, it added the Jobs, Search, and Saved context and moved secondary destinations into the sidebar. This makes it easier to recognize where the feature would live.

## Publish on GitHub Pages

Push these files to a public GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**. Once GitHub shows the live URL, open it in a private browser window and repeat the walkthrough above.

=======
>>>>>>> bc72f70b1a4a3d3e67dbdacb649289597cdb4478
[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
