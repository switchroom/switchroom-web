export const examples = [
  {
    role: 'Developer', icon: 'code', app: 'Slack', issue: 'WEB-42',
    title: 'Fix the mobile checkout',
    request: 'The Pay button disappears on small screens. Can you fix it before launch?',
    update: 'Reproduced it at 375px. The order summary pushes the button below the keyboard.',
    followup: 'Check the discount field too. That’s where I first saw it.',
    result: 'The Pay button now stays visible with the keyboard open. Both fields pass at 320px and 375px. Pull request #18 is ready for review.',
  },
  {
    role: 'Writer', icon: 'pen', app: 'Telegram', issue: 'DOC-17',
    title: 'Write the release notes',
    request: 'Turn the changes in this release into a short note for customers.',
    update: 'I found three customer-facing changes in the release log. The rest are internal fixes.',
    followup: 'Lead with the CSV export. People have been asking for it.',
    result: '“Take your reports with you. Export any filtered view as a CSV, save your favourite filters and reopen recent reports from the sidebar.”',
  },
  {
    role: 'Analyst', icon: 'chart', app: 'Slack', issue: 'OPS-08',
    title: 'Explain a drop in signups',
    request: 'Signups fell last week. Can you check the funnel in the CSV I attached?',
    update: 'Traffic held steady. The biggest drop is between creating an account and confirming the email.',
    followup: 'Split that by device. We changed the mobile form on Monday.',
    result: 'Mobile confirmations fell from 81% to 62%. Desktop stayed at 84%. I’d test the confirmation link on a phone before changing the form.',
  },
] as const;
