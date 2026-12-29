---
title: 配件更换
description: 核对 UbiHub 与主机的兼容性，更换通信配件，并在 INDEVOLT App 中迁移设备设置和历史数据。
---

# 配件更换

## 确认配件与主机是否兼容

购买或拆卸前，请同时核对主机型号和所购 UbiHub 的适配清单。

| 序号 | 配件名称 | 适用主机型号 |
| --- | --- | --- |
| 1 | UbiHub | SolidFlex 2000、SolidFlex 2000 Eco、PowerFlex 2000、PowerFlex 2000 Eco |

:::warning

- **更换 UbiHub 后，主机序列号（SN）会变更。更换前**，请记录主机原 SN。**更换后**，请按[步骤 4](#步骤-4-粘贴新的序列号标签)更换主机上的两处 SN 标签。此后，App 将通过**新 SN** 识别主机。
- 早期版本的 PowerFlex 2000 和 SolidFlex 2000 不支持更换 UbiHub。如不确定是否兼容，请[联系 INDEVOLT 技术支持](https://www.indevolt.com/pages/contact-us)，提供主机型号和原 SN，确认兼容后再进行更换。
:::

## 认识 UbiHub

本指南介绍如何更换微储主机的 UbiHub 通信配件，并在 INDEVOLT App 中更新配件信息、迁移设备设置和历史数据。

### 装箱清单

检查包装是否完好，并按下图核对配件型号、数量、螺丝刀和新序列号标签。

<img src={require("./img/packing_list.png").default} alt="UbiHub 装箱清单" width="960"/>

### 外观与通信方式

面向 UbiHub 正面，底部左侧为 **LAN**，右侧为 **RS485**。两个接口均为 RJ45，请按标识接线，避免混接。

<div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'1rem 2rem',marginBottom:'1.5rem'}}>
  <div style={{flex:'1 1 14rem',display:'flex',justifyContent:'center',overflow:'hidden',background:'white',borderRadius:'0.5rem'}}>
    <img src={require("./img/ubihub_front.jpg").default} alt="UbiHub 正面，底部左侧为 LAN，右侧为 RS485" style={{width:'14rem',height:'22rem',objectFit:'cover',transform:'scale(1.48)'}} />
  </div>
  <div style={{flex:'3 1 24rem',minWidth:0}}>
    {[
      ['LAN','通过网线连接路由器或交换机','有线连接','#lan'],
      ['RS485','通过通信线连接其他支持 RS485 的 INDEVOLT 设备','接线说明','#2-连接-rs485'],
      ['Wi-Fi','连接家庭无线网络','网络配置','https://docs.indevolt.com/zh/docs/app/add-device/#%E6%AD%A5%E9%AA%A4%E4%B8%89%E9%85%8D%E7%BD%AE%E7%BD%91%E7%BB%9C'],
      ['LoRa','无线连接支持 LoRa 的电表等设备','设备配对','https://docs.indevolt.com/zh/docs/hardware/technical-note/lora/#%E6%93%8D%E4%BD%9C%E6%AD%A5%E9%AA%A4'],
      ['Bluetooth LE','通过低功耗蓝牙直连手机，无需家庭网络','蓝牙直连','https://docs.indevolt.com/zh/docs/app/profile/#8-%E8%AE%BE%E5%A4%87%E7%9B%B4%E8%BF%9E']
    ].map(([name,usage,label,url],i) => (
      <div key={name} style={{padding:'0.75rem 0',borderTop:i?'1px solid var(--ifm-color-emphasis-200)':'none'}}>
        <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',flexWrap:'wrap',gap:'0.5rem'}}>
          <strong>{name}</strong>
          <a href={url} style={{fontSize:"0.9rem",whiteSpace:"nowrap"}}>{label} <span aria-hidden="true">→</span></a>
        </div>
        <div style={{marginTop:'0.15rem',color:'var(--ifm-color-emphasis-800)'}}>{usage}</div>
      </div>
    ))}
  </div>
