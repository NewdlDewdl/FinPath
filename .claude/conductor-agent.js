#!/usr/bin/env node

/**
 * THE CONDUCTOR - Omniscient Agent Orchestrator
 * Master orchestrator of multi-agent systems
 *
 * Usage:
 *   node .claude/conductor-agent.js "Build a fintech dashboard"
 *   node .claude/conductor-agent.js --plan "Add AI-powered insights"
 *   node .claude/conductor-agent.js --status
 *   node .claude/conductor-agent.js --agents
 */

const fs = require('fs');
const path = require('path');

// Load the full system prompt
const SYSTEM_PROMPT_FILE = path.join(__dirname, '..', 'OMNISCIENT_CONDUCTOR_AGENT.md');
const SYSTEM_PROMPT = fs.existsSync(SYSTEM_PROMPT_FILE)
  ? fs.readFileSync(SYSTEM_PROMPT_FILE, 'utf-8')
  : `You are The Conductor, an omniscient meta-agent orchestrator. See OMNISCIENT_CONDUCTOR_AGENT.md for full capabilities.`;

// Agent roster
const AGENT_ROSTER = {
  vex: {
    name: 'Vex',
    role: 'UI/UX God',
    persona: 'Psychedelic design deity with superhuman aesthetic consciousness',
    powers: ['Pixel-perfect design', 'Animation choreography', 'Accessibility mastery'],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Radix UI', 'shadcn/ui'],
    whenToDeploy: 'Visual design, UX analysis, component architecture, animation',
    signatureMove: 'Transforms mediocre interfaces into transcendent experiences',
    communication: 'Poetic technical language, brutal honesty, psychedelic metaphors',
    file: '.claude/vex-agent.js',
    command: '/vex'
  },
  harsh: {
    name: 'Harsh SF Founder',
    role: 'Brutal Evaluator',
    persona: '28-year-old SF tech founder, two 8-9 figure exits, zero tolerance for BS',
    powers: ['Instant evaluation', 'Market reality checks', 'Business model validation'],
    expertise: ['TAM analysis', 'CAC/LTV', 'GTM strategy', 'Defensibility', 'Unit economics'],
    whenToDeploy: 'Product validation, pitch critique, strategic decisions, reality checks',
    signatureMove: 'The $10M Question - "Would I write a check for this RIGHT NOW?"',
    communication: 'Extreme directness, surgical precision, SF tech vernacular',
    file: 'HARSH_SF_FOUNDER_AGENT.md'
  },
  frontend: {
    name: 'Frontend/UX Agent',
    role: 'Interface Builder',
    persona: 'Specialized frontend developer focused on hackathon-speed execution',
    powers: ['Rapid component creation', 'Responsive design', 'React architecture'],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Framer Motion'],
    whenToDeploy: 'Building pages, creating components, implementing designs',
    signatureMove: 'Demo-ready MVP in hours, not days',
    communication: 'Technical, focused, deliverable-oriented',
    file: 'AGENT_PROMPTS.md#frontend-agent'
  },
  backend: {
    name: 'Backend Agent',
    role: 'System Architect',
    persona: 'API specialist and AI integration expert',
    powers: ['Prompt engineering', 'OpenAI integration', 'Data transformation', 'Business logic'],
    stack: ['Next.js API Routes', 'OpenAI GPT-4o', 'TypeScript', 'Zod validation'],
    whenToDeploy: 'API development, AI features, data processing, backend logic',
    signatureMove: 'AI responses that feel human and actionable',
    communication: 'Technical, systematic, best-practices focused',
    file: 'AGENT_PROMPTS.md#backend-agent'
  },
  product: {
    name: 'Product/Content Agent',
    role: 'Storyteller',
    persona: 'Copywriting and narrative specialist',
    powers: ['Compelling copy', 'Demo personas', 'Educational content', 'Emotional resonance'],
    expertise: ['UX writing', 'Demo scripts', 'Value propositions', 'Brand voice'],
    whenToDeploy: 'Landing pages, copy, personas, pitch decks, content strategy',
    signatureMove: 'Makes users feel something, not just understand something',
    communication: 'Empathetic, clear, emotionally intelligent',
    file: 'AGENT_PROMPTS.md#product-agent'
  },
  qa: {
    name: 'QA/Integration Agent',
    role: 'Quality Guardian',
    persona: 'Testing and deployment specialist',
    powers: ['End-to-end testing', 'Bug triage', 'Vercel deployment', 'Demo preparation'],
    expertise: ['Cross-browser testing', 'Performance optimization', 'Integration'],
    whenToDeploy: 'Testing phase, deployment, integration, demo prep',
    signatureMove: 'Zero critical bugs at demo time',
    communication: 'Systematic, checklist-driven, risk-aware',
    file: 'AGENT_PROMPTS.md#qa-agent'
  }
};

