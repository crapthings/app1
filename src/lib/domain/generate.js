import { createWorkflowSteps, markStep } from './workflow.js'

export function createProjectRecord (input, userId) {
  const projectId = crypto.randomUUID()
  const now = new Date().toISOString()
  const steps = createWorkflowSteps()

  return {
    id: projectId,
    companyTemplateId: 'tpl-growth-copy-studio',
    templateKey: 'ai-growth-copy-studio',
    name: input.name,
    customerName: input.customerName || '',
    goal: input.goal,
    constraints: input.constraints || [],
    status: 'intake',
    createdByUserId: userId,
    createdAt: now,
    updatedAt: now,
    source: {
      id: crypto.randomUUID(),
      projectId,
      productName: input.productName || input.name,
      websiteUrl: input.websiteUrl || '',
      oneLiner: input.oneLiner,
      targetAudience: input.targetAudience,
      competitors: input.competitors || [],
      requestedDeliverables: input.requestedDeliverables || ['landing_page', 'emails', 'social_posts'],
      rawInput: input
    },
    approvedContext: {
      id: crypto.randomUUID(),
      projectId,
      version: 1,
      facts: {},
      decisions: [],
      constraints: input.constraints || [],
      openQuestions: ['Should the system lean toward technical buyers or founder-led messaging?'],
      updatedAt: now
    },
    workflowRun: {
      id: crypto.randomUUID(),
      projectId,
      workflowKey: 'project_created_to_delivery',
      status: 'pending',
      startedAt: null,
      completedAt: null
    },
    steps,
    artifacts: [],
    deliveryPackage: null
  }
}

export function runProjectWorkflowRecord (project) {
  const now = new Date().toISOString()
  const source = project.source
  const briefId = crypto.randomUUID()
  const researchId = crypto.randomUUID()
  const copyId = crypto.randomUUID()
  const updatedSteps = project.steps.map((step, index) => {
    if (step.stepKey === 'qa') {
      return markStep(step, 'waiting_approval', {
        attempts: 1,
        startedAt: now,
        completedAt: null,
        inputArtifactIds: [copyId]
      })
    }

    return markStep(step, 'completed', {
      attempts: 1,
      startedAt: now,
      completedAt: now,
      outputArtifactId: index === 0 ? briefId : index === 1 ? researchId : copyId
    })
  })

  const artifacts = [
    {
      id: briefId,
      type: 'project_brief',
      version: 1,
      status: 'accepted',
      payload: {
        objective: project.goal,
        audience: source.targetAudience,
        oneLiner: source.oneLiner,
        constraints: project.constraints,
        missingInfo: []
      }
    },
    {
      id: researchId,
      type: 'research_report',
      version: 1,
      status: 'accepted',
      payload: {
        icp: `Growth-focused ${source.targetAudience || 'SaaS teams'} who need faster copy iteration.`,
        problem: 'Positioning and launch messaging are inconsistent across channels.',
        angle: 'Treat the AI team like a mini studio with handoffs, review and approvals.',
        risks: ['Avoid promising conversion lift without evidence.']
      }
    },
    {
      id: copyId,
      type: 'copy_package',
      version: 1,
      status: 'submitted',
      payload: createCopyPackage(source, project.goal)
    }
  ]

  return {
    ...project,
    status: 'review',
    updatedAt: now,
    workflowRun: {
      ...project.workflowRun,
      status: 'running',
      startedAt: project.workflowRun.startedAt || now
    },
    approvedContext: {
      ...project.approvedContext,
      version: project.approvedContext.version + 1,
      facts: {
        audience: source.targetAudience,
        category: 'AI SaaS workflow tooling'
      },
      decisions: [
        {
          id: crypto.randomUUID(),
          topic: 'message-direction',
          decision: 'Lead with operational clarity instead of generic AI automation language.',
          sourceDepartmentId: 'dept-research',
          approvedByUserId: null,
          createdAt: now
        }
      ],
      constraints: project.constraints,
      openQuestions: ['Will early customers care more about QA or speed?'],
      updatedAt: now
    },
    steps: updatedSteps,
    artifacts
  }
}

