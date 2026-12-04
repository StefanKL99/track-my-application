module.exports = {
  applications: [
    {
      id: 'pa123456',
      reference: 'PA123456',
      type: 'Passport renewal',
      submitted: '4 November 2026',
      status: 'more-info',
      next: 'Upload a clearer photo of your passport photo page by 13 December 2026. We cannot continue until we have it.',
      events: [
        { date: '4 November 2026', text: 'Application received' },
        { date: '9 November 2026', text: 'Application checked' },
        { date: '12 November 2026', text: 'More information requested' },
      ],
    },
    {
      id: 'uc482915',
      reference: 'UC482915',
      type: 'Universal Credit claim',
      submitted: '21 October 2026',
      status: 'in-progress',
      next: 'A work coach will phone you within 5 working days to arrange your first appointment.',
      events: [
        { date: '21 October 2026', text: 'Claim received' },
        { date: '28 October 2026', text: 'Identity confirmed' },
      ],
    },
    {
      id: 'dl907341',
      reference: 'DL907341',
      type: 'Driving licence renewal',
      submitted: '26 November 2026',
      status: 'received',
      next: 'We will check your application and update this page within 3 working days.',
      events: [{ date: '26 November 2026', text: 'Application received' }],
    },
    {
      id: 'bb220518',
      reference: 'BB220518',
      type: 'Blue Badge application',
      submitted: '2 September 2026',
      status: 'decided',
      next: 'Your badge has been posted. It should arrive within 10 working days.',
      events: [
        { date: '2 September 2026', text: 'Application received' },
        { date: '18 September 2026', text: 'Application approved' },
        { date: '20 September 2026', text: 'Badge posted' },
      ],
    },
  ],
};
