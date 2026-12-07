export const study = {
  training: {
    learningRate: 0.002,
    batchSize: 32,
    patience: 30,
  },
  conditions: {
    standard: {
      networkMae: 0.014433613103220007,
      baselineMae: 0.017837779390752463,
      improvement: 19.1,
    },
    reduced: {
      networkMae: 0.01556614036486829,
      baselineMae: 0.024272242469976325,
      improvement: 35.9,
    },
  },
  tests: {
    passed: 12,
    total: 12,
  },
  pipeline: [
    {
      title: "Simulate outbreaks",
      detail:
        "Draw beta from 0.08 to 0.45 and generate 21-day SIR trajectories with fixed population and recovery assumptions.",
    },
    {
      title: "Apply partial reporting",
      detail:
        "Convert latent infections into observed daily counts using a 70% reporting probability.",
    },
    {
      title: "Transform safely",
      detail:
        "Apply log1p and standardize with statistics learned from the training split only.",
    },
    {
      title: "Estimate beta",
      detail:
        "Map 21 observations through 32 tanh units to one transmission estimate, with validation-based early stopping.",
    },
    {
      title: "Compare fairly",
      detail:
        "Evaluate the frozen network and SIR least-squares fitting on the same untouched outbreaks.",
    },
  ],
  seedResults: [
    {
      seed: 4346,
      bestEpoch: 66,
      networkMae: 0.014486914915787977,
      baselineMae: 0.01782503829824222,
      improvement: 18.7,
    },
    {
      seed: 4347,
      bestEpoch: 42,
      networkMae: 0.0143473497192386,
      baselineMae: 0.017784371884112943,
      improvement: 19.3,
    },
    {
      seed: 4348,
      bestEpoch: 92,
      networkMae: 0.014466574674633442,
      baselineMae: 0.017903927989902223,
      improvement: 19.2,
    },
  ],
  limitations: [
    {
      title: "Synthetic evidence",
      detail:
        "All outbreaks come from the project simulator; the study does not measure performance on surveillance data.",
    },
    {
      title: "Fixed assumptions",
      detail:
        "Population, recovery rate, initial conditions, and a constant beta define a narrow estimation problem.",
    },
    {
      title: "Known calibration",
      detail:
        "Both estimators are calibrated to 70% reporting, including the separate 50% reporting stress test.",
    },
    {
      title: "Point estimates",
      detail:
        "The network predicts a single beta value and does not yet provide calibrated uncertainty intervals.",
    },
  ],
} as const;
