---
title: "Chapter 11 · Chemical Kinetics"
description: "Complete original notes, rate laws, integrated 0th/1st/2nd order kinetics, half-life, Arrhenius equation, and catalysis (80/80 items)."
sidebar:
  order: 11
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **80 / 80 items covered** (`71` Must-Do PYQs + `9` 99%ile Boosters · Patterns 1–4).

![Linear diagnostic plots for first-order kinetics (ln[A] vs t) and Arrhenius equation (ln k vs 1/T)](../../../assets/diagrams/ch11-kinetics-plots.png)

## Pattern 1 · Rate of Reaction, Rate Law & Order
- For $aA + bB \to cC + dD$: $r = -\dfrac{1}{a}\dfrac{d[A]}{dt} = -\dfrac{1}{b}\dfrac{d[B]}{dt} = +\dfrac{1}{c}\dfrac{d[C]}{dt}$.
- Units of rate constant $k$ for overall order $n$: $(\mathrm{mol\ L^{-1}})^{1-n}\ \mathrm{s^{-1}}$ (`0th`: $\mathrm{mol\ L^{-1}\ s^{-1}}$; `1st`: $\mathrm{s^{-1}}$; `2nd`: $\mathrm{L\ mol^{-1}\ s^{-1}}$).
- Order is **experimental** (can be zero, integer, or fractional); molecularity applies **only to elementary steps** (positive integer, usually $\le 3$).

## Pattern 2 · Integrated Rate Laws & Half-Life
| Order | Integrated Law | Half-Life $t_{1/2}$ | Linear Plot |
|---|---|---|---|
| **0th** | $[A]_t = [A]_0 - kt$ | $\dfrac{[A]_0}{2k}$ ($\propto [A]_0$) | $[A]$ vs $t$ (slope $-k$) |
| **1st** | $k = \dfrac{2.303}{t}\log\dfrac{[A]_0}{[A]_t}$ | $\dfrac{0.693}{k}$ (**indep. of $[A]_0$!**) | $\ln[A]$ vs $t$ (slope $-k$) |
| **2nd** | $\dfrac{1}{[A]_t} - \dfrac{1}{[A]_0} = kt$ | $\dfrac{1}{k[A]_0}$ ($\propto 1/[A]_0$) | $1/[A]$ vs $t$ (slope $+k$) |

- **1st-order completion shortcuts:** $t_{75\%} = 2\,t_{50\%}$ | $t_{99.9\%} \approx 10\,t_{50\%}$ | $t_{90\%} = \dfrac{2.303}{k}$ | $t_{99\%} = 2\,t_{90\%}$.
- **Gas-phase 1st-order pressure formula** (for $A(g) \to B(g) + C(g)$, $\Delta n_g = +1$): $k = \dfrac{2.303}{t}\log\dfrac{P_0}{2P_0 - P_t}$.
- **Radioactive decay** always follows **1st-order** kinetics ($\lambda = \ln 2 / t_{1/2}$).

## Pattern 3 · Arrhenius Equation & Activation Energy ($E_a$)
- $k = A\,e^{-E_a/(RT)} \implies \ln k = \ln A - \dfrac{E_a}{RT}$ (plot of $\ln k$ vs $1/T$ has slope $-E_a/R$; $\log_{10} k$ vs $1/T$ has slope $-E_a / (2.303\,R)$).
- Two-temperature form:
  $$\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$

## Pattern 4 · Mechanism, Catalysis & Energy Profiles
- Slowest step is the **rate-determining step (RDS)**; eliminate intermediates using fast pre-equilibrium ($K_{\text{eq}}$).
- A **catalyst** lowers $E_a$ for both forward and reverse reactions equally — it does **NOT** change $\Delta H$, $\Delta G$, or $K_{\text{eq}}$.
- Relation: $\Delta H = E_{a,\text{fwd}} - E_{a,\text{rev}}$.

<div class="note-box">

**High-Yield Traps:** Using $2P_0 - P_t$ blindly when $\Delta n_g \ne 1$ (always derive from the ICE table!) · Forgetting $2.303$ when switching between $\ln$ and $\log_{10}$ · Mixing $\mathrm{kJ}$ ($E_a$) and $\mathrm{J\ K^{-1}\ mol^{-1}}$ ($R = 8.314$) · Claiming a catalyst shifts equilibrium constant $K$.

</div>

## Additional Drive Shift Insights (2026 Apr S1)
- **Completion time ($t_{100\%}$) vs half-life ($t_{1/2}$):**
  - **Zero-order:** $t_{100\%} = 2\,t_{1/2}$ (reaches zero in finite time).
  - **First-order:** $t_{100\%} = \infty$ (exponential decay approaches zero asymptotically).
