---
title: "LoRa connection guide"
description: "Connecting LoRa devices to your storage system"
---

# LoRa connection guide

## What is LoRa?

LoRa (Long Range) is a low power wide area network (LPWAN) technology. Spread spectrum modulation transmits signals over a wider frequency band for high receiver sensitivity and strong interference resistance.

LoRa allows devices to communicate over long distances without a home network or complex setup. It provides a dedicated wireless link between devices.  

Devices exchange information automatically. For example, a meter sends household consumption data to the storage system, which adjusts charging and discharging in the background.

**Key features**

- Long range. In ideal conditions such as open countryside, signals can travel 10–20 km or more.
- Low power. Sensor batteries can last several years or even a decade.
- High capacity. One gateway can serve thousands of devices.
- Low module and network deployment costs.


## LoRa and Wi-Fi

Home Wi-Fi provides fast internet for browsing and video, but uses more power. Many devices lose functionality if the network fails.  

LoRa sends small amounts of data such as energy use and device status. It is slower but has longer range, uses little power and works even when the home network is down.

Wi-Fi provides internet access while LoRa lets devices communicate directly.


## Use cases

- Weak network or limited Wi-Fi coverage, such as basements and attics
- Strong interference, such as equipment rooms and power stations


## Supported devices

If firmware is older than the minimum version in the table, update it in device settings in the INDEVOLT app.

<table><thead>
  <tr>
    <th>Devices</th>
    <th>Model</th>
    <th>Minimum firmware version</th>
  </tr></thead>
<tbody>
  <tr>
    <td rowSpan="5">Storage unit</td>
    <td>BK1600</td>
    <td>CMS: V1406.0B.1047</td>
  </tr>
  <tr>
    <td>SolidFlex 1200</td>
    <td>CMS: V140B.09.2035</td>
  </tr>
  <tr>
    <td>SolidFlex 2000<br />PowerFlex 2000<br />SolidFlex 2000 Eco<br />PowerFlex 2000 Eco</td>
    <td>CMS: V1406.07.002B</td>
  </tr>
  <tr>
    <td>PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC</td>
    <td>CMS: V140C.09.3038</td>
  </tr>
  <tr>
    <td>SolidFlex 3600 AC</td>
    <td>CMS: V140C.09.3038</td>
  </tr>
  <tr>
    <td rowSpan="2">Meter</td>
    <td>MR1-D5-WR</td>
    <td>V1.4.09_R00B.082_M051A_00000037</td>
  </tr>
  <tr>
    <td>MR3-D5-WR</td>
    <td>V1.4.09_R01C.0D2_M0515_00000016</td>
  </tr>
  <tr>
    <td>Near-infrared meter reader</td>
    <td>NIR-3</td>
    <td>V1.4.09_R016.082_M0000_0000001E</td>
  </tr>
  <tr>
    <td>P1 meter reader</td>
    <td>P1-2WR</td>
    <td>V1.4.06_R021.0B2_MP12WR_000000061</td>
  </tr>
</tbody>
</table>


## Procedure


### Connect a LoRa device

:::info Preparation
Check these conditions first.
- The storage unit has been added in the INDEVOLT app and is switched on and online.  
- The LoRa device is installed and powered.  
:::

1. In the INDEVOLT app, tap + at the top right of Devices and select the device to add. This example uses a meter.
   
   <img src={require("./img/click_add_device.png").default} width="200"/>
   <img src={require("./img/select_lora_device.png").default} width="200"/>

2. Scan the QR code on the meter. Once recognized, tap **Connect device**.
   <img src={require("./img/scan_qr_code.png").default} width="200"/>
   <img src={require("./img/connect_device.png").default} width="200"/>

3. Select **LoRa wireless connection**, choose the storage unit to link, tap **Link** and wait for the connection.  

   <img src={require("./img/select_lora.png").default} width="210"/>
   <img src={require("./img/select_bind_device.png").default} width="200"/>
   <img src={require("./img/connecting_device.png").default} width="200"/>
   <img src={require("./img/connected_device.png").default} width="200"/>


4. Verify the connection

   Tap the meter under Devices, then open settings at the top right<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>and select **Network settings**. Verify that the connection method is **LoRa wireless connection**.

   <img src={require("./img/tap_device.png").default} width="210"/>
   <img src={require("./img/device_setting.png").default} width="200"/>
   <img src={require("./img/network_setting.png").default} width="200"/>
   <img src={require("./img/network_info_lora.png").default} width="200"/>

   The icon at the top right of the device card also indicates Wi-Fi or LoRa.
   <img src={require("./img/lora_icon.png").default} width="210"/>


### Switch between Wi-Fi and LoRa

Follow these steps to change the connection.

1. Open the meter under Devices and tap settings at the top right<img src={require("./img/settings_icon.png").default} width="30" style={{verticalAlign: "middle"}}/>and select **Network settings**. At the bottom tap **Change connection method**.
    <img src={require("./img/tap_device.png").default} width="210"/>
    <img src={require("./img/device_setting.png").default} width="200"/>
    <img src={require("./img/network_setting.png").default} width="200"/>
    <img src={require("./img/switch_connection_method.png").default} width="200"/>

2. Tap **Connect device** and select **Wi-Fi connection**.
   <img src={require("./img/connect_device.png").default} width="200"/>
   <img src={require("./img/select_wifi.png").default} width="210"/>

3. Choose a Wi-Fi network, complete setup and wait for connection.
   <img src={require("./img/configure_wifi.png").default} width="200"/>
   <img src={require("./img/connecting_wifi.png").default} width="200"/>
   <img src={require("./img/connected_wifi.png").default} width="200"/>

4. Return to device details and open **Network settings** to confirm that the connection is now Wi-Fi. 
   <img src={require("./img/network_info_wifi.png").default} width="200"/>
