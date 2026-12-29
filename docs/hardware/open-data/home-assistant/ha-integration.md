---
title: "Integration guide"
description: "Connect INDEVOLT to Home Assistant for local monitoring and automation."
toc_max_heading_level: 2
---

:::info[Note]

Home Assistant explains technical terms with dotted underlines. Examples for storage systems follow.

| Term | Note |
| --- | --- |
| SOC | Remaining battery charge as a percentage of usable capacity. |
| MPPT | Maximum power point tracking optimizes solar output. |
| Voc | Open-circuit voltage of a solar panel with no load connected. |
| CT | Current transformer for measuring line current. |
| AC coupling | Connection between a solar installation and storage via the AC side. |
| Bypass | The grid powers loads directly when operating conditions permit. |

:::

## Prerequisites {#prerequisite}

### 1️⃣ Home Assistant environment

Install Home Assistant following the [official installation guide](https://www.home-assistant.io/installation/) before proceeding.


### 2️⃣ Same local network

The device and the Home Assistant server must share a local network.


### 3️⃣ Find the device IP address

Power on the INDEVOLT device and verify that it has an IP address. Use one of the following methods.

**🧩 Method 1 – Router**

Sign in to the router and find the IP address in the connected devices list.


**🧩 Method 2 – INDEVOLT app**

Open device settings in the app.

<img src={require("../img/select-network.png").default} width="240"/>
<img src={require("../img/view_ip.png").default} width="240"/>


**🧩 Method 3 – UDP broadcast (advanced)**

1. Connect the computer to the same local network as the Wi-Fi device.  
2. Open the network debugging tool.  
3. Select **UDP** protocol.  
4. Select Local Host Addr.  
5. Set Local Host Port to **10000**.  
6. Tap **Open**.  

<img src={require("../img/udp-settings.png").default} width="120"/>

7. Under Remote, enter the broadcast address and port. **255.255.255.255:8099**  

<img src={require("../img/set-udp-remote.png").default} width="480"/>

8. Enter the AT command in the message box. **AT+IGDEVICEIP**  
9. Tap **Send**.  

<img src={require("../img/send-at-command.png").default} width="360"/>

10. INDEVOLT devices on the same network return their IP address and serial number (SN).

<img src={require("../img/udp-message.png").default} width="360"/>


### 4️⃣ Enable the local API

Verify that the local API is enabled on the INDEVOLT device.

OpenData has three modes. This integration currently supports only **HTTP** mode.

- HTTP
- HTTP Digest
- HTTPS (not yet supported)

Configure the local API in the INDEVOLT app.

<img src={require("../img/profile_page.png").default} width="200"/>
<img src={require("../img/scan_qr_code.png").default} width="200"/>
<img src={require("../img/connect_device.png").default} width="200"/>
<img src={require("../img/device_connected.png").default} width="200"/>
<img src={require("../img/select_local_api2.png").default} width="200"/>
<img src={require("../img/select_http.png").default} width="200"/>
<img src={require("../img/http.png").default} width="200"/>


### 5️⃣ Firmware requirements

Check that your firmware meets or exceeds the minimum versions below.

| Model | Minimum supported firmware |
| ---- | ---------------- |
| BK1600 / BK1600 Ultra          | V1.3.0A_R006.072_M4848_00000039     |
| SolidFlex 1200 | CMS: V140B.09.2035 |
| SolidFlex 2000/PowerFlex 2000 | CMS: V1406.07.002E   |
| SolidFlex 3000 Hybrid<br />SolidFlex 3000 AC<br />PowerFlex 3000 Hybrid<br />PowerFlex 3000 AC<br />SolidFlex 3000 AC Pro<br />SolidFlex 3000 Hybrid Pro | CMS: V140E.09.303D |


## Step 1. Download the INDEVOLT integration {#step1}

1. Visit the [GitHub repository](https://github.com/INDEVOLT/homeassistant-indevolt).
2. 2. Click **Code** > **Download ZIP**.  
    <img src={require("../img/download-zip.png").default} width="240"/>

3. Extract the ZIP file locally.

## Step 2. Locate the configuration directory {#step2}

- Home Assistant OS stores configuration in `/config`.
- For Home Assistant Container, locate `configuration.yaml` to find the configuration directory.

:::tip

The directory should contain the `configuration.yaml` file.

```
configuration directory/
└── configuration.yaml
```
:::


## Step 3. Create the custom integrations directory {#step3}

1. Open `config directory`.
2. Create the `custom_components` directory if missing.

```
config directory/
├── custom_components/
└── configuration.yaml
```

:::info
Place all custom integrations under `custom_components` so Home Assistant can find them.
:::

## Step 4. Add integration files {#step4}

Copy the entire extracted indevolt folder into `custom_components` .

```
config directory/
└── custom_components/
    ├── indevolt/
       ├── __init__.py
       ├── manifest.json
       ├── ...
```

## Step 5. Restart Home Assistant {#step5}

1. In the web interface select **Settings** > **System**.
   <img src={require("../img/select-ha-settings.png").default} width="720"/>

2. Click the restart icon at the top right.
    <img src={require("../img/click-restart-icon.png").default} width="480"/>

3. Tap **Restart Home Assistant**.
    <img src={require("../img/restart-ha.png").default} width="360"/>
   
4. Tap **RESTART**.
    <img src={require("../img/click-restart.png").default} width="360"/>
   

## Step 6. Add the integration to Home Assistant {#step6}

1. After restarting, open the web interface and select **Settings** > **Devices & services**.
   <img src={require("../img/select-device-service.png").default} width="720"/>

2. At the bottom right click **+ADD INTEGRATION**.
   <img src={require("../img/add-integration.png").default} width="180"/>

3. Search for the integration **indevolt**.
   <img src={require("../img/search-integration.png").default} width="360"/>

4. Configuration
   - **host** Device IP address from the router or app.
   - **scan_interval** Update interval. Recommended 5–30 seconds, default 30 seconds.

    <img src={require("../img/set-integration.png").default} width="300"/>

5. Tap **Submit** Complete the installation.  

6. The power module and battery details appear. Click **Skip and Finish** to finish setup.  

   - Each power module supports up to 5 batteries.  
   - Fields for missing batteries show None.  
   - Connected batteries display their serial numbers (SN) for identification.  

   <img src={require("../img/finish.png").default} width="360"/>

## View integration {#view-integration}

Open the INDEVOLT integration. After successful setup you will see devices and entities.
  <img src={require("../img/view-integration.png").default} width="360"/>
  <img src={require("../img/view-device.png").default} width="720"/>


## Update the integration

1. Download the latest integration package.  
2. Replace the files in `custom_components`/`indevolt` .  
3. Open the three-dot menu beside the existing device and select **Delete** to remove the device.  

   <img src={require("../img/delete-device.png").default} width="720"/>

4. Restart Home Assistant.  
5. Tap **Add Entry** and repeat the setup procedure to add the device again.


## Create an automation for real-time control

1. Open **Settings** > **Automations & Scenes**.  

   <img src={require("../img/automation.png").default} width="720"/>

2. Click the button at the bottom right **+ Create Automation**.  

   <img src={require("../img/create-automation1.png").default} width="720"/>

3. Select **Create New Automation**.  

   <img src={require("../img/create-automation2.png").default} width="360"/>

4. Tap **+ Add Trigger** and configure triggers as required.  

   <img src={require("../img/new-automation.png").default} width="540"/>

5. Tap **+ Add Action** Configure the device action.  

6. Search for “mode” and select **Set SolidFlex2000/PowerFlex2000 Work Mode**(example).  

   <img src={require("../img/search-mode.png").default} width="360"/>

7. Under **Target** click **+ Choose Device** and select the device from the list.  

   <img src={require("../img/choose-target1.png").default} width="720"/>
   <img src={require("../img/choose-target2.png").default} width="360"/>

8. Under **Work Mode** select **Real-Time Control** and configure **Status**, **Power** and **Target SOC**.  

   <img src={require("../img/set-mode1.png").default} width="360"/>
   <img src={require("../img/set-mode2.png").default} width="360"/>

9. Tap **Save** to finish the automation.


## FAQ

| Issue             | Solution                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| Integration missing from search results | Check the folder path `custom_components`/`indevolt`                             |
| Device unreachable         | 1. Verify the IP address.<br />2. Check network connectivity.                                 |
| No entity data           | 1. Check device power.<br />2. Check network connectivity.<br />3. Check logs for errors. |
