export const principles = [
  { title: 'Understand the System Before Modeling the Data.', text: 'Begin with the physical system, its network, its operating environment, and the decision the analysis needs to support.', quote: 'Data is a representation of reality, not a substitute for understanding it.' },
  { title: 'Safety and Reliability First.', text: 'Evaluate predictions in the context of operating requirements and the consequences of error. Prioritize reliability and responsible decisions when trade-offs arise.', quote: 'Predictive accuracy is necessary, but it is not sufficient.' },
  { title: 'Assume Failure Is Possible. Prepare for It.', text: 'Test boundary conditions, assess extreme scenarios, quantify uncertainty, and define safeguards and fallback procedures.', quote: 'A trustworthy model is not one that never fails, but one whose limitations are understood and managed.' },
  { title: 'Lifecycle Thinking and Stewardship.', text: 'Document results, monitor performance, plan for maintenance, and transfer the knowledge necessary to reproduce and update the analysis.', quote: 'Responsibility does not end at deployment.' },
] as const

export const lifecycle = [
  { short: 'System understanding', title: 'System Understanding and Problem Definition', text: 'Define the decision, physical system, network structure, operating constraints, and consequences of prediction errors.' },
  { short: 'Data assessment', title: 'Data Assessment and Validation', text: 'Review provenance, completeness, measurement errors, spatial and temporal consistency, and possible leakage.' },
  { short: 'Model development', title: 'Engineering-Informed Model Development', text: 'Set a baseline and choose features and model complexity appropriate to the physical system and operating requirements.' },
  { short: 'Stress testing', title: 'Verification, Validation, and Stress Testing', text: 'Test on held-out periods and extreme conditions. Assess uncertainty, physical plausibility, interpretability, and failure modes.' },
  { short: 'Risk & deployment', title: 'Risk Assessment and Controlled Deployment', text: 'Define operating boundaries, human oversight, reproducible release procedures, and fallback actions.' },
  { short: 'Monitoring', title: 'Lifecycle Management and Continuous Monitoring', text: 'Watch for drift and changing operations, maintain documentation, and revisit earlier stages when assumptions no longer hold.' },
] as const

export const advantages = [
  { title: 'Deep Infrastructure Domain Expertise', text: 'Experience across rail, electric power delivery, and water planning informs how we recognize shared data challenges while respecting different operating constraints.' },
  { title: 'Bridging Infrastructure Engineering and Data Science', text: 'We combine engineering knowledge with statistical modeling and machine learning to help engineers, operators, planners, and data scientists interpret results in the context of real system behavior.' },
  { title: 'Engineering Rigor and Lifecycle Stewardship', text: 'We emphasize data integrity, rigorous validation, interpretability, extreme-event readiness, failure preparedness, and long-term maintainability.' },
] as const

export const themes = [
  { id: 'system-awareness', title: 'System-Aware Intelligence', summary: 'Physical constraints and network dependencies should shape the model.' },
  { id: 'data-integrity', title: 'Data Integrity, Uncertainty, and Robustness', summary: 'Check what observations represent, where they are incomplete, and when assumptions change.' },
  { id: 'extreme-events', title: 'Extreme Events and Model Interpretability', summary: 'Evaluate rare and capacity-critical conditions alongside performance in typical periods.' },
  { id: 'lifecycle', title: 'Long Model Lifecycles and Consequences of Failure', summary: 'Define operating limits, monitor change, and preserve reproducibility.' },
] as const

export const comparison = [
  ['System context', 'User interactions and digital transactions', 'Physical assets, flows, and operating constraints'],
  ['Sources and coverage', 'Events may be captured at high frequency', 'Legacy records, GIS, telemetry, weather, and uneven sampling'],
  ['Evaluation', 'Predictive performance and product outcomes', 'Predictive performance, engineering plausibility, and risk'],
  ['Experimentation', 'Online tests may be feasible', 'Live tests may require safeguards or offline alternatives'],
  ['Extreme conditions', 'Importance varies with the application', 'Rare conditions can govern capacity and reliability'],
  ['Decision horizon', 'Often tied to current product behavior', 'Operations and planning can span minutes to decades'],
  ['Lifecycle and failure', 'Release cycles and consequences vary', 'Controlled updates, oversight, and fallback plans may be essential'],
] as const

export const metrics = [
  ['Mean absolute error (MAE)', 'Typical absolute error in the units of demand.'],
  ['Root mean squared error (RMSE)', 'Penalizes larger errors more heavily. An aggregate score can still obscure the timing and direction of peak error.'],
  ['Forecast bias', 'Average direction of error. Review separately across seasons and operating conditions.'],
  ['Peak demand error', 'How far the forecast misses a capacity-critical peak and whether it misses its timing.'],
  ['Prediction interval coverage', 'The share of observations within the reported interval, checked over representative periods and important subgroups.'],
  ['Scenario and stress testing', 'How conclusions change when demand drivers or operating assumptions depart from typical conditions.'],
] as const
