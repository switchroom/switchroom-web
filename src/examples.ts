// Each position on the switchboard tells one story at two levels of detail.
export const examples = [
  {
    role: 'Developer', icon: 'code', app: 'Slack', issue: 'WEB-42',
    headline: ['Two chats.', 'One issue.'],
    preview: 'Start a checkout fix in Slack. Add a detail from Telegram on the train. Your developer picks up the change on the same Linear issue.',
    title: 'Fix the mobile checkout',
    request: 'The Pay button disappears on small screens. Can you fix it before launch?',
    update: 'I reproduced it. The keyboard covers the button when the customer enters a postcode.',
    followup: 'Check the discount field too. That’s where I first saw it.',
    result: 'Fixed both fields. The Pay button stays visible at 320px and 375px with the keyboard open. Pull request #18 is ready for review.',
  },
  {
    role: 'Writer', icon: 'pen', app: 'Telegram', issue: 'DOC-17',
    headline: ['Share the brief.', 'Keep the keys.'],
    preview: 'Give your writer the approved checkout notes. Its own workspace and logins let it draft the announcement without access to your codebase.',
    title: 'Write the checkout release notes',
    request: 'Draft a customer update from the approved notes on WEB-42. I’ve attached them here.',
    update: 'I have the notes and the style guide. The code repository is outside my access. Do you want to mention the discount field?',
    followup: 'Yes. Keep it short and leave the draft here for review.',
    result: '“Checking out on your phone? The Pay button now stays in view while you enter a postcode or discount code, even with the keyboard open.”',
  },
  {
    role: 'Analyst', icon: 'chart', app: 'Slack', issue: 'OPS-08',
    headline: ['Step in.', 'Hand it back.'],
    preview: 'Your analyst needs the sales report. Take over its Firefox-based browser on Bot Desktop, sign in yourself, then hand the tab back for analysis.',
    title: 'Check the impact of the fix',
    request: 'Compare mobile checkout completion for the week before and after launch.',
    update: 'The sales report opened in a new tab and needs a sign-in. You can take over the browser on my Bot Desktop.',
    followup: 'I’ve signed in and handed the report back. Compare desktop too.',
    result: 'Mobile completion rose from 62% to 71%. Desktop held at 84%. We also ran a promotion, so we can’t attribute the whole change to the fix.',
  },
] as const;
