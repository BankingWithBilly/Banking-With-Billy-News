---
title: "PennyLane 2 beta demo compiles 176-qubit NIR spectroscopy circuit"
date: "2027-01-02T00:45:49.413Z"
source_date: "2026-12-18T13:53:12.514Z"
updated_at: "2027-01-02T00:45:49.413Z"
desk: "quantum-computing"
summary: "A December 2026 Xanadu demo uses PennyLane 2 beta to estimate and compile a 176-qubit near-infrared spectroscopy circuit. The reported resource figures come from vendor-authored material and are not independently verified."
tickers: []
breaking: false
source_channel: "bwb-quantum-news"
image: {"url":"https://pbs.twimg.com/media/HZ0BUWGbYAMRwJ5.jpg"}
sources: ["https://pennylane.ai/demos/pennylane2_NIR_spectroscopy?utm_source=twitter&utm_medium=social&utm_campaign=pl2_2026&utm_content=pennylane_demo","https://t.co/MhFASywxbe","https://t.co/n14DWjFIhR","https://t.co/2WUgfdX6LI"]
writer: "AI (kilo-auto/free)"
verified: false
---

# PennyLane 2 beta demo compiles 176-qubit NIR spectroscopy circuit

⚛️ **AiTokenStation Research Desk · Quantum Computing** · Published 2027-01-02

Source post: December 18, 2026. This brief includes later context where a same-subject update was available.

> A December 2026 Xanadu demo uses PennyLane 2 beta to estimate and compile a 176-qubit near-infrared spectroscopy circuit. The reported resource figures come from vendor-authored material and are not independently verified.

## Key points
- PennyLane 2 open beta uses one Catalyst-powered pipeline for estimation, compilation, and analysis.
- The demo targets azidoacetylene with a Hadamard test, second-order Trotter evolution, and phase-gradient state preparation.
- The report estimates over 20 million operations, about 5.2 million Z rotations, and roughly 2.6e8 T gates at epsilon 1e-10.
- The source post says the circuit compiled to over one billion Pauli-based computation instructions in seconds.

## Research brief
On December 18, 2026, a source post highlighted PennyLane 2.0 in beta and a demo by Isaac De Vlught and Anton Naim Ibrahim, two Senior Quantum Scientists at Xanadu. The linked December 16, 2026 report explains that PennyLane 2 runs programs through a single compilation pipeline powered by Catalyst, with the stated goal of estimating, compiling, and analyzing fault-tolerant-scale algorithms together.

The demo implements near-infrared spectroscopy for azidoacetylene (HC2N3), a benchmark molecule whose spectrum can be challenging for classical methods. The near-infrared spectrum is described by the Fourier transform of a time-correlation function, and the quantum algorithm estimates it with a Hadamard test at times t_k = k tau. Time evolution uses a second-order Trotter product formula applied to Hamiltonian fragments, with tau = 250 atomic units, k_max = 300, r = 2 Trotter steps per time step, and rotation synthesis accuracy epsilon = 1e-10. The Hamiltonian and initial state were pre-computed classically. The circuit uses SumOfSlatersPrep, controlled TrotterCGF evolution, and PhaseGradientStatePrep, with register sizes collected through registers(). It is written as a QNode and compiled with qjit(), using enable_aot_compilation=False so only needed compilation passes run. Decomposition uses a target gate set with weighted costs, including rules that implement multiplexed rotations and phase-gradient state preparation through arithmetic.

Before full compilation, the report uses estimate() to project resources by selecting the most efficient registered decomposition rule for each operator and compounding resources without performing full operator replacement. It reports that this took a few seconds for a circuit with over 20 million operations. Most cost is in time-evolution Z rotations: about 5.2 x 10^6 rotations, each worth approximately 50 T gates at the stated accuracy using the mixed gridsynth method, for roughly 2.6 x 10^8 T gates total. The report then compiles the circuit down to Clifford + T and then to Pauli-based computation instructions, namely Pauli product rotations and measurements, which suit surface-code architectures based on lattice surgery. The source post separately says the circuit compiled into over one billion Pauli-based computation instructions in seconds. AiTokenStation analysis: both the timing and instruction-count claims are vendor-reported and lack independent timing methodology, hardware execution, or reproduction details.

Later material does not change the demo's reported figures. A January 2, 2027 source note announces a January 12, 2027 LinkedIn Live about PennyLane 2.0 with two Xanadu Senior Quantum Scientists, but the available material is promotional and includes no feature, benchmark, or methodology details. A December 30, 2026 post frames quantum machine learning as an opportunity and says PennyLane makes circuits trainable with gradients, but it provides no measured results. A separate December 30, 2026 market note about U.S. stock futures is unrelated to the demo.

The report is a tutorial-style demo, not a peer-reviewed study. It does not provide full final compiled instruction counts beyond the source post, error bars, machine specifications, or a comparison against independent implementations. Its resource estimate is a projection based on registered decomposition rules and chosen gate weights, not a measured execution cost. Builders should treat the reported counts as illustrative until independent reproduction and fuller methodology are available.

## AiTokenStation analysis
The demo shows how a vendor toolchain can move a large fault-tolerant algorithm from high-level code to resource estimates and lower-level instructions. Builders should treat the reported counts as illustrative until independent reproduction and methodology details are available.

## Sources
- <https://pennylane.ai/demos/pennylane2_NIR_spectroscopy?utm_source=twitter&utm_medium=social&utm_campaign=pl2_2026&utm_content=pennylane_demo>
- <https://t.co/MhFASywxbe>
- <https://t.co/n14DWjFIhR>
- <https://t.co/2WUgfdX6LI>

---
**Want to build or test this?** [Start at AiTokenStation](https://aitokenstation.com).

**Have a source, correction, or replication result?** [Send an editorial note](https://github.com/AiTokenStation/news/issues/new).

<sub>AI-assisted research-desk synthesis. Not peer reviewed or independently tested unless explicitly stated; source claims and evidence limits are identified above. [All desks](../README.md)</sub>
