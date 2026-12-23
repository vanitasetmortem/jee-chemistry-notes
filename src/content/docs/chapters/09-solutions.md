---
title: "Chapter 09 · Solutions"
description: "Complete original notes, Henry's law, Raoult's law deviations, colligative properties, osmotic pressure, and van't Hoff factor (68/68 items)."
sidebar:
  order: 9
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **68 / 68 items covered** (`59` Must-Do PYQs + `9` 99%ile Boosters · Patterns 1–6).

![Raoult's law diagrams showing ideal solutions, positive deviation, and negative deviation](../../../assets/diagrams/ch09-raoult-deviations.png)

## Pattern 1 · Henry's Law (Gas Solubility)
- $p = K_H \cdot \chi_{\text{gas}}$ (note: higher $K_H \implies$ **lower** solubility at the same pressure).
- Solubility of gases in liquids **decreases** with increasing temperature ($K_H$ increases with $T$).

## Pattern 2 · Raoult's Law, Vapour Composition & Azeotropes
- $P_{\text{tot}} = p_A^\circ x_A + p_B^\circ x_B$.
- **Vapour-phase mole fraction** ($y_A$): $y_A = \dfrac{p_A}{P_{\text{tot}}} = \dfrac{p_A^\circ x_A}{P_{\text{tot}}}$.
- **Positive deviation** ($\Delta H_{\text{mix}} > 0$, $\Delta V_{\text{mix}} > 0$, A–B weaker than A–A/B–B): ethanol + acetone, ethanol + water $\to$ **minimum-boiling azeotrope**.
- **Negative deviation** ($\Delta H_{\text{mix}} < 0$, $\Delta V_{\text{mix}} < 0$, A–B stronger via H-bonding): acetone + chloroform, $\ce{H2O + HNO3}$ $\to$ **maximum-boiling azeotrope**.

## Pattern 3–5 · Colligative Properties (with van't Hoff factor $i$)
| Property | Formula | Notes |
|---|---|---|
| Relative lowering of VP (RLVP) | $\dfrac{P^\circ - P_s}{P^\circ} = \dfrac{i n_2}{n_1 + i n_2} \approx \dfrac{i n_2}{n_1}$ | Exact form uses $P_s$ in denominator if written as $(P^\circ-P_s)/P_s = i n_2 / n_1$ |
| Boiling-point elevation | $\Delta T_b = i K_b m$ | $T_b = T_b^\circ + \Delta T_b$ |
| Freezing-point depression | $\Delta T_f = i K_f m$ | $T_f = T_f^\circ - \Delta T_f$ |
| Osmotic pressure | $\Pi = i C R T$ | Isotonic: $\Pi_1 = \Pi_2$; reverse osmosis when $P_{\text{ext}} > \Pi$ |

- Use **osmotic pressure** ($\Pi$) for polymers and biomolecules (measurable at room $T$ even for very low molarities).

## Pattern 6 · van't Hoff Factor ($i$)
- $i = \dfrac{\text{normal molar mass}}{\text{observed molar mass}} = \dfrac{\text{observed colligative property}}{\text{normal colligative property}}$.
- **Dissociation** into $n$ ions: $i = 1 + (n - 1)\alpha$ (e.g., $\ce{K4[Fe(CN)6]}$: $n = 5$; $\ce{Al2(SO4)3}$: $n = 5$).
- **Association** ($n$ molecules form 1 aggregate, e.g., acetic acid/benzoic acid dimer in benzene, $n = 2$): $i = 1 + \left(\dfrac{1}{n} - 1\right)\alpha = 1 - \dfrac{\alpha}{2}$.

<div class="note-box">

**High-Yield Traps:** Forgetting $i$ on strong electrolytes like $\ce{NaCl}$, $\ce{CaCl2}$, or $\ce{K4[Fe(CN)6]}$ · Mixing up **liquid mole fraction** ($x_A$) with **vapour mole fraction** ($y_A$) · Reversing association ($i < 1$) and dissociation ($i > 1$) formulas · Confusing positive deviation (min-boiling azeotrope) with negative deviation (max-boiling azeotrope).

</div>

## Additional Drive Shift Insights (2026 Apr S1 & Jan S1)
- **Linking $\Delta T_f$ to weak-acid $K_a$:** For a monoprotic weak acid ($i = 1 + \alpha$), determine $i$ from $\Delta T_f = i K_f m$, find $\alpha = i - 1$, then compute $K_a = \dfrac{C\alpha^2}{1 - \alpha}$.
- **Linking $\Delta T_b$ to compound molar mass:** For two non-ionisable compounds $\ce{PQ}$ and $\ce{PQ2}$ in the same solvent, compute each molar mass from $M = 1000 K_b w_2 / (\Delta T_b w_1)$ and solve the $2 \times 2$ linear system for $P$ and $Q$.
