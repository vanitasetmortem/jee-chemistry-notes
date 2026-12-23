---
title: "Chapter 05 · Chemical Thermodynamics"
description: "Complete original notes, First Law, ideal gas processes, Hess's law, calorimetry, entropy, and Gibbs free energy (78/78 items)."
sidebar:
  order: 5
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **78 / 78 items covered** (`69` Must-Do PYQs + `9` 99%ile Boosters · Patterns 1–6).

![P-V diagram comparing isothermal, adiabatic, isobaric, and isochoric expansion of an ideal gas](../../../assets/diagrams/ch05-thermo-pv.png)

## Pattern 1 · Systems, State Functions & First Law
- **Extensive** (scale with mass: $U, H, S, G, V, C$) vs **Intensive** (independent of mass: $T, P, d, C_m$, molar ratios).
- First Law (IUPAC sign convention): $\Delta U = q + w$, where work **done by system** is **negative** ($w = -\int P_{\text{ext}}\,dV$).
- Ideal gas heat capacities: $C_p - C_v = R$, $\gamma = C_p / C_v$ ($5/3$ monatomic, $7/5$ diatomic, $4/3$ polyatomic).

## Pattern 2 · Ideal-Gas Processes
| Process | Condition | $q$ | $w$ | $\Delta U$ | $\Delta H$ |
|---|---|---|---|---|---|
| Isothermal rev. | $\Delta T = 0$ | $-w$ | $-nRT\ln(V_2/V_1)$ | $0$ | $0$ |
| Isothermal irrev. | $\Delta T = 0$ | $-w$ | $-P_{\text{ext}}(V_2 - V_1)$ | $0$ | $0$ |
| Isochoric | $\Delta V = 0$ | $nC_v\Delta T$ | $0$ | $nC_v\Delta T$ | $nC_p\Delta T$ |
| Isobaric | $\Delta P = 0$ | $nC_p\Delta T$ | $-P\Delta V = -nR\Delta T$ | $nC_v\Delta T$ | $nC_p\Delta T$ |
| Adiabatic | $q = 0$ | $0$ | $nC_v\Delta T = \dfrac{P_2V_2 - P_1V_1}{\gamma - 1}$ | $w$ | $nC_p\Delta T$ |

- Reversible adiabatic: $PV^\gamma = \mathrm{const}$, $TV^{\gamma-1} = \mathrm{const}$. Free expansion into vacuum ($P_{\text{ext}} = 0$): $w = 0$.

## Pattern 3 · Enthalpy, Hess's Law & Bond Enthalpy
- $\Delta H = \Delta U + \Delta n_g RT$ (include **gaseous** moles only!).
- Standard enthalpy of reaction:
  - From formations: $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$.
  - From **bond enthalpies**: $\Delta_r H^\circ = \sum \mathrm{BE}(\text{reactants}) - \sum \mathrm{BE}(\text{products})$ (**reactants minus products!**).
  - From combustions: $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{reactants}) - \sum \Delta_c H^\circ(\text{products})$.

## Pattern 4 · Calorimetry & Enthalpy of Neutralisation
- Bomb calorimeter measures **$q_v = \Delta U$**; coffee-cup calorimeter measures **$q_p = \Delta H$**.
- Strong acid + strong base neutralisation: $\Delta H_{\text{neut}} \approx -57.3\ \mathrm{kJ\ mol^{-1}}$ per mole of $\ce{H2O}$ formed (less negative for weak acids/bases due to ionisation enthalpy; *exception:* $\ce{HF}$ is **more** negative due to high hydration enthalpy of $\ce{F^-}$).

## Pattern 5 & 6 · Entropy ($\Delta S$) & Gibbs Energy ($\Delta G$)
- Reversible isothermal: $\Delta S = nR\ln(V_2/V_1) = nR\ln(P_1/P_2)$.
- Phase transition: $\Delta S_{\text{fus}} = \Delta H_{\text{fus}} / T_m$ | $\Delta S_{\text{vap}} = \Delta H_{\text{vap}} / T_b$.
- Gibbs criterion: $\Delta G = \Delta H - T\Delta S$ (**$<0$ spontaneous**, $=0$ equilibrium, $>0$ non-spontaneous).
- Crossover / equilibrium temperature: $T_{\text{eq}} = \Delta H / \Delta S$ (watch **$\mathrm{kJ}$ vs $\mathrm{J}$ units!**).
- Standard relation: $\Delta G^\circ = -RT\ln K = -2.303\,RT\log_{10} K$.

<div class="note-box">

**High-Yield Traps:** Mixing $\mathrm{kJ}$ ($\Delta H$) and $\mathrm{J\ K^{-1}}$ ($\Delta S$) in $\Delta G = \Delta H - T\Delta S$ · Reversing bond-enthalpy subtraction (it is **reactants − products**, opposite of $\Delta_f H^\circ$!) · Including solids/liquids in $\Delta n_g$ · Wrong sign for work done *by* the system (negative in chemistry IUPAC convention).

</div>

## Additional Drive Shift Insights (2026 Apr S1)
- **Thermochemical heat-term sign trap:** When a balanced equation writes **`+ Q kJ/mol` on the product side** (e.g., $\ce{2Al + 6HCl -> Al2Cl6 + 3H2 + 1200\ kJ}$), the reaction is **exothermic**, so $\Delta H = -Q$. Never flip it to positive during Hess's law summation!