</div>

## 更换流程

### 步骤 1. 准备

:::warning[拆卸前请先断电]
请按照[开机与关机](https://docs.indevolt.com/zh/docs/hardware/basic/power-on-off/)中对应机型的关机步骤断开外部输入并关机。确认设备已断电后再拆卸。
:::

### 步骤 2. 拆卸原配件

**1. 拆下固定螺丝**

使用包装内附带的螺丝刀拆下固定配件的 6 颗螺丝。

> 注意：请妥善保管螺丝，安装新配件时需要重新使用。

<img src={require("./img/remove_screws.png").default} alt="拆下六颗固定螺丝" width="360"/>

**2. 拆下原配件**

沿插槽方向平稳拉出配件。

<img src={require("./img/remove_module.png").default} alt="沿插槽拉出原配件" width="360"/>

**3. 断开通信线缆**

按住连接器上的卡扣，然后轻轻拔出通信线缆。

<img src={require("./img/unplug_cable.png").default} alt="按下卡扣拔出通信线缆" width="360"/>

:::tip
检查新配件的螺丝孔位是否与主机插槽匹配。若不匹配，请停止安装并联系技术支持，切勿强行装入。

<img src={require("./img/model_confirmation.png").default} alt="对照插槽和螺丝孔位" width="360"/>
:::

### 步骤 3. 安装新配件

**1. 连接通信线缆**

将通信线缆插入新配件对应的接口，并确保连接牢固。

<img src={require("./img/connect_cable.png").default} alt="插入通信线缆" width="360"/>

**2. 安装新配件**

将新配件与插槽对齐，并轻轻推入，直至完全安装到位。

<img src={require("./img/install_module.png").default} alt="推入新配件" width="360"/>

**3. 固定配件**

使用之前拆下的 6 颗螺丝重新固定配件，并使用螺丝刀将其拧紧。

<img src={require("./img/fasten_screws.png").default} alt="拧紧六颗螺丝" width="360"/>

**4. 检查安装情况**

确认以下项目：

* 配件已完全插入。
* 所有螺丝均已牢固拧紧。
* 盖板安装牢固，无松动现象。

<img src={require("./img/check_installation.png").default} alt="检查盖板" width="360"/>

### 步骤 4. 粘贴新的序列号标签

使用随附的新序列号（SN）标签覆盖以下两处的原序列号。请勿遮挡铭牌上的其他信息。App 将通过新序列号识别设备。

* 设备右上角的原序列号标签

  <img src={require("./img/cover_sn1.png").default} alt="主机右上角序列号位置" width="720"/>

* 设备侧面铭牌上的原序列号

  <img src={require("./img/cover_sn2.png").default} alt="侧面铭牌序列号位置" width="600"/>


## 在 App 中完成配件更换

确认安装牢固后，按对应机型的说明重新开机。打开手机蓝牙，操作期间请将手机放在设备附近。

### 1. 更新配件信息

1. 打开 INDEVOLT App，进入需要更换配件的设备设置页面，点击 **Accessory Replacement**（配件更换）。
2. 扫描**新配件上的二维码**。
3. 点击 **Next**（下一步），在 **Replacement Confirmation**（更换确认）页面核对信息，确认无误后点击 **OK**（确定）。
4. 等待系统更新配件信息并自动迁移设备设置，包括集群设置、负载来源设置及关联设备。
5. 页面提示更新成功后，点击 **Next**（下一步）。

<img src={require("./img/accessory_replacement.png").default} alt="配件更换入口" width="240"/>
<img src={require("./img/scan_qr_code.png").default} alt="扫描二维码" width="240"/>
<img src={require("./img/accessory_info.png").default} alt="配件信息" width="240"/>
<img src={require("./img/confirm_replacement.png").default} alt="更换确认" width="240"/>
<img src={require("./img/connect_accessory.png").default} alt="连接新配件" width="240"/>
<img src={require("./img/connect_accessory_success.png").default} alt="更新成功" width="240"/>

### 2. 迁移历史数据

设备设置和历史数据分开迁移。您可以选择以下任一方式。

- **立即迁移**。点击 **Start Migration**（开始迁移）。历史数据会在云端自动迁移，无需停留在当前页面。
- **稍后迁移**。点击 **Skip**（跳过）。之后可在[更换记录](#history)中启动迁移。

<img src={require("./img/data_sync.png").default} alt="启动历史数据迁移" width="240"/>
<img src={require("./img/skip_data_sync.png").default} alt="跳过迁移" width="240"/>

### 3. 重新连接设备网络

使用 Wi-Fi 时，输入网络名称（SSID）和密码，点击 **Set Up**（设置），等待页面提示连接成功。

如需使用有线网络，请参阅[连接 LAN](#lan)。

<img src={require("./img/wifi_settings.png").default} alt="设置无线网络" width="240"/>
<img src={require("./img/wifi_connected.png").default} alt="网络连接成功" width="240"/>

### 4. 确认更换结果及查看记录 {#history}

进入 **Settings**（设置）> **Accessory Replacement**（配件更换），打开 **Replacement History**（更换记录）。

- 根据更换时间找到本次记录，确认设备设置已迁移成功。
- 如果已启动历史数据迁移，可在此查看进度和结果。如果之前选择了跳过，点击对应记录中的 **Start Migration**（开始迁移）即可。
- 返回设备页面，确认设备已联网，并核对集群设置、负载来源和关联设备。

<img src={require("./img/replacement_history.png").default} alt="更换记录" width="240"/>

## 外设连接

仅在使用 LAN 或 RS485 时需要接线。使用与两端接口匹配的成品线缆时，无需自行压接水晶头。

:::warning[接线前请先断电]
确认设备已断电后再接线，接线完成后再开机。请按接口标识区分 LAN 和 RS485，切勿混接。
:::

### 1. 连接 LAN {#lan}

将网线一端插入 UbiHub 的 **LAN** 接口，另一端接入路由器或交换机。重新开机后，确认网络连接已建立。

如需通过局域网读取数据或控制设备，请参阅[Modbus 使用说明](https://docs.indevolt.com/zh/docs/hardware/open-data/modbus/#4-%E5%A6%82%E4%BD%95%E4%BD%BF%E7%94%A8)。

### 2. 连接 RS485

将 UbiHub 的 **RS485** 接口连接至其他支持 RS485 通信的 INDEVOLT 设备的 **RS485** 接口。

#### RS485 接口针脚定义（RJ45） {#3-rs485-接口针脚定义rj45}

仅在自行制作或延长 RS485 线缆时参考本节。**下表仅适用于 UbiHub 的 RS485 接口，不适用于 LAN 接口。**

<img src={require("./img/rj45_pin_assignment.png").default} alt="RJ45 水晶头针脚编号和 T568B 线序" width="620"/>

> 从左到右依次为：水晶头各针脚对应的线色、1～8 号针脚的排列方向、网线 8 芯展开示意。

针脚定义如下：

| 针脚 | 定义 | 功能 |
| --- | --- | --- |
| 1 | GND | 屏蔽接地 |
| 2 | GND | 屏蔽接地 |
| 3 | N.C. | 未使用 |
| 4 | RS485 A | RS485 差分信号 A |
| 5 | RS485 B | RS485 差分信号 B |
| 6 | N.C. | 未使用 |
| 7 | DC 5 V | 外接设备供电，最大工作电流 200 mA |
| 8 | DC 5 V | 外接设备供电，最大工作电流 200 mA |

:::note
图中线色以 T568B 线序为例。请按针脚编号核对接线，将 4 号针脚（A）和 5 号针脚（B）分别连接至外接设备的 A、B 信号端。

建议使用屏蔽双绞线。1、2 号针脚为屏蔽接地端。
:::
