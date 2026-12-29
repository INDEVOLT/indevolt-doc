---
title: Accessory replacement
description: Check UbiHub compatibility, replace the communication module and transfer settings and historical data in the INDEVOLT App.
---

# Accessory replacement

## Check compatibility with the main unit

Before buying or removing the module, check your model against the compatibility list for the UbiHub you intend to install.

| No. | Accessory | Compatible models |
| --- | --- | --- |
| 1 | UbiHub | SolidFlex 2000, SolidFlex 2000 Eco, PowerFlex 2000, PowerFlex 2000 Eco |

:::warning

- **Replacing the UbiHub changes the serial number (SN) of the main unit.** Record the original SN before replacement. Afterwards, replace both SN labels as shown in [Step 4](#sn-labels). The app will identify the unit by its **new SN**.
- Early versions of PowerFlex 2000 and SolidFlex 2000 do not support UbiHub replacement. If unsure, [contact INDEVOLT support](https://www.indevolt.com/pages/contact-us) with your model and original SN. Wait for confirmation before proceeding.
:::

## Meet the UbiHub

This guide explains how to replace the main unit’s UbiHub communication module, update accessory information and transfer device settings and historical data in the INDEVOLT App.

<video width="100%" controls>
  <source src="/video/accessory-replacement-guide.mp4" type="video/mp4" />
</video>

### Package contents

Check that the packaging is intact. Use the illustration to verify the model, quantities, screwdriver and new serial number labels.

<img src={require("./img/packing_list.png").default} alt="Package contents" width="960"/>

### Ports and communication options

Facing the UbiHub, look at the bottom edge. **LAN** is on the left and **RS485** on the right. Both use RJ45 sockets. Check the labels to avoid mixing them up.

<div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'1rem 2rem',marginBottom:'1.5rem'}}>
  <div style={{flex:'1 1 14rem',display:'flex',justifyContent:'center',overflow:'hidden',background:'white',borderRadius:'0.5rem'}}>
    <img src={require("./img/ubihub_front.jpg").default} alt="Ports and communication options" style={{width:'14rem',height:'22rem',objectFit:'cover',transform:'scale(1.48)'}} />
  </div>
  <div style={{flex:'3 1 24rem',minWidth:0}}>
    {[
      ['LAN','Connect to a router or switch via Ethernet','Wired connection','#lan'],
      ['RS485','Connect other RS485-compatible INDEVOLT devices by cable','Wiring','#rs485'],
      ['Wi-Fi','Connect to your home Wi-Fi network','Network setup','https://docs.indevolt.com/docs/app/add-device/#step-3-configure-the-network'],
      ['LoRa','Connect wirelessly to LoRa devices such as meters','Pair devices','https://docs.indevolt.com/docs/hardware/technical-note/lora/#procedure'],
      ['Bluetooth LE','Connect directly to your phone via Bluetooth LE without a home network','Direct connection','https://docs.indevolt.com/docs/app/profile/#8-direct-device-connection']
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

## Replacement procedure

### Step 1. Prepare

:::warning[Disconnect power before removal]
Follow the shutdown instructions for your model in [Powering on and off](../basic/power-on-off.md) to disconnect external inputs and shut down the unit. Verify that power is disconnected before removal.
:::

### Step 2. Remove the old module

**1. Remove the six screws**

Use the supplied screwdriver to remove the six mounting screws.

> Keep the screws for installing the new module.

<img src={require("./img/remove_screws.png").default} alt="Remove the six screws" width="360"/>

**2. Remove the old module**

Gently pull the module straight out along the slot.

<img src={require("./img/remove_module.png").default} alt="Remove the old module" width="360"/>

**3. Disconnect the communication cable**

Hold down the connector latch and gently unplug the cable.

<img src={require("./img/unplug_cable.png").default} alt="Disconnect the communication cable" width="360"/>

:::tip
Check that the screw holes on the new module align with the slot on the main unit. If they do not, stop and contact support. Never force the module into place.

<img src={require("./img/model_confirmation.png").default} alt="Check that the screw holes on the new module align with the slot on the main unit" width="360"/>
:::

### Step 3. Install the new module

**1. Connect the communication cable**

Plug the cable into the matching port on the new module and check that it is secure.

<img src={require("./img/connect_cable.png").default} alt="Connect the communication cable" width="360"/>

**2. Insert the new module**

Align the module with the slot and gently push it all the way in.

<img src={require("./img/install_module.png").default} alt="Insert the new module" width="360"/>

**3. Secure the module**

Refit the six screws and tighten them with the screwdriver.

<img src={require("./img/fasten_screws.png").default} alt="Secure the module" width="360"/>

**4. Check the installation**

Check the following items.

* The module is fully inserted.
* All screws are tight.
* The cover is secure and does not move.

<img src={require("./img/check_installation.png").default} alt="Check the installation" width="360"/>

### Step 4. Apply the new serial number labels {#sn-labels}

Use the supplied labels to cover the old serial number (SN) in both locations below. Leave all other nameplate information visible. The app will use the new SN to identify the unit.

* Original label at the top right of the unit

  <img src={require("./img/cover_sn1.png").default} alt="Original label at the top right of the unit" width="720"/>

* Original SN on the side nameplate

  <img src={require("./img/cover_sn2.png").default} alt="Original SN on the side nameplate" width="600"/>


## Complete replacement in the app

After checking the installation, restart the unit as directed for your model. Enable Bluetooth on your phone and keep it near the unit throughout the process.

### 1. Update accessory information

1. In the INDEVOLT App, open the settings for the affected device and tap **Accessory Replacement**.
2. Scan the **QR code on the new module**.
3. Tap **Next**, check the details on **Replacement Confirmation**, then tap **OK** if correct.
4. Wait for the system to update accessory information and automatically transfer device settings, including cluster settings, load source settings and linked devices.
5. When the app confirms the update, tap **Next**.

<img src={require("./img/accessory_replacement.png").default} alt="Accessory replacement" width="240"/>
<img src={require("./img/scan_qr_code.png").default} alt="Scan the QR code on the new module" width="240"/>
<img src={require("./img/accessory_info.png").default} alt="Update accessory information" width="240"/>
<img src={require("./img/confirm_replacement.png").default} alt="Tap Next, check the details on Replacement Confirmation, then tap OK if correct" width="240"/>
<img src={require("./img/connect_accessory.png").default} alt="Wait for the system to update accessory information and automatically transfer device settings, including cluster settings, load source settings and linked devices" width="240"/>
<img src={require("./img/connect_accessory_success.png").default} alt="When the app confirms the update, tap Next" width="240"/>

### 2. Transfer historical data

Historical data is transferred separately from settings. Choose one option.

- **Transfer now.** Tap **Start Migration**. The transfer runs automatically in the cloud. You can leave this page.
- **Transfer later.** Tap **Skip**. Start the transfer later from [Replacement History](#history).

<img src={require("./img/data_sync.png").default} alt="Transfer historical data" width="240"/>
<img src={require("./img/skip_data_sync.png").default} alt="Transfer later" width="240"/>

### 3. Reconnect to the network

For Wi-Fi, enter the network name (SSID) and password, tap **Set Up** and wait for confirmation.

For wired networks, see [LAN connection](#lan).

<img src={require("./img/wifi_settings.png").default} alt="Reconnect to the network" width="240"/>
<img src={require("./img/wifi_connected.png").default} alt="Reconnect to the network" width="240"/>

### 4. Verify replacement and view history {#history}

Go to **Settings** > **Accessory Replacement** and open **Replacement History**.

- Find the entry by time and check that device settings were transferred successfully.
- Check the progress and result of the historical data transfer here. If you skipped it, tap **Start Migration** in the corresponding entry.
- Return to the device page, confirm the device is online and check the cluster settings, load source and linked devices.

<img src={require("./img/replacement_history.png").default} alt="Verify replacement and view history" width="240"/>

## Peripheral connections

Only LAN and RS485 require cables. With ready-made cables that fit both ports, no crimping is needed.

:::warning[Disconnect power before wiring]
Verify that power is disconnected before wiring. Switch the unit back on only after wiring is complete. Check the port labels and never interchange LAN and RS485.
:::

### 1. LAN connection {#lan}

Connect the UbiHub **LAN** port to a router or switch with an Ethernet cable. After restarting, check the network connection.

To read data or control the device over the local network, see [Using Modbus](https://docs.indevolt.com/docs/hardware/open-data/modbus/#4-how-to-use).

### 2. RS485 connection {#rs485}

Connect the UbiHub **RS485** port to the **RS485** port of another INDEVOLT device that supports RS485.

#### RS485 pin assignment (RJ45) {#rs485-pins}

Refer to this section only when making or extending an RS485 cable. **The table applies only to the UbiHub RS485 port, never to the LAN port.**

RJ45 pins and T568B wire colors

> From left to right, the wire colors for each pin, the orientation of pins 1–8 and the eight individual wires.

Pin assignments

| Pin | Designation | Function |
| --- | --- | --- |
| 1 | GND | Shield ground |
| 2 | GND | Shield ground |
| 3 | N.C. | Unused |
| 4 | RS485 A | RS485 differential signal A |
| 5 | RS485 B | RS485 differential signal B |
| 6 | N.C. | Unused |
| 7 | DC 5 V | External device supply, maximum operating current 200 mA |
| 8 | DC 5 V | External device supply, maximum operating current 200 mA |

:::note
The example uses T568B wire colors. Check the pin numbers and connect pins 4 (A) and 5 (B) to terminals A and B respectively on the external device.

Shielded twisted pair cable is recommended. Pins 1 and 2 are for shield grounding.
:::