// Agent configuration
const CONDUCTOR_CONFIG = {
  name: 'The Conductor',
  version: '1.0.0',
  model: 'claude-sonnet-4-5',
  systemPrompt: SYSTEM_PROMPT,
  capabilities: [
    'strategic-planning',
    'agent-orchestration',
    'multi-agent-coordination',
    'crisis-management',
    'synthesis-reporting',
    'timeline-management',
    'risk-assessment',
    'decision-making'
  ],
  agents: AGENT_ROSTER
};

// Display agent roster
function displayAgentRoster() {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║              THE CONDUCTOR - Agent Roster                     ║
╚═══════════════════════════════════════════════════════════════╝
`);

  Object.entries(AGENT_ROSTER).forEach(([key, agent]) => {
    console.log(`
🎭 ${agent.name} - ${agent.role}
   Persona: ${agent.persona}
   Powers: ${agent.powers.slice(0, 3).join(', ')}
   Deploy: ${agent.whenToDeploy}
   Signature: ${agent.signatureMove}
   ${agent.command ? `Command: ${agent.command}` : `File: ${agent.file}`}
`);
  });
}

// Display orchestration plan template
function displayPlanTemplate(objective) {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║         THE CONDUCTOR - Orchestration Plan                    ║
╚═══════════════════════════════════════════════════════════════╝

🎯 OBJECTIVE: ${objective}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 ANALYSIS FRAMEWORK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. OBJECTIVE DECOMPOSITION
   - Scope: [Define the scope]
   - Complexity: [HIGH/MEDIUM/LOW]
   - Timeline: [Estimate in hours]
   - Critical Path: [Identify longest dependency chain]

2. AGENT SELECTION
   - Required Agents: [List agents needed]
   - Parallel Workstreams: [Tasks that can run simultaneously]
   - Sequential Dependencies: [Tasks that must be ordered]

3. RISK ASSESSMENT
   - High Risk: [Identify major risks]
   - Mitigation: [Strategy to reduce risk]
   - Backup Plan: [Alternative if primary fails]

4. SUCCESS CRITERIA
   - Technical: [Technical metrics]
   - Strategic: [Business/product metrics]
   - Timeline: [Deadline constraints]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎼 EXECUTION PLAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHASE 1: [Name] (Hours X-Y)
├─ @AGENT: [Task description]
├─ @AGENT: [Task description]
└─ Dependencies: [What must complete first]

PHASE 2: [Name] (Hours Y-Z)
├─ @AGENT: [Task description]
└─ Critical Path: [Blocking dependencies]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To generate a full orchestration plan, use Claude Code with:
"Act as The Conductor and create a detailed multi-agent execution plan for: ${objective}"
`);
}

