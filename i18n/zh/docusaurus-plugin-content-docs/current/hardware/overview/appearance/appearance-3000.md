---
title: SF/PF3000 系列
description: SolidFlex / PowerFlex 3000（Hybrid、AC 及 Pro）的外观结构、接口编号、按键操作和 LED 状态说明
---

适用型号为 SolidFlex 3000 Hybrid、PowerFlex 3000 Hybrid、SolidFlex 3000 Hybrid Pro、SolidFlex 3000 AC、PowerFlex 3000 AC、SolidFlex 3000 AC Pro。

<div className="appearance-port-layout">

<img src={require("../img/appearance-3000.png").default} alt="SF/PF3000 系列外观及接口编号" width="520" />

| 序号 | 功能 |
| --- | --- |
| 1 | LED工作状态指示灯 |
| 2 | 开关机按钮 |
| 3 | 无线模块 |
| 4 | 光伏充电口 |
| 5 | 光伏充电口 |
| 6 | 光伏充电口 |
| 7 | 光伏充电口 |
| 8 | 并网口 |
| 9 | 备电口 |
| 10 | 保护接地孔 |
| 11 | 支架固定孔 |
| 12 | LAN接口 |
| 13 | RS485接口 |

</div>

:::info
图示为 Hybrid 机型。AC 和 AC Pro 机型没有图中的 4–7 号直流光伏输入口，其他接口位置请以所购设备的标识为准。
:::

**开关与按键**

| 项目 | 说明 |
| --- | --- |
| 开关机按键 | 按下后自动回弹。长按 2 秒开机或关机，LED 灯条播放对应动画。 |
| 按键指示灯 | 绿灯亮表示设备正常运行，红灯亮表示电池管理系统（BMS）故障。 |

<span id="panel-controls-and-indicators" />

### LED 示意

适用型号为 SolidFlex 3000 Hybrid、SolidFlex 3000 AC、PowerFlex 3000 Hybrid、PowerFlex 3000 AC、SolidFlex 3000 Hybrid Pro 和 SolidFlex 3000 AC Pro。图示机型为 SolidFlex 3000 Hybrid。

| 状态 | 灯带颜色 | LED 示意 | 显示逻辑 |
| --- | --- | --- | --- |
| 启动中 | 蓝色 | <img src={require("../img/led-3000-start.png").default} alt="蓝灯由中间向两端亮起" width="160" /> | 从中间向两端亮起，播放一次（2.5 秒）。 |
| 充电中 | 绿色 | <img src={require("../img/led-3000-charge.png").default} alt="绿灯从当前电量位置向上显示" width="160" /> | 从当前电量位置向上点亮。 |
| 放电中 | 蓝色 | <img src={require("../img/led-3000-discharge.png").default} alt="蓝色灯条从当前电量位置向下变化" width="160" /> | 从当前电量位置向下熄灭。 |
| 关机中 | 蓝色 | <img src={require("../img/led-3000-shutdown.png").default} alt="蓝灯从两端向中间收拢" width="160" /> | 从两端向中间收拢，播放一次（2.5 秒）。 |
| 故障 | 红色 | <img src={require("../img/led-3000-fault.png").default} alt="故障时 LED 灯带显示红色" width="40" /> | 灯带从底部向上显示当前电量（SOC）。故障显示优先级最高。 |

:::info[说明]

充放电动画循环播放，完整动画为 5 秒，单次最短 2 秒。

:::
