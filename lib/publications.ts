import { Publication } from "@/interfaces/publication";

export const samplePublications: Publication[] = [
  {
    id: "pub1",
    title: "Three-Dimensional Discrete Heterogeneous-Neuron HNN and Hardware Image Encryption",
    authors: ["Yi Yuan", "Dengwei Yan", "Zhengran Cao", "Qiang Jiang", "Lidan Wang", "Shukai Duan"],
    journal: "Nonlinear Dynamics",
    volume: "",
    issue: "",
    pages: "",
    year: 2025,
    doi: "10.1007/s11071-025-12169-x",
    abstract: "Nonlinear activation functions are central to the rich dynamics of Hopfield neural networks (HNNs), yet the impact of heterogeneous nonlinearities remains underexplored. This paper proposes a three-dimensional discrete heterogeneous Hopfield neural network (3D-DHNN) with sine, hyperbolic tangent and sigmoid-type activation functions. We show that this simple, sparsely coupled architecture generates coexisting multifold hyperchaotic attractors with high entropy and strong randomness, and we validate its behavior through FPGA implementation. Building on this chaotic source, we design a password-driven image encryption scheme that combines CML-Hilbert scrambling with a strictly invertible bidirectional plaintext-feedback diffusion, where all parameters are derived from a joint key/plaintext key-derivation function. Experiments and hardware tests on a Zynq-7020 device demonstrate near-ideal statistical security, negligible pixel correlation, perfect decryption, and a throughput of 76.8 Mbps, confirming the practicality of the proposed system for real-time secure image transmission.",
    // coverImage: "/publications/nonlinear-dynamics-2025.jpg",
    casOrCcf: "CAS Q1",
    impactFactor: "5.6",
    jcrQuartile: "Q1",
    bibtex: `@article{yuan2025three,
  title={Three-Dimensional Discrete Heterogeneous-Neuron HNN and Hardware Image Encryption},
  author={Yuan, Yi and Yan, Dengwei and Cao, Zhengran and Jiang, Qiang and Wang, Lidan and Duan, Shukai},
  journal={Nonlinear Dynamics},
  year={2025},
  publisher={Springer Nature},
  doi={10.1007/s11071-025-12169-x}
}`
  }
];