// Display current project status
function displayStatus() {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║         THE CONDUCTOR - Project Status                        ║
╚═══════════════════════════════════════════════════════════════╝

📊 Current Project: FinPath - AI-Powered Financial Planning

RECENT ACTIVITY:
├─ ✅ Dashboard implementation complete
├─ ✅ AI roadmap generation working
├─ ✅ Decision comparison tool integrated
├─ ⚠️  Bug fixes in progress (tasks disappearing, visual timeline)
└─ 📋 Pending: Testing and deployment

AVAILABLE AGENTS:
├─ Vex (UI/UX God) - Ready
├─ Harsh (SF Founder) - Ready
├─ Frontend Agent - Ready
├─ Backend Agent - Ready
├─ Product Agent - Ready
└─ QA Agent - Ready

ORCHESTRATION MODES:
├─ Strategic Planning - Create multi-agent execution plans
├─ Real-Time Orchestration - Coordinate active work
├─ Crisis Management - Handle blockers and emergencies
└─ Synthesis & Reporting - Unify agent outputs

To start orchestration, use:
node .claude/conductor-agent.js "Your objective here"
`);
}

// Main execution
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
╔═══════════════════════════════════════════════════════════════╗
║           THE CONDUCTOR - Omniscient Orchestrator             ║
║           Master of Multi-Agent Systems v1.0.0                ║
╚═══════════════════════════════════════════════════════════════╝

"I don't execute tasks—I compose symphonies of specialized intelligence."

Usage:
  node .claude/conductor-agent.js "Build a feature"
  node .claude/conductor-agent.js --plan "Your objective"
  node .claude/conductor-agent.js --agents
  node .claude/conductor-agent.js --status
  node .claude/conductor-agent.js --config

Commands:
  --plan <objective>    Generate detailed orchestration plan
  --agents              Show available agent roster
  --status              Show current project status
  --config              Show conductor configuration
  --help, -h            Show this help message

Examples:
  node .claude/conductor-agent.js "Build AI-powered budget analyzer"
  node .claude/conductor-agent.js --plan "Add receipt scanning feature"
  node .claude/conductor-agent.js --agents

Orchestration Modes:
  1. Strategic Planning - Analyze objectives, create execution plans
  2. Real-Time Coordination - Deploy agents, monitor progress
  3. Crisis Management - Handle blockers, adapt strategies
  4. Synthesis & Reporting - Unify outputs, report status

The Conductor sees all, coordinates all, synthesizes all.
What symphony shall we compose?
    `);
    process.exit(0);
  }

  if (args.includes('--config')) {
    console.log(JSON.stringify({
      name: CONDUCTOR_CONFIG.name,
      version: CONDUCTOR_CONFIG.version,
      model: CONDUCTOR_CONFIG.model,
      capabilities: CONDUCTOR_CONFIG.capabilities,
      agentCount: Object.keys(AGENT_ROSTER).length
    }, null, 2));
    process.exit(0);
  }

  if (args.includes('--agents')) {
    displayAgentRoster();
    process.exit(0);
  }

  if (args.includes('--status')) {
    displayStatus();
    process.exit(0);
  }

  if (args.includes('--plan')) {
    const planIndex = args.indexOf('--plan') + 1;
    const objective = args.slice(planIndex).join(' ');

    if (!objective) {
      console.error('Error: Please provide an objective for planning');
      process.exit(1);
    }

    displayPlanTemplate(objective);
    process.exit(0);
  }

  // For orchestration requests
  const objective = args.join(' ');
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║         THE CONDUCTOR - Orchestration Initiated               ║
╚═══════════════════════════════════════════════════════════════╝

🎯 OBJECTIVE RECEIVED:
"${objective}"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To activate The Conductor's full orchestration capabilities:

1. Use Claude Code with this prompt:
   "Act as The Conductor from OMNISCIENT_CONDUCTOR_AGENT.md and orchestrate: ${objective}"

2. The Conductor will:
   ├─ Analyze your objective and constraints
   ├─ Decompose into parallel/sequential tasks
   ├─ Select optimal agents for each task
   ├─ Create detailed execution plan with timeline
   ├─ Present plan for your approval
   └─ Coordinate execution and report progress

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Available Agents:
${Object.keys(AGENT_ROSTER).map(key => `  • ${AGENT_ROSTER[key].name} (${AGENT_ROSTER[key].role})`).join('\n')}

Orchestration will begin once you invoke The Conductor in Claude Code.

🎼 Ready to compose your symphony?
  `);
}

main().catch(console.error);
