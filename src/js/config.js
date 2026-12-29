// Edit independent interaction settings here. Timing for extracted appear layers lives in src/motion/<page>.json.
export const settings={
  reveal:{duration:.68,ease:'power2.out',start:'top 92%',stagger:.06,heroOffset:14,widgetOffset:20},
  ticker:{pixelsPerSecond:42,pauseOnHover:true},
  slider:{delay:4.3,duration:1.15,autoPlay:true,swipeThreshold:35},
  faq:{duration:.32,exclusive:true},
  navigation:{openDuration:.23,closeDelay:180},
  form:{success:'Thanks! This local preview validated your form. No information was transmitted.'}
};
export const navigation={
  Products:[['Expense management','/product/expense-management','Capture, categorize and manage spend'],['Budget control','/product/budget-control','Monitor and control team budgets'],['Payment & invoicing','/product/payment-invoicing','Simplify payments and invoices'],['Accounting sync','/product/accounting-sync','Connect your accounting workflow']],
  Solutions:[['SaaS companies','/solution/saas-companies','Financial visibility for software teams'],['Healthcare','/solution/healthcare','Controls for health organizations'],['Professional services','/solution/professional-services','Spend by client and project'],['Startups','/solution/startups','Start and grow with confidence'],['Scale-ups','/solution/scale-ups','Build repeatable finance operations'],['Enterprise','/solution/enterprise','Manage distributed organizations']],
  Resources:[['Integrations','/integrations','Connect your existing tools'],['Blog','/blog','Guides and finance insights'],['Security','/security','Platform security and compliance'],['Changelog','/changelog','Latest improvements'],['About','/about','Learn about Fuse'],['Careers','/career','Join the team']]
};
// The public pricing FAQ supplied the same default answer for the closed variants.
// Replace this map with approved product answers; the first visible answer is preserved verbatim in HTML.
export const faqAnswers={
 'How does per-user pricing work?':'Pricing is based on the number of active users in your team. Contact us to confirm billing details for your plan.',
 'Can I switch plans later?':'You can contact the team to discuss the plan that best fits your needs.',
 'Do you charge transaction fees?':'See the pricing and plan comparison for the included features and charges.',
 'What happens to my data if I cancel?':'Please review the privacy policy and contact support for account and data-retention questions.',
 'Is there a minimum contract length?':'Contract conditions depend on the selected plan. Contact the team for details.',
 'Do you offer discounts for nonprofits or startups?':'Contact the team to discuss available offers and eligibility.',
 'What does Enterprise pricing include?':'Enterprise pricing is custom. Contact us for a discussion about your infrastructure, controls and support requirements.'
};
