---
title: "Chapter 10 · Electrochemistry"
description: "Complete original notes, cell potentials, Nernst equation, Kohlrausch law, Faraday's laws, and batteries (83/83 items)."
sidebar:
  order: 10
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **83 / 83 items covered** (`73` Must-Do PYQs + `10` 99%ile Boosters · Patterns 1–5).

![Chapter 10 Electrochemistry concept map covering cell potentials, Nernst equation, conductance, Faraday's laws, and batteries](../../../assets/diagrams/ch10-electrochem-map.png)

## Pattern 1 · Electrochemical Series & Combining Half-Cells
- $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ (both as **standard reduction potentials**).
- Lower $E^\circ_{\text{red}}$ $\implies$ stronger reducing agent (oxidised at anode).
- **Combining two half-cells into a third half-cell:** $E^\circ$ is intensive — **never add $E^\circ$ directly!** Always combine via $\Delta G^\circ$:
  $$n_3 E_3^\circ = n_1 E_1^\circ + n_2 E_2^\circ$$

## Pattern 2 · Nernst Equation, $\Delta G^\circ$ & Equilibrium Constant
- At $298\ \mathrm{K}$: $E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{0.0591}{n}\log_{10} Q$.
- Standard thermodynamic link: $\Delta G^\circ = -nFE^\circ_{\text{cell}} = -RT\ln K \implies \log_{10} K = \dfrac{n E^\circ_{\text{cell}}}{0.0591}$.
- **Concentration cell:** same electrodes, $E^\circ_{\text{cell}} = 0$, $E_{\text{cell}} = \dfrac{0.0591}{n}\log\dfrac{C_{\text{cathode}}}{C_{\text{anode}}}$.

## Pattern 3 · Conductance, Molar Conductivity & Kohlrausch Law
- $\kappa = G \cdot \dfrac{l}{A} = \dfrac{G^*}{R}$ (cell constant $G^* = l/A$, unit $\mathrm{cm^{-1}}$ or $\mathrm{m^{-1}}$).
- $\Lambda_m = \dfrac{1000\,\kappa}{M}$ (when $\kappa$ is in $\mathrm{S\ cm^{-1}}$ and $M$ in $\mathrm{mol\ L^{-1}}$ $\to$ unit $\mathrm{S\ cm^2\ mol^{-1}}$).
- Strong electrolytes (Debye–Hückel–Onsager): $\Lambda_m = \Lambda_m^\circ - A\sqrt{C}$.
- **Kohlrausch's law:** $\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$.
- Weak electrolyte degree of dissociation: $\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ}$, $K_a = \dfrac{C\alpha^2}{1 - \alpha}$.

## Pattern 4 · Electrolysis & Faraday's Laws
- First law: $m = ZIt = \dfrac{M \cdot I \cdot t}{n_f \cdot 96500}$ ($1\ \mathrm{F} = 96487 \approx 96500\ \mathrm{C\ mol^{-1}}$).
- Second law (cells in series, equal charge $Q$): $\dfrac{m_1}{E_1} = \dfrac{m_2}{E_2}$ (or $n_1 n_{f1} = n_2 n_{f2}$).
- Aqueous $\ce{NaCl}$ electrolysis produces **$\ce{Cl2}$** at anode (due to $\ce{O2}$ overpotential) and **$\ce{H2}$** at cathode.

## Pattern 5 · Batteries, Fuel Cells & Corrosion
- **Lead storage battery (discharge):** $\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$ (density of $\ce{H2SO4}$ drops).
- **$\ce{H2-O2}$ fuel cell:** $\ce{2H2 + O2 -> 2H2O}$ (high thermodynamic efficiency, ~70%).
- **Sacrificial protection** (cathodic): coat iron with a metal having *more negative* $E^\circ_{\text{red}}$ (e.g., $\ce{Zn}$, $\ce{Mg}$).

<div class="note-box">

**High-Yield Traps:** Multiplying $E^\circ$ when balancing a half-reaction · Putting wrong $n$ in the Nernst denominator · Mixing $\mathrm{S\ m^{-1}}$ with the $1000\kappa/M$ formula (use $\mathrm{S\ cm^{-1}}$!) · Forgetting overpotential of $\ce{O2}$ during aq. $\ce{NaCl}$ electrolysis.

</div>
