---
title: "Chapter 06 · Chemical Equilibrium"
description: "Complete original notes, Kc-Kp relation, ICE tables, Le Chatelier's principle, and van't Hoff equation (50/50 items)."
sidebar:
  order: 6
---

<span class="status-pill status-complete">Status: Complete</span> &nbsp; **50 / 50 items covered** (`41` Must-Do PYQs + `9` 99%ile Boosters · Patterns 1–4).

![Chapter 06 Chemical Equilibrium concept map covering Kc/Kp, ICE tables, Le Chatelier, and van't Hoff](../../../assets/diagrams/ch06-equilibrium-map.png)

## Pattern 1 · Law of Mass Action & $K_c$–$K_p$ Relation
- $K_p = K_c (RT)^{\Delta n_g}$ where $\Delta n_g = n_{\text{gas, prod}} - n_{\text{gas, react}}$ ($R = 0.0821\ \mathrm{L\ atm\ mol^{-1}\ K^{-1}}$ or $0.0831\ \mathrm{L\ bar\ mol^{-1}\ K^{-1}}$).
- Pure solids and pure liquids have activity $1$ and are **omitted** from $K_c$ and $K_p$.
- **Manipulation rules:** Reverse equation $\implies 1/K$ | Multiply equation by $n \implies K^n$ | Add two equations $\implies K_1 \cdot K_2$.
- Reaction quotient $Q$ predicts direction: $Q < K$ (forward), $Q = K$ (equilibrium), $Q > K$ (reverse).

## Pattern 2 · ICE Tables & Degree of Dissociation ($\alpha$)
- For $\ce{A(g) <=> nB(g)}$ starting with $1\ \mathrm{mol}$: total moles $= 1 + (n-1)\alpha$.
- Vapour density relation: $\alpha = \dfrac{D - d}{(n - 1)d}$ ($D$: initial vapour density, $d$: equilibrium vapour density).
- Only use the approximation $1 - \alpha \approx 1$ when $K$ is very small ($\alpha < 0.05$).

## Pattern 3 · Le Chatelier's Principle
- **Adding inert gas at constant volume ($V$):** total $P$ rises, partial pressures unchanged $\implies$ **NO shift**.
- **Adding inert gas at constant pressure ($P$):** volume increases $\implies$ shifts toward **more gaseous moles**.
- **Catalyst:** speeds forward and reverse equally $\implies$ reaches equilibrium faster, **NO change in $K$ or composition**.
- **Temperature:** exothermic ($\Delta H < 0$): $T\uparrow$ shifts reverse ($K\downarrow$). Endothermic ($\Delta H > 0$): $T\uparrow$ shifts forward ($K\uparrow$).

## Pattern 4 · $\Delta G^\circ$ & van't Hoff Equation
- $\Delta G = \Delta G^\circ + RT\ln Q$; at equilibrium $\Delta G^\circ = -RT\ln K$.
- van't Hoff equation:
  $$\ln\frac{K_2}{K_1} = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$$

<div class="note-box">

**High-Yield Traps:** Thinking pressure or concentration changes $K$ (**only temperature changes $K$!**) · Including solids like $\ce{CaCO3(s)}$ in $K_p$ · Confusing inert gas addition at *constant V* (no shift) vs *constant P* (shifts to more gas moles) · Forgetting to divide by $\mathrm{kJ \to J}$ in van't Hoff.

</div>
