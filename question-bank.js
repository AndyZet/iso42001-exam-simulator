window.EXAM_SIMULATOR_DATA = {
  topics: [
    {
      id: 'clause-3',
      label: 'Terms and definitions',
      clause: 'Clause 3',
      studied: true,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'clause-4',
      label: 'Context of the organization',
      clause: 'Clause 4',
      studied: true,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'clause-5',
      label: 'Leadership',
      clause: 'Clause 5',
      studied: true,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'audit-concepts',
      label: 'Audit concepts and evidence',
      clause: 'Domains 3 and 5',
      studied: false,
      source: 'Lead Auditor study notes'
    },
    {
      id: 'audit-preparation',
      label: 'Preparing the audit',
      clause: 'Domain 4',
      studied: false,
      source: 'Lead Auditor study notes'
    },
    {
      id: 'audit-conduct',
      label: 'Conducting the audit',
      clause: 'Domain 5',
      studied: false,
      source: 'Lead Auditor study notes'
    },
    {
      id: 'audit-closing',
      label: 'Closing the audit',
      clause: 'Domain 6',
      studied: false,
      source: 'Lead Auditor study notes'
    },
    {
      id: 'audit-program',
      label: 'Managing the audit program',
      clause: 'Domain 7',
      studied: false,
      source: 'Lead Auditor study notes'
    },
    {
      id: 'clause-6',
      label: 'Planning',
      clause: 'Clause 6',
      studied: false,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'clause-7',
      label: 'Support',
      clause: 'Clause 7',
      studied: false,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'clause-8',
      label: 'Operation',
      clause: 'Clause 8',
      studied: false,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'clause-9',
      label: 'Performance evaluation',
      clause: 'Clause 9',
      studied: false,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'clause-10',
      label: 'Improvement',
      clause: 'Clause 10',
      studied: false,
      source: 'ISO/IEC 42001 study notes'
    },
    {
      id: 'annex-a',
      label: 'Annex A controls',
      clause: 'Annex A',
      studied: false,
      source: 'ISO/IEC 42001 study notes'
    }
  ],
  scenarios: [
    {
      id: 'ctx-01',
      title: 'Context and scope gap',
      domain: 4,
      text: 'During a stage 1 audit, an organization presents an AIMS scope covering only its internal data science team. The organization also relies on an external vendor to fine-tune a recruitment screening model and uses HR staff to review outputs. Regulators, candidates, and workers representatives were not listed as interested parties. The scope document exists, but it does not mention outsourced model activities or deployer-side use.'
    },
    {
      id: 'ldr-01',
      title: 'Leadership commitment gap',
      domain: 5,
      text: 'During a certification audit, top management says AI governance is important, but the AI policy was drafted by one manager and never approved formally. Team leaders cannot explain the policy, no one has been assigned authority to report AIMS performance, and resource requests for AI oversight training were postponed without review.'
    },
    {
      id: 'terms-01',
      title: 'Audit and corrective action',
      domain: 3,
      text: 'An internal audit found that the organization had not updated the AI risk register after a significant model change. The audit report records the finding, but the team only patched the document and closed the task without identifying why the update process failed.'
    },
    {
      id: 'aud-01',
      title: 'Weak evidence set',
      domain: 3,
      text: 'During a certification audit, the auditor asks for evidence that access reviews were performed for the AIMS document repository. The process owner gives a verbal explanation and shows a single screenshot of one user account. No sample plan, review records, or corroborating logs are available. The auditor has not interviewed any users or administrators.'
    },
    {
      id: 'stage1-01',
      title: 'Stage 1 readiness and changed scope',
      domain: 4,
      text: 'An organization expanded its AIMS scope two months ago after acquiring an AI vendor. At stage 1, the auditee asks the auditor to skip review of internal audits and management reviews because stage 2 is already scheduled. The new outsourced activities, support sites, and revised scope boundaries have not been discussed in detail.'
    },
    {
      id: 'stg2-01',
      title: 'Opening meeting and technical expert conduct',
      domain: 5,
      text: 'At the opening meeting for stage 2, the audit team leader presents the plan. Midway through the day, the technical expert starts debating directly with the auditee engineering lead about model validation methods and promises to accept additional evidence later by email without informing the team leader. The auditee also requests a major schedule change.'
    },
    {
      id: 'nc-01',
      title: 'Systemic audit failure indicators',
      domain: 6,
      text: 'During stage 2, the auditors find no evidence of internal audits for the last cycle, no management review records, repeated overdue corrective actions from prior audits, and AI objectives that were never monitored. Process owners acknowledge the gaps across several functions. Top management says they will fix everything after certification.'
    },
    {
      id: 'plan-01',
      title: 'Risk assessment and SoA creation',
      domain: 3,
      text: 'A mid-size fintech company is implementing ISO/IEC 42001 for its credit scoring AI system. The AIMS project lead has completed a risk assessment and is now drafting the Statement of Applicability. The team excluded five Annex A controls without documented justification because "they do not apply to our industry". The risk criteria were defined after the risk assessment was already completed, and the AI system impact assessment was performed only for internal organizational risk, not for affected individuals.'
    },
    {
      id: 'ops-01',
      title: 'Operational risk reassessment trigger',
      domain: 4,
      text: 'A healthcare AI provider uses a diagnostic imaging model that was risk-assessed 18 months ago. The vendor recently updated the model architecture to a transformer-based approach, changing accuracy characteristics. The operations team deployed the update after regression testing but did not trigger a new AI risk assessment or impact assessment. The original risk treatment plan remains unchanged, and no documentation of the model change was added to the AIMS records.'
    },
    {
      id: 'perf-01',
      title: 'Management review and internal audit gaps',
      domain: 2,
      text: 'During a surveillance audit, the auditor reviews the organization\'s AIMS performance evaluation records. The last management review was conducted 14 months ago and did not include any discussion of nonconformity trends or monitoring results. Internal audits were conducted by the AI project manager who also designed the AIMS. The audit programme does not reference previous audit results when planning new audits.'
    },
    {
      id: 'nc-02',
      title: 'Nonconformity and corrective action process',
      domain: 2,
      text: 'An organization discovered that its AI chatbot was generating responses using training data that included personal information without consent. The team immediately removed the dataset and retrained the model. They logged the incident but did not investigate why the data ingestion process allowed unconsented data in the first place. No check was performed to see if similar issues existed in other AI systems. The corrective action was marked as closed after retraining.'
    },
    {
      id: 'ctrl-01',
      title: 'Annex A control selection and third-party management',
      domain: 3,
      text: 'A company deploying an AI-powered recruitment tool selected 28 of 37 Annex A controls in its SoA. It excluded all A.10 third-party controls because "we develop everything in-house". However, the AI model uses a pre-trained language model from an external provider, training data was purchased from a data broker, and the cloud infrastructure is managed by a third-party provider. The A.7 data controls were included but the data provenance control (A.7.5) documentation only covers internally generated data.'
    },
    {
      id: 'medicore-01',
      title: 'MediCore Health — AI diagnostic deployment',
      domain: 5,
      text: 'MediCore Health, a mid-sized hospital group, deployed an AI-powered radiology screening tool six months ago. The system was developed by an external vendor (VisionAI Ltd.) and processes chest X-rays to flag potential anomalies for radiologists. During a Stage 2 certification audit, the audit team found that: (1) MediCore conducted an AI impact assessment before deployment but has not revisited it since going live, despite receiving 47 radiologist override reports; (2) The vendor agreement includes an SLA for model accuracy but does not address data quality requirements, retraining triggers, or incident notification; (3) Top management approved the AI policy but delegated all AI risk decisions to the IT department without defining escalation criteria; (4) The risk register lists "model bias" as a risk but the treatment is "monitor via dashboards" with no defined thresholds, responsibilities, or review frequency.'
    },
    {
      id: 'finserv-01',
      title: 'FinServ Capital — credit scoring AIMS',
      domain: 4,
      text: 'FinServ Capital, a consumer lending company operating in three EU countries, implemented ISO 42001 for its AI-based credit scoring system. The AIMS scope covers the credit model and its deployment pipeline. During a surveillance audit, the team noted: (1) The organization treats the credit scoring model as a single AI system, though it actually comprises three sub-models (income verification, behavioral scoring, and fraud detection) with different risk profiles; (2) The Statement of Applicability excludes controls A.7 (Data for AI Systems) claiming "data is managed under ISO 27001"; (3) Internal audit was conducted by the data science team lead who also designed the credit model; (4) The EU AI Act classifies credit scoring as high-risk, but the organization\'s risk assessment uses only a 3×3 likelihood-impact matrix without considering regulatory classification.'
    },
    {
      id: 'edubot-01',
      title: 'EduBot Academy — adaptive learning platform',
      domain: 6,
      text: 'EduBot Academy developed an adaptive learning platform that personalizes curricula for K-12 students using AI. The platform processes student performance data, learning pace, and engagement metrics. During a Stage 1 audit, the lead auditor reviewed documentation and found: (1) The AI policy references "responsible AI principles" but does not define what these mean for EduBot or how they translate into measurable objectives; (2) Competence records show that the AI development team completed a generic "AI ethics" online course, but no one has training specific to ISO 42001 or the educational domain risks; (3) The organization planned to conduct an AI system impact assessment after the Stage 2 audit "to save time"; (4) Change management procedures exist for the codebase (via Git) but not for training data updates, model retraining decisions, or threshold adjustments.'
    },
    {
      id: 'prog-01',
      title: 'Static audit program despite change',
      domain: 7,
      text: 'The person managing the audit program kept the same annual audit frequency for all business units, even after a major nonconformity in one AI product line, onboarding a critical cloud supplier, and a substantial organizational restructuring. Audit duration, competence allocation, and sampling approach were not adjusted.'
    }
  ],
  questions: [
    {
      id: 'Q001',
      topicId: 'clause-3',
      domain: 1,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '3.7',
      question: 'Which option best reflects the ISO/IEC 42001 definition of risk?',
      options: [
        { id: 'A', text: 'A threat that must always be reduced or avoided.' },
        { id: 'B', text: 'The effect of uncertainty, which can be positive or negative.' },
        { id: 'C', text: 'A documented issue identified during an audit.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 3.7 defines risk as the effect of uncertainty. That effect can be negative or positive, which is why opportunity still sits inside the risk model.',
      whyWrong: {
        A: 'Risk is not limited to threats only.',
        C: 'That describes a possible finding, not the definition of risk.'
      }
    },
    {
      id: 'Q002',
      topicId: 'clause-3',
      domain: 1,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '3.2',
      question: 'Who is an interested party under ISO/IEC 42001?',
      options: [
        { id: 'A', text: 'Only external regulators and customers.' },
        { id: 'B', text: 'Any person or organization that can affect, be affected by, or perceive itself to be affected by a decision or activity.' },
        { id: 'C', text: 'Only the organization and its shareholders.' }
      ],
      correctOptionId: 'B',
      explanation: 'The definition is deliberately broad. Internal and external stakeholders can both be relevant interested parties.',
      whyWrong: {
        A: 'The definition is broader than external stakeholders only.',
        C: 'The organization itself is not the full universe of interested parties.'
      }
    },
    {
      id: 'Q003',
      topicId: 'clause-3',
      domain: 1,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '3.10',
      question: 'What is documented information?',
      options: [
        { id: 'A', text: 'Only documents that are signed by top management.' },
        { id: 'B', text: 'Information required to be controlled and maintained by an organization, and the medium on which it is contained.' },
        { id: 'C', text: 'Any informal knowledge held by staff members.' }
      ],
      correctOptionId: 'B',
      explanation: 'Documented information includes both the information and the medium that carries it, such as files, systems, or records.',
      whyWrong: {
        A: 'Documented information is not limited to formally signed documents.',
        C: 'Informal knowledge alone is not necessarily documented information.'
      }
    },
    {
      id: 'Q004',
      topicId: 'clause-3',
      domain: 1,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '3.16;3.17',
      question: 'Which statement best distinguishes a nonconformity from a corrective action?',
      options: [
        { id: 'A', text: 'A nonconformity is the failure itself; corrective action removes its cause to prevent recurrence.' },
        { id: 'B', text: 'A corrective action is the same thing as a nonconformity, just recorded later.' },
        { id: 'C', text: 'A nonconformity is a risk, while corrective action is an objective.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 3.16 defines nonconformity as non-fulfilment of a requirement. Clause 3.17 focuses on eliminating the cause of that nonconformity.',
      whyWrong: {
        B: 'They are related but not identical concepts.',
        C: 'Those are different defined terms.'
      }
    },
    {
      id: 'Q005',
      topicId: 'clause-3',
      domain: 1,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '3.26',
      question: 'What is the main purpose of the statement of applicability in an AIMS?',
      options: [
        { id: 'A', text: 'To list all necessary controls and justify their inclusion or exclusion.' },
        { id: 'B', text: 'To replace the AI risk treatment plan.' },
        { id: 'C', text: 'To record only controls taken directly from Annex A without exceptions.' }
      ],
      correctOptionId: 'A',
      explanation: 'The statement of applicability documents which controls are necessary and why they are included or excluded. It can also account for controls beyond Annex A.',
      whyWrong: {
        B: 'The SoA supports risk treatment but does not replace the plan.',
        C: 'Organizations may exclude Annex A controls and add their own controls when justified.'
      }
    },
    {
      id: 'Q006',
      topicId: 'clause-3',
      domain: 1,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '3.24',
      question: 'Which term is the AI-specific defined term highlighted in your notes for Clause 3?',
      options: [
        { id: 'A', text: 'AI system impact assessment' },
        { id: 'B', text: 'Interested party' },
        { id: 'C', text: 'Top management' }
      ],
      correctOptionId: 'A',
      explanation: 'Your notes call out AI system impact assessment as the main AI-specific defined term in Clause 3.',
      whyWrong: {
        B: 'Interested party is part of the common management system vocabulary.',
        C: 'Top management is a general MSS term, not AI-specific.'
      }
    },
    {
      id: 'Q007',
      topicId: 'clause-3',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '3.18',
      scenarioId: 'terms-01',
      question: 'What is the best auditor conclusion about the team response in the scenario?',
      options: [
        { id: 'A', text: 'The response is adequate because the document was updated.' },
        { id: 'B', text: 'The response is weak because the team corrected the symptom without taking corrective action on the underlying cause.' },
        { id: 'C', text: 'No finding can exist because the issue was found during an internal audit.' }
      ],
      correctOptionId: 'B',
      explanation: 'Updating the document may be a correction, but corrective action should address why the process failed so the issue does not recur.',
      whyWrong: {
        A: 'This ignores the cause of the nonconformity.',
        C: 'Internal audits can reveal valid nonconformities that require action.'
      }
    },
    {
      id: 'Q008',
      topicId: 'clause-3',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '3.18',
      scenarioId: 'terms-01',
      question: 'Which concept best describes the activity the internal auditors performed?',
      options: [
        { id: 'A', text: 'Monitoring' },
        { id: 'B', text: 'Audit' },
        { id: 'C', text: 'Measurement' }
      ],
      correctOptionId: 'B',
      explanation: 'An audit is a systematic and independent process for obtaining and evaluating evidence against criteria.',
      whyWrong: {
        A: 'Monitoring tracks status but does not capture the full audit concept.',
        C: 'Measurement determines a value; it is narrower than an audit.'
      }
    },
    {
      id: 'Q009',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: '4.1',
      question: 'Under Clause 4.1, what must the organization determine in relation to climate change?',
      options: [
        { id: 'A', text: 'It must always create a standalone climate change policy.' },
        { id: 'B', text: 'It must determine whether climate change is a relevant issue.' },
        { id: 'C', text: 'It must treat climate change as an interested party.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 4.1 requires the organization to determine whether climate change is a relevant issue for its AIMS context.',
      whyWrong: {
        A: 'The standard does not mandate a separate policy in Clause 4.1.',
        C: 'Climate change is considered as an issue, not as an interested party.'
      }
    },
    {
      id: 'Q010',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '4.1',
      question: 'Which item is the best example of an external context issue for an AIMS?',
      options: [
        { id: 'A', text: 'The organization internal budget approval workflow.' },
        { id: 'B', text: 'Applicable legal requirements, including prohibited uses of AI.' },
        { id: 'C', text: 'The wording of the internal vacation policy.' }
      ],
      correctOptionId: 'B',
      explanation: 'Your notes explicitly place legal requirements and prohibited uses inside the external context analysis.',
      whyWrong: {
        A: 'That is an internal organizational process.',
        C: 'That is not a core AIMS context issue in this setting.'
      }
    },
    {
      id: 'Q011',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '4.2',
      question: 'Clause 4.2 requires the organization to determine which relevant requirements of interested parties will be addressed through what?',
      options: [
        { id: 'A', text: 'Through the AIMS.' },
        { id: 'B', text: 'Through the audit plan only.' },
        { id: 'C', text: 'Through financial reporting.' }
      ],
      correctOptionId: 'A',
      explanation: 'The clause asks the organization to identify relevant interested parties, their relevant requirements, and which of those requirements will be addressed through the AIMS.',
      whyWrong: {
        B: 'The audit plan is downstream from this requirement.',
        C: 'Financial reporting is unrelated to this clause requirement.'
      }
    },
    {
      id: 'Q012',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: '4.3',
      question: 'Which documented information is explicitly required by Clause 4?',
      options: [
        { id: 'A', text: 'The AIMS scope.' },
        { id: 'B', text: 'The full list of external issues in a signed register.' },
        { id: 'C', text: 'An annual audit program.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 4.3 requires the scope of the AIMS to be available as documented information.',
      whyWrong: {
        B: 'Useful evidence may exist, but the clause does not require that exact artifact.',
        C: 'Audit program requirements sit elsewhere.'
      }
    },
    {
      id: 'Q013',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '4.4',
      question: 'Clause 4.4 requires the organization to do what with the AIMS?',
      options: [
        { id: 'A', text: 'Establish, implement, maintain, continually improve, and document it.' },
        { id: 'B', text: 'Review it only when the external auditor arrives.' },
        { id: 'C', text: 'Limit it to policy and objectives only.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 4.4 is the core requirement to establish, implement, maintain, continually improve, and document the AI management system.',
      whyWrong: {
        B: 'The system must be active, not dormant between audits.',
        C: 'AIMS includes processes and interactions, not only policy and objectives.'
      }
    },
    {
      id: 'Q014',
      topicId: 'clause-4',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '4.1;4.2;4.3',
      scenarioId: 'ctx-01',
      question: 'What is the most significant issue in the scenario from a Clause 4 perspective?',
      options: [
        { id: 'A', text: 'The scope is documented, so Clause 4 is effectively satisfied.' },
        { id: 'B', text: 'The organization has likely failed to determine relevant interested parties and scope boundaries appropriately.' },
        { id: 'C', text: 'There is only a training issue under Clause 7.' }
      ],
      correctOptionId: 'B',
      explanation: 'The scenario points to problems with interested-party identification and with scope boundaries that omit outsourced and deployer-side activities relevant to the AIMS.',
      whyWrong: {
        A: 'Having a scope document is not enough if the content is incomplete.',
        C: 'Training may also matter, but the main issue here sits in Clause 4.'
      }
    },
    {
      id: 'Q015',
      topicId: 'clause-4',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '4.2',
      scenarioId: 'ctx-01',
      question: 'Which of the following is the best missing interested party set in the scenario?',
      options: [
        { id: 'A', text: 'Only the external auditor.' },
        { id: 'B', text: 'Regulators, candidates, and workers representatives.' },
        { id: 'C', text: 'Only shareholders because they own the company.' }
      ],
      correctOptionId: 'B',
      explanation: 'Those parties are clearly relevant to a recruitment AI use case and to the AIMS requirements surrounding it.',
      whyWrong: {
        A: 'The external auditor is not the main interested-party omission described.',
        C: 'Shareholders may matter, but this answer ignores the clearly affected parties.'
      }
    },
    {
      id: 'Q016',
      topicId: 'clause-4',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '4.3',
      scenarioId: 'ctx-01',
      question: 'Which auditor action is most appropriate next?',
      options: [
        { id: 'A', text: 'Accept the scope because outsourced activities can never sit inside the AIMS boundary.' },
        { id: 'B', text: 'Seek evidence that the scope considered outsourced model activities and deployer-side use when defining boundaries and applicability.' },
        { id: 'C', text: 'Move directly to Clause 10 because Clause 4 is optional at stage 1.' }
      ],
      correctOptionId: 'B',
      explanation: 'The auditor should test whether the organization considered relevant internal and external issues and interested-party requirements when defining scope.',
      whyWrong: {
        A: 'Outsourced activities can still be relevant to the AIMS boundary and control design.',
        C: 'Clause 4 is not optional.'
      }
    },
    {
      id: 'Q017',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '4.1',
      question: 'According to your notes, why do organizational roles matter in Clause 4.1?',
      options: [
        { id: 'A', text: 'They determine the applicability and extent of applicability of requirements and controls.' },
        { id: 'B', text: 'They replace the need to define AIMS scope.' },
        { id: 'C', text: 'They are relevant only for external suppliers.' }
      ],
      correctOptionId: 'A',
      explanation: 'Your notes explicitly say role determination can drive which requirements and controls are applicable and to what extent.',
      whyWrong: {
        B: 'Roles influence scope but do not replace it.',
        C: 'Roles include providers, producers, customers, partners, subjects, and authorities.'
      }
    },
    {
      id: 'Q018',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '4.1',
      question: 'Which combination best reflects the dual context analysis in your notes?',
      options: [
        { id: 'A', text: 'Only legal context and only technical context.' },
        { id: 'B', text: 'External context and internal context.' },
        { id: 'C', text: 'Only customer requirements and audit findings.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 4.1 requires both external and internal issues to be determined and reviewed for relevance.',
      whyWrong: {
        A: 'Those can be parts of context, but not the complete structure used by the clause.',
        C: 'That is too narrow.'
      }
    },
    {
      id: 'Q019',
      topicId: 'clause-5',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: '5.1',
      question: 'Which statement is true about top management under Clause 5.1?',
      options: [
        { id: 'A', text: 'Top management may delegate leadership entirely as long as someone writes a policy.' },
        { id: 'B', text: 'Top management must demonstrate leadership and commitment to the AIMS.' },
        { id: 'C', text: 'Top management is only responsible for approving the annual audit schedule.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 5.1 is about active leadership and commitment, not narrow approval tasks or full delegation.',
      whyWrong: {
        A: 'Leadership and commitment cannot be outsourced away from top management.',
        C: 'That is far too narrow.'
      }
    },
    {
      id: 'Q020',
      topicId: 'clause-5',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '5.2',
      question: 'Which option contains one of the four mandatory properties of the AI policy?',
      options: [
        { id: 'A', text: 'It must commit to meet applicable requirements.' },
        { id: 'B', text: 'It must list every Annex A control in full.' },
        { id: 'C', text: 'It must be confidential and unavailable to interested parties.' }
      ],
      correctOptionId: 'A',
      explanation: 'The AI policy must be appropriate to purpose, provide a framework for objectives, commit to applicable requirements, and commit to continual improvement.',
      whyWrong: {
        B: 'That is not a policy requirement.',
        C: 'The policy should be available to interested parties as appropriate.'
      }
    },
    {
      id: 'Q021',
      topicId: 'clause-5',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: '5.2',
      question: 'How must the AI policy be handled after it is established?',
      options: [
        { id: 'A', text: 'It must be available as documented information, communicated within the organization, and available to interested parties as appropriate.' },
        { id: 'B', text: 'It must be kept only in draft form for the audit team.' },
        { id: 'C', text: 'It must be communicated only to top management.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 5.2 includes both availability as documented information and appropriate communication/distribution expectations.',
      whyWrong: {
        B: 'A draft-only policy would not meet the clause intent.',
        C: 'The policy has to be communicated more broadly than that.'
      }
    },
    {
      id: 'Q022',
      topicId: 'clause-5',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '5.3',
      question: 'Which two specific responsibilities must top management assign under Clause 5.3?',
      options: [
        { id: 'A', text: 'Responsibility for conformity of the AIMS and authority to report AIMS performance to top management.' },
        { id: 'B', text: 'Responsibility for marketing and authority to sign contracts.' },
        { id: 'C', text: 'Responsibility for climate reporting and authority to close audits unilaterally.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 5.3 explicitly requires assignment of responsibility for AIMS conformity and reporting on AIMS performance.',
      whyWrong: {
        B: 'Those are not the required assignments in the clause.',
        C: 'Those are not the required assignments in the clause.'
      }
    },
    {
      id: 'Q023',
      topicId: 'clause-5',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '5.1;5.2;5.3',
      scenarioId: 'ldr-01',
      question: 'Which conclusion is most appropriate based on the scenario?',
      options: [
        { id: 'A', text: 'Leadership commitment appears effective because management said AI governance is important.' },
        { id: 'B', text: 'There is likely a significant leadership and governance weakness because policy approval, communication, role assignment, and resourcing are all doubtful.' },
        { id: 'C', text: 'Only Clause 7 can be reviewed, not Clause 5.' }
      ],
      correctOptionId: 'B',
      explanation: 'The scenario shows multiple Clause 5 issues: weak commitment evidence, no formal policy control, poor communication, missing assigned authority, and unresolved resource needs.',
      whyWrong: {
        A: 'Statements alone are not enough evidence of leadership and commitment.',
        C: 'The issues directly engage Clause 5.'
      }
    },
    {
      id: 'Q024',
      topicId: 'clause-5',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '5.2',
      scenarioId: 'ldr-01',
      question: 'Which evidence would best address one of the main Clause 5.2 concerns in the scenario?',
      options: [
        { id: 'A', text: 'A formally approved AI policy that is communicated internally and available as documented information.' },
        { id: 'B', text: 'A private note from one manager saying the policy is good enough.' },
        { id: 'C', text: 'A vendor brochure about responsible AI.' }
      ],
      correctOptionId: 'A',
      explanation: 'The concern is not only whether a text exists, but whether the policy is properly established, controlled, and communicated.',
      whyWrong: {
        B: 'That does not show organizational control of the policy.',
        C: 'External marketing material is not evidence of policy control.'
      }
    },
    {
      id: 'Q025',
      topicId: 'clause-5',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '5.3',
      scenarioId: 'ldr-01',
      question: 'What is the clearest Clause 5.3 issue in the scenario?',
      options: [
        { id: 'A', text: 'No one has clearly been assigned authority to report on AIMS performance to top management.' },
        { id: 'B', text: 'The organization has too many interested parties.' },
        { id: 'C', text: 'The audit team did not bring enough copies of the standard.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 5.3 requires explicit assignment of responsibility and authority for reporting AIMS performance to top management.',
      whyWrong: {
        B: 'That is not the issue described.',
        C: 'That is unrelated to Clause 5.3.'
      }
    },
    {
      id: 'Q026',
      topicId: 'clause-5',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '5.1',
      question: 'Which action is the best example of integrating AIMS requirements into business processes?',
      options: [
        { id: 'A', text: 'Ensuring AI risk review is part of the product release workflow.' },
        { id: 'B', text: 'Keeping the AIMS separate from all operational work so it is easier to audit.' },
        { id: 'C', text: 'Discussing AIMS only once a year during certification.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 5.1 expects AIMS requirements to be integrated into real business processes, not isolated from them.',
      whyWrong: {
        B: 'Isolation weakens effectiveness and integration.',
        C: 'That is too infrequent and not integrated.'
      }
    },
    {
      id: 'Q027',
      topicId: 'clause-5',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '5.1',
      question: 'Which action best shows leadership support for continual improvement?',
      options: [
        { id: 'A', text: 'Ignoring lessons learned once the policy is published.' },
        { id: 'B', text: 'Encouraging improvements and acting on findings and performance results.' },
        { id: 'C', text: 'Delegating all improvement work to external auditors.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 5.1 expects leadership to promote continual improvement and support people contributing to AIMS effectiveness.',
      whyWrong: {
        A: 'This is the opposite of continual improvement.',
        C: 'External auditors do not own internal improvement.'
      }
    },
    {
      id: 'Q028',
      topicId: 'clause-3',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '3.13',
      question: 'An organization completed every planned AIMS activity on schedule, but audit evidence shows the intended results were not achieved. Which term best captures the problem?',
      options: [
        { id: 'A', text: 'The issue is one of effectiveness.' },
        { id: 'B', text: 'The issue is only one of documented information.' },
        { id: 'C', text: 'There is no issue because activities were completed.' }
      ],
      correctOptionId: 'A',
      explanation: 'Effectiveness asks whether planned results were achieved, not only whether activities happened.',
      whyWrong: {
        B: 'Documentation may be fine while effectiveness is still weak.',
        C: 'Completion of activity alone does not prove results.'
      }
    },
    {
      id: 'Q029',
      topicId: 'clause-4',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '4.3;4.4',
      question: 'Which statement best reflects the relationship between scope and the AIMS itself?',
      options: [
        { id: 'A', text: 'Once scope is written down, the organization does not need to maintain interacting AIMS processes.' },
        { id: 'B', text: 'Scope defines boundaries and applicability, while Clause 4.4 requires the organization to establish and manage the AIMS and its process interactions.' },
        { id: 'C', text: 'Scope replaces the need for leadership involvement.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 4.3 and Clause 4.4 work together. One sets the boundary; the other requires the living management system inside that boundary.',
      whyWrong: {
        A: 'Documented scope does not replace AIMS processes.',
        C: 'Leadership is still required under Clause 5.'
      }
    },
    {
      id: 'Q030',
      topicId: 'clause-5',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '5.1;5.2;5.3',
      question: 'Which audit evidence would most strongly support a positive conclusion on leadership for the AIMS?',
      options: [
        { id: 'A', text: 'A controlled AI policy, assigned reporting responsibilities, evidence of resourcing decisions, and management actions linked to AIMS results.' },
        { id: 'B', text: 'A single presentation slide that says leadership supports AI governance.' },
        { id: 'C', text: 'A vendor claim that the organization is responsible.' }
      ],
      correctOptionId: 'A',
      explanation: 'Positive leadership conclusions should be grounded in evidence of policy control, role assignment, resource decisions, and active management involvement.',
      whyWrong: {
        B: 'A statement alone is weak evidence.',
        C: 'Vendor statements do not demonstrate internal leadership commitment.'
      }
    },
    {
      id: 'Q031',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: 'Audit evidence',
      question: 'What must always support audit conclusions?',
      options: [
        { id: 'A', text: 'Sufficient and appropriate evidence.' },
        { id: 'B', text: 'Only the lead auditor judgment, even without evidence.' },
        { id: 'C', text: 'Any evidence, even if it is not reliable.' }
      ],
      correctOptionId: 'A',
      explanation: 'The training material is explicit that audit conclusions must be based on sufficient and appropriate evidence. Without that, the conclusion is not reliable.',
      whyWrong: {
        B: 'Auditor judgment does not replace evidence.',
        C: 'Evidence must be appropriate, which includes relevance and reliability.'
      }
    },
    {
      id: 'Q032',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: 'Audit evidence',
      question: 'Why is sampling commonly used during audits?',
      options: [
        { id: 'A', text: 'Because audits are conducted with finite time and resources, so evidence is often obtained from representative samples.' },
        { id: 'B', text: 'Because sampling always proves full conformity.' },
        { id: 'C', text: 'Because auditors are not allowed to review full populations under any circumstance.' }
      ],
      correctOptionId: 'A',
      explanation: 'The course material states that audit evidence is generally based on samples because audits operate within finite time and resources.',
      whyWrong: {
        B: 'Sampling supports conclusions; it does not guarantee them automatically.',
        C: 'Full-population review can still be appropriate in some cases.'
      }
    },
    {
      id: 'Q033',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Audit evidence',
      question: 'Which evidence source is generally more reliable?',
      options: [
        { id: 'A', text: 'A statement from the process owner with no supporting record.' },
        { id: 'B', text: 'A controlled system log corroborated by an independent administrator.' },
        { id: 'C', text: 'A recollection from an interviewee about what probably happened last quarter.' }
      ],
      correctOptionId: 'B',
      explanation: 'The training emphasizes that evidence is more reliable when it is objective, timely, and produced by an independent source. Corroborated system records are stronger than unsupported verbal statements.',
      whyWrong: {
        A: 'Verbal evidence alone is weaker and usually needs support.',
        C: 'Memory-based statements are less reliable than objective records.'
      }
    },
    {
      id: 'Q034',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 2,
      clauseRef: 'Audit evidence',
      question: 'How should an auditor treat verbal evidence?',
      options: [
        { id: 'A', text: 'As highly reliable evidence that does not need confirmation.' },
        { id: 'B', text: 'As less reliable evidence that normally needs supporting corroboration.' },
        { id: 'C', text: 'As unacceptable evidence in all cases.' }
      ],
      correctOptionId: 'B',
      explanation: 'The Day 2 material states that verbal evidence is less reliable than other evidence types and usually requires additional supporting evidence.',
      whyWrong: {
        A: 'That overstates the value of verbal evidence.',
        C: 'Verbal evidence can still be used, but it should be supported.'
      }
    },
    {
      id: 'Q035',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Audit evidence',
      scenarioId: 'aud-01',
      question: 'What is the best auditor conclusion from the scenario?',
      options: [
        { id: 'A', text: 'The evidence is sufficient because the process owner sounded credible.' },
        { id: 'B', text: 'The evidence is weak because it is not sufficient, not well corroborated, and the sampling approach is undocumented.' },
        { id: 'C', text: 'The evidence is strong because one screenshot is always enough for access control testing.' }
      ],
      correctOptionId: 'B',
      explanation: 'The scenario lacks sufficient and appropriate evidence. The auditor has mostly verbal evidence, no clear sampling logic, and no corroborating records.',
      whyWrong: {
        A: 'Credibility of one interviewee is not enough.',
        C: 'A single screenshot does not prove ongoing control performance.'
      }
    },
    {
      id: 'Q036',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Audit evidence',
      question: 'If evidence is not sufficient to support a conclusion, what should the auditor do next?',
      options: [
        { id: 'A', text: 'Reach a positive conclusion anyway to avoid delaying the audit.' },
        { id: 'B', text: 'Collect more relevant evidence or state that a reliable conclusion cannot yet be reached.' },
        { id: 'C', text: 'Delete the working papers and restart the audit later.' }
      ],
      correctOptionId: 'B',
      explanation: 'The training material is clear: in the absence of sufficient evidence, the auditor cannot reach a reliable conclusion. The right response is to obtain more evidence or refrain from concluding.',
      whyWrong: {
        A: 'That would undermine audit integrity.',
        C: 'Restarting is not the normal first response.'
      }
    },
    {
      id: 'Q037',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: 'Stage 1 audit',
      question: 'What is a core purpose of a stage 1 audit?',
      options: [
        { id: 'A', text: 'To review documented information, understand context and scope, and assess readiness for stage 2.' },
        { id: 'B', text: 'To issue certification immediately if the policy exists.' },
        { id: 'C', text: 'To avoid reviewing management system documentation so stage 2 can be faster.' }
      ],
      correctOptionId: 'A',
      explanation: 'The Lead Auditor training frames stage 1 as a readiness and adequacy review, including scope, documentation, site conditions, and preparedness for stage 2.',
      whyWrong: {
        B: 'Certification decisions do not happen at stage 1.',
        C: 'Document review is a central part of stage 1.'
      }
    },
    {
      id: 'Q038',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Stage 1 audit',
      question: 'Which item is most appropriate to review during stage 1 when assessing readiness for stage 2?',
      options: [
        { id: 'A', text: 'Only the travel itinerary of the audit team.' },
        { id: 'B', text: 'Scope, site-specific conditions, internal audits, management reviews, and level of implementation readiness.' },
        { id: 'C', text: 'Only the external marketing materials published by the auditee.' }
      ],
      correctOptionId: 'B',
      explanation: 'The training material highlights review of scope, sites, internal audits, management reviews, and implementation readiness during stage 1.',
      whyWrong: {
        A: 'Logistics matter, but they are not the core audit objective here.',
        C: 'Marketing materials are not enough to assess readiness.'
      }
    },
    {
      id: 'Q039',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 2,
      clauseRef: 'Audit planning',
      question: 'Which statement best reflects the role of audit checklists?',
      options: [
        { id: 'A', text: 'They can guide the audit, but they do not replace professional judgment or evidence gathering.' },
        { id: 'B', text: 'They are the only acceptable way to perform an audit.' },
        { id: 'C', text: 'If a checklist is complete, no further questions should be asked.' }
      ],
      correctOptionId: 'A',
      explanation: 'The training treats checklists as aids. Auditors still need to exercise judgment and gather sufficient evidence.',
      whyWrong: {
        B: 'Checklists are helpful, not exclusive.',
        C: 'A checklist cannot substitute for inquiry and evidence validation.'
      }
    },
    {
      id: 'Q040',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Stage 1 audit',
      scenarioId: 'stage1-01',
      question: 'What is the most appropriate auditor response in the scenario?',
      options: [
        { id: 'A', text: 'Accept the request and defer all readiness concerns to stage 2.' },
        { id: 'B', text: 'Review the changed scope, outsourced activities, and readiness evidence because they are relevant stage 1 inputs.' },
        { id: 'C', text: 'Issue a certification recommendation because the acquisition expanded the business.' }
      ],
      correctOptionId: 'B',
      explanation: 'The new scope, outsourced activities, and missing readiness inputs are exactly the type of issues stage 1 is meant to review before stage 2 proceeds.',
      whyWrong: {
        A: 'That skips key stage 1 work.',
        C: 'Stage 1 does not lead directly to certification.'
      }
    },
    {
      id: 'Q041',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: 'Opening meeting',
      question: 'What is the main purpose of the opening meeting?',
      options: [
        { id: 'A', text: 'To confirm the audit plan, methods, communication channels, and practical arrangements with the auditee.' },
        { id: 'B', text: 'To negotiate down any findings before evidence is collected.' },
        { id: 'C', text: 'To finalize the certification decision.' }
      ],
      correctOptionId: 'A',
      explanation: 'The opening meeting aligns both parties on objectives, methods, logistics, and communication before the audit proceeds.',
      whyWrong: {
        B: 'Findings are not negotiated in advance.',
        C: 'Certification decisions are outside the opening meeting purpose.'
      }
    },
    {
      id: 'Q042',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Technical expert',
      question: 'How should a technical expert normally communicate during the audit?',
      options: [
        { id: 'A', text: 'Directly commit the audit team to conclusions without involving the team leader.' },
        { id: 'B', text: 'Provide technical input through the audit team and under the direction of the audit team leader.' },
        { id: 'C', text: 'Act as the final certification decision maker.' }
      ],
      correctOptionId: 'B',
      explanation: 'The audit team leader manages communications and conclusions. Technical experts support the team with subject matter input rather than acting independently.',
      whyWrong: {
        A: 'That bypasses audit team control.',
        C: 'Certification decisions are not made by the technical expert.'
      }
    },
    {
      id: 'Q043',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Audit team communication',
      question: 'If the audit team members disagree on a potential finding, what should happen?',
      options: [
        { id: 'A', text: 'The disagreement should be discussed, resolved if possible, and unresolved points should be recorded appropriately.' },
        { id: 'B', text: 'The team leader should ignore the issue to avoid conflict.' },
        { id: 'C', text: 'Each auditor should tell the auditee a different conclusion and let management choose.' }
      ],
      correctOptionId: 'A',
      explanation: 'Training guidance expects the team to review findings together at appropriate stages, resolve issues where possible, and record differences when necessary.',
      whyWrong: {
        B: 'Ignoring disagreements weakens the audit.',
        C: 'That would create inconsistent and uncontrolled communication.'
      }
    },
    {
      id: 'Q044',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Audit procedures',
      question: 'Which approach best supports valid audit conclusions during audit performance?',
      options: [
        { id: 'A', text: 'Rely on a single interview whenever the interviewee appears confident.' },
        { id: 'B', text: 'Use a suitable combination of audit procedures, including interviews, observation, document review, and sampling where needed.' },
        { id: 'C', text: 'Avoid sampling because it introduces any possibility of error.' }
      ],
      correctOptionId: 'B',
      explanation: 'The course emphasizes combining methods to reach accurate and reliable conclusions. One procedure alone is often too narrow.',
      whyWrong: {
        A: 'Confidence does not equal reliable evidence.',
        C: 'Sampling is a normal and often necessary audit technique.'
      }
    },
    {
      id: 'Q045',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Opening meeting',
      scenarioId: 'stg2-01',
      question: 'What is the best response by the audit team leader in the scenario?',
      options: [
        { id: 'A', text: 'Allow the technical expert to manage audit communications independently because they know the topic best.' },
        { id: 'B', text: 'Reassert team communication rules, manage the schedule change formally, and keep evidence commitments under team leader control.' },
        { id: 'C', text: 'Close the audit immediately because disagreement with the auditee is not allowed.' }
      ],
      correctOptionId: 'B',
      explanation: 'The team leader remains responsible for communication, control of the audit process, and adjustments to the plan. Technical experts support but do not run the audit independently.',
      whyWrong: {
        A: 'That breaks audit team discipline.',
        C: 'Disagreement can occur; it should be managed, not used as an automatic reason to stop.'
      }
    },
    {
      id: 'Q046',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: 'Audit findings',
      question: 'What should an audit finding include?',
      options: [
        { id: 'A', text: 'A clear statement linked to the audit criteria and supported by objective evidence.' },
        { id: 'B', text: 'Only a checklist box marked yes or no.' },
        { id: 'C', text: 'Only the auditor opinion without supporting detail.' }
      ],
      correctOptionId: 'A',
      explanation: 'The Day 4 material stresses that findings must be justified with evidence and tied to criteria. A yes/no mark alone is not enough.',
      whyWrong: {
        B: 'That does not justify the conclusion.',
        C: 'Opinion without evidence is insufficient.'
      }
    },
    {
      id: 'Q047',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: 'Minor nonconformity',
      question: 'Which statement best describes a minor nonconformity?',
      options: [
        { id: 'A', text: 'A nonconformity that does not affect the capability of the management system to achieve intended results.' },
        { id: 'B', text: 'Any issue identified by an auditor, regardless of significance.' },
        { id: 'C', text: 'A nonconformity that always requires postponement of certification.' }
      ],
      correctOptionId: 'A',
      explanation: 'The course material follows ISO/IEC 17021-1 terminology: a minor nonconformity does not indicate a systemic failure or loss of capability to achieve intended results.',
      whyWrong: {
        B: 'Not every issue is a nonconformity, and significance matters.',
        C: 'That is more aligned with the consequences of a major nonconformity.'
      }
    },
    {
      id: 'Q048',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: 'Major nonconformity',
      question: 'Which statement best describes a major nonconformity?',
      options: [
        { id: 'A', text: 'A minor documentation issue with no wider implications.' },
        { id: 'B', text: 'A nonconformity that affects the capability of the management system to achieve intended results or indicates a systemic failure.' },
        { id: 'C', text: 'Any observation that the auditee disagrees with.' }
      ],
      correctOptionId: 'B',
      explanation: 'The Day 4 material treats major nonconformity as a failure affecting system capability or indicating systemic breakdown, typically with stronger certification consequences.',
      whyWrong: {
        A: 'That is too limited for a major nonconformity.',
        C: 'Auditee disagreement does not define the severity.'
      }
    },
    {
      id: 'Q049',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'evaluation',
      difficulty: 4,
      clauseRef: 'Major nonconformity',
      scenarioId: 'nc-01',
      question: 'How should the audit team most likely classify the situation in the scenario?',
      options: [
        { id: 'A', text: 'As a major nonconformity because multiple core processes show systemic breakdown across the AIMS.' },
        { id: 'B', text: 'As a minor nonconformity because top management promised to fix it later.' },
        { id: 'C', text: 'As an observation only, because certification has not yet been granted.' }
      ],
      correctOptionId: 'A',
      explanation: 'The pattern is systemic: internal audit, management review, objective monitoring, and corrective action are all failing. That goes beyond an isolated minor issue.',
      whyWrong: {
        B: 'A future promise does not change the current classification.',
        C: 'The severity and system impact support a nonconformity, not a mere observation.'
      }
    },
    {
      id: 'Q050',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Audit program',
      question: 'Which factor should influence the audit program?',
      options: [
        { id: 'A', text: 'The importance of processes, organizational changes, and results of previous audits.' },
        { id: 'B', text: 'Only the personal travel preferences of auditors.' },
        { id: 'C', text: 'A fixed schedule that never changes once approved.' }
      ],
      correctOptionId: 'A',
      explanation: 'The training material aligns audit program management with risk, process importance, changes, and prior audit results rather than static scheduling.',
      whyWrong: {
        B: 'That is not an audit-program criterion.',
        C: 'An effective program must adapt to change.'
      }
    },
    {
      id: 'Q051',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Audit program',
      question: 'What documented information should support implementation of the audit program?',
      options: [
        { id: 'A', text: 'Only the final certificate.' },
        { id: 'B', text: 'Records such as objectives, schedules, assigned competence, audit reports, and follow-up actions.' },
        { id: 'C', text: 'Only informal agreements made by phone.' }
      ],
      correctOptionId: 'B',
      explanation: 'The audit program should be supported by documented information showing planning, competence, execution, and follow-up.',
      whyWrong: {
        A: 'The certificate is an outcome, not the program record.',
        C: 'Informal agreements are not sufficient program evidence.'
      }
    },
    {
      id: 'Q052',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Audit program',
      scenarioId: 'prog-01',
      question: 'What is the strongest conclusion about the audit program in the scenario?',
      options: [
        { id: 'A', text: 'It appears weak because audit frequency, competence, and effort were not adjusted to risk, change, and prior results.' },
        { id: 'B', text: 'It appears strong because equal treatment of all business units is always the fairest approach.' },
        { id: 'C', text: 'It cannot be evaluated because audit programs do not consider suppliers or organizational changes.' }
      ],
      correctOptionId: 'A',
      explanation: 'A static program after major nonconformity, supplier onboarding, and restructuring is a sign that the program is not being managed based on risk and change.',
      whyWrong: {
        B: 'Fairness is not the governing criterion; risk-based management is.',
        C: 'Those are relevant program inputs.'
      }
    },
    {
      id: 'Q053',
      topicId: 'clause-3',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '3.17;3.18',
      scenarioId: 'terms-01',
      question: 'Which evidence would best show that corrective action was stronger than a simple correction?',
      options: [
        { id: 'A', text: 'A root-cause analysis, revised process control, and evidence that the updated process is now being followed.' },
        { id: 'B', text: 'An email saying the document was updated once.' },
        { id: 'C', text: 'A statement that internal audit will look at it next year.' }
      ],
      correctOptionId: 'A',
      explanation: 'Corrective action should address the cause of the issue and reduce recurrence risk. Evidence of root-cause work plus implemented process change is stronger than a one-off fix.',
      whyWrong: {
        B: 'That looks like a correction to the symptom only.',
        C: 'A future intention does not show corrective action was taken.'
      }
    },
    {
      id: 'Q054',
      topicId: 'clause-3',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '3.17;3.18',
      scenarioId: 'terms-01',
      question: 'Before closing the issue in the scenario, what should auditors verify?',
      options: [
        { id: 'A', text: 'That the cause of the failure was addressed and the updated risk-register process is operating effectively.' },
        { id: 'B', text: 'Only that the wording of the risk register is now cleaner.' },
        { id: 'C', text: 'Only that the team responsible for the issue feels confident.' }
      ],
      correctOptionId: 'A',
      explanation: 'Closure should be based on whether the corrective action addressed the cause and whether the relevant process now works as intended.',
      whyWrong: {
        B: 'Formatting changes do not prove effectiveness.',
        C: 'Confidence is not enough without process evidence.'
      }
    },
    {
      id: 'Q055',
      topicId: 'clause-4',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '4.3',
      scenarioId: 'ctx-01',
      question: 'Which documented information would best support the organization position on scope in the scenario?',
      options: [
        { id: 'A', text: 'A controlled scope statement that explains boundaries, outsourced activities, and interfaces with deployer-side use.' },
        { id: 'B', text: 'A sales presentation describing future growth plans.' },
        { id: 'C', text: 'An unsigned vendor note saying the vendor handles everything.' }
      ],
      correctOptionId: 'A',
      explanation: 'For Clause 4.3, the most useful evidence is controlled documented information that clearly defines scope boundaries and relevant interfaces.',
      whyWrong: {
        B: 'That does not define AIMS scope.',
        C: 'An unsigned vendor note does not establish scope control.'
      }
    },
    {
      id: 'Q056',
      topicId: 'clause-5',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: '5.1',
      scenarioId: 'ldr-01',
      question: 'Which evidence would most strongly improve the leadership picture in the scenario?',
      options: [
        { id: 'A', text: 'Management decisions showing approved resources, assigned responsibilities, and follow-up on AIMS performance.' },
        { id: 'B', text: 'A one-line email saying leadership supports innovation.' },
        { id: 'C', text: 'A vendor assurance that the system is compliant.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 5 leadership is best evidenced by active decisions on resources, accountability, and performance follow-up rather than slogans.',
      whyWrong: {
        B: 'That is too weak and general.',
        C: 'Vendor statements do not prove internal leadership commitment.'
      }
    },
    {
      id: 'Q057',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Audit evidence',
      scenarioId: 'aud-01',
      question: 'Which additional evidence would most strengthen the auditor conclusion in the scenario?',
      options: [
        { id: 'A', text: 'A defined sample of access-review records, corroborating system logs, and confirmation from an administrator.' },
        { id: 'B', text: 'Another verbal explanation from the same process owner.' },
        { id: 'C', text: 'A promise to send evidence after certification.' }
      ],
      correctOptionId: 'A',
      explanation: 'The missing pieces are documented sampling, corroboration, and a stronger evidence source. That combination materially improves sufficiency and appropriateness.',
      whyWrong: {
        B: 'That repeats weak evidence.',
        C: 'A promise is not evidence.'
      }
    },
    {
      id: 'Q058',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Sampling',
      scenarioId: 'aud-01',
      question: 'What is the clearest sampling weakness in the scenario?',
      options: [
        { id: 'A', text: 'The auditor did not define the population, selection basis, or sample size rationale.' },
        { id: 'B', text: 'The auditor used any sampling at all.' },
        { id: 'C', text: 'The auditor asked a question during the interview.' }
      ],
      correctOptionId: 'A',
      explanation: 'The problem is not sampling itself. The problem is that the sampling logic is absent, which weakens confidence in the conclusion.',
      whyWrong: {
        B: 'Sampling is a normal audit practice.',
        C: 'Interviews are a standard audit method.'
      }
    },
    {
      id: 'Q059',
      topicId: 'audit-concepts',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Sampling',
      scenarioId: 'aud-01',
      question: 'What should be documented in the working papers for the sampling approach?',
      options: [
        { id: 'A', text: 'Population, sampling criteria, method used, evidence gathered, and rationale for the sample.' },
        { id: 'B', text: 'Only the final yes or no conclusion.' },
        { id: 'C', text: 'Only the name of the person who was interviewed.' }
      ],
      correctOptionId: 'A',
      explanation: 'The course material expects auditors to document enough about the sample and the evidence trail to justify the conclusion.',
      whyWrong: {
        B: 'That is not enough to support the conclusion.',
        C: 'Interviewee identity alone does not document the sampling basis.'
      }
    },
    {
      id: 'Q060',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Stage 1 audit',
      scenarioId: 'stage1-01',
      question: 'What is the main risk of accepting the auditee request in the scenario?',
      options: [
        { id: 'A', text: 'Stage 2 may proceed without a sound understanding of scope changes and readiness.' },
        { id: 'B', text: 'The auditors may finish too early.' },
        { id: 'C', text: 'The organization may become overprepared for certification.' }
      ],
      correctOptionId: 'A',
      explanation: 'Skipping the stage 1 readiness review undermines the purpose of stage 1 and can leave the stage 2 plan built on incomplete assumptions.',
      whyWrong: {
        B: 'Timing is not the core issue.',
        C: 'That is not a real audit risk.'
      }
    },
    {
      id: 'Q061',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Stage 1 audit',
      scenarioId: 'stage1-01',
      question: 'Which evidence set would best support readiness for stage 2 in the scenario?',
      options: [
        { id: 'A', text: 'Updated scope documentation, recent internal audit results, management review records, and implementation readiness evidence.' },
        { id: 'B', text: 'Only the signed contract for the acquisition.' },
        { id: 'C', text: 'Only the training attendance list for one team.' }
      ],
      correctOptionId: 'A',
      explanation: 'That package addresses the changed scope, control maturity, and management oversight expected before stage 2.',
      whyWrong: {
        B: 'The acquisition contract does not show AIMS readiness.',
        C: 'One training list is too narrow.'
      }
    },
    {
      id: 'Q062',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Stage 1 audit',
      scenarioId: 'stage1-01',
      question: 'How should the auditor treat the new outsourced activities during audit planning?',
      options: [
        { id: 'A', text: 'Consider their relevance to scope, site planning, competence needs, and stage 2 audit objectives.' },
        { id: 'B', text: 'Ignore them because outsourced work is outside certification.' },
        { id: 'C', text: 'Treat them only as a procurement issue with no audit impact.' }
      ],
      correctOptionId: 'A',
      explanation: 'Outsourced activities can materially affect scope, audit planning, and competence needs. They should be considered explicitly.',
      whyWrong: {
        B: 'That is too broad and often wrong.',
        C: 'The impact goes beyond procurement.'
      }
    },
    {
      id: 'Q063',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Technical expert',
      scenarioId: 'stg2-01',
      question: 'If the technical expert believes more evidence is needed, what should happen?',
      options: [
        { id: 'A', text: 'The technical expert should inform the team leader so the team can agree the next audit step and communication.' },
        { id: 'B', text: 'The technical expert should privately commit the team to a new evidence process.' },
        { id: 'C', text: 'The technical expert should stop sharing observations with the team.' }
      ],
      correctOptionId: 'A',
      explanation: 'The team leader controls audit communications and changes to the plan. Technical experts contribute through the team structure.',
      whyWrong: {
        B: 'That bypasses team control.',
        C: 'That would reduce audit effectiveness.'
      }
    },
    {
      id: 'Q064',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Audit progress communication',
      scenarioId: 'stg2-01',
      question: 'What is the main audit risk from an unmanaged schedule change in the scenario?',
      options: [
        { id: 'A', text: 'Loss of planned audit coverage, sampling depth, or ability to meet audit objectives.' },
        { id: 'B', text: 'Automatic certification failure regardless of evidence.' },
        { id: 'C', text: 'Improved audit quality because the plan becomes informal.' }
      ],
      correctOptionId: 'A',
      explanation: 'A major schedule change can reduce coverage and undermine whether the audit objectives are still achievable unless the team manages it deliberately.',
      whyWrong: {
        B: 'Schedule changes do not automatically decide the outcome.',
        C: 'Informality does not improve control.'
      }
    },
    {
      id: 'Q065',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: 'Communication during the audit',
      scenarioId: 'stg2-01',
      question: 'Which communication style is most appropriate during the audit?',
      options: [
        { id: 'A', text: 'Clear, formal, and controlled communication coordinated through the audit team leader.' },
        { id: 'B', text: 'Informal side agreements between individual auditors and auditee staff.' },
        { id: 'C', text: 'No progress communication until the closing meeting.' }
      ],
      correctOptionId: 'A',
      explanation: 'The training emphasizes clear communication and controlled interfaces with the auditee, especially when plans change or tensions arise.',
      whyWrong: {
        B: 'Side agreements undermine control and consistency.',
        C: 'Progress communication is often needed during the audit.'
      }
    },
    {
      id: 'Q066',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Major nonconformity',
      scenarioId: 'nc-01',
      question: 'Which evidence pattern in the scenario most strongly supports a major nonconformity?',
      options: [
        { id: 'A', text: 'Breakdown across several core AIMS processes, not just one isolated recordkeeping issue.' },
        { id: 'B', text: 'A single typo in one procedure.' },
        { id: 'C', text: 'A minor disagreement about wording in the policy.' }
      ],
      correctOptionId: 'A',
      explanation: 'The systemic spread across internal audit, management review, objectives, and corrective action points to management-system capability failure.',
      whyWrong: {
        B: 'That would not normally support a major nonconformity.',
        C: 'A wording dispute alone is too weak.'
      }
    },
    {
      id: 'Q067',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Major nonconformity',
      scenarioId: 'nc-01',
      question: 'What is the normal certification implication of a major nonconformity at stage 2?',
      options: [
        { id: 'A', text: 'Certification is typically postponed until correction and corrective action are addressed and verified.' },
        { id: 'B', text: 'Certification is granted immediately if top management gives verbal assurance.' },
        { id: 'C', text: 'The issue is downgraded automatically after the closing meeting.' }
      ],
      correctOptionId: 'A',
      explanation: 'The course material treats major nonconformities as issues that normally delay certification until satisfactory action is taken and verified.',
      whyWrong: {
        B: 'Verbal assurance does not close a major nonconformity.',
        C: 'Severity does not change automatically.'
      }
    },
    {
      id: 'Q068',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Audit findings',
      scenarioId: 'nc-01',
      question: 'What should the finding statement include for the scenario?',
      options: [
        { id: 'A', text: 'Impacted criteria, objective evidence, and a clear description of the systemic gap.' },
        { id: 'B', text: 'Only a conclusion that management needs to improve.' },
        { id: 'C', text: 'Only the auditor opinion that certification should be refused.' }
      ],
      correctOptionId: 'A',
      explanation: 'A robust finding statement ties the issue to criteria and evidence and describes the nonconformity clearly enough for follow-up.',
      whyWrong: {
        B: 'That is too vague.',
        C: 'Opinion alone is not a proper finding statement.'
      }
    },
    {
      id: 'Q069',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'evaluation',
      difficulty: 3,
      clauseRef: 'Audit program',
      scenarioId: 'prog-01',
      question: 'Which audit-program adjustment is most appropriate in the scenario?',
      options: [
        { id: 'A', text: 'Increase attention to the affected AI product line by adjusting frequency, duration, and competence allocation.' },
        { id: 'B', text: 'Keep the same program because consistency matters more than risk changes.' },
        { id: 'C', text: 'Reduce audit effort in the changed area until the next certification cycle.' }
      ],
      correctOptionId: 'A',
      explanation: 'A major nonconformity and significant change should drive the program toward more focused attention, not less.',
      whyWrong: {
        B: 'Static consistency is not the objective.',
        C: 'That moves in the wrong direction.'
      }
    },
    {
      id: 'Q070',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Audit program competence',
      scenarioId: 'prog-01',
      question: 'Which competence issue should the person managing the audit program consider?',
      options: [
        { id: 'A', text: 'Whether the audit team includes auditors or technical experts with competence appropriate to the changed scope and supplier setup.' },
        { id: 'B', text: 'Whether the auditors all prefer the same meeting style.' },
        { id: 'C', text: 'Whether the auditee likes the assigned auditors personally.' }
      ],
      correctOptionId: 'A',
      explanation: 'The training material explicitly connects audit-program management with ensuring appropriate competence for the program objectives.',
      whyWrong: {
        B: 'That is not a core competence criterion.',
        C: 'Personal preference is not the governing requirement.'
      }
    },
    {
      id: 'Q071',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: 'Audit program',
      scenarioId: 'prog-01',
      question: 'Which documented change would best demonstrate that the audit program is being managed effectively?',
      options: [
        { id: 'A', text: 'A revised audit program showing risk-based changes to objectives, timing, resources, and follow-up.' },
        { id: 'B', text: 'A note saying the old schedule remains in force because it is familiar.' },
        { id: 'C', text: 'An unsigned draft with no link to previous audit results.' }
      ],
      correctOptionId: 'A',
      explanation: 'An effective program should show explicit updates driven by risk, change, and past audit information.',
      whyWrong: {
        B: 'Familiarity is not a sufficient basis.',
        C: 'That is too weak to evidence active program management.'
      }
    },

    // ── Clause 6: Planning ──────────────────────────────────────────

    {
      id: 'Q072',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '6.1.1',
      question: 'What must the organization establish BEFORE performing an AI risk assessment?',
      options: [
        { id: 'A', text: 'AI risk criteria that distinguish acceptable from non-acceptable risks.' },
        { id: 'B', text: 'A complete list of all AI systems ever deployed.' },
        { id: 'C', text: 'An agreement with the certification body on risk tolerance.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 6.1.1 requires the organization to establish AI risk criteria before assessment. These criteria support distinguishing acceptable from non-acceptable risks, performing assessments, conducting treatment, and assessing impacts.',
      whyWrong: {
        B: 'A complete historical inventory is not a prerequisite for risk criteria.',
        C: 'Risk criteria are set by the organization, not negotiated with the certification body.'
      }
    },
    {
      id: 'Q073',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '6.1.2',
      question: 'Which characteristic is explicitly required of the AI risk assessment process?',
      options: [
        { id: 'A', text: 'It must be performed by an external consultant.' },
        { id: 'B', text: 'It must produce consistent, valid and comparable results.' },
        { id: 'C', text: 'It must use a quantitative scoring method.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.2(b) requires the risk assessment process to produce consistent, valid and comparable results — meaning it must be repeatable regardless of who performs it.',
      whyWrong: {
        A: 'The standard does not require external consultants.',
        C: 'No specific methodology (quantitative or qualitative) is mandated.'
      }
    },
    {
      id: 'Q074',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '6.1.3',
      question: 'What must the Statement of Applicability (SoA) contain?',
      options: [
        { id: 'A', text: 'Only the controls selected from Annex A, without exclusion rationale.' },
        { id: 'B', text: 'Necessary controls and justification for both inclusion and exclusion of each control.' },
        { id: 'C', text: 'A copy of all 37 Annex A controls marked as implemented.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.3(f) requires the SoA to contain necessary controls and justification for their inclusion or exclusion. The SoA is not a simple checklist — it requires reasoned decisions for every control.',
      whyWrong: {
        A: 'Exclusion rationale is explicitly required.',
        C: 'Not all controls need to be implemented — selection is risk-based.'
      }
    },
    {
      id: 'Q075',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '6.1.3',
      question: 'Who must approve the AI risk treatment plan and acceptance of residual risks?',
      options: [
        { id: 'A', text: 'The external auditor during the certification audit.' },
        { id: 'B', text: 'Designated management within the organization.' },
        { id: 'C', text: 'Any employee who participated in the risk assessment.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.3 requires approval from designated management for both the risk treatment plan and acceptance of residual AI risks. This is a governance checkpoint.',
      whyWrong: {
        A: 'The auditor verifies that approval occurred but does not approve the plan.',
        C: 'Approval authority must be designated management, not any participant.'
      }
    },
    {
      id: 'Q076',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 2,
      clauseRef: '6.1.4',
      question: 'How does the AI system impact assessment (6.1.4) differ from the AI risk assessment (6.1.2)?',
      options: [
        { id: 'A', text: 'The impact assessment focuses on consequences for individuals and societies; the risk assessment covers organizational risks more broadly.' },
        { id: 'B', text: 'They are the same process with different names.' },
        { id: 'C', text: 'The impact assessment replaces the risk assessment for high-risk systems.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 6.1.4 specifically addresses potential consequences for individuals, groups of individuals, or societies. The risk assessment (6.1.2) is broader. Impact assessment results feed into the risk assessment process.',
      whyWrong: {
        B: 'They are distinct processes with different scopes and outputs.',
        C: 'Impact assessment supplements, not replaces, the risk assessment.'
      }
    },
    {
      id: 'Q077',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '6.1.4',
      question: 'What must the AI system impact assessment take into account?',
      options: [
        { id: 'A', text: 'Only the intended use of the AI system.' },
        { id: 'B', text: 'Deployment context, intended use, foreseeable misuse, technical and societal context, and applicable jurisdictions.' },
        { id: 'C', text: 'Only the financial cost of deployment.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.4 requires the impact assessment to consider deployment, intended use, foreseeable misuse, specific technical and societal context, where the system is deployed, and applicable jurisdictions.',
      whyWrong: {
        A: 'Foreseeable misuse and deployment context are also required.',
        C: 'Financial cost is not the focus — human and societal impact is.'
      }
    },
    {
      id: 'Q078',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '6.2',
      question: 'How many characteristics must AI objectives satisfy according to Clause 6.2?',
      options: [
        { id: 'A', text: 'Three: measurable, communicated, documented.' },
        { id: 'B', text: 'Seven: consistent with policy, measurable, consider requirements, monitored, communicated, updated, documented.' },
        { id: 'C', text: 'Two: measurable and achievable.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.2 lists seven requirements (a-g) for AI objectives. Note that "measurable" includes the qualifier "if practicable".',
      whyWrong: {
        A: 'This covers only three of the seven requirements.',
        C: '"Achievable" is not one of the listed characteristics.'
      }
    },
    {
      id: 'Q079',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '6.1.3',
      question: 'An organization decides it needs a control not listed in Annex A. According to Clause 6.1.3, what should it do?',
      options: [
        { id: 'A', text: 'It cannot add controls beyond Annex A.' },
        { id: 'B', text: 'It should identify the additional control as necessary and include it in the SoA.' },
        { id: 'C', text: 'It must request approval from PECB to extend the control set.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.3(d) explicitly states the organization shall identify if additional controls beyond Annex A are necessary. Note 2 confirms Annex A controls are not exhaustive.',
      whyWrong: {
        A: 'The standard explicitly allows controls beyond Annex A.',
        C: 'PECB is a certification body, not a standard-setting authority for control approval.'
      }
    },
    {
      id: 'Q080',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 3,
      clauseRef: '6.1.1;6.1.2;6.1.3;6.1.4',
      scenarioId: 'plan-01',
      question: 'What is the most critical issue with the organization\'s risk criteria?',
      options: [
        { id: 'A', text: 'Risk criteria were defined after the risk assessment, violating the required sequence in 6.1.1.' },
        { id: 'B', text: 'Risk criteria should only be defined by external consultants.' },
        { id: 'C', text: 'Risk criteria are optional under ISO/IEC 42001.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 6.1.1 requires the organization to establish AI risk criteria that support performing risk assessments. Criteria must exist before assessment to provide the framework for evaluation.',
      whyWrong: {
        B: 'The standard does not require external consultants for risk criteria.',
        C: 'Risk criteria are mandatory per 6.1.1.'
      }
    },
    {
      id: 'Q081',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '6.1.3',
      scenarioId: 'plan-01',
      question: 'What is the SoA deficiency in this scenario?',
      options: [
        { id: 'A', text: 'The SoA should not reference Annex A at all.' },
        { id: 'B', text: 'Controls were excluded without documented justification, violating 6.1.3(f).' },
        { id: 'C', text: 'Five excluded controls is too few — at least ten must be excluded.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.3(f) requires the SoA to contain justification for inclusion or exclusion of controls. "They do not apply to our industry" without documented reasoning is insufficient.',
      whyWrong: {
        A: 'The SoA must reference Annex A controls per 6.1.3(b-c).',
        C: 'There is no minimum number of exclusions.'
      }
    },
    {
      id: 'Q082',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '6.1.4',
      scenarioId: 'plan-01',
      question: 'What is wrong with the AI system impact assessment in this scenario?',
      options: [
        { id: 'A', text: 'Impact assessment is optional for fintech companies.' },
        { id: 'B', text: 'It assessed only organizational risk but 6.1.4 requires assessing consequences for individuals and societies.' },
        { id: 'C', text: 'The impact assessment was too detailed.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.4 explicitly requires assessing potential consequences for individuals or groups of individuals, or both, and societies. A credit scoring system directly impacts individuals.',
      whyWrong: {
        A: 'Impact assessment is mandatory for all AI systems in scope.',
        C: 'The issue is insufficient scope, not excessive detail.'
      }
    },
    {
      id: 'Q083',
      topicId: 'clause-6',
      domain: 3,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '6.1.2',
      scenarioId: 'plan-01',
      question: 'Which step of the AI risk assessment process was likely compromised by defining criteria afterward?',
      options: [
        { id: 'A', text: 'Risk identification — risks cannot be identified without criteria.' },
        { id: 'B', text: 'Risk evaluation — comparing results with criteria and prioritizing for treatment requires pre-established criteria.' },
        { id: 'C', text: 'Risk analysis — analysing likelihood does not need criteria.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.2(e) requires evaluating risks by comparing results with risk criteria (6.1.1) and prioritizing for treatment. Without pre-established criteria, this comparison is not valid.',
      whyWrong: {
        A: 'Risk identification (6.1.2c) can proceed without criteria, though criteria inform scope.',
        C: 'Risk analysis assesses consequences and likelihood, which benefits from criteria context.'
      }
    },

    // ── Clause 7: Support ───────────────────────────────────────────

    {
      id: 'Q084',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '7.2',
      question: 'On what basis must persons working in the AIMS be deemed competent?',
      options: [
        { id: 'A', text: 'Education, training, or experience.' },
        { id: 'B', text: 'Job title and seniority.' },
        { id: 'C', text: 'Self-assessment questionnaire results only.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 7.2 requires competence based on appropriate education, training, or experience. Documented evidence of competence must be retained.',
      whyWrong: {
        B: 'Job title alone does not demonstrate competence.',
        C: 'Self-assessment alone is insufficient — objective evidence is required.'
      }
    },
    {
      id: 'Q085',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '7.3',
      question: 'Which three things must persons be aware of under Clause 7.3?',
      options: [
        { id: 'A', text: 'The AI policy, their contribution to AIMS effectiveness, and the implications of not conforming.' },
        { id: 'B', text: 'The organization chart, their salary grade, and the IT security policy.' },
        { id: 'C', text: 'The AI risk register, the SoA, and the management review minutes.' }
      ],
      correctOptionId: 'A',
      explanation: 'The awareness triad in 7.3: AI policy, personal contribution to AIMS effectiveness (including benefits of improved AI performance), and implications of not conforming with AIMS requirements.',
      whyWrong: {
        B: 'These are organizational details, not the awareness requirements.',
        C: 'These are AIMS documents but not the three required awareness elements.'
      }
    },
    {
      id: 'Q086',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '7.4',
      question: 'What framework does Clause 7.4 use for determining AIMS communications?',
      options: [
        { id: 'A', text: 'What, when, with whom, and how to communicate.' },
        { id: 'B', text: 'Who, why, and where to communicate.' },
        { id: 'C', text: 'A RACI matrix for every stakeholder.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 7.4 requires determining what to communicate, when, with whom, and how. This is sometimes called the "4W" communication framework.',
      whyWrong: {
        B: '"Why" and "where" are not the specified dimensions.',
        C: 'A RACI matrix may be useful but is not the required framework.'
      }
    },
    {
      id: 'Q087',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '7.5.1',
      question: 'What is the difference between 7.5.1(a) and 7.5.1(b) documented information?',
      options: [
        { id: 'A', text: '(a) is information required by the standard; (b) is information the organization determines is necessary for AIMS effectiveness.' },
        { id: 'B', text: '(a) is for external use; (b) is for internal use only.' },
        { id: 'C', text: '(a) covers policies; (b) covers procedures.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 7.5.1 distinguishes between documented information required by the standard itself (a) and additional documentation the organization deems necessary for effectiveness (b).',
      whyWrong: {
        B: 'Both types can be used internally or externally.',
        C: 'The distinction is about source of requirement, not document type.'
      }
    },
    {
      id: 'Q088',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '7.5.3',
      question: 'Which document control requirement is often overlooked in AIMS audits?',
      options: [
        { id: 'A', text: 'Preservation of legibility of documented information.' },
        { id: 'B', text: 'Using a specific document management software.' },
        { id: 'C', text: 'Printing all documents on letterhead paper.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 7.5.3 requires storage and preservation including preservation of legibility. This is commonly overlooked — older records may become unreadable due to format changes.',
      whyWrong: {
        B: 'No specific software is required.',
        C: 'Format requirements are flexible (paper, electronic, etc.).'
      }
    },
    {
      id: 'Q089',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '7.5.3',
      question: 'What activities must document control address according to 7.5.3?',
      options: [
        { id: 'A', text: 'Distribution, access, retrieval, use, storage, preservation, change control, retention and disposition.' },
        { id: 'B', text: 'Only storage and backup.' },
        { id: 'C', text: 'Only version control and approval workflows.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 7.5.3 lists a comprehensive set of document control activities covering the full document lifecycle.',
      whyWrong: {
        B: 'Storage is only one of many required control activities.',
        C: 'Version control is one element, but the full set is much broader.'
      }
    },

    // ── Clause 8: Operation ─────────────────────────────────────────

    {
      id: 'Q090',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '8.1',
      question: 'What is the relationship between Clause 6 (Planning) and Clause 8 (Operation)?',
      options: [
        { id: 'A', text: 'Clause 8 is the operational execution of plans created in Clause 6.' },
        { id: 'B', text: 'They are independent and unrelated clauses.' },
        { id: 'C', text: 'Clause 6 replaces Clause 8 for small organizations.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 8.1 requires the organization to implement actions determined in Clause 6, including risk treatment controls. Planning sets the direction; Operation executes it.',
      whyWrong: {
        B: 'They are tightly coupled — 8.1 references actions from Clause 6 directly.',
        C: 'Both clauses apply regardless of organization size.'
      }
    },
    {
      id: 'Q091',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '8.2',
      question: 'When must the organization perform AI risk assessments operationally?',
      options: [
        { id: 'A', text: 'Only once during initial AIMS implementation.' },
        { id: 'B', text: 'At planned intervals or when significant changes are proposed or occur.' },
        { id: 'C', text: 'Only when the certification body requests it.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 8.2 requires AI risk assessments at planned intervals OR when significant changes are proposed or occur. This creates a dual trigger: time-based and event-based.',
      whyWrong: {
        A: 'Risk assessment is continuous, not one-time.',
        C: 'The organization determines the schedule, not the certification body.'
      }
    },
    {
      id: 'Q092',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '8.3',
      question: 'What happens when an AI risk treatment option is found to be ineffective?',
      options: [
        { id: 'A', text: 'Accept the residual risk and close the treatment plan.' },
        { id: 'B', text: 'Review and revalidate following 6.1.3, then update the risk treatment plan.' },
        { id: 'C', text: 'Escalate to the certification body for guidance.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 8.3 creates a feedback loop: when treatment options are not effective, the risk treatment process per 6.1.3 shall be performed again and the plan updated.',
      whyWrong: {
        A: 'Accepting ineffective treatment is not appropriate — reassessment is required.',
        C: 'The organization manages its own risk treatment process.'
      }
    },
    {
      id: 'Q093',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '8.1',
      question: 'What must the organization control regarding externally provided processes?',
      options: [
        { id: 'A', text: 'Nothing — external providers are responsible for their own compliance.' },
        { id: 'B', text: 'Externally provided processes, products or services relevant to AIMS must be controlled by the organization.' },
        { id: 'C', text: 'Only the contract terms, not the actual process quality.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 8.1 explicitly requires that externally provided processes, products or services relevant to the AIMS are controlled. Outsourcing does not remove responsibility.',
      whyWrong: {
        A: 'The organization retains accountability for external processes.',
        C: 'Control extends beyond contractual terms to actual process outcomes.'
      }
    },
    {
      id: 'Q094',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '8.2;8.3;8.4',
      scenarioId: 'ops-01',
      question: 'What is the primary nonconformity in this scenario?',
      options: [
        { id: 'A', text: 'The model update itself is a nonconformity.' },
        { id: 'B', text: 'A significant change occurred but no AI risk assessment or impact assessment was triggered, violating 8.2 and 8.4.' },
        { id: 'C', text: 'Regression testing was insufficient.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clauses 8.2 and 8.4 require reassessment when significant changes are proposed or occur. A model architecture change from CNN to transformer is clearly significant.',
      whyWrong: {
        A: 'Updating models is normal — the issue is the missing reassessment.',
        C: 'Regression testing quality is not the primary AIMS concern here.'
      }
    },
    {
      id: 'Q095',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '8.1',
      scenarioId: 'ops-01',
      question: 'What documented information requirement was violated?',
      options: [
        { id: 'A', text: 'No documentation of the model change was added to AIMS records, violating 8.1 requirements for evidence of planned execution.' },
        { id: 'B', text: 'The regression test results were not documented.' },
        { id: 'C', text: 'The vendor contract was not updated.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 8.1 requires documented information to have confidence processes were carried out as planned. Additionally, 8.2 requires documented results of all AI risk assessments.',
      whyWrong: {
        B: 'While important, regression testing documentation is not the primary AIMS requirement violated.',
        C: 'Contract updates may be necessary but are not the core 8.1 requirement.'
      }
    },
    {
      id: 'Q096',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '8.3',
      scenarioId: 'ops-01',
      question: 'What should the operations team have done with the risk treatment plan?',
      options: [
        { id: 'A', text: 'Nothing — the original plan covers all future changes.' },
        { id: 'B', text: 'Reviewed whether the model architecture change introduced new risks requiring treatment per 6.1.3.' },
        { id: 'C', text: 'Delegated the entire risk decision to the vendor.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 8.3 states that when risk assessments identify new risks requiring treatment, the risk treatment process per 6.1.3 shall be performed.',
      whyWrong: {
        A: 'Risk treatment plans must be updated when conditions change.',
        C: 'The organization retains responsibility for risk treatment decisions.'
      }
    },
    {
      id: 'Q097',
      topicId: 'clause-8',
      domain: 4,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '8.4',
      scenarioId: 'ops-01',
      question: 'Why is the missing AI system impact assessment especially critical in this healthcare context?',
      options: [
        { id: 'A', text: 'Healthcare is exempt from impact assessments.' },
        { id: 'B', text: 'A diagnostic imaging model directly impacts patient health; 6.1.4 requires assessing consequences for individuals including for foreseeable misuse.' },
        { id: 'C', text: 'Impact assessments are only required for financial AI systems.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.4 and 8.4 require impact assessment for consequences to individuals. In healthcare, changed model accuracy directly affects patient outcomes, making this especially critical.',
      whyWrong: {
        A: 'No sector is exempt from impact assessment requirements.',
        C: 'Impact assessments apply to all AI systems in scope, regardless of sector.'
      }
    },

    // ── Clause 9: Performance Evaluation ────────────────────────────

    {
      id: 'Q098',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '9.1',
      question: 'What four things must the organization determine for monitoring and measurement?',
      options: [
        { id: 'A', text: 'What to monitor, the methods, when to measure, and when to analyse results.' },
        { id: 'B', text: 'Who monitors, budget, frequency, and tools.' },
        { id: 'C', text: 'KPIs, dashboards, reports, and escalation paths.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.1 specifies four determinations: what needs to be monitored/measured, the methods to ensure valid results, when measuring shall be performed, and when results shall be analysed and evaluated.',
      whyWrong: {
        B: 'Budget and tools are practical considerations but not the four specified elements.',
        C: 'These are implementation options, not the clause requirements.'
      }
    },
    {
      id: 'Q099',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '9.2',
      question: 'What dual check must internal audits perform on the AIMS?',
      options: [
        { id: 'A', text: 'Whether the AIMS conforms to requirements AND whether it is effectively implemented and maintained.' },
        { id: 'B', text: 'Whether the budget is sufficient AND whether staff are satisfied.' },
        { id: 'C', text: 'Whether the AI systems are profitable AND whether competitors are benchmarked.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.2.1 requires internal audits to check conformity (do processes follow the rules?) and effectiveness (does it actually work?). Both dimensions matter.',
      whyWrong: {
        B: 'Budget and satisfaction are not the specified audit objectives.',
        C: 'Profitability and competitive benchmarking are not audit scope.'
      }
    },
    {
      id: 'Q100',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '9.2.2',
      question: 'What must be considered when establishing the internal audit programme?',
      options: [
        { id: 'A', text: 'The importance of the processes concerned and the results of previous audits.' },
        { id: 'B', text: 'Only the certification body\'s recommendations.' },
        { id: 'C', text: 'Only the budget available for auditing activities.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.2.2 explicitly requires considering process importance and previous audit results when planning the audit programme. This ensures risk-based audit planning.',
      whyWrong: {
        B: 'The organization drives its own audit programme, not the certification body.',
        C: 'Budget is a practical factor but not a specified planning input.'
      }
    },
    {
      id: 'Q101',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'comprehension',
      difficulty: 2,
      clauseRef: '9.2.2',
      question: 'What requirement applies to auditor selection for internal AIMS audits?',
      options: [
        { id: 'A', text: 'Auditors must be external consultants.' },
        { id: 'B', text: 'Auditors must ensure objectivity and impartiality of the audit process.' },
        { id: 'C', text: 'Auditors must be members of top management.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 9.2.2(b) requires selecting auditors who ensure objectivity and impartiality. This means auditors should not audit their own work.',
      whyWrong: {
        A: 'Internal personnel can audit, provided independence is maintained.',
        C: 'Top management involvement is in management review, not internal audit conduct.'
      }
    },
    {
      id: 'Q102',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '9.3.2',
      question: 'Which inputs must the management review include?',
      options: [
        { id: 'A', text: 'Status of previous actions, changes in issues and interested party needs, AIMS performance trends, and improvement opportunities.' },
        { id: 'B', text: 'Only the annual financial report and headcount.' },
        { id: 'C', text: 'Only the internal audit report.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.3.2 lists five input categories (a-e). Performance trends include nonconformities, monitoring results, and audit results.',
      whyWrong: {
        B: 'Financial data is not a specified management review input.',
        C: 'Audit results are one sub-item of AIMS performance (9.3.2 d.3), not the only input.'
      }
    },
    {
      id: 'Q103',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'analysis',
      difficulty: 2,
      clauseRef: '9.3.1',
      question: 'What three dimensions must management review assess regarding the AIMS?',
      options: [
        { id: 'A', text: 'Cost, speed, and quality.' },
        { id: 'B', text: 'Suitability, adequacy, and effectiveness.' },
        { id: 'C', text: 'Compliance, certification, and accreditation.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 9.3.1 requires top management to review the AIMS for continuing suitability, adequacy, and effectiveness. These same three dimensions appear in Clause 10.1 for continual improvement.',
      whyWrong: {
        A: 'These are operational metrics, not the specified review dimensions.',
        C: 'Certification status is not one of the three specified dimensions.'
      }
    },
    {
      id: 'Q104',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '9.2;9.3',
      scenarioId: 'perf-01',
      question: 'What is the auditor independence issue in this scenario?',
      options: [
        { id: 'A', text: 'The AI project manager who designed the AIMS also conducts internal audits, violating objectivity and impartiality (9.2.2b).' },
        { id: 'B', text: 'Internal auditors should always be from an external firm.' },
        { id: 'C', text: 'The auditor is too experienced to be impartial.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.2.2(b) requires auditor selection that ensures objectivity and impartiality. Auditing your own design work is a clear conflict of interest.',
      whyWrong: {
        B: 'Internal staff can audit if independence from the audited area is maintained.',
        C: 'Experience does not inherently compromise impartiality — personal involvement does.'
      }
    },
    {
      id: 'Q105',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '9.3.2',
      scenarioId: 'perf-01',
      question: 'Which management review input was missing?',
      options: [
        { id: 'A', text: 'The review omitted nonconformity trends and monitoring results, violating 9.3.2(d).' },
        { id: 'B', text: 'The review was conducted too recently.' },
        { id: 'C', text: 'The review should only cover financial performance.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.3.2(d) requires AIMS performance information including trends in nonconformities, monitoring and measurement results, and audit results. The scenario explicitly states these were missing.',
      whyWrong: {
        B: 'The review was 14 months ago — frequency may itself be an issue, but the missing inputs are the primary finding.',
        C: 'Financial performance is not a specified management review input.'
      }
    },
    {
      id: 'Q106',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '9.2.2',
      scenarioId: 'perf-01',
      question: 'What is wrong with the audit programme planning?',
      options: [
        { id: 'A', text: 'It does not reference previous audit results when planning new audits, violating 9.2.2.' },
        { id: 'B', text: 'It references too many previous audits.' },
        { id: 'C', text: 'Audit programmes should not change year over year.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.2.2 requires considering the results of previous audits when establishing the audit programme. This ensures lessons learned drive future audit focus.',
      whyWrong: {
        B: 'There is no upper limit on referencing past audits.',
        C: 'Audit programmes should evolve based on changing risks and past results.'
      }
    },
    {
      id: 'Q107',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '9.3.3',
      scenarioId: 'perf-01',
      question: 'What outputs must a conforming management review produce?',
      options: [
        { id: 'A', text: 'Decisions on continual improvement opportunities and any need for AIMS changes.' },
        { id: 'B', text: 'Only a confirmation that the AIMS is still certified.' },
        { id: 'C', text: 'A detailed budget for the next financial year.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.3.3 requires management review results to include decisions on continual improvement opportunities and any need for changes to the AIMS.',
      whyWrong: {
        B: 'Certification status is not a management review output.',
        C: 'Budget is a practical outcome but not the specified output.'
      }
    },

    // ── Clause 10: Improvement ──────────────────────────────────────

    {
      id: 'Q108',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: '10.2',
      question: 'What are the five steps of the nonconformity management process in 10.2?',
      options: [
        { id: 'A', text: 'React, evaluate the need for root cause elimination, implement action, review effectiveness, make changes to AIMS if necessary.' },
        { id: 'B', text: 'Identify, document, escalate, close, archive.' },
        { id: 'C', text: 'Report, investigate, fine, retrain, certify.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 10.2 specifies five steps (a-e): react to the nonconformity, evaluate the need to eliminate causes, implement actions, review effectiveness of corrective actions, and make AIMS changes if necessary.',
      whyWrong: {
        B: 'This is a generic incident process, not the ISO 42001 sequence.',
        C: 'Fining and certifying are not part of the nonconformity process.'
      }
    },
    {
      id: 'Q109',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '10.2',
      question: 'Why does Clause 10.2(b.3) require checking if similar nonconformities exist or can potentially occur?',
      options: [
        { id: 'A', text: 'To ensure systemic issues are addressed, not just the individual case.' },
        { id: 'B', text: 'To create more paperwork for the quality team.' },
        { id: 'C', text: 'To delay closing the corrective action.' }
      ],
      correctOptionId: 'A',
      explanation: 'Step b.3 requires systemic thinking: determining if similar nonconformities exist or could potentially occur. This prevents fixing one instance while the same root cause affects other areas.',
      whyWrong: {
        B: 'The purpose is systemic improvement, not administrative burden.',
        C: 'The goal is thoroughness, not delay.'
      }
    },
    {
      id: 'Q110',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '10.2',
      question: 'What does "appropriate to the effects" mean for corrective actions?',
      options: [
        { id: 'A', text: 'Corrective actions must be proportional — not over-engineered for minor issues or insufficient for major ones.' },
        { id: 'B', text: 'Every corrective action must involve a full system redesign.' },
        { id: 'C', text: 'Corrective actions should be as cheap as possible.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 10.2 states corrective actions shall be appropriate to the effects of the nonconformities encountered. This is a proportionality principle.',
      whyWrong: {
        B: 'Full redesign would often be disproportionate to the finding.',
        C: 'Cost minimization is not the standard — appropriateness to the effect is.'
      }
    },
    {
      id: 'Q111',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'analysis',
      difficulty: 2,
      clauseRef: '10.2',
      question: 'Where is preventive action addressed in ISO/IEC 42001?',
      options: [
        { id: 'A', text: 'In a separate Clause 11 for preventive action.' },
        { id: 'B', text: 'Preventive action is embedded in Clause 6 (addressing risks and opportunities) — there is no separate preventive action clause.' },
        { id: 'C', text: 'Preventive action is not addressed at all in ISO/IEC 42001.' }
      ],
      correctOptionId: 'B',
      explanation: 'In the ISO harmonized management system structure (Annex SL), the concept of preventive action is embedded in Clause 6 through addressing risks and opportunities. There is no separate preventive action clause.',
      whyWrong: {
        A: 'ISO/IEC 42001 has only 10 clauses.',
        C: 'Preventive action is addressed — it is integrated into Clause 6.'
      }
    },
    {
      id: 'Q112',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '10.2',
      scenarioId: 'nc-02',
      question: 'Which step of the nonconformity process was skipped in the scenario?',
      options: [
        { id: 'A', text: 'React (a) — they did not respond to the incident.' },
        { id: 'B', text: 'Evaluate causes (b.2) — they did not investigate why the data ingestion process allowed unconsented data.' },
        { id: 'C', text: 'Implement action (c) — they did not retrain the model.' }
      ],
      correctOptionId: 'B',
      explanation: 'The scenario states they "did not investigate why the data ingestion process allowed unconsented data." This is step b.2: determining the causes of the nonconformity (root cause analysis).',
      whyWrong: {
        A: 'They did react — they removed the dataset and retrained the model.',
        C: 'They did implement action — retraining the model.'
      }
    },
    {
      id: 'Q113',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '10.2',
      scenarioId: 'nc-02',
      question: 'What systemic check was also missing?',
      options: [
        { id: 'A', text: 'No check was performed to see if similar issues existed in other AI systems, violating 10.2(b.3).' },
        { id: 'B', text: 'The incident was not reported to the media.' },
        { id: 'C', text: 'The AI system was not decommissioned.' }
      ],
      correctOptionId: 'A',
      explanation: 'Step b.3 requires determining if similar nonconformities exist or can potentially occur elsewhere. The scenario explicitly states no check was performed on other AI systems.',
      whyWrong: {
        B: 'Media reporting is not a 10.2 requirement.',
        C: 'Decommissioning may be disproportionate — corrective action should be appropriate to the effects.'
      }
    },
    {
      id: 'Q114',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: '10.2',
      scenarioId: 'nc-02',
      question: 'Why was closing the corrective action after retraining premature?',
      options: [
        { id: 'A', text: 'Step d requires reviewing the effectiveness of corrective actions — was the data ingestion process actually fixed?' },
        { id: 'B', text: 'Corrective actions should never be closed.' },
        { id: 'C', text: 'Retraining always takes longer than expected.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 10.2(d) requires reviewing the effectiveness of corrective action taken. Without fixing the root cause (data ingestion process), the same nonconformity can recur.',
      whyWrong: {
        B: 'Corrective actions should be closed — but only after effectiveness is verified.',
        C: 'Duration is not the issue — the missing effectiveness review is.'
      }
    },
    {
      id: 'Q115',
      topicId: 'clause-10',
      domain: 6,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: '10.2',
      scenarioId: 'nc-02',
      question: 'What documented information should the organization retain?',
      options: [
        { id: 'A', text: 'Only the date the incident was discovered.' },
        { id: 'B', text: 'The nature of the nonconformity, subsequent actions taken, and results of corrective action.' },
        { id: 'C', text: 'Only the corrective action closure date.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 10.2 requires documented information as evidence of the nature of nonconformities and any subsequent actions taken, plus the results of any corrective action.',
      whyWrong: {
        A: 'The date alone is insufficient documentation.',
        C: 'Closure date is one data point but does not satisfy the documentation requirement.'
      }
    },

    // ── Annex A: Controls ───────────────────────────────────────────

    {
      id: 'Q116',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: 'Annex A',
      question: 'How many controls does Annex A contain and across how many domains?',
      options: [
        { id: 'A', text: '93 controls across 14 domains.' },
        { id: 'B', text: '37 controls across 9 domains (A.2 through A.10).' },
        { id: 'C', text: '10 controls across 3 domains.' }
      ],
      correctOptionId: 'B',
      explanation: 'Annex A contains 37 controls across 9 domains: A.2 Policies, A.3 Internal Org, A.4 Resources, A.5 Impact Assessment, A.6 Life Cycle, A.7 Data, A.8 Information, A.9 Use, A.10 Third-party.',
      whyWrong: {
        A: '93 controls across 14 domains describes ISO 27001 Annex A, not ISO 42001.',
        C: 'The actual count is much larger.'
      }
    },
    {
      id: 'Q117',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: 'Annex A',
      question: 'Is Annex A normative or informative?',
      options: [
        { id: 'A', text: 'Informative — organizations can ignore it entirely.' },
        { id: 'B', text: 'Normative — organizations SHALL use it during risk treatment (6.1.3).' },
        { id: 'C', text: 'It depends on the organization\'s size.' }
      ],
      correctOptionId: 'B',
      explanation: 'Annex A is normative, meaning organizations must consider it during risk treatment. However, not all controls are required — selection is risk-based with justified exclusions.',
      whyWrong: {
        A: 'Annex A cannot be ignored — it must be referenced in the SoA.',
        C: 'Normative status applies regardless of organization size.'
      }
    },
    {
      id: 'Q118',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: 'A.5',
      question: 'What is the objective of A.5 controls?',
      options: [
        { id: 'A', text: 'To assess AI system impacts to individuals, groups, and societies throughout the system life cycle.' },
        { id: 'B', text: 'To manage the organization\'s IT infrastructure.' },
        { id: 'C', text: 'To train all employees in AI programming.' }
      ],
      correctOptionId: 'A',
      explanation: 'A.5 (Assessing impacts of AI systems) focuses on establishing processes to assess and document potential consequences for individuals, groups, and societies throughout the AI system life cycle.',
      whyWrong: {
        B: 'IT infrastructure management is not the focus of A.5.',
        C: 'Training is covered under A.4 (Resources) and Clause 7.2 (Competence).'
      }
    },
    {
      id: 'Q119',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: 'A.7',
      question: 'Which data governance aspects does A.7 cover?',
      options: [
        { id: 'A', text: 'Data for development, acquisition, quality, provenance, and preparation.' },
        { id: 'B', text: 'Only data backup and disaster recovery.' },
        { id: 'C', text: 'Only personal data protection under GDPR.' }
      ],
      correctOptionId: 'A',
      explanation: 'A.7 has five controls covering the full AI data lifecycle: development/enhancement data (A.7.2), acquisition (A.7.3), quality (A.7.4), provenance (A.7.5), and preparation (A.7.6).',
      whyWrong: {
        B: 'Backup and DR are IT concerns, not the scope of A.7.',
        C: 'GDPR compliance is relevant but A.7 is broader than personal data alone.'
      }
    },
    {
      id: 'Q120',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: 'A.6.2',
      question: 'What is the minimum requirement for AI system event logs under A.6.2.8?',
      options: [
        { id: 'A', text: 'Event logging should be enabled at minimum when the AI system is in use.' },
        { id: 'B', text: 'Event logs are only needed during development.' },
        { id: 'C', text: 'Event logging is optional for all AI systems.' }
      ],
      correctOptionId: 'A',
      explanation: 'A.6.2.8 requires determining at which phases event log keeping should be enabled, with a minimum of when the AI system is in use.',
      whyWrong: {
        B: 'Logging during use is the minimum — development logging may also be appropriate.',
        C: 'Event logging is a control requirement, not optional.'
      }
    },
    {
      id: 'Q121',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'comprehension',
      difficulty: 1,
      clauseRef: 'Annex A',
      question: 'Why does Annex A numbering start at .2 (e.g., A.2.2, not A.2.1)?',
      options: [
        { id: 'A', text: 'Because .1 is always reserved for the control objective description.' },
        { id: 'B', text: 'It is a printing error in the standard.' },
        { id: 'C', text: 'The first control was removed in a later revision.' }
      ],
      correctOptionId: 'A',
      explanation: 'In Annex A, the .1 entry under each domain is the objective statement, not a control. Controls begin at .2. For example, A.2.1 would be the objective for Policies, and A.2.2 is the first actual control.',
      whyWrong: {
        B: 'This is intentional structure, not an error.',
        C: 'No control was removed — .1 is reserved by design.'
      }
    },
    {
      id: 'Q122',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'A.10',
      scenarioId: 'ctrl-01',
      question: 'What is the primary SoA error regarding third-party controls?',
      options: [
        { id: 'A', text: 'A.10 controls were excluded claiming in-house development, but the organization relies on external model providers, data brokers, and cloud providers.' },
        { id: 'B', text: 'A.10 controls should always be excluded.' },
        { id: 'C', text: 'Third-party controls only apply to hardware suppliers.' }
      ],
      correctOptionId: 'A',
      explanation: 'The justification for excluding A.10 is factually incorrect. Using a pre-trained external model, purchased data, and managed cloud infrastructure all involve third parties. The SoA exclusion is unjustified.',
      whyWrong: {
        B: 'A.10 applies whenever third parties are involved in any AI system lifecycle stage.',
        C: 'Third-party controls cover suppliers, partners, and customers — not only hardware.'
      }
    },
    {
      id: 'Q123',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'A.7.5',
      scenarioId: 'ctrl-01',
      question: 'What is the gap in the data provenance control implementation?',
      options: [
        { id: 'A', text: 'Data provenance documentation only covers internally generated data but ignores externally purchased training data from the data broker.' },
        { id: 'B', text: 'Data provenance is not required under Annex A.' },
        { id: 'C', text: 'Provenance only applies to personal data.' }
      ],
      correctOptionId: 'A',
      explanation: 'A.7.5 requires documenting data provenance over data and AI system life cycles. Purchased training data has provenance that must be recorded — source, selection criteria, and quality characteristics.',
      whyWrong: {
        B: 'A.7.5 explicitly requires a data provenance process.',
        C: 'Provenance applies to all data used in AI systems, not only personal data.'
      }
    },
    {
      id: 'Q124',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'application',
      difficulty: 2,
      clauseRef: 'A.10.3',
      scenarioId: 'ctrl-01',
      question: 'What does A.10.3 require for the external language model provider?',
      options: [
        { id: 'A', text: 'A process to ensure the supplier\'s services align with the organization\'s responsible AI approach.' },
        { id: 'B', text: 'The supplier must also be ISO 42001 certified.' },
        { id: 'C', text: 'The supplier must provide source code for their model.' }
      ],
      correctOptionId: 'A',
      explanation: 'A.10.3 requires establishing a process to ensure supplier usage of services, products or materials aligns with the organization\'s responsible AI approach. Certification is not required.',
      whyWrong: {
        B: 'Supplier ISO 42001 certification is not required — alignment with the organization\'s approach is.',
        C: 'Source code access is not an Annex A requirement.'
      }
    },
    {
      id: 'Q125',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'analysis',
      difficulty: 3,
      clauseRef: 'Annex A',
      scenarioId: 'ctrl-01',
      question: 'How does selecting 28 of 37 controls compare to best practice for this type of organization?',
      options: [
        { id: 'A', text: 'The number itself is not the issue — the quality of justification for each inclusion and exclusion is what matters.' },
        { id: 'B', text: 'Organizations must always implement all 37 controls.' },
        { id: 'C', text: '28 controls is always too many — most organizations need only 10.' }
      ],
      correctOptionId: 'A',
      explanation: 'Control selection is risk-based. The number selected matters less than the justification. In this scenario, the problem is that exclusions (especially A.10) lack valid justification.',
      whyWrong: {
        B: 'Not all controls need to be implemented — the standard allows risk-based selection.',
        C: 'There is no "right number" — it depends on risk assessment results and organizational context.'
      }
    },
    // === PECB-STYLE HARD QUESTIONS (Q126–Q145) ===
    // --- MediCore Health scenario (4 questions) ---
    {
      id: 'Q126',
      topicId: 'clause-6',
      domain: 2,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '6.1.2',
      scenarioId: 'medicore-01',
      question: 'MediCore conducted an AI impact assessment before deployment but has not updated it despite 47 radiologist overrides. Which clause requirement is most directly violated?',
      options: [
        { id: 'A', text: 'Clause 6.1.2 — the AI risk assessment shall be updated when significant changes occur or when monitoring reveals new information about AI system behaviour.' },
        { id: 'B', text: 'Clause 9.1 — the organization shall monitor and measure the AIMS at planned intervals.' },
        { id: 'C', text: 'Clause 6.1.4 — the AI impact assessment shall be reviewed at planned intervals.' },
        { id: 'D', text: 'Clause 8.1 — the organization shall plan, implement, and control processes to meet requirements.' }
      ],
      correctOptionId: 'C',
      explanation: 'While 6.1.2 (risk assessment updates) and 9.1 (monitoring) are also relevant, the most direct violation is Clause 6.1.4 which specifically requires AI impact assessments to be reviewed at planned intervals and when significant changes occur. The 47 overrides represent new information about system behaviour in production that should trigger an impact assessment review.',
      whyWrong: {
        A: '6.1.2 addresses risk assessment broadly, but the scenario specifically describes a failure to revisit the AI impact assessment — 6.1.4 is more precise.',
        B: '9.1 is about monitoring the AIMS as a whole, not specifically about reviewing impact assessments when new information emerges.',
        D: '8.1 covers operational planning and control — too broad to be the "most directly violated" clause here.'
      }
    },
    {
      id: 'Q127',
      topicId: 'clause-8',
      domain: 2,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '8.4',
      scenarioId: 'medicore-01',
      question: 'The vendor agreement lacks data quality requirements, retraining triggers, and incident notification. Which Annex A control area is MOST relevant to this finding?',
      options: [
        { id: 'A', text: 'A.10 (Third-party and customer relationships) — because the vendor relationship lacks controls for AI-specific obligations.' },
        { id: 'B', text: 'A.7 (Data for AI systems) — because data quality requirements are missing from the agreement.' },
        { id: 'C', text: 'A.6 (AI system lifecycle) — because retraining triggers relate to the model lifecycle.' },
        { id: 'D', text: 'A.8 (Information for interested parties) — because incident notification is a transparency obligation.' }
      ],
      correctOptionId: 'A',
      explanation: 'A.10 specifically addresses third-party and customer relationships, requiring the organization to define and communicate requirements to external providers of AI system components. The missing elements (data quality, retraining, incidents) are all obligations that should be in the third-party agreement. While A.7 and A.6 are tangentially relevant, A.10 is the control that governs what must be in the vendor agreement.',
      whyWrong: {
        B: 'A.7 covers data management broadly, but the issue here is specifically about contractual obligations with the vendor — an A.10 concern.',
        C: 'A.6 governs lifecycle management internally; the gap is in the vendor agreement governing the external relationship.',
        D: 'A.8 covers transparency to interested parties, not vendor contractual obligations for incident notification.'
      }
    },
    {
      id: 'Q128',
      topicId: 'clause-5',
      domain: 5,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '5.1',
      scenarioId: 'medicore-01',
      question: 'Top management delegated all AI risk decisions to the IT department without escalation criteria. An auditor should classify this as:',
      options: [
        { id: 'A', text: 'A minor nonconformity — delegation is acceptable if competent staff are assigned, and escalation criteria can be added later.' },
        { id: 'B', text: 'A major nonconformity — Clause 5.1 requires top management to demonstrate leadership by ensuring accountability structures are established, not to abdicate risk decisions entirely.' },
        { id: 'C', text: 'An observation — the standard does not prescribe how risk decisions should be escalated.' },
        { id: 'D', text: 'Conforming — delegation of authority is an accepted management practice.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 5.1 requires top management to demonstrate leadership and commitment to the AIMS, including ensuring roles, responsibilities, and authorities are assigned AND communicated. Delegating all AI risk decisions to IT without escalation criteria means top management has effectively removed itself from AI governance decisions, which is a systemic failure of leadership commitment — a major nonconformity.',
      whyWrong: {
        A: 'The absence of any escalation mechanism is not a minor documentation gap — it represents a fundamental failure of the governance structure required by Clause 5.',
        C: 'While the standard does not prescribe specific escalation formats, the complete absence of any mechanism for top management involvement in AI risk decisions violates the leadership commitment requirements.',
        D: 'Delegation of tasks is acceptable, but delegation of all risk decisions without oversight structures contradicts the intent of Clause 5.1.'
      }
    },
    {
      id: 'Q129',
      topicId: 'clause-6',
      domain: 5,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '6.1.2',
      scenarioId: 'medicore-01',
      question: 'The risk register lists "model bias" with treatment "monitor via dashboards" but no thresholds, responsibilities, or review frequency. What is the BEST audit finding?',
      options: [
        { id: 'A', text: 'The risk has been identified and treated — dashboards provide adequate monitoring.' },
        { id: 'B', text: 'The risk treatment is incomplete — Clause 6.1.2 requires risk treatment plans to specify actions, responsibilities, timeframes, and evaluation of effectiveness.' },
        { id: 'C', text: 'The risk register should not list bias as a risk — it is an ethical concern, not a management system risk.' },
        { id: 'D', text: 'This is only an observation because dashboards are a valid monitoring tool.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.2 requires that risk treatment plans include what will be done, resources required, who is responsible, when it will be completed, and how results will be evaluated. "Monitor via dashboards" without defined thresholds, assigned responsibilities, or review frequency fails to meet these requirements — it is a risk treatment plan in name only.',
      whyWrong: {
        A: 'Identifying a risk and labelling a dashboard as treatment does not fulfil the requirement for a complete risk treatment plan with defined actions and evaluation criteria.',
        C: 'Bias in AI systems is explicitly an AIMS risk — the standard and Annex B reference fairness and bias as key concerns for AI management.',
        D: 'The tool (dashboard) is not the issue — the absence of thresholds, ownership, and review cycles makes the treatment plan non-conforming, not merely an observation.'
      }
    },
    // --- FinServ Capital scenario (4 questions) ---
    {
      id: 'Q130',
      topicId: 'clause-4',
      domain: 4,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '4.3',
      scenarioId: 'finserv-01',
      question: 'FinServ treats three sub-models as a single AI system. Which audit concern should the lead auditor raise FIRST?',
      options: [
        { id: 'A', text: 'The scope is invalid — each sub-model must be a separate AI system under ISO 42001.' },
        { id: 'B', text: 'The risk assessment may be inadequate — different sub-models with different risk profiles require individual risk evaluation, and treating them as one system may mask the highest-risk component.' },
        { id: 'C', text: 'This is acceptable — the organization defines the boundaries of its AI systems.' },
        { id: 'D', text: 'The auditor should request the vendor contracts for each sub-model before raising any concern.' }
      ],
      correctOptionId: 'B',
      explanation: 'ISO 42001 allows the organization to define its AI systems, but the risk assessment must adequately address the risks of each component. Treating a fraud detection model (likely high-risk) the same as an income verification model could result in underestimating risks. The auditor should verify that the risk assessment is granular enough, not challenge the system boundary definition itself.',
      whyWrong: {
        A: 'The standard does not mandate one-to-one mapping between sub-models and AI systems — the organization defines the boundaries. The concern is adequacy of risk assessment, not scope validity.',
        C: 'While the organization does define boundaries, this does not exempt the auditor from verifying that the risk assessment adequately addresses all components within those boundaries.',
        D: 'Vendor contracts are relevant but not the first concern — the auditor should first evaluate whether the risk assessment methodology is fit for purpose.'
      }
    },
    {
      id: 'Q131',
      topicId: 'annex-a',
      domain: 5,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: 'Annex A',
      scenarioId: 'finserv-01',
      question: 'FinServ excluded A.7 (Data for AI Systems) from the Statement of Applicability claiming "data is managed under ISO 27001." Is this exclusion justified?',
      options: [
        { id: 'A', text: 'Yes — if data management is covered by another certified management system, controls can be excluded from the AIMS SoA.' },
        { id: 'B', text: 'No — ISO 27001 addresses data security but does not cover AI-specific data requirements such as data quality, representativeness, bias assessment, and provenance that A.7 addresses.' },
        { id: 'C', text: 'Partially — the exclusion is valid for data security aspects but the organization should add a note about AI-specific data controls.' },
        { id: 'D', text: 'This cannot be determined without reviewing the ISO 27001 scope document.' }
      ],
      correctOptionId: 'B',
      explanation: 'A.7 controls address AI-specific data concerns that go far beyond information security: data quality metrics, representativeness of training data, bias assessment in datasets, data provenance, and fitness for purpose. ISO 27001 covers confidentiality, integrity, and availability of information but does not address these AI-specific requirements. The exclusion lacks valid justification.',
      whyWrong: {
        A: 'Having another management system does not automatically justify excluding AIMS controls — the controls must actually be covered, and ISO 27001 does not address AI-specific data requirements.',
        C: 'A "note" is not a valid approach — either the controls are applicable (and must be implemented) or they are not applicable (and the justification must be valid). There is no partial exclusion mechanism.',
        D: 'While reviewing the ISO 27001 scope might provide additional context, the fundamental issue is that ISO 27001 by design does not cover AI-specific data requirements regardless of its scope.'
      }
    },
    {
      id: 'Q132',
      topicId: 'clause-9',
      domain: 5,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '9.2',
      scenarioId: 'finserv-01',
      question: 'The internal audit was conducted by the data science team lead who also designed the credit model. What audit principle is violated?',
      options: [
        { id: 'A', text: 'Independence — Clause 9.2 requires that auditors are selected to ensure objectivity and impartiality of the audit process.' },
        { id: 'B', text: 'Competence — the data science lead may lack audit qualifications.' },
        { id: 'C', text: 'Evidence-based approach — the auditor may be biased in evidence collection.' },
        { id: 'D', text: 'No principle is violated — internal auditors can audit their own work if they are competent.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 9.2 explicitly requires that auditor selection ensures objectivity and impartiality. Auditing your own design work is a direct conflict of interest. While competence (B) and evidence bias (C) may also be concerns, they are consequences of the primary violation: lack of auditor independence.',
      whyWrong: {
        B: 'Competence may actually be high (the person understands the system), but competence cannot substitute for independence — both are required.',
        C: 'Evidence bias is a consequence of the independence violation, not the primary principle being violated.',
        D: 'This contradicts ISO 19011 and Clause 9.2 — internal auditors shall not audit their own work.'
      }
    },
    {
      id: 'Q133',
      topicId: 'clause-6',
      domain: 2,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '6.1.2',
      scenarioId: 'finserv-01',
      question: 'The EU AI Act classifies credit scoring as high-risk, but FinServ\'s risk assessment uses only a 3x3 matrix without considering regulatory classification. What is the MOST significant audit finding?',
      options: [
        { id: 'A', text: 'The risk assessment methodology is too simple — a 5x5 matrix should be used for high-risk AI systems.' },
        { id: 'B', text: 'The risk assessment fails to consider applicable legal and regulatory requirements as risk inputs, violating Clause 6.1.1 which requires the organization to consider issues from 4.1 and requirements from 4.2 when determining risks.' },
        { id: 'C', text: 'This is acceptable — ISO 42001 does not mandate a specific risk assessment methodology.' },
        { id: 'D', text: 'The organization should apply the EU AI Act risk classification instead of ISO 42001\'s risk framework.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.1 requires that when planning risk assessment, the organization shall consider issues from Clause 4.1 (context, including legal environment) and requirements from Clause 4.2 (interested parties, including regulators). Ignoring the EU AI Act high-risk classification means the risk assessment does not account for a critical external requirement. The matrix size (A) is irrelevant — the issue is what inputs feed into the assessment.',
      whyWrong: {
        A: 'ISO 42001 does not prescribe matrix dimensions — a 3x3 matrix could be adequate if the right inputs are considered. The issue is missing regulatory context, not matrix granularity.',
        C: 'While the standard does not mandate a methodology, it does require that the methodology considers the organization\'s context and applicable requirements — which includes regulatory classification.',
        D: 'The EU AI Act classification should inform the ISO 42001 risk assessment, not replace it — the two frameworks serve different purposes and should be integrated.'
      }
    },
    // --- EduBot Academy scenario (4 questions) ---
    {
      id: 'Q134',
      topicId: 'clause-5',
      domain: 4,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '5.2',
      scenarioId: 'edubot-01',
      question: 'EduBot\'s AI policy references "responsible AI principles" without defining them or linking them to measurable objectives. What should the Stage 1 auditor conclude?',
      options: [
        { id: 'A', text: 'The policy meets Clause 5.2 requirements because it demonstrates commitment to responsible AI.' },
        { id: 'B', text: 'The policy does not meet Clause 5.2 requirements — it must include a commitment to satisfy applicable requirements AND provide a framework for setting AI objectives that are measurable and aligned to the organization\'s context.' },
        { id: 'C', text: 'This is a Stage 2 finding — Stage 1 only reviews whether documentation exists, not its quality.' },
        { id: 'D', text: 'The policy is adequate if top management verbally explains what "responsible AI" means for EduBot.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 5.2 requires the AI policy to be appropriate to the organization\'s purpose, provide a framework for setting objectives, and include a commitment to satisfy applicable requirements. A generic reference to "responsible AI principles" without defining what they mean for EduBot or how they translate to measurable objectives fails this requirement. Stage 1 explicitly reviews adequacy of documented information.',
      whyWrong: {
        A: 'Mentioning "responsible AI" is not the same as providing a framework for setting objectives or committing to specific applicable requirements.',
        C: 'Stage 1 specifically assesses whether documented information is adequate for the AIMS — policy quality is absolutely within Stage 1 scope.',
        D: 'The policy must be documented and communicated — verbal clarification cannot substitute for a policy that meets Clause 5.2 requirements.'
      }
    },
    {
      id: 'Q135',
      topicId: 'clause-7',
      domain: 2,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '7.2',
      scenarioId: 'edubot-01',
      question: 'The AI team completed a generic "AI ethics" course but has no ISO 42001 or educational domain risk training. Which requirement is NOT met?',
      options: [
        { id: 'A', text: 'Clause 7.2 — the organization shall determine necessary competence, ensure persons are competent on the basis of appropriate education, training, or experience, and take actions to acquire needed competence.' },
        { id: 'B', text: 'Clause 7.3 — persons shall be aware of the AI policy and their contribution to the AIMS.' },
        { id: 'C', text: 'Clause 7.1 — the organization shall determine and provide resources needed for the AIMS.' },
        { id: 'D', text: 'Annex A.4 — the organization shall assess the impact of AI systems on individuals.' }
      ],
      correctOptionId: 'A',
      explanation: 'Clause 7.2 requires the organization to determine the necessary competence for persons doing work that affects AIMS performance, ensure they are competent, and take actions to acquire competence where gaps exist. A generic ethics course does not address ISO 42001 requirements or domain-specific risks (children\'s data, adaptive learning risks). The competence gap has been identified but not addressed.',
      whyWrong: {
        B: '7.3 (awareness) is about knowing the policy exists and understanding one\'s role — the issue here is deeper: the team lacks the skills to do the work competently.',
        C: '7.1 (resources) is about providing sufficient resources — the issue is not resource availability but competence of the people assigned.',
        D: 'A.4 addresses AI impact assessment on individuals — while relevant to EduBot, it is not about staff competence.'
      }
    },
    {
      id: 'Q136',
      topicId: 'audit-preparation',
      domain: 4,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '6.1.4',
      scenarioId: 'edubot-01',
      question: 'EduBot planned to conduct the AI system impact assessment AFTER the Stage 2 audit. What should the lead auditor recommend at Stage 1?',
      options: [
        { id: 'A', text: 'Proceed to Stage 2 as planned — the impact assessment can be verified during a surveillance audit.' },
        { id: 'B', text: 'The Stage 2 audit cannot proceed until the AI system impact assessment is completed — it is a normative requirement of Clause 6.1.4 and a prerequisite for demonstrating that the AIMS is implemented and effective.' },
        { id: 'C', text: 'Accept the plan if EduBot provides a timeline for completing the assessment within 30 days of Stage 2.' },
        { id: 'D', text: 'This is acceptable — Clause 6.1.4 only requires planning the impact assessment, not completing it before certification.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.4 requires the organization to conduct an AI system impact assessment. This is a "shall" requirement — not optional. At Stage 2, the auditor must verify that the AIMS has been implemented and is effective. Without the impact assessment, the organization cannot demonstrate that it has identified and addressed impacts of its AI system, which is fundamental to the AIMS. The lead auditor should flag this at Stage 1 as a gap that must be closed before Stage 2.',
      whyWrong: {
        A: 'Deferring a normative "shall" requirement to a surveillance audit is not acceptable — Stage 2 must verify full AIMS implementation.',
        C: 'A post-certification timeline does not satisfy the requirement that the impact assessment informs the AIMS design and risk treatment — it cannot be retroactive.',
        D: 'Clause 6.1.4 says "shall conduct" — this is an implementation requirement, not merely a planning requirement.'
      }
    },
    {
      id: 'Q137',
      topicId: 'clause-8',
      domain: 2,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '8.1',
      scenarioId: 'edubot-01',
      question: 'EduBot has change management for code (Git) but NOT for training data updates, model retraining, or threshold adjustments. Which is the BEST characterization of this gap?',
      options: [
        { id: 'A', text: 'Acceptable — code changes are the primary risk vector, and data/model changes are secondary.' },
        { id: 'B', text: 'A nonconformity against Clause 8.1 — operational planning and control shall address all processes needed to meet AIMS requirements, including AI-specific processes like data management and model lifecycle changes.' },
        { id: 'C', text: 'An observation — the organization should consider extending change management but it is not required.' },
        { id: 'D', text: 'A nonconformity against Clause 7.5 — documented information for model changes is missing.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 8.1 requires the organization to plan, implement, and control processes needed to meet requirements. For an AI system, changes to training data, model weights, and decision thresholds can have equal or greater impact than code changes. Limiting change management to code only leaves critical AI-specific processes uncontrolled — this is a nonconformity, not an observation.',
      whyWrong: {
        A: 'For AI systems, data and model changes often have MORE impact than code changes — a retraining on biased data or a threshold adjustment can completely change system behaviour.',
        C: 'This is not optional — Clause 8.1 requires controlling all processes that affect AIMS requirements, and Annex A.6 specifically addresses AI system lifecycle management.',
        D: 'While documented information (7.5) may also be lacking, the primary gap is the absence of operational controls (8.1) for AI-specific change processes, not just documentation.'
      }
    },
    // --- Standalone hard questions (Q138–Q145) ---
    {
      id: 'Q138',
      topicId: 'clause-9',
      domain: 2,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '9.3',
      question: 'Which of the following is NOT a required input to the management review under Clause 9.3?',
      options: [
        { id: 'A', text: 'The status of actions from previous management reviews.' },
        { id: 'B', text: 'Changes in external and internal issues relevant to the AIMS.' },
        { id: 'C', text: 'Benchmark comparisons of AI system performance against competitor organizations.' },
        { id: 'D', text: 'Results of monitoring, measurement, and audit findings.' }
      ],
      correctOptionId: 'C',
      explanation: 'Clause 9.3 requires management review inputs including: status of previous actions, changes in issues and requirements, nonconformities and corrective actions, monitoring/measurement results, audit results, and opportunities for improvement. Competitor benchmarking is not a required input — it may be useful but is not a "shall" requirement.',
      whyWrong: {
        A: 'Status of previous review actions is explicitly required by Clause 9.3.',
        B: 'Changes in external and internal issues are explicitly required — this links back to Clause 4.1.',
        D: 'Monitoring, measurement, and audit results are core required inputs to management review.'
      }
    },
    {
      id: 'Q139',
      topicId: 'audit-conduct',
      domain: 5,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '9.2',
      question: 'During a Stage 2 audit, the lead auditor discovers that the organization restructured its AI team two weeks before the audit. Three key roles (AI risk manager, data steward, model validator) were reassigned. What should the lead auditor do?',
      options: [
        { id: 'A', text: 'Postpone the audit — the AIMS has not been operating long enough with the new structure.' },
        { id: 'B', text: 'Continue the audit but verify that the reassigned roles have documented competence, that responsibilities are clearly defined, and that the AIMS processes continued to operate during the transition.' },
        { id: 'C', text: 'Raise a major nonconformity — organizational changes before a certification audit indicate instability.' },
        { id: 'D', text: 'Ignore the restructuring — it is an internal management decision outside the audit scope.' }
      ],
      correctOptionId: 'B',
      explanation: 'Organizational changes are normal and do not automatically invalidate the AIMS. The auditor should verify that the management system continued to function: competence requirements are met by new role holders (Cl.7.2), responsibilities are defined and communicated (Cl.5.3), and processes did not break during transition. This is professional judgement, not an automatic postponement or nonconformity.',
      whyWrong: {
        A: 'Postponement is excessive — the AIMS may be functioning perfectly well with new personnel if competence and responsibility transfer was managed.',
        C: 'Organizational change is not inherently a nonconformity — the question is whether the AIMS requirements continued to be met through the change.',
        D: 'Restructuring directly affects AIMS roles and responsibilities — it is absolutely within audit scope.'
      }
    },
    {
      id: 'Q140',
      topicId: 'clause-10',
      domain: 2,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '10.1',
      question: 'An organization identified a nonconformity where an AI system produced discriminatory outputs for a protected group. The corrective action was to retrain the model with balanced data. Six months later, the same type of discrimination appeared in a different demographic segment. What does this indicate about the original corrective action?',
      options: [
        { id: 'A', text: 'The corrective action was adequate — the new issue is a separate nonconformity requiring its own investigation.' },
        { id: 'B', text: 'The corrective action addressed the symptom (biased training data for one group) but not the root cause (the process for ensuring data representativeness across all protected groups was not established).' },
        { id: 'C', text: 'This proves that AI bias cannot be fully eliminated, so the corrective action was the best available option.' },
        { id: 'D', text: 'The organization should have implemented all Annex A controls to prevent this recurrence.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 10.1 requires corrective action to eliminate the cause of nonconformities to prevent recurrence. Retraining with balanced data for one group fixed the symptom but did not address the systemic gap: the absence of a process to verify data representativeness across all protected groups. A proper root cause analysis would have identified that the data quality process itself was deficient.',
      whyWrong: {
        A: 'The recurrence pattern indicates the original root cause analysis was insufficient — Clause 10.1(c) requires reviewing the effectiveness of corrective actions.',
        C: 'While AI bias is challenging, the standard requires systematic processes to address it — accepting it as inevitable does not meet the continual improvement requirement.',
        D: 'Implementing all Annex A controls is not required — the solution is a focused process improvement for data representativeness verification, not a blanket control implementation.'
      }
    },
    {
      id: 'Q141',
      topicId: 'audit-closing',
      domain: 6,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '9.2',
      question: 'At the closing meeting, the auditee disagrees with a major nonconformity finding, arguing that the auditor misunderstood the process. The auditor has documented evidence (interview notes, screenshots, document review). What is the correct procedure?',
      options: [
        { id: 'A', text: 'Withdraw the finding to maintain a positive relationship with the auditee.' },
        { id: 'B', text: 'Acknowledge the disagreement, ensure it is recorded, explain the evidence basis for the finding, and inform the auditee of the dispute resolution process.' },
        { id: 'C', text: 'Escalate immediately to the certification body for a binding decision.' },
        { id: 'D', text: 'Downgrade to a minor nonconformity as a compromise.' }
      ],
      correctOptionId: 'B',
      explanation: 'Per ISO 19011, if disagreements on audit findings cannot be resolved, they should be recorded. The lead auditor should present the evidence, explain the rationale, and inform the auditee that unresolved disagreements can be escalated through the dispute resolution process. Findings should not be withdrawn or downgraded without valid technical justification.',
      whyWrong: {
        A: 'Withdrawing an evidence-based finding undermines audit integrity — findings should only be changed if new evidence warrants it.',
        C: 'The closing meeting is the right place to discuss disagreements first — immediate escalation bypasses the normal resolution process.',
        D: 'Downgrading severity without technical justification is a compromise of auditor independence and professional judgement.'
      }
    },
    {
      id: 'Q142',
      topicId: 'annex-a',
      domain: 2,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: 'Annex A',
      question: 'An organization uses a pre-trained large language model (LLM) from a cloud provider, fine-tuned on proprietary customer support data. Which combination of Annex A controls is MOST critical for this deployment?',
      options: [
        { id: 'A', text: 'A.7 (Data for AI Systems) and A.10 (Third-party relationships) — because data quality and the cloud provider relationship are the primary risk vectors.' },
        { id: 'B', text: 'A.5 (AI System Impact Assessment) and A.9 (Documentation) — because impact assessment and documentation are always the most important controls.' },
        { id: 'C', text: 'A.2 (AI Policy) and A.3 (Internal Organization) — because governance must be established first.' },
        { id: 'D', text: 'A.6 (Lifecycle) and A.8 (Transparency) — because model lifecycle and user transparency are the primary concerns.' }
      ],
      correctOptionId: 'A',
      explanation: 'For a fine-tuned LLM from a cloud provider, the two primary risk vectors are: (1) A.7 — the proprietary customer data used for fine-tuning must meet quality, representativeness, and privacy requirements; and (2) A.10 — the cloud provider relationship must address model versioning, data processing agreements, availability, and incident notification. While other controls apply, these two are MOST critical for this specific deployment pattern.',
      whyWrong: {
        B: 'While A.5 and A.9 are important, they are foundational controls for any AI system — the question asks what is most critical for THIS specific deployment pattern.',
        C: 'A.2 and A.3 are governance prerequisites, not deployment-specific critical controls for an LLM fine-tuning scenario.',
        D: 'A.6 and A.8 are relevant but secondary — the fine-tuning data quality and cloud vendor dependency are the highest-risk elements.'
      }
    },
    {
      id: 'Q143',
      topicId: 'clause-4',
      domain: 2,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '4.2',
      question: 'An organization operating an AI-based hiring tool listed "job applicants" as interested parties but did NOT include works councils, anti-discrimination authorities, or the AI system vendor. Which assessment is correct?',
      options: [
        { id: 'A', text: 'The list is adequate — job applicants are the primary interested party for a hiring tool.' },
        { id: 'B', text: 'The list is incomplete — Clause 4.2 requires identifying ALL interested parties relevant to the AIMS and their requirements, which for an AI hiring tool would include worker representatives, regulatory bodies with jurisdiction over automated decision-making, and the AI system provider.' },
        { id: 'C', text: 'Only parties who have a contractual relationship with the organization need to be listed.' },
        { id: 'D', text: 'The AI system vendor is not an interested party — they are a supplier.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 4.2 requires identifying interested parties relevant to the AIMS and understanding their needs and expectations. For an AI hiring tool: works councils have legal consultation rights regarding automated decision-making (especially under EU law), anti-discrimination authorities can investigate AI bias complaints, and the AI vendor\'s requirements and obligations directly affect the AIMS. All are relevant interested parties.',
      whyWrong: {
        A: 'While applicants are important, they are not the only relevant interested parties — regulatory and worker representation bodies have direct jurisdiction.',
        C: 'Interested parties are not limited to contractual relationships — regulators, affected communities, and worker representatives are relevant even without contracts.',
        D: 'Suppliers/vendors can be interested parties when their actions directly affect the AIMS — the vendor\'s model updates, data handling, and support obligations are relevant to the AIMS.'
      }
    },
    {
      id: 'Q144',
      topicId: 'audit-program',
      domain: 7,
      cognitiveLevel: 'apply',
      difficulty: 3,
      clauseRef: '9.2',
      question: 'A certification body is planning a surveillance audit for an organization that switched from a rule-based fraud detection system to a machine learning model since the last audit. How should this change affect the audit program?',
      options: [
        { id: 'A', text: 'No change needed — the AIMS scope covers fraud detection regardless of the technology used.' },
        { id: 'B', text: 'The audit program should increase audit time and add technical expertise, because the shift to ML introduces new risk dimensions (training data quality, model drift, explainability) that require verification of updated risk assessments, impact assessments, and Annex A control implementations.' },
        { id: 'C', text: 'A complete re-certification audit should be triggered — the change in technology invalidates the original certification.' },
        { id: 'D', text: 'The surveillance audit should only verify that the organization notified the certification body of the change.' }
      ],
      correctOptionId: 'B',
      explanation: 'ISO 17021 and audit program management principles require that audit programs adapt to changes in the certified management system. Switching from rule-based to ML fundamentally changes the risk profile: new risks around training data, model drift, explainability, and bias emerge. The audit program should allocate more time, potentially add a technical expert in ML, and focus on whether the organization updated its risk assessment, impact assessment, and Annex A controls for the new technology.',
      whyWrong: {
        A: 'While the scope label may not change, the underlying risk profile has changed dramatically — the audit program must reflect this.',
        C: 'A technology change within the existing scope does not automatically trigger re-certification — it requires enhanced surveillance, not a restart.',
        D: 'Notification alone is insufficient — the certification body must verify that the AIMS has been updated to address the new technology\'s risk profile.'
      }
    },
    {
      id: 'Q145',
      topicId: 'clause-6',
      domain: 2,
      cognitiveLevel: 'evaluate',
      difficulty: 3,
      clauseRef: '6.1.1;6.1.2',
      question: 'An organization completed its AI risk assessment using only the perspective of the AI development team. Business stakeholders, legal counsel, end users, and affected communities were not consulted. The risk register contains only technical risks (model accuracy, latency, availability). What is the PRIMARY gap?',
      options: [
        { id: 'A', text: 'The risk assessment is technically sound but would benefit from additional perspectives — this is an observation for improvement.' },
        { id: 'B', text: 'The risk assessment violates Clause 6.1.1 which requires considering issues from Clause 4.1 (including societal, legal, ethical context) and requirements from Clause 4.2 (interested parties) — a single-perspective technical assessment systematically excludes entire risk categories that ISO 42001 requires.' },
        { id: 'C', text: 'This is acceptable if the organization documents why only technical risks are relevant to their context.' },
        { id: 'D', text: 'The gap is in Clause 7.2 (competence) — the development team lacks the skills to identify non-technical risks.' }
      ],
      correctOptionId: 'B',
      explanation: 'Clause 6.1.1 explicitly requires the risk assessment to consider issues identified in Clause 4.1 (context — including legal, societal, ethical, and technological factors) and requirements from Clause 4.2 (interested parties). A development-team-only perspective systematically excludes societal impact risks, legal compliance risks, ethical risks, and stakeholder concerns — all of which are within ISO 42001\'s scope. This is a nonconformity, not merely an area for improvement.',
      whyWrong: {
        A: 'This is not an "area for improvement" — the systematic exclusion of non-technical risk categories required by the standard is a nonconformity.',
        C: 'ISO 42001 inherently requires consideration of societal, ethical, and legal risks for AI systems — an organization cannot document these away as irrelevant.',
        D: 'While competence may be a contributing factor, the primary gap is in the risk assessment process design (6.1.1), not in individual competence (7.2).'
      }
    }
  ],

  /* ═══════════════════════════════════════════════════════════════════════
     Build Mode Exercises — "Learn by Building Artifacts"
     Module 1: AI System Classification (Cl.3, Cl.4.3)
     Module 3: AI Risk Assessment (Cl.6.1.2, Cl.6.1.3)
     ═══════════════════════════════════════════════════════════════════════ */

  buildExercises: [

    /* ─── Module 1: AI System Classification ─────────────────────────── */

    {
      id: 'build-classify-01',
      module: 1,
      moduleTitle: 'AI System Classification',
      icon: '\uD83D\uDD0D',
      title: 'Polish Bank — Software Portfolio Classification',
      clauseRef: '3; 4.3',
      narrative: 'You are the newly appointed AI Governance Officer at a mid-size Polish bank (500 employees, KNF-regulated). The CEO has asked you to inventory all software systems and classify which ones are "AI systems" under the EU AI Act definition (Art. 3(1)) and should fall within the AIMS scope per ISO 42001 Cl. 4.3. The bank uses 8 systems described below. For each, decide: AI system, Non-AI software, or Borderline (needs expert review).',
      exerciseType: 'classification',
      items: [
        {
          id: 'sys-1',
          name: 'Monthly Excel Dashboard',
          description: 'Summarizes loan portfolio metrics (total outstanding, delinquency rates, average LTV) using pivot tables and basic charts. No predictive features. Updated manually by the risk team.',
          correctAnswer: 'not-ai',
          explanation: 'Descriptive analytics and basic data processing. The Commission\u2019s AI definition guidance explicitly excludes standard spreadsheets without AI-enabled functions and descriptive analytics/dashboarding.'
        },
        {
          id: 'sys-2',
          name: 'ML Credit Scoring Engine',
          description: 'Gradient-boosted model trained on 5 years of loan performance data. Ingests applicant features (income, employment, credit history) and outputs a risk score (0\u2013999) that determines loan approval thresholds. Retrained quarterly.',
          correctAnswer: 'ai',
          explanation: 'Classic AI system: machine-learning model that infers risk scores from input data, operates with autonomy in scoring, generates predictions that directly influence credit decisions. Falls squarely within Art. 3(1) and Annex III (credit scoring).'
        },
        {
          id: 'sys-3',
          name: 'RPA Invoice Processor',
          description: 'UiPath bot that downloads invoices from email, reads fixed fields (invoice number, amount, date) from a standard template using OCR with template matching, and enters data into the ERP system. No ML components.',
          correctAnswer: 'not-ai',
          explanation: 'Pure rule-based automation executing fixed human-authored instructions. Template-based OCR without inference does not meet the AI definition. However, if ML-based document understanding were added, reclassification would be needed.'
        },
        {
          id: 'sys-4',
          name: 'Anti-Money Laundering (AML) Transaction Monitor',
          description: 'Analyses transaction patterns using a combination of rule-based thresholds and an anomaly detection neural network. Flags suspicious transactions for human review. The neural network component was trained on historical SAR (Suspicious Activity Report) data.',
          correctAnswer: 'ai',
          explanation: 'The neural network anomaly detection component infers patterns from data and generates flags (recommendations) that influence compliance decisions. Even though rules co-exist, the ML component materially shapes outputs. The whole business use case should be governed as AI.'
        },
        {
          id: 'sys-5',
          name: 'Customer Chatbot (FAQ)',
          description: 'LLM-powered chatbot deployed on the bank\u2019s website. Answers questions about products, branch hours, and account types. Uses retrieval-augmented generation (RAG) over the bank\u2019s knowledge base. Cannot access customer accounts or execute transactions.',
          correctAnswer: 'ai',
          explanation: 'LLM-based system that infers responses, generates content (natural language answers), and operates with autonomy. Clearly an AI system under Art. 3(1). Though it cannot access accounts, it still generates content that influences customer decisions.'
        },
        {
          id: 'sys-6',
          name: 'Loan Amortization Calculator',
          description: 'Web tool where customers input loan amount, interest rate, and term. Outputs a deterministic amortization schedule using standard financial formulas (PMT, IPMT). No learning, no inference.',
          correctAnswer: 'not-ai',
          explanation: 'Deterministic calculation using mathematical formulas. No inference, no adaptiveness, no autonomy beyond computation. Classical software, not AI.'
        },
        {
          id: 'sys-7',
          name: 'Document Understanding for KYC',
          description: 'ML-powered system that extracts customer identity data from varied document formats (ID cards, passports, utility bills). Uses computer vision and NLP to identify and validate fields even on previously unseen document layouts. Feeds data into the onboarding workflow.',
          correctAnswer: 'ai',
          explanation: 'ML models that infer field values from varied, unseen document layouts. Generates structured data (predictions/classifications) that materially shapes the KYC onboarding process. Clear AI system.'
        },
        {
          id: 'sys-8',
          name: 'Static Credit Scorecard (Legacy)',
          description: 'Points-based scorecard developed 12 years ago by an external consultancy. Uses fixed weights for 8 variables (age, income bracket, employment type, etc.). No retraining, no adaptation. Manual override possible at branch level.',
          correctAnswer: 'borderline',
          explanation: 'Borderline case. Static, narrow scorecards with fixed human-authored weights can fall outside the AI definition (no inference, no adaptiveness). However, if the original weights were derived from statistical learning, some regulators may treat it as AI. Expert review recommended. Document the rationale either way.'
        }
      ]
    },

    {
      id: 'build-classify-02',
      module: 1,
      moduleTitle: 'AI System Classification',
      icon: '\uD83D\uDD0D',
      title: 'Healthcare Provider \u2014 Clinical & Administrative Systems',
      clauseRef: '3; 4.3; 4.4',
      narrative: 'You are conducting an AIMS scope assessment for a Polish hospital group (3 locations, 1200 staff). The CIO has listed 6 systems that might be AI. Your task: classify each and decide what falls within AIMS scope. Remember: if a wider workflow contains an AI component that materially shapes outputs, classify the business use case as AI.',
      exerciseType: 'classification',
      items: [
        {
          id: 'med-1',
          name: 'Radiology AI Screening Tool',
          description: 'Third-party AI (CE-marked, MDR Class IIa medical device) that analyzes chest X-rays and flags potential pneumothorax, nodules, and fractures for radiologist review. Deployed 6 months ago. Vendor handles model updates.',
          correctAnswer: 'ai',
          explanation: 'Clear AI system: deep learning inference on medical images, generates predictions (flags) influencing clinical decisions. Also high-risk under EU AI Act Annex III (safety component of medical device). Both provider (vendor) and deployer (hospital) have obligations.'
        },
        {
          id: 'med-2',
          name: 'Electronic Health Record (EHR) System',
          description: 'Standard EHR for patient records, prescriptions, lab results. Includes a drug interaction checker that uses a deterministic rules database (IF drug A AND drug B THEN alert). No ML components.',
          correctAnswer: 'not-ai',
          explanation: 'Rule-based system executing fixed, human-authored pharmacological rules. No inference, no learning. The drug interaction checker is classical software, not AI.'
        },
        {
          id: 'med-3',
          name: 'Patient Triage Prioritization',
          description: 'Emergency department system that uses an ML model to predict patient acuity from intake data (vital signs, symptoms, medical history). Outputs a priority score (1\u20135) that determines waiting order. Nurses can override.',
          correctAnswer: 'ai',
          explanation: 'ML model inferring acuity predictions from patient data. Generates scores that directly influence care prioritization. Human override exists but the system operates with autonomy in initial scoring. High-risk AI under Annex III (medical device/safety component).'
        },
        {
          id: 'med-4',
          name: 'Staff Scheduling Optimizer',
          description: 'Constraint-satisfaction algorithm that assigns nurses to shifts based on availability, qualifications, labor law limits (max hours), and ward demand forecasts. Uses historical admission patterns (statistical regression) to predict demand.',
          correctAnswer: 'borderline',
          explanation: 'Borderline. The constraint-satisfaction scheduling is classical optimization. However, the demand forecasting component uses statistical regression that infers future patterns. If the regression materially shapes the scheduling output, the system may fall within scope. Document the assessment and the materiality threshold.'
        },
        {
          id: 'med-5',
          name: 'Medical Transcription Service',
          description: 'Cloud-based speech-to-text service that transcribes doctor dictations into structured clinical notes. Uses a large language model fine-tuned on medical vocabulary. Auto-fills ICD-10 codes based on transcribed content.',
          correctAnswer: 'ai',
          explanation: 'LLM-based inference generating text content and classification codes (ICD-10). Operates autonomously in transcription and coding. The auto-coded ICD-10 entries influence billing and clinical records \u2014 material impact on healthcare workflows.'
        },
        {
          id: 'med-6',
          name: 'HVAC Building Management System',
          description: 'Controls heating, ventilation, and air conditioning across all 3 hospital buildings. Uses temperature sensors and a PID controller with seasonal setpoint schedules. No ML, no predictive maintenance.',
          correctAnswer: 'not-ai',
          explanation: 'Classical control system (PID controller) with fixed setpoints. No inference, no learning, no AI components. Out of AIMS scope.'
        }
      ]
    },

    /* ─── Module 3: AI Risk Assessment ───────────────────────────────── */

    {
      id: 'build-risk-01',
      module: 3,
      moduleTitle: 'AI Risk Assessment',
      icon: '\u26A0\uFE0F',
      title: 'Credit Scoring AI \u2014 Risk Register Construction',
      clauseRef: '6.1.2; 6.1.3',
      narrative: 'You are building a risk register for a Polish bank\u2019s ML-based credit scoring system (the one from Exercise 1, sys-2). The system processes 50,000 applications/month and its scores determine loan approval thresholds. Per ISO 42001 Cl. 6.1.2, you must identify risks, analyze likelihood and impact, and determine risk levels. For each risk below, assess: Likelihood (Low/Medium/High), Impact (Low/Medium/High), and Treatment (Accept/Mitigate/Transfer/Avoid).',
      exerciseType: 'risk-assessment',
      likelihoodScale: ['low', 'medium', 'high'],
      impactScale: ['low', 'medium', 'high'],
      treatmentOptions: ['accept', 'mitigate', 'transfer', 'avoid'],
      items: [
        {
          id: 'risk-1',
          name: 'Algorithmic Bias (Protected Groups)',
          description: 'Model may produce systematically different approval rates for protected groups (gender, age, ethnicity) even without using these features directly, due to proxy variables in training data.',
          correctLikelihood: 'high',
          correctImpact: 'high',
          correctTreatment: 'mitigate',
          explanation: 'High likelihood because proxy bias is well-documented in credit scoring literature. High impact due to: (a) regulatory sanctions from KNF and UODO, (b) EU AI Act Art. 10 data governance requirements, (c) reputational damage, (d) harm to affected individuals. Must mitigate through bias testing, fairness metrics, and regular audits.'
        },
        {
          id: 'risk-2',
          name: 'Model Drift / Performance Degradation',
          description: 'Economic conditions change (e.g., post-COVID recovery, interest rate shifts) causing the model\u2019s predictions to diverge from actual default patterns over time.',
          correctLikelihood: 'high',
          correctImpact: 'medium',
          correctTreatment: 'mitigate',
          explanation: 'High likelihood \u2014 economic cycles guarantee distribution shift. Medium impact because quarterly retraining limits exposure, but in the interim, misscored applications accumulate. Mitigate through: drift monitoring dashboards, statistical tests (PSI, KS), automatic retraining triggers, and fallback to conservative thresholds when drift exceeds limits.'
        },
        {
          id: 'risk-3',
          name: 'Lack of Explainability',
          description: 'Gradient-boosted model produces scores without human-interpretable explanations. Applicants denied credit cannot understand why, violating their right to explanation.',
          correctLikelihood: 'medium',
          correctImpact: 'high',
          correctTreatment: 'mitigate',
          explanation: 'Medium likelihood \u2014 SHAP/LIME tools exist but may not be implemented. High impact: GDPR Art. 22 requires meaningful information about logic involved in automated decisions; EU AI Act Art. 13 requires transparency; UODO enforcement precedent exists. Mitigate through: SHAP value integration, plain-language explanation generation, human review channel for appeals.'
        },
        {
          id: 'risk-4',
          name: 'Training Data Quality Issues',
          description: 'Historical loan data contains missing values, inconsistent coding, and potential label errors (e.g., loans defaulted due to bank\u2019s processing errors recorded as borrower defaults).',
          correctLikelihood: 'medium',
          correctImpact: 'high',
          correctTreatment: 'mitigate',
          explanation: 'Medium likelihood \u2014 data quality issues are common but discoverable with proper validation. High impact because garbage-in-garbage-out directly affects scoring accuracy and fairness. EU AI Act Art. 10 explicitly requires training data to be relevant, representative, and as free of errors as possible. Mitigate through: data quality framework (Annex A.7.4), data lineage documentation (A.7.5), validation pipelines, and human review of edge cases.'
        },
        {
          id: 'risk-5',
          name: 'Adversarial/Gaming Attacks',
          description: 'Sophisticated applicants or fraud rings manipulate input features (e.g., temporary income inflation, synthetic identities) to obtain favorable scores.',
          correctLikelihood: 'medium',
          correctImpact: 'medium',
          correctTreatment: 'mitigate',
          explanation: 'Medium likelihood in a regulated banking environment with identity verification. Medium impact \u2014 individual fraud cases are costly but containable. Mitigate through: input validation, anomaly detection on application patterns, rate limiting, and fraud investigation processes.'
        },
        {
          id: 'risk-6',
          name: 'Vendor Lock-in / Third-Party Dependency',
          description: 'The scoring model was built by an external ML consultancy. Source code and training pipeline are contractually shared, but the bank lacks internal ML expertise to maintain, retrain, or audit the model independently.',
          correctLikelihood: 'medium',
          correctImpact: 'medium',
          correctTreatment: 'mitigate',
          explanation: 'Medium likelihood \u2014 vendor relationships can change. Medium impact \u2014 business continuity risk if vendor exits. ISO 42001 Annex A.10 requires third-party management. Mitigate through: knowledge transfer plan, internal capability building, contractual escrow, and documented handover procedures.'
        },
        {
          id: 'risk-7',
          name: 'Privacy / GDPR Compliance Breach',
          description: 'Model training and inference process personal data (income, employment, family status). Risk of processing data beyond stated purpose, inadequate legal basis, or insufficient data minimization.',
          correctLikelihood: 'low',
          correctImpact: 'high',
          correctTreatment: 'mitigate',
          explanation: 'Low likelihood if DPIA was conducted and privacy framework exists. High impact: UODO fines (up to 4% turnover), KNF regulatory action, class action risk. Mitigate through: DPIA alignment with AI risk assessment, data minimization review, purpose limitation enforcement, consent/legitimate interest documentation.'
        },
        {
          id: 'risk-8',
          name: 'System Availability / Operational Failure',
          description: 'Scoring engine downtime during peak application periods (month-end, promotional campaigns) causing application processing delays and potential revenue loss.',
          correctLikelihood: 'low',
          correctImpact: 'medium',
          correctTreatment: 'mitigate',
          explanation: 'Low likelihood with proper infrastructure (redundancy, monitoring). Medium impact \u2014 temporary delays, but manual fallback scoring is possible. Mitigate through: SLA with infrastructure team, failover architecture, manual scoring fallback procedure, and incident response plan (Annex A.8.4).'
        }
      ]
    },

    {
      id: 'build-risk-02',
      module: 3,
      moduleTitle: 'AI Risk Assessment',
      icon: '\u26A0\uFE0F',
      title: 'Hospital Radiology AI \u2014 Impact Assessment',
      clauseRef: '6.1.4; 8.4',
      narrative: 'You are conducting an AI system impact assessment (ISO 42001 Cl. 6.1.4) for the hospital\u2019s radiology screening AI (from Exercise 2, med-1). This assessment must cover consequences for individuals, groups, and society \u2014 broader than a GDPR DPIA. For each impact dimension, rate the severity (Low/Medium/High) and whether existing controls are adequate (Yes/Partial/No).',
      exerciseType: 'impact-assessment',
      severityScale: ['low', 'medium', 'high'],
      controlAdequacy: ['yes', 'partial', 'no'],
      items: [
        {
          id: 'impact-1',
          name: 'Patient Safety (False Negatives)',
          description: 'AI fails to flag a genuine pathology (e.g., early-stage lung nodule), leading the radiologist to potentially miss it in a high-volume workflow.',
          correctSeverity: 'high',
          correctAdequacy: 'partial',
          explanation: 'High severity: missed pathology can lead to delayed treatment and adverse patient outcomes. Controls are partial: radiologist review exists (human oversight per A.9), but in high-volume settings, over-reliance on AI \u201cclear\u201d flags is documented. Need: mandatory double-read protocol for AI-negative cases in high-risk categories, performance monitoring with sensitivity thresholds.'
        },
        {
          id: 'impact-2',
          name: 'Patient Safety (False Positives)',
          description: 'AI flags benign findings as suspicious, leading to unnecessary follow-up procedures (CT scans, biopsies) with associated patient anxiety and healthcare costs.',
          correctSeverity: 'medium',
          correctAdequacy: 'partial',
          explanation: 'Medium severity: unnecessary procedures cause anxiety and cost but are typically caught by radiologist review. Partial adequacy: radiologist can dismiss false positives, but workload increases may lead to alert fatigue. Need: specificity monitoring, false positive rate tracking, regular calibration reviews.'
        },
        {
          id: 'impact-3',
          name: 'Equity / Demographic Bias',
          description: 'AI was trained primarily on data from Western European populations. Performance may differ for patients of different ethnic backgrounds, body types, or age groups not well-represented in training data.',
          correctSeverity: 'high',
          correctAdequacy: 'no',
          explanation: 'High severity: systematic underperformance for specific demographic groups creates healthcare inequality. No adequate controls: the hospital has not requested demographic performance breakdowns from the vendor, and the vendor\u2019s CE marking does not guarantee equal performance across all subpopulations. Need: request vendor fairness audit, track performance by patient demographics, escalation protocol for detected disparities.'
        },
        {
          id: 'impact-4',
          name: 'Radiologist Skill Degradation',
          description: 'Long-term reliance on AI screening may reduce radiologists\u2019 independent diagnostic skills, creating systemic vulnerability if the AI system becomes unavailable.',
          correctSeverity: 'medium',
          correctAdequacy: 'no',
          explanation: 'Medium severity: deskilling is a gradual, long-term risk. No controls in place: no mandatory independent reading sessions, no competence maintenance program. Need: periodic AI-free reading exercises, competence assessment, documented human oversight maintenance plan (aligns with Annex A.9 and EU AI Act Art. 14 human oversight requirements).'
        },
        {
          id: 'impact-5',
          name: 'Data Privacy (Patient Imaging Data)',
          description: 'Chest X-ray images processed by the AI contain patient identifiers or can be re-identified. Data may be transmitted to vendor for model improvement.',
          correctSeverity: 'medium',
          correctAdequacy: 'partial',
          explanation: 'Medium severity: imaging data is sensitive health data under GDPR Art. 9. Partial adequacy: DPIA was conducted pre-deployment, pseudonymization exists, but vendor data processing agreement does not clearly address model retraining on hospital data. Need: update DPA to cover retraining, implement de-identification pipeline, audit vendor data handling practices.'
        },
        {
          id: 'impact-6',
          name: 'Transparency to Patients',
          description: 'Patients are not informed that AI was used in their radiological screening. No mechanism exists for patients to request human-only reading.',
          correctSeverity: 'medium',
          correctAdequacy: 'no',
          explanation: 'Medium severity: transparency requirements under EU AI Act Art. 13 (deployers must inform natural persons), GDPR Art. 13/14 (information about automated processing). No controls: patient consent forms and information leaflets do not mention AI. Need: update patient information materials, create opt-out or human-review-request mechanism, staff training on AI transparency obligations.'
        }
      ]
    }
  ]
};
