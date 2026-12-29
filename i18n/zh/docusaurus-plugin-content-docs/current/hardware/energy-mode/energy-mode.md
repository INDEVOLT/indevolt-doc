---
title: 能量管理
description: 了解储能系统如何管理电能，并选择适合你的用能模式
---

# 能量管理

:::note
本章的用能模式适用于各微储机型。
:::

能量管理用于控制储能系统在不同时间、不同用电条件下的充放电行为。  
通过合理选择用能模式，你可以决定**电能从哪里来、在什么时候使用，以及如何分配**，从而提升能源利用效率并降低用电成本。


## 能量管理能帮你做什么？

通过能量管理，你可以：

- 优先使用自家光伏发电，减少从电网购电  
- 在合适的时间为电池充电或放电  
- 根据用电习惯或电价变化优化用能成本  
- 在需要时手动或自动控制系统运行行为  

系统提供多种用能模式，以满足不同家庭和使用场景的需求。


## 用能模式概览

INDEVOLT 储能系统提供普通模式和智能模式两类用能模式。

import DocCardList from '@theme/DocCardList';
import useBaseUrl from '@docusaurus/useBaseUrl';

export function ModeCards({modes}) {
  const base = useBaseUrl('/docs/hardware/energy-mode/');
  const items = modes.map(([id, label]) => ({
    type: 'link',
    docId: 'hardware/energy-mode/' + id,
    href: base + id,
    label,
  }));
  return <DocCardList items={items} />;
}

**普通模式（基于本地）**

<ModeCards modes={[
  ['self-consumption', '自用优先'],
  ['charge-discharge-schedule', '自定义充放计划'],
  ['real-time-control', '实时控制'],
]} />

**智能模式（基于云）**

<ModeCards modes={[
  ['price-strategy', '动态电价优化'],
  ['AI-strategy', 'AI 策略'],
]} />