export function approveProjectRecord (project, reviewerId) {
  const now = new Date().toISOString()
  const deliveryId = crypto.randomUUID()
  const qaReportId = crypto.randomUUID()
  const qaStep = project.steps.find(step => step.stepKey === 'qa')
  const copyArtifact = project.artifacts.find(artifact => artifact.type === 'copy_package')
  const deliveryPackage = createDeliveryPackage(project.source, copyArtifact?.payload)

  return {
    ...project,
    status: 'completed',
    updatedAt: now,
    workflowRun: {
      ...project.workflowRun,
      status: 'completed',
      completedAt: now
    },
    approvedContext: {
      ...project.approvedContext,
      version: project.approvedContext.version + 1,
      decisions: [
        ...project.approvedContext.decisions,
        {
          id: crypto.randomUUID(),
          topic: 'qa-status',
          decision: 'Approved for delivery.',
          sourceDepartmentId: 'dept-qa',
          approvedByUserId: reviewerId,
          createdAt: now
        }
      ],
      updatedAt: now
    },
    steps: project.steps.map(step => {
      if (step.stepKey !== 'qa') return step

      return markStep(step, 'completed', {
        attempts: qaStep?.attempts || 1,
        startedAt: qaStep?.startedAt || now,
        completedAt: now,
        outputArtifactId: qaReportId
      })
    }),
    artifacts: [
      ...project.artifacts,
      {
        id: qaReportId,
        type: 'qa_report',
        version: 1,
        status: 'accepted',
        payload: {
          summary: 'Copy is aligned to brief and ready for shipping.',
          notes: ['Claims kept qualitative.', 'CTA language is direct.', 'Deliverables are internally consistent.']
        }
      },
      {
        id: deliveryId,
        type: 'delivery_package',
        version: 1,
        status: 'accepted',
        payload: deliveryPackage
      }
    ],
    deliveryPackage
  }
}

export function rejectProjectRecord (project, note, reviewerId) {
  const now = new Date().toISOString()

  return {
    ...project,
    status: 'running',
    updatedAt: now,
    workflowRun: {
      ...project.workflowRun,
      status: 'blocked'
    },
    approvedContext: {
      ...project.approvedContext,
      version: project.approvedContext.version + 1,
      decisions: [
        ...project.approvedContext.decisions,
        {
          id: crypto.randomUUID(),
          topic: 'qa-status',
          decision: `Rejected: ${note}`,
          sourceDepartmentId: 'dept-qa',
          approvedByUserId: reviewerId,
          createdAt: now
        }
      ],
      updatedAt: now
    },
    steps: project.steps.map(step => {
      if (step.stepKey === 'qa') {
        return markStep(step, 'rejected', {
          completedAt: now,
          reviewNotes: [...(step.reviewNotes || []), note]
        })
      }

      if (step.stepKey === 'copy_strategy' || step.stepKey === 'copy') {
        return markStep(step, 'running', {
          attempts: (step.attempts || 1) + 1
        })
      }

      return step
    })
  }
}

function createCopyPackage (source, goal) {
  return {
    valueProposition: 'Operate your AI workflow like a real studio with handoffs, approvals and visible project state.',
    landingPage: {
      heroHeadline: 'From raw product notes to launch-ready copy without chaotic prompting',
      heroSubheadline: `${source.productName} helps ${source.targetAudience || 'lean teams'} move from vague inputs to approved messaging assets faster.`,
      ctaOptions: ['Start a Copy Run', 'Generate My Launch Pack', 'See the Workflow Demo'],
      problemSection: 'Most teams still create launch copy in disconnected chats, docs and rewrites.',
      benefitBullets: [
        'Clear department-by-department workflow',
        'Research that becomes approved context',
        'Delivery package ready for landing pages and outreach'
      ],
      faq: [
        { question: 'Who is this for?', answer: source.targetAudience || 'Founders and SaaS teams with lean marketing operations.' },
        { question: 'What comes out?', answer: 'Landing page copy, outreach email drafts, FAQ, objections and social posts.' }
      ]
    },
    outreachEmails: [
      { subject: `A sharper launch story for ${source.productName}`, body: `You already have the product. ${goal} now needs a clear narrative buyers can act on.` },
      { subject: `Your next release needs clearer positioning`, body: 'We turn product notes and rough angles into a structured copy package your team can actually ship.' },
      { subject: 'Less prompt chaos, more launch-ready assets', body: 'Our AI studio workflow gives you brief, research, copy and QA in one visible flow.' }
    ],
    socialPosts: [
      'Launch copy is not a prompt. It is a workflow.',
      'Research without approved context becomes noise.',
      'Treat your AI stack like a studio, not a slot machine.',
      'Handoffs matter when multiple agents touch the same work.',
      'AI output gets better when review becomes part of the product.'
    ],
    objections: ['We already use ChatGPT.', 'This sounds slower than one prompt.', 'We do not need another internal tool.']
  }
}

function createDeliveryPackage (source, copyPackage) {
  return {
    project_summary: {
      name: source.productName,
      one_liner: source.oneLiner
    },
    icp_summary: {
      audience: source.targetAudience,
      motivation: 'Ship sharper copy with less back-and-forth.'
    },
    value_proposition: {
      core_message: copyPackage?.valueProposition
    },
    landing_page: {
      hero_headline: copyPackage?.landingPage.heroHeadline,
      hero_subheadline: copyPackage?.landingPage.heroSubheadline,
      cta_options: copyPackage?.landingPage.ctaOptions || [],
      problem_section: copyPackage?.landingPage.problemSection,
      benefit_bullets: copyPackage?.landingPage.benefitBullets || [],
      faq: copyPackage?.landingPage.faq || []
    },
    outreach_emails: copyPackage?.outreachEmails || [],
    social_posts: copyPackage?.socialPosts || [],
    objection_handling: copyPackage?.objections || [],
    notes: ['Generated by AI Growth Copy Studio MVP']
  }
}
