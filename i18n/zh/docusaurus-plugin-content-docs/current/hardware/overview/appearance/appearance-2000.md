---
title: SF/PF2000 系列
description: SolidFlex / PowerFlex 2000（含 Eco）的外观结构、接口编号、按键操作和 LED 状态说明
---

适用型号为 SolidFlex 2000、PowerFlex 2000、SolidFlex 2000 Eco 和 PowerFlex 2000 Eco。图示为标准版主机。

<div className="appearance-port-layout">

<img src={require("../img/appearance.png").default} width="480"/>

| 序号 | 功能                                      |
| ---- | ----------------------------------------- |
| 1    | 运行状态LED                               |
| 2    | 开/关按键                                 |
| 3    | 无线模块                                  |
| 4    | MC4光伏输入接口1                          |
| 5    | MC4光伏输入接口2                          |
| 6    | MC4光伏输入接口3                          |
| 7    | MC4光伏输入接口4                          |
| 8    | 并网接口                                  |
| 9    | 备电接口                                  |
| 10   | 保护导体螺丝孔（保护导体截面积至少4 mm²） |
| 11   | 支架固定孔                                |

</div>

:::info
SolidFlex 2000 Eco 和 PowerFlex 2000 Eco 没有图中 4–7 号直流光伏输入口。其他接口位置请以所购设备的标识为准。
:::

**开关与按键**

| 项目 | 说明 |
| --- | --- |
| 开关机按键 | 按下后自动回弹。关机时长按 2 秒开机，开机时长按 2 秒关机。 |
| 重置蓝牙和 Wi-Fi | 开机时长按开关机按键 10 秒。 |
| 按键指示灯 | 绿灯亮表示设备正常运行，红灯亮表示电池管理系统（BMS）故障。 |

<span id="panel-controls-and-indicators" />

### LED 示意（含 Eco）

灯带支持调节亮度，可单独控制各灯珠，用于显示电量（SOC）和状态动画。

| 状态 | 灯带颜色 | LED 示意 | 显示逻辑 |
| --- | --- | --- | --- |
| 启动中 | 蓝色 | <img src={require("../img/led-starting.png").default} alt="蓝灯由中间向两端亮起" width="160" /> | 从中间向两端亮起，播放一次（2.5 秒）。 |
| 待机 | 蓝色 | — | 从底部向上按电量百分比点亮。 |
| 充电中 | 绿色 | <img src={require("../img/led-charging.png").default} alt="绿灯从当前电量位置向上点亮" width="160" /> | 从当前电量位置向上点亮。 |
| 放电中 | 蓝色 | <img src={require("../img/led-discharging.png").default} alt="蓝灯从当前电量位置向下熄灭" width="160" /> | 从当前电量位置向下熄灭。 |
| 关机中 | 蓝色 | <img src={require("../img/led-shutdown.png").default} alt="蓝灯从两端向中间收拢" width="160" /> | 从两端向中间收拢，播放一次（2.5 秒）。 |
| 云平台未连接 | 黄色 | <img src={require("../img/led-iot-failure.png").default} alt="云平台未连接时灯带显示黄色" width="47" /> | 待机时，灯带从底部向上显示当前电量。充电或放电时，灯带继续显示对应的充放电状态。 |
| 重置成功 | 蓝色 | <img src={require("../img/led-reset.png").default} alt="重置成功时蓝色灯带闪烁" width="47" /> | 灯带闪烁 3 次，间隔 500 毫秒。 |
| 故障 | 红色 | <img src={require("../img/led-fault.png").default} alt="故障时灯带显示红色" width="47" /> | 灯带从底部向上显示当前电量。故障显示优先级最高。 |

:::info[说明]

充放电动画循环播放，完整动画为 5 秒，单次最短 2 秒。

:::
