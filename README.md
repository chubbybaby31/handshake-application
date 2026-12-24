# My Jobs Next Steps

A student-side prototype for Handshake’s My jobs tracker. Give a saved job or application one personal next step, pick a due date, see it in **Due soon**, and mark it complete when you’re done. Due soon includes overdue steps and steps due within seven days.

## Run it

Run `python3 -m http.server 8000` from this folder and open <http://localhost:8000>. There are no dependencies or build steps.

Try **Add next step** on Alder Grid, enter “Check on application,” accept the suggested date, and save. Select **Due soon**, open the step, and mark it complete. Return to **All** to find it again and reopen it. Reload to check that your changes persist.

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

Keep job status and next steps in separate data structures keyed by job ID. Completing a step leaves the application’s recruiting status and update date intact. Browser storage persists step changes, and date-only values follow the student’s local calendar. The sample dates are relative to the browser’s date on first load so the initial demo has an overdue step and an upcoming one.

Each job has room for one current step. Due dates appear in the tracker itself. The prototype has no notification delivery, account sync, or employer integrations. The student, recruiter name, companies, and listings are fictional. The navigation around My jobs provides visual context. The unfinished comparison needs a redacted screenshot of the real Saved/My jobs page.

A follow-up usability test could ask students with several applications to find which one needs action next. Compare time and skipped tasks with the existing tracker.

## AI use

ChatGPT Work with Codex reviewed public product documentation, proposed and implemented the feature, and drafted the submission copy. The project rules were to use fictional data, keep the change to one student workflow, distinguish documented behavior from hypotheses, and verify interactions before claiming they work.

Codex’s initial layout used generic career portal navigation. After seeing the real Jobs screenshot, it added the Jobs, Search, and Saved context and moved secondary destinations into the sidebar. This makes it easier to recognize where the feature would live.

## Publish on GitHub Pages

Push these files to a public GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**. Once GitHub shows the live URL, open it in a private browser window and repeat the walkthrough above.

[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
