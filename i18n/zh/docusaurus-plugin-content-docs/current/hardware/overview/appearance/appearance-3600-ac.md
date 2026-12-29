---
title: SF3600 系列
description: SolidFlex 3600 AC 的外观结构、接口编号、按键操作和 LED 状态说明
---

### SolidFlex 3600 AC

<div className="appearance-port-layout">

<img src={require("../img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC外观及接口编号" width="520" />

| 序号 | 功能 |
| --- | --- |
| 1 | LED工作状态指示灯 |
| 2 | 开关机按钮 |
| 3 | LAN接口 |
| 4 | RS485接口 |
| 5 | 并网口 |
| 6 | PV-IN AC（交流耦合输入口） |
| 7 | 备电口 |
| 8 | 保护接地孔 |

</div>

**开关与按键**

| 项目 | 说明 |
| --- | --- |
| 开关机按键 | 按下后自动回弹。长按 2 秒开机或关机，完全关机后指示灯熄灭。 |
| 其他开机方式 | 支持 AC 唤醒开机。 |

<span id="panel-controls-and-indicators" />

### SolidFlex 3600 AC LED 示意

灯带用于显示充放电状态和当前电量（SOC）。

| 状态 | 灯带颜色 | LED 示意 | 显示逻辑 |
| --- | --- | --- | --- |
| 放电中 | 蓝色 | <img src={require("../img/led-3600-ac-discharge.png").default} alt="放电时蓝灯从当前电量位置向下渐灭" width="80" /> | 从当前电量位置向下逐渐熄灭。 |
| 充电中 | 绿色 | <img src={require("../img/led-3600-ac-charge.png").default} alt="充电时绿灯从当前电量位置向上点亮" width="80" /> | 从当前电量位置向上点亮至 100%。 |
| 启动中 | 蓝色 | <img src={require("../img/led-3600-ac-start.png").default} alt="启动时蓝灯从中间向两端点亮" width="80" /> | 从中间向两端点亮。 |
| 关机中 | 蓝色 | <img src={require("../img/led-3600-ac-shutdown.png").default} alt="关机时蓝灯从两端向中间点亮" width="80" /> | 从两端向中间点亮。 |
| 待机 | 蓝色 | <img src={require("../img/led-3600-ac-standby.png").default} alt="待机时以蓝灯显示当前电量" width="60" /> | 显示当前电量。 |
| 深度待机 | 蓝色（亮度降低） | <img src={require("../img/led-3600-ac-deep-standby.png").default} alt="深度待机时蓝色灯带变暗" width="60" /> | 设备进入深度休眠，灯带变暗，功耗降低。 |
| 电量过低 | 蓝色 | <img src={require("../img/led-3600-ac-low-battery.png").default} alt="电量过低时灯带底部显示蓝色" width="60" /> | 电池电量即将耗尽，请尽快充电。 |
| 故障 | 红色 | <img src={require("../img/led-3600-ac-fault.png").default} alt="发生故障时灯带显示红色" width="60" /> | 设备发生故障或异常，请在 INDEVOLT App 中查看。 |

#### 状态指示灯

| 指示灯 | 图标 | 常亮 | 熄灭 | 闪烁 |
| --- | --- | --- | --- | --- |
| Wi-Fi/LAN | <img src={require("../img/led-3600-wifi.png").default} alt="Wi-Fi/LAN 图标" width="56" /> | Wi-Fi 或 LAN 已连接 | Wi-Fi 或 LAN 未连接 | 正在进行 OTA 升级 |
| 并网 | <img src={require("../img/led-3600-grid.png").default} alt="并网图标" width="56" /> | 已连接电网 | 未连接电网 | 电网故障 |
| 备电/PV-IN AC | <img src={require("../img/led-3600-backup.png").default} alt="备电/PV-IN AC 图标" width="56" /> | 运行正常 | 未连接或未启用 | 输出或输入故障 |
| 电表/CT | <img src={require("../img/led-3600-meter.png").default} alt="电表/CT 图标" width="56" /> | 电表或 CT 已连接 | 电表或 CT 未连接 | — |
