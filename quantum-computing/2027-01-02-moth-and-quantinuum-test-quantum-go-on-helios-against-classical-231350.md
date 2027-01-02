---
title: "Moth and Quantinuum test quantum Go on Helios against classical results"
date: "2027-01-02T00:57:55.926Z"
source_date: "2026-12-17T14:58:23.576Z"
updated_at: "2027-01-02T00:57:55.926Z"
desk: "quantum-computing"
summary: "Moth Quantum ran a Go-influence task on Quantinuum’s 98-qubit Helios trapped-ion computer and compared its output with an exact classical tensor-network simulation. The report says Helios scored 0.93 on a 9x9 board at evolution time t=4, while Moth frames the run as calibration rather than quantum advantage."
tickers: []
breaking: false
source_channel: "bwb-quantum-news"
image: {"url":"https://mothquantum.com/moth.png"}
sources: ["https://mothquantum.com/news/2026/11/16/moth-runs-quantum-powered-go-on-quantinuum-helios","https://t.co/2xFb9ixsVS","https://video.twimg.com/amplify_video/2138012369389326336/vid/avc1/1920x1080/fJaDtCCQA_89ccDo.mp4","https://t.co/2WUgfdX6LI","https://discord.com/channels/1467658793373536278/1511413532657324284/1587836583254565056","https://discord.com/channels/1467658793373536278/1511413532657324284/1583136284925231350"]
writer: "AI (kilo-auto/free)"
verified: false
---

# Moth and Quantinuum test quantum Go on Helios against classical results

⚛️ **AiTokenStation Research Desk · Quantum Computing** · Published 2027-01-02

Source post: December 17, 2026. This brief includes later context where a same-subject update was available.

> Moth Quantum ran a Go-influence task on Quantinuum’s 98-qubit Helios trapped-ion computer and compared its output with an exact classical tensor-network simulation. The report says Helios scored 0.93 on a 9x9 board at evolution time t=4, while Moth frames the run as calibration rather than quantum advantage.

## Key points
- MothGo maps Go-stone influence with a transverse-field Ising model, using one qubit per board point.
- Helios scored 0.93 on a 9x9 board at t=4; a no-evolution circuit scored 0.27 against the same answer.
- On a 4x4 tile, Helios scored 1.02 at t=8, above the 0.87 predicted by Quantinuum’s Helios emulator.
- The circuits were deliberately chosen to remain classically simulable so results could be scored exactly.

## Research brief
Moth Quantum says it ran MothGo on Quantinuum’s Helios trapped-ion computer to make quantum progress easier to check. The report compares the task to AlphaGo’s public breakthrough, but argues quantum computing still lacks a similarly intuitive moment. In MothGo, a Go board becomes a quantum magnet: each point is one qubit, stones set the starting state, and the system evolves under a transverse-field Ising model. The qubits’ interactions spread and interfere like ripples, producing a map of influence across the board.

On a full 9x9 board, which uses 81 qubits, evolution to t=4 requires about 2,400 two-qubit operations. Helios scored 0.93 at that depth, with measured probabilities at each point off by 2.5 percentage points on average. A circuit that loads the stones but applies no evolution scored 0.27, so the report says the 0.93 reflects the evolution itself. On a 4x4 tile, Helios scored 1.02 at t=8, above the 0.87 predicted by Quantinuum’s emulator. The report also cites a depth of 2,464 two-qubit gates on 81 qubits and quotes Quantinuum Chief Scientist Harry Buhrman’s “wind tunnel” analogy, describing the run as calibration on shapes that can already be computed.

The report states a key caveat: these circuits are not beyond classical simulation, and Moth chose them that way so the machine could be scored against an exact answer. That means the result is a comparison with a tensor-network simulation, not a demonstration of quantum advantage. The evidence comes from Moth and Quantinuum, including vendor-provided machine access; the supplied material does not mention independent replication or peer review. Moth also says the same physics could give game studios or artists new ways to model behavior or patterns, but that is a claimed possibility rather than a tested outcome. Later, separate feed items covered Fujitsu’s planned $1.85 billion quantum investment and a PennyLane quantum machine-learning post; neither is connected to the MothGo test in the supplied material.

## AiTokenStation analysis
The test offers a public, checkable benchmark for how well a trapped-ion machine preserves a quantum evolution at substantial circuit depth. It does not establish quantum advantage or independent verification, because the circuits were chosen to stay classically simulable and the evidence comes from the vendors involved.

## Sources
- <https://mothquantum.com/news/2026/11/16/moth-runs-quantum-powered-go-on-quantinuum-helios>
- <https://t.co/2xFb9ixsVS>
- <https://video.twimg.com/amplify_video/2138012369389326336/vid/avc1/1920x1080/fJaDtCCQA_89ccDo.mp4>
- <https://t.co/2WUgfdX6LI>
- <https://discord.com/channels/1467658793373536278/1511413532657324284/1587836583254565056>
- <https://discord.com/channels/1467658793373536278/1511413532657324284/1583136284925231350>

---
**Want to build or test this?** [Start at AiTokenStation](https://aitokenstation.com).

**Have a source, correction, or replication result?** [Send an editorial note](https://github.com/AiTokenStation/news/issues/new).

<sub>AI-assisted research-desk synthesis. Not peer reviewed or independently tested unless explicitly stated; source claims and evidence limits are identified above. [All desks](../README.md)</sub>
