---
title: 快速上手
description: Indevolt 储能设备安装与首次使用指南
---

# 快速上手

请按铭牌上的型号选择对应的安装和首次开机步骤。

- [BK1600 系列](#quick-start-bk1600)
- [SF1200 系列](#quick-start-1200)
- [SF/PF2000 系列、SF/PF3000 系列](#quick-start-2000-3000)
- [SF3600 系列](#quick-start-3600)

:::warning[注意]
操作前请阅读[安全须知](./safety.md)。
:::

## BK1600 系列 {#quick-start-bk1600}

适用于 BK1600 和 BK1600 Ultra。两款均使用内置电池。

### 装箱清单 {#packing-list-bk1600}

BK1600 和 BK1600 Ultra 均配有主机、用户说明书、交流电源线、MC4 转 PV 线和 MC4 拆卸工具。下图以 BK1600 为例。

<div style={{ position: 'relative', width: '480px', maxWidth: '100%', containerType: 'inline-size' }}>
  <img src={require("./img/packing-bk1600.png").default} alt="BK1600 主机和通用配件装箱图" style={{ display: 'block', width: '100%', margin: 0 }} />
  <figure style={{ position: 'absolute', inset: '0 4% 0 56%', margin: 0, textAlign: 'center' }}>
    <img src={require("./img/cigarette-lighter-to-pv-cable.png").default} alt="" style={{ position: 'absolute', top: '83%', left: '50%', transform: 'translate(-50%, -50%)', width: '82%', margin: 0 }} />
    <figcaption style={{ position: 'absolute', top: '92.5%', width: '100%', color: 'var(--ifm-color-emphasis-700)', fontSize: '2.65cqw', lineHeight: 1.2 }}>
      Cigarette lighter to PV cable*1 (BK1600 only)
    </figcaption>
  </figure>
</div>

### 安装

#### 设备尺寸 {#dimensions-bk1600}

BK1600 和 BK1600 Ultra 的整机外形尺寸均为 300 × 215 × 250 mm（宽 × 深 × 高）。

<img src={require("./overview/img/appearance-bk1600.png").default} alt="BK1600 系列外形尺寸图，宽 300 mm、深 215 mm、高 250 mm" width="520" />

#### 安装步骤 {#installation-bk1600}

1. 选择有遮挡且通风的位置。室内和室外均可放置，注意避开阳光直射、雨淋和积雪。
2. 将主机直立放在坚硬、平整的地面上，确认放置稳固后再接线。

<img src={require("./img/install-bk1600-placement.png").default} alt="BK1600 系列放置示意，室外放置时应有遮挡" width="580" style={{ maxWidth: '100%', height: 'auto' }} />

### 连接电缆

以下并网接线步骤适用于 BK1600 和 BK1600 Ultra。插图以 BK1600 为例。

#### 第 1 步：连接家用电源

找到主机的**并网接口（Grid in/out）**。该接口在[设备接口图](#dimensions-bk1600)中标为 **5 号**。用原装交流电源线将它接到家用电源插座。插头样式因地区而异，建议选用负载较轻的回路。

:::warning[接线前]
连接交流电源线前，请确认设备已关机，且光伏输入尚未连接。
:::

<img src={require("./img/bk1600-connect-grid.png").default} alt="用原装交流电源线将 BK1600 的并网接口接到家用插座" width="420" />

#### 第 2 步：连接太阳能板

1. 先将太阳能板安装到选定位置，再用随附的光伏线缆接到主机的光伏输入口。
2. 接线前确认每路光伏输入的开路电压（Voc）**低于 60 V**。光伏输入的最大电流为 **16 A**，建议每路所接太阳能板的功率在 **350–550 W**。
3. 同一组内的太阳能板应具有一致的最大工作电压和最大工作电流。并联时，整组仍须满足单路输入的电压和电流限制。**禁止将两块或更多太阳能板串联**，以免输入电压超过 60 V 并损坏设备。

<img src={require("./img/bk1600-connect-pv.png").default} alt="用随附的光伏线缆将太阳能板接到 BK1600 的光伏输入口" width="420" />

### 交流耦合

BK1600 Ultra 在并网模式下，可将微型逆变器的交流输出接到主机的**离网交流插座（AC Socket）**。该插座在[设备接口图](#dimensions-bk1600)中标为 **3 号**。微型逆变器的交流输出不得超过 **800 W**，超过时设备会断开连接。

### 开机 {#power-on-bk1600}

先将船型开关拨到 **ON**，再将旋转开关转到所需挡位。选择 **ON-GRID** 启动并网模式，选择 **PORTABLE** 启动离网模式。

| 第一步：允许开机 | 第二步：选择并网模式 | 或选择离网模式 |
| --- | --- | --- |
| ![船型开关拨至 ON](./img/bk1600-manual-rocker-on.png) | ![旋转开关转至 ON-GRID](./img/bk1600-manual-on-grid.png) | ![旋转开关转至 PORTABLE](./img/bk1600-manual-portable.png) |
| 船型开关拨至 **ON** | 旋转开关转至 **ON-GRID** | 旋转开关转至 **PORTABLE** |

开机后，可在 INDEVOLT App 中添加设备并查看运行状态。

### INDEVOLT App {#indevolt-app-bk1600}

通过 INDEVOLT App，您可以：

- 实时监控设备运行状态和当前功率
- 查看电池电量和充放电状态
- 查看每日/每周/每月/每年的发电与用电统计
- 配置能源策略、计划任务，并执行固件升级

📥 首次使用时，请先完成 [App 下载、账号注册和设备设置](../app/installation.md)。

---

## SF1200 系列 {#quick-start-1200}

适用于 **SolidFlex 1200**。

### 装箱清单

SolidFlex 1200 的包装包含主机、用户说明书、3 m 交流电源线、Wi-Fi 天线、MC4 拆卸工具，以及墙面固定件、可调支脚和螺钉。

{[
  {
    title: 'Power Module',
    items: [
      ['Power module × 1', 260, 160],
      ['AC power cable × 1 (3 m)', 770, 160],
      ['User manual × 1', 1170, 160, 140],
      ['Mounting brackets × 2', 1500, 160],
      ['MC4 connector removal tool (excluding AC models)', 1945, 160],
      ['Adjustable feet × 4', 245, 575],
      ['M5 × 60 self-drilling screws × 2', 765, 575],
      ['M4 × 20 screws × 2', 1180, 575],
      ['M4 × 8 screws × 3', 1485, 575, 140],
      ['Wi-Fi antenna', 1835, 575],
    ],
  },
  {
    title: 'Expansion Battery (Optional)',
    items: [
      ['Expansion battery × 1', 275, 1300],
      ['Mounting brackets × 2', 825, 1300],
      ['M5 × 60 self-drilling screws × 2', 1290, 1300],
      ['M4 × 20 screws × 2', 1645, 1300],
      ['M4 × 8 screws × 3', 1945, 1300, 140],
    ],
  },
].map(({title, items}) => (
  <div key={title} lang="en" style={{ maxWidth: '740px', margin: '1.25rem 0' }}>
    <p style={{ fontWeight: 700, marginBottom: '0.75rem' }}>{title}</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem 0.5rem' }}>
      {items.map(([label, x, y, cropInset = 0]) => (
        <figure key={label} style={{ margin: 0, textAlign: 'center' }}>
          <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '480 / 310', maxWidth: '150px', margin: '0 auto 0.35rem' }}>
            <div style={{ position: 'absolute', inset: y === 575 ? '23% 0 0' : 0, overflow: 'hidden', clipPath: `inset(0 ${Number(cropInset) / 480 * 100}%)` }}>
              <img
                src={require("./img/packing-solidflex-1200.png").default}
                alt=""
                style={{ position: 'absolute', width: `${2180 / 480 * 100}%`, maxWidth: 'none', left: `${(240 - Number(x)) / 480 * 100}%`, top: 0, transform: `translateY(-${(Number(y) + (y === 575 ? 71 : 0)) / 1833 * 100}%)`, margin: 0 }}
              />
            </div>
          </div>
          <figcaption style={{ fontSize: '0.875rem', lineHeight: 1.3 }}>{label}</figcaption>
        </figure>
      ))}
    </div>
  </div>
))}

### 安装

#### 选择安装位置

- 避开阳光直射、火源、爆炸性物品及可能被水淹的位置。建议在海拔低于 2000 m 的地点使用。
- 根据堆叠配置预留安装空间。主机尺寸为 **425 × 195 × 260 mm**，背部散热器与墙面至少保留 **30 mm**。
- 准备十字螺丝刀、锤子、电钻、直径 **8 mm** 的钻头和水平仪。

<img src={require("./img/solidflex-1200-clearance.png").default} alt="设备背部散热器与墙面至少留出 30 mm" width="340" />

#### 堆叠与固定

1. 在最底层扩展电池包底部安装四个支脚，用水平仪检查并调节支脚，使电池包保持水平。

   <img src={require("./img/solidflex-1200-feet.png").default} alt="在最底层扩展电池包底部装上四个支脚" width="310" />

   <img src={require("./img/solidflex-1200-level.png").default} alt="用水平仪检查并调节支脚高度" width="420" />
2. 取下主机底部接口的保护盖，再取下中间电池包顶部和底部接口的保护盖。保留最底层电池包底部的保护盖。

   <img src={require("./img/solidflex-1200-covers.png").default} alt="主机和中间电池包接口保护盖的拆卸位置" width="570" />
3. 依次堆叠两个扩展电池包，将主机放在最上方，对接相邻模块的对应接口。

   <img src={require("./img/solidflex-1200-stack.png").default} alt="两个扩展电池包在下，主机在上" width="310" />
4. 用 M4 十字螺钉将 L 形墙面支架固定在主机正下方的电池包两侧，再用 M4 十字螺钉固定主机与扩展电池包。

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '190px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-brackets.png").default} alt="L 形支架在电池包上的固定位置" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>固定 L 形支架</figcaption>
     </figure>
     <figure style={{ width: '430px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-module-fixing.png").default} alt="主机与扩展电池包两侧的 M4 螺钉固定点" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>固定主机与扩展电池包</figcaption>
     </figure>
   </div>
5. 在墙面标出两侧的孔位，用直径 **8 mm** 的钻头钻约 **60 mm** 深的孔。敲入塑料膨胀管，再用十字螺丝刀将 **M5 × 60** 螺钉穿过 L 形支架拧入墙面。

   <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '700px', margin: '1rem auto' }}>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall.png").default} alt="通过两侧 L 形支架标记墙面孔位" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>标记墙面孔位</figcaption>
     </figure>
     <figure style={{ width: '330px', maxWidth: '100%', margin: 0, textAlign: 'center' }}>
       <img src={require("./img/solidflex-1200-wall-fastening.png").default} alt="将 M5 × 60 螺钉穿过 L 形支架拧入墙面" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'contain', margin: 0 }} />
       <figcaption>将支架固定到墙面</figcaption>
     </figure>
   </div>

### 电气连接

接线前，请根据下图确认主机上的接口位置。

<img src={require("./overview/img/led-1200-switch-diagram.png").default} alt="SolidFlex 1200 主机两侧的接口编号示意图" width="520" />

{/* 暂时隐藏 SF1200 系列接口对照表
| 图中编号 | 接口 | 用途 |
| --- | --- | --- |
| 2 | Wi-Fi 天线接口 | 安装随附的 Wi-Fi 天线 |
| 3–6 | MC4 光伏输入 | 连接太阳能板 |
| 7 | 并网接口 | 连接随附的交流电源线 |
| 8 | 备电接口（Backup） | 并网时可用于接入微型逆变器 |
| 10 | 保护接地点 | 由电工接地 |
*/}

#### 连接 Wi-Fi 天线、电网和太阳能板

1. 将 Wi-Fi 天线装到 **2 号接口**，确保天线附近无遮挡。
2. 用随附的交流电源线将 **7 号并网接口**接到**带保护接地的家用插座**。也可由电工通过机壳上的 **10 号保护接地点**接地。拆下设备侧交流连接器前，先断开供电，再用一字螺丝刀解除锁扣。

   <img src={require("./img/solidflex-1200-ac-wifi.png").default} alt="Wi-Fi 天线位置及交流电源线连接" width="560" />
3. 接光伏前，核对每路的开路电压 **Voc < 60 V**、短路电流 **Isc < 20 A**。建议光伏线缆长度不超过 **3 m**，以减少传输损耗。
4. 将太阳能板接到 **3–6 号光伏接口（PV1 至 PV4）**。四路输入各有独立的 MPPT。以四块太阳能板为例，每块板接一路，正负极接到同一路 PV 输入的对应 MC4 端子。

   <img src={require("./img/solidflex-1200-pv.png").default} alt="四块太阳能板分别连接 PV1 至 PV4 的正负端子" width="520" />

下图展示单相和三相家庭电力系统的接入方式。并网时，默认交流输出上限为 **800 W**。如需提高至 **1200 W**，先由合格电工检查安装，再通过 INDEVOLT App 提交申请。

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-single-phase-diagram.png").default} alt="单相家庭电力系统接入示例" width="620" />
  <figcaption>单相家庭电力系统接入示例</figcaption>
</figure>

<figure style={{ maxWidth: '620px', margin: '1rem auto', textAlign: 'center' }}>
  <img src={require("./img/solidflex-1200-grid-three-phase-diagram.png").default} alt="三相家庭电力系统接入示例" width="620" />
  <figcaption>三相家庭电力系统接入示例</figcaption>
</figure>

#### 接入已有微型逆变器

在并网模式下，可将微型逆变器的交流输出接到 **8 号备电接口（Backup）**。断开阈值为 **2400 W**，可在 INDEVOLT App 中调整。超过设定阈值后，设备会断开与微型逆变器的连接。

<img src={require("./img/solidflex-1200-coupling.png").default} alt="微型逆变器的交流输出接到设备备电接口" width="620" />

### 开机

在关机状态下，长按图中的 **ON/OFF 按键** 2 秒。

<div style={{ position: 'relative', width: '600px', maxWidth: '100%' }}>
  <img src={require("./img/power-on-1200.png").default} alt="SolidFlex 1200 开机示意图：长按 ON/OFF 按键，开机后绿灯常亮" style={{ display: 'block', width: '100%', margin: 0 }} />
  <svg aria-hidden="true" viewBox="0 0 1774 887" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
    <path d="M 553 326 L 368 497 L 582 405 L 580 350 L 558 326 Z" fill="white" />
    <path d="M 553 326 L 368 497 L 582 405" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
</div>

开机后，可在 INDEVOLT App 中查看设备状态。

### INDEVOLT App {#indevolt-app-1200}

通过 INDEVOLT App，您可以：

- 实时监控设备运行状态和当前功率
- 查看电池电量和充放电状态
- 查看每日/每周/每月/每年的发电与用电统计
- 配置能源策略、计划任务，并执行固件升级

📥 首次使用时，请先完成 [App 下载、账号注册和设备设置](../app/installation.md)。

---

## SF/PF2000 系列、SF/PF3000 系列 {#quick-start-2000-3000}

适用于 SF/PF2000 系列（含 Eco），以及 SF/PF3000 系列的 Hybrid、AC 和相应 Pro 型号。

### 装箱清单

**电源模块 ：**

<img src={require("./img/power-packing-list.png").default} width="800"/>

**电池模块（可选） ：**

<img src={require("./img/battery-packing-list.png").default} width="800"/>

> 💡 **型号差异提示**：**无 PV 端口**的机型（AC / Eco 机型）不包含 MC4 工具。

---

### 安装

下文为支持扩展电池包的机型提供堆叠安装示例。请按所购型号核对装箱清单、安装尺寸和固定方式。

#### 选择安装位置

- 请勿在阳光直射、火源或易爆物品附近安装各模块。
- 确保安装位置远离洪水等潜在危险。
- 建议在海拔 2000 m 以下的环境中使用。

#### 测量间距

为散热和安全绝缘预留足够空间。

1. 根据待安装的设备配置选择合适的安装空间。

<img src={require("./img/system-size.png").default} width="720"/>

:::info 💡 型号差异提示：容量计算示例

上图以主机内置电池 2016 Wh 为例，分别展示加装 0–5 个 PFA2000 或 PFA4000 后的系统总容量。图中按单个 PFA2000 为 2016 Wh、单个 PFA4000 为 4032 Wh 计算。

**查看其他型号** · [全部主机型号及内置电池容量](./overview/product-models.md#主机型号对照表) · [全部扩展电池包型号及容量](./overview/product-models.md#battery-pack-generations)

请按所购型号和版本核对容量。可加装的电池包数量以主机规格为准。

:::

2. 设备尺寸信息：

<img src={require("./img/device-size.png").default} width="600"/>



注意：以下组件不包含在包装内。请确保在安装和电气连接前准备就绪。

<img src={require("./img/tools.png").default} width="480"/>

#### 安装步骤

以下步骤以一个电源模块和两个电池模块的安装为例。

1. 在扩展电池底部安装四个支撑脚。
   <img src={require("./img/installation-step1.png").default} width="360"/>

2. 设备背部（散热器区域）必须保持至少 30 mm 的最小间隙，以确保充分通风和高效散热。
   <img src={require("./img/installation-step2.png").default} width="360"/>

3. 调节设备底部四个支撑脚的高度，确保设备处于水平位置，并使用水平仪进行校准。
   <img src={require("./img/installation-step3.png").default} width="480"/>

4. 取下电源模块底部的保护盖，以及中间电池模块顶部和底部的保护盖。

   <img src={require("./img/installation-step4.png").default} width="600"/>

   :::warning

   安装底部电池包时，请保持橡胶塞原位，以防止进水损坏。

   请注意不要取下最底部扩展电池的保护盖，以免损坏设备！
   :::

5. 将扩展电池包依次堆叠，电源模块置于顶部，并连接两个对应的连接器。
   <img src={require("./img/installation-step5.png").default} width="300"/>

6. 使用 M4 十字盘头螺丝将 L 形墙壁支架固定在电源模块下方第一个扩展电池的两侧。
   <img src={require("./img/installation-step6.png").default} width="300"/>

7. 电源模块和电池模块安装完成后，使用 M4 十字盘头螺丝将两个模块固定。

   <img src={require("./img/installation-step7.png").default} width="480"/>

8. 在两侧标记钻孔位置，使用 φ8 钻头钻孔，深度为 60 mm。

   <img src={require("./img/installation-step8.png").default} width="480"/>

9. 用锤子将 M5×60 自攻螺丝的塑料胀塞敲入孔中，然后用十字螺丝刀将 M5×60 自攻螺丝拧紧固定到 L 形墙壁支架上。
   <img src={require("./img/installation-step9.png").default} width="480"/>

   本产品包含一个双重隔离变压器，符合安全要求，无需测量方阵接地绝缘电阻或检测方阵故障电流。

:::info

电源连接必须接入已接地的插座，否则存在触电风险。或者，应将外壳接地。接地点如下图所示。

<img src={require("./img/installation-step10.png").default} width="240"/>

:::

### 电气连接

#### 连接电缆

:::info 💡 型号差异提示

以下 PV 连接说明仅适用于有 PV 端口的机型。

Eco 和 AC 机型请参见下方「交流耦合连接」。

{/* 暂时隐藏：SFA4000Pro 的接法见下方「SFA4000Pro 电池包连接太阳能板」。 */}

:::

以下步骤以配备四块太阳能板的系统安装为例。

<img src={require("./img/connect-cables.png").default} width="960"/>

:::info 💡 型号差异提示：并网馈电功率

下列型号的标准交流输出功率限制为 **800 W**。经合格电工检查并确认装置符合现行安全要求后，可在 INDEVOLT 应用中申请提升功率。

- **SolidFlex 3000 Hybrid、SolidFlex 3000 AC、SolidFlex 3000 Hybrid Pro 和 SolidFlex 3000 AC Pro** 可申请提升至 **3000 W**。

- **SolidFlex 2000/Eco 和 PowerFlex 2000/Eco** 的功率上限可提升至 **2400 W**。
:::

#### 步骤 1：连接电网

1. 使用随附的带安全插头的电源线，将电源模块连接到家中的电源插座。

<img src={require("./img/connect-grid.png").default} alt="使用交流电源线将电源模块连接到家用插座" width="720" style={{clipPath: "polygon(0 0, 55% 0, 55% 34%, 100% 34%, 100% 100%, 0 100%)"}} />

#### 步骤 2：连接太阳能板

下图以四路光伏输入的主机为例，每路有独立的 MPPT，用于调节太阳能板的发电功率。请按[主机技术参数](./tech-specs/power-tech-specs.md)核对所购型号的路数和输入限制。

- 开路电压（Voc）：每个 PV 输入 < 60 V
- 短路电流（Isc）：每个 PV 输入 < 20 A

:::info 💡 型号差异提示

- **SolidFlex 3000 Hybrid、SolidFlex 3000 Hybrid Pro** 的接线说明要求每路光伏输入的短路电流（Isc）低于 **22 A**。

:::

- 为获得最佳效率，我们建议太阳能线缆长度不超过 3 m，以减少传输损耗。

- 组件的正极（+）和负极（–）端子必须连接到同一个 PV 输入。

  <img src={require("./img/connect-pv.png").default} width="480"/>

:::warning

注意：
当电池模块发生故障时，系统将锁定。该锁定无法自动恢复，需要专业售后服务处理。经专业售后确认满足要求后，系统功能方可恢复。

:::

{/* 暂时隐藏 SFA4000Pro 接线小节。恢复时同时启用本页两处入口。

#### SFA4000Pro 电池包连接太阳能板 {#sfa4000pro-solar-connection}

将符合规格的太阳能板接到 **SFA4000Pro 电池包的太阳能板输入口（MC4）**。电池包通过扩展接口与兼容主机相连。这两路光伏用于给 SFA4000Pro 自身充电。

SFA4000Pro 有两路独立的 MPPT，每路输入电压范围为 15–60 V DC，最大输入功率为 750 W ±5%。接线前请核对[电池包技术参数](./tech-specs/battery-tech-specs.md)。配套主机为 SolidFlex 3600 AC、SolidFlex 3000 Hybrid Pro 和 SolidFlex 3000 AC Pro。

*/}

#### 电力系统

该设备可用于单相或三相家庭系统：

<img src={require("./img/electricity-system.png").default} width="720"/>

### 交流耦合连接

如果您已有微型逆变器，可通过交流耦合将其交流输出接入支持该功能的主机。接线前请按型号核对接入端口、运行模式和功率限制。额定或最大输入功率与断开阈值是不同的参数，请按对应型号的说明确认断开条件。

:::info[说明]
AC / Eco 机型没有直流光伏输入端口，光伏组件需通过微型逆变器接入。
:::

| 型号 | 接入端口 | 交流耦合输入规格或接入限制 |
| --- | --- | --- |
| SolidFlex 2000、PowerFlex 2000（均含 Eco） | 备电接口（Backup） | 额定输入 **2400 W** |
| SolidFlex 3000 Hybrid、SolidFlex 3000 AC、PowerFlex 3000 Hybrid、PowerFlex 3000 AC、SolidFlex 3000 Hybrid Pro、SolidFlex 3000 AC Pro | 备电接口（Backup） | 并网额定输入 **3000 W**，离网额定输入 **1200 W** |

<img src={require("./img/AC-coupled Connection 1.png").default} width="480"/>

<img src={require("./img/AC-coupled Connection 2.png").default} width="480"/>
### 开机

在关机状态下长按 ON/OFF 按键 2 秒。下图以 SF/PF2000 系列为例。

<img src={require("./img/power-on.png").default} alt="SF/PF2000 系列开关机按键位置" width="360" />
<img src={require("./img/power-on-led-state.png").default} alt="SF/PF2000 系列启动时的 LED 灯条" width="240" />

### INDEVOLT App {#indevolt-app-2000-3000}

通过 INDEVOLT App，您可以：

- 实时监控设备运行状态和当前功率
- 查看电池电量和充放电状态
- 查看每日/每周/每月/每年的发电与用电统计
- 配置能源策略、计划任务，并执行固件升级

📥 首次使用时，请先完成 [App 下载、账号注册和设备设置](../app/installation.md)。

---

## SF3600 系列 {#quick-start-3600}

下列安装及接线说明适用于 **SolidFlex 3600 AC**。

### 装箱清单 {#packing-list-3600-ac}

**主机及配件**

主机、用户说明书、3 m 交流电源线、墙面固定件、可调支脚、M5 × 60 自攻螺钉、M4 × 20 螺钉、M4 × 8 螺钉、PV-IN AC 接线端子。

![SolidFlex 3600 AC 官网主机装箱图](./img/packing-3600-ac.png)

**扩展电池包及配件（选配）**

扩展电池包，另配墙面固定件和螺钉。固定件和螺钉的数量请按随电池包提供的装箱清单核对。

![SolidFlex 3600 AC 选配电池模块装箱示例](./img/packing-3600-ac-battery.png)

### 安装

选择干燥、有遮挡的位置，避开阳光直射、火源和可能积水的区域。

#### 设备尺寸 {#dimensions-3600-ac}

**SolidFlex 3600 AC 主机**的外形尺寸为 **425 × 260 × 300 mm**（宽 × 深 × 高）。

![SolidFlex 3600 AC 主机外形尺寸图](./img/dimensions-3600-ac.png)

#### 安装步骤 {#installation-3600-ac}

以下以一台 SolidFlex 3600 AC 主机和两个扩展电池包为例。

1. 在最底层的扩展电池包底部装上四个支脚。

   ![在扩展电池包底部安装四个支脚](./img/install-3600-ac-feet.png)

2. 在设备背部散热器与墙面之间至少预留 **30 mm**。如果随设备的安装指南要求更大的间距，请按随附指南预留。

   ![设备背部与墙面之间的散热间距](./img/install-3600-ac-clearance.png)

3. 用水平尺检查设备是否水平，调整四个支脚的高度，直到设备放置平稳。
4. 拆下主机底部和中间电池包上下两端的接口保护盖。保留最底层电池包底部的橡胶保护盖。
5. 对准对应接口，依次堆叠扩展电池包，最后将主机放在顶部。

   <img src={require("./img/install-3600-ac-stack.png").default} alt="主机位于顶部，下方依次堆叠两个扩展电池包" width="250" />

6. 用 M4 十字螺钉将 L 形墙面支架装在紧邻主机下方的扩展电池包两侧，再用 M4 十字螺钉固定相邻模块。
7. 标记两侧墙面孔位，用直径 **8 mm** 的钻头钻深 **60 mm** 的孔。
8. 将塑料膨胀套装入孔内，用 M5 × 60 自攻螺钉将 L 形支架固定到墙面。

   <img src={require("./img/install-3600-ac-bracket-v3.png").default} alt="将 L 形支架固定到墙面" width="560" />

### 电气连接

电气连接由合格电工完成。先完成保护接地，再通过图中 **5 号 GRID IN/OUT** 接口连接电网。光伏组件通过逆变器接入时，使用对应的交流耦合接口。

<img src={require("./overview/img/appearance-3600-ac.png").default} alt="SolidFlex 3600 AC 接口示意，2 号为开关机按键、5 号为并网接口、6 号为 PV-IN AC、7 号为备电接口" width="520" />

### 交流耦合

接入第三方单相并网光伏逆变器时，请使用上图中的 **6 号 PV-IN AC 接口**。

交流耦合输入功率在并网时不得超过 **4600 W**，在离网时不得超过 **1800 W**。

如下图所示，右侧太阳能板产生的直流电经光伏逆变器转换为交流电，再通过 **PV-IN AC** 接口接入左侧的 SolidFlex 3600 AC 主机。

<img src={require("./img/ac-coupling-3600-ac.png").default} alt="SolidFlex 3600 AC 与第三方并网光伏逆变器、太阳能板及家庭负载的交流耦合示意图" width="600" />

{/* 来源：SolidFlex 3600 AC 英文说明书 A0，第 6.3 节，页脚第 15 页（PDF 第 17 页）。并网 4.6 kW，离网 1.8 kW。 */}

{/* 暂时隐藏：配套使用 SFA4000Pro 时，见[SFA4000Pro 电池包接线](#sfa4000pro-solar-connection)。 */}

### 开机 {#power-on-3600-ac}

确认接线和固定件安装完毕后，在关机状态下长按图中的 **ON/OFF 按键** 2 秒。

<img src={require("./img/power-on-3600-ac.png").default} alt="SolidFlex 3600 AC 开机示意图：按下 ON/OFF 按键，蓝色指示灯从中间向两端点亮" width="600" />

开机后，可在 INDEVOLT App 中查看设备状态。

<span id="indevolt-app"></span>

### INDEVOLT App

通过 INDEVOLT App，您可以：

- 实时监控设备运行状态和当前功率
- 查看电池电量和充放电状态
- 查看每日/每周/每月/每年的发电与用电统计
- 配置能源策略、计划任务，并执行固件升级

📥 首次使用时，请先完成 [App 下载、账号注册和设备设置](../app/installation.md)。
