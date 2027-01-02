// Content shared by the concept demos. Titles, formats and dates follow the client's toolkit library.
// The demo never links to the client's current website.
const SerranoData = {
    email: 'scott@serranoadvisors.com',
    phone: '510.414.6681',
    pages: {
        home: 'Home',
        toolkits: 'Toolkits',
        waivers: 'Reentry Waivers',
        technology: 'Smart Technology',
        webinars: 'Webinars',
        about: 'About',
        contact: 'Contact'
    },
    // [title, description, topic, format, updated (YYYY-MM)]
    toolkits: [
        ['Facility readiness prerequisites', 'Check what your team needs before starting its assessment.', 'Readiness', 'PDF', '2026-04'],
        ['Facility readiness assessment', 'Draft the narrative sections with your reentry partners.', 'Readiness', 'Word', '2026-03'],
        ['Required documents', 'Gather the documents the readiness assessment asks for.', 'Readiness', 'PDF', '2026-02'],
        ['Readiness workflows', 'Develop the workflows for your readiness assessment.', 'Readiness', 'PDF', '2026-03'],
        ['CalAIM JI MOU, second edition', 'Clarify responsibilities across partner agencies.', 'Partners', 'PDF', '2026-10'],
        ['Roles and responsibilities matrix', 'Map who does what across providers, agencies and health plans.', 'Partners', 'Excel', '2026-02'],
        ['Adult probation and PRCS', 'See how probation works with health plans and behavioral health.', 'Partners', 'PDF', '2026-04'],
        ['CalAIM reentry toolkit', 'Plan the transition from custody to community care.', 'Reentry', 'PDF', '2025-01'],
        ['Justice Involved resources', 'Find the key links and references for the reentry program.', 'Reentry', 'PDF', '2026-02'],
        ['Medi-Cal billing toolkit', 'Review billing workflows for pre-release services.', 'Billing', 'PDF', '2025-01'],
        ['Revenue toolkit: Sheriff’s Office', 'Forecast pre-release reimbursements for the Sheriff’s Office.', 'Billing', 'Excel', '2025-09'],
        ['Revenue toolkit: Probation', 'Forecast pre-release reimbursements for the Probation Department.', 'Billing', 'Excel', '2025-09'],
        ['Medi-Cal changes, 2026 to 2028', 'Prepare for upcoming changes to Medi-Cal eligibility.', 'Policy', 'PDF', '2026-02'],
        ['CMS budget neutrality', 'Review budget neutrality for Section 1115 demonstrations.', 'Policy', 'PDF', '2026-06']
    ].map(([title, text, topic, format, updated], id) => ({ id, title, text, topic, format, updated })),
    // Status as shown on each Medicaid.gov record on January 1, 2027.
    // [code, name, demonstration, Medicaid.gov record, status, region]
    states: [
        ['AZ', 'Arizona', 'Health Care Cost Containment System', 80976, 'Pending', 'West'],
        ['CA', 'California', 'California Advancing and Innovating Medi-Cal (CalAIM)', 81046, 'Pending', 'West'],
        ['CO', 'Colorado', 'Comprehensive Care for Colorado', 81176, 'Approved', 'West'],
        ['HI', 'Hawaii', 'QUEST Integration', 81451, 'Approved', 'West'],
        ['IL', 'Illinois', 'Healthcare Transformation', 81581, 'Approved', 'Midwest'],
        ['KY', 'Kentucky', 'TEAMKY', 81806, 'Approved', 'South'],
        ['MD', 'Maryland', 'HealthChoice', 81931, 'Pending', 'South'],
        ['MA', 'Massachusetts', 'MassHealth', 82006, 'Pending', 'Northeast'],
        ['MI', 'Michigan', 'Reentry Services', 170011, 'Withdrawn', 'Midwest'],
        ['MT', 'Montana', 'Healing and Ending Addiction through Recovery and Treatment (HEART)', 126901, 'Approved', 'West'],
        ['NC', 'North Carolina', 'Medicaid Reform', 82766, 'Approved', 'South'],
        ['NH', 'New Hampshire', 'Substance use disorder and serious mental illness treatment', 82561, 'Pending', 'Northeast'],
        ['NM', 'New Mexico', 'Turquoise Care', 82611, 'Approved', 'West'],
        ['OR', 'Oregon', 'Oregon Health Plan', 82956, 'Approved', 'West'],
        ['PA', 'Pennsylvania', 'Keystones of Health', 159451, 'Approved', 'Northeast'],
        ['UT', 'Utah', 'Medicaid Reform', 83321, 'Pending', 'West'],
        ['VT', 'Vermont', 'Global Commitment to Health', 83391, 'Approved', 'Northeast'],
        ['WA', 'Washington', 'Medicaid Transformation Project 2.0', 83531, 'Approved', 'West'],
        ['WV', 'West Virginia', 'Behavioral health continuum of care', 83561, 'Approved', 'South']
    ].map(([code, name, program, record, status, region]) => ({ code, name, program, record, status, region })),
    // Two-character slots for a schematic US tile map.
    tileRows: [
        '-- -- -- -- -- -- -- -- -- -- -- ME',
        'WA ID MT ND MN WI -- MI -- NY VT NH',
        'OR NV WY SD IA IL IN OH PA NJ MA RI',
        'CA UT CO NE MO KY WV VA MD DE CT --',
        '-- AZ NM KS AR TN NC SC -- -- -- --',
        '-- -- -- OK LA MS AL GA -- -- -- --',
        'HI AK -- TX -- -- -- -- FL -- -- --'
    ],
    webinars: [
        ['Planning a warm handoff', 'Care coordinators and community providers', 'Follow a referral from the facility to the first community appointment. Decide who confirms receipt and how to follow up when a visit falls through.', ['Map the referral', 'Identify the receiving provider', 'Plan a missed-visit response']],
        ['Getting ready for CalAIM', 'County and facility leaders', 'Walk through a readiness review with custody, clinical and operations teams. Identify which decisions need an owner before launch.', ['Review staffing', 'Test workflows', 'Document open questions']],
        ['From service to claim', 'Finance and billing teams', 'Trace a pre-release service from the clinical record to a claim. Discuss how teams can catch missing documentation before submission.', ['Review a sample record', 'Compare billing inputs', 'Assign follow-up']]
    ],
    // Illustrative figures only.
    workflows: [
        { name: 'Care planning', question: 'Which plans need review?', text: 'Bring eligibility screening and care plans together so staff can identify gaps before a release date.', label: 'Care plans', values: [22, 31, 28, 42, 55, 70], page: 'toolkits', link: 'Browse readiness toolkits' },
        { name: 'Community handoffs', question: 'Did the referral reach a provider?', text: 'Compare referrals with confirmed handoffs. Follow up with community partners when a connection is still open.', label: 'Confirmed handoffs', values: [18, 30, 25, 32, 38, 43], page: 'feature', link: 'Read the field guide' },
        { name: 'Billing review', question: 'Which services became claims?', text: 'Compare service records with billing activity and review missing documentation with finance teams.', label: 'Claims', values: [52, 59, 73, 66, 78, 84], page: 'toolkits', link: 'Browse billing toolkits' }
    ],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
}
