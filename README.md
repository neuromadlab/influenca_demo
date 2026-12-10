## Influenca
Influenca (Neuser et al., 2023) in an open-source software for gamified assessment of reinforcement learning. The application can be used cross-plattform and is customizable to meet individual research purposes. Here, we provide the code to a demo version that runs on Pavlovia (https://run.pavlovia.org/neuromadlab/influenca-demo-web/).

## Project Structure
```
├── buttons/                                 # images for device selection
├── data/                                    # saved data files (example file is provided)
├── resources/                               # introduction slides and images of level compounds
├── stimuli/                                 # .xlsx files containing EMA questions and instructions
├── index.html                               # web page that launches the experiment
├── Influenca_EMA_demo-legacy-browsers.js    # version for older browsers
├── Influenca_EMA_demo.js                    # compiled PsychoJS experiment
├── Influenca_EMA_demo.psyexp                # PsychoPy Builder source file
└── README.md
```

## References
Neuser, M. P., Kühnel, A., Kräutlein, F., Teckentrup, V., Svaldi, J., & Kroemer, N. B. (2023). Reliability of gamified reinforcement learning in densely sampled longitudinal assessments. *PLOS Digital Health*, *2*(9), e0000330. https://doi.org/10.1371/journal.pdig.0000330
