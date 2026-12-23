---
title: "Chapter 02 · Structure of Atom"
description: "Complete original notes, Bohr model, photoelectric effect, de Broglie, Heisenberg, quantum numbers, radial nodes, and traps (81/81 items)."
sidebar:
  order: 2
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **81 / 81 items covered** (`69` Must-Do PYQs + `12` 99%ile Boosters · Patterns 1–7).

![Hydrogen spectral series and Bohr energy levels diagram showing Lyman (UV), Balmer (visible), and Paschen (IR) transitions](../../../assets/diagrams/ch02-bohr-spectrum.png)

## Pattern 1 · Subatomic Particles & Atomic Models
- Isotopes (same $Z$), isobars (same $A$), isotones (same $N = A - Z$), isoelectronic (same $e^-$ count).
- Charge-to-mass ratio ($e/m$) of cathode rays is independent of gas and electrode material; for anode rays ($e/m$) depends on the gas.
- Nuclear radius: $R = R_0 A^{1/3}$ ($R_0 \approx 1.2\text{–}1.3 \times 10^{-15}\ \mathrm{m}$).

## Pattern 2 · Electromagnetic Radiation & Photoelectric Effect
- $c = \nu\lambda$, $\bar{\nu} = 1/\lambda$, $E = h\nu = hc/\lambda \approx \dfrac{12400}{\lambda(\text{\AA})}\ \mathrm{eV}$.
- Einstein's photoelectric equation: $h\nu = h\nu_0 + K_{\max} = \Phi + eV_s$ (threshold frequency $\nu_0$, work function $\Phi$, stopping potential $V_s$).
- Intensity controls **number** of photoelectrons (saturation current); frequency controls **maximum kinetic energy** ($K_{\max}$).

## Pattern 3 · Bohr Model & Hydrogen Spectral Lines
- Radius: $r_n = 0.529\,\dfrac{n^2}{Z}\ \text{\AA}$ | Velocity: $v_n = 2.18 \times 10^6\,\dfrac{Z}{n}\ \mathrm{m\ s^{-1}}$.
- Energy: $E_n = -13.6\,\dfrac{Z^2}{n^2}\ \mathrm{eV\ atom^{-1}} = -1312\,\dfrac{Z^2}{n^2}\ \mathrm{kJ\ mol^{-1}}$.
- Virial ratios: $\mathrm{KE} = -E_n$, $\mathrm{PE} = 2E_n$, $\mathrm{PE}/\mathrm{KE} = -2$.
- Angular momentum quantisation: $mvr = \dfrac{nh}{2\pi}$.
- Rydberg formula: $\bar{\nu} = \dfrac{1}{\lambda} = R_H Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$, $R_H = 1.097 \times 10^7\ \mathrm{m^{-1}}$.
- Spectral series: Lyman ($n_1=1$, UV), Balmer ($n_1=2$, visible), Paschen ($n_1=3$, IR), Brackett ($4$), Pfund ($5$).
- Maximum spectral lines from level $n$ to ground state: $\dfrac{n(n-1)}{2}$ (or from $n_2 \to n_1$: $\dfrac{(n_2-n_1)(n_2-n_1+1)}{2}$).

## Pattern 4 · de Broglie Wavelength & Heisenberg Uncertainty
- $\lambda = \dfrac{h}{mv} = \dfrac{h}{p} = \dfrac{h}{\sqrt{2mK}} = \dfrac{h}{\sqrt{2mqV}}$; for electrons, $\lambda(\text{\AA}) \approx \dfrac{12.27}{\sqrt{V(\mathrm{V})}}$.
- Relation to Bohr orbit: $2\pi r_n = n\lambda$.
- Heisenberg uncertainty: $\Delta x \cdot \Delta p \ge \dfrac{h}{4\pi} \implies \Delta x \cdot \Delta v \ge \dfrac{h}{4\pi m}$.

## Pattern 5 · Quantum Numbers, Nodes & Radial Plots
- $n = 1, 2, 3, \dots$ | $l = 0 \text{ to } n-1$ | $m_l = -l \text{ to } +l$ | $m_s = \pm \frac{1}{2}$.
- **Orbital angular momentum:** $\sqrt{l(l+1)}\,\dfrac{h}{2\pi}$ | **Spin angular momentum:** $\sqrt{s(s+1)}\,\dfrac{h}{2\pi}$.
- **Nodes:** Radial $= n - l - 1$ | Angular $= l$ | Total $= n - 1$.
- Number of orbitals in shell $n$: $n^2$ | Max electrons in shell $n$: $2n^2$.

## Pattern 6 · Electronic Configuration, Aufbau, Pauli & Hund
- Energy order obeys $(n+l)$ rule (lower $n+l$ fills first; tie-breaker: lower $n$).
- Exchange-energy exceptions: $\ce{Cr}$ ($[\mathrm{Ar}]3d^5 4s^1$), $\ce{Cu}$ ($[\mathrm{Ar}]3d^{10} 4s^1$).
- Remove electrons from the **outermost $n$ shell ($4s$) first** when forming $3d$-metal cations.

<div class="note-box">

**High-Yield Traps:** Applying Bohr model to multi-electron atoms (valid only for 1-$e^-$ species $\ce{H, He+, Li^{2+}}$) · Confusing *angular nodes* ($l$) with *radial nodes* ($n-l-1$) · Forgetting $4\pi$ (not $2\pi$) in Heisenberg's formula · Confusing **energy of photon** ($\propto 1/\lambda$) with **intensity** (photon count).

</div>

## Additional Drive Shift Insights (2026 Jan S1)
- **Identical spectral-line frequency shortcut:** For $\ce{He+}$ ($Z=2$), the **2nd line of the Balmer series** ($n=4 \to 2$) has $Z^2\left(\frac{1}{2^2} - \frac{1}{4^2}\right) = 4\left(\frac{3}{16}\right) = \frac{3}{4}$, which equals the **1st line of the Lyman series** of $\ce{H}$ ($Z=1$, $n=2 \to 1$: $1 - \frac{1}{4} = \frac{3}{4}$).
