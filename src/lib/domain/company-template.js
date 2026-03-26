export const companyTemplate = {
  id: 'tpl-growth-copy-studio',
  key: 'ai-growth-copy-studio',
  name: 'AI Growth Copy Studio',
  description: 'A four-department AI copy studio for landing pages, outreach and growth assets.',
  domain: 'growth-copy',
  departments: ['intake', 'research', 'copy-strategy', 'qa'],
  productLines: ['landing-page-copy', 'outreach-email', 'growth-content'],
  defaultWorkflowId: 'wf-growth-copy-default'
}

export const departments = [
  {
    id: 'dept-intake',
    key: 'intake',
    name: 'Intake',
    role: 'Turn raw customer input into a structured brief.',
    goal: 'Clarify objectives, audience and constraints.'
  },
  {
    id: 'dept-research',
    key: 'research',
    name: 'Research',
    role: 'Turn brief into ICP, market angle and risk notes.',
    goal: 'Make copy direction grounded.'
  },
  {
    id: 'dept-copy',
    key: 'copy-strategy',
    name: 'Copy Strategy',
    role: 'Transform research into shipping assets.',
    goal: 'Produce landing page and outreach copy.'
  },
  {
    id: 'dept-qa',
    key: 'qa',
    name: 'QA',
    role: 'Review clarity, consistency and claims.',
    goal: 'Approve or reject delivery package.'
  }
]
