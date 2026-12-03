# 11 · 偏差：梅花闰月显示「闰六月」而非「-6月」

Status: wontfix
Spec: .scratch/tool-parity/spec.md（Implementation Decisions › 农历与时间口径）

## 现象

原站把农历月以字符串保存，闰月为负数，步骤文案直接显示成「-6月」。

## 本项目的做法

求和仍用带符号的闰月数（卦象与原站一致），但步骤文案显示「闰六月」。有意的**偏差**，仅显示层。

## Comments

- 2026-12-03 grill Q8 子项决定。
