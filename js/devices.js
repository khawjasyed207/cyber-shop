/* ==========================================================================
   Cyber Hardware Lab — Device Catalogue Data
   Edit device entries, categories, or photo filenames below without changing
   the HTML/CSS layout. Every path is relative for GitHub Pages subpath safety.
   ========================================================================== */

(function (global) {
  "use strict";

  var CATEGORIES = [
    {
      id: "network-devices",
      name: "Network Devices",
      summary: "Portable travel routers and handheld Ethernet diagnostic testers for lab segmentation and cabling verification."
    },
    {
      id: "hacking-security-lab",
      name: "Hacking & Security Lab Devices",
      summary: "Authorised hardware research tools for protocol analysis, defensive demonstrations, and embedded lab education."
    },
    {
      id: "electronics-debugging",
      name: "Electronics & Debugging",
      summary: "Logic analysers, oscilloscopes, and SWD/JTAG probes for inspecting microcontroller firmware and bus signals."
    },
    {
      id: "radio-digital-forensics",
      name: "Radio & Digital Forensics",
      summary: "Software-defined radio receivers and hardware write blockers for spectrum monitoring and evidence preservation."
    },
    {
      id: "hardware-authentication",
      name: "Hardware Authentication",
      summary: "FIDO2/WebAuthn, PIV, and OpenPGP security keys for phishing-resistant multi-factor authentication."
    }
  ];

  var DEVICES = [
    /* ── 1. Network Devices ─────────────────────────────────────────────── */
    {
      id: "gl-inet-gl-mt3000",
      name: "GL.iNet GL-MT3000 (Beryl AX)",
      categoryId: "network-devices",
      category: "Network Devices",
      shortRole: "travel router",
      summary: "Pocket-sized Wi-Fi 6 travel router running OpenWrt for isolated lab networks and encrypted VPN tunnels.",
      image: "images/devices/gl-inet-gl-mt3000.jpg",
      pendingFilename: "images/devices/gl-inet-gl-mt3000.jpg",
      imageCredit: "OpenWrt Table of Hardware (CC BY-SA 4.0)",
      whatItDoes: "The GL-MT3000 (Beryl AX) creates a private, firewall-protected local network behind untrusted hotel, campus, or conference Wi-Fi and Ethernet drops. Built on OpenWrt, it lets technicians segment test devices onto their own subnet and route traffic cleanly through WireGuard or OpenVPN tunnels.",
      features: [
        "Dual-band Wi-Fi 6 (AX3000) with a 2.5G WAN port and 1G LAN port",
        "Pre-installed OpenWrt firmware with configurable firewall zones and VLANs",
        "Hardware-accelerated WireGuard and OpenVPN client/server support",
        "Physical side toggle switch assignable to instant VPN or AdGuard Home control"
      ],
      practicalExample: "Set up an isolated lab subnet during a workshop so test laptops and IoT boards stay separated from the venue Wi-Fi while sharing one encrypted WireGuard uplink.",
      compatibility: "Compatible with any Ethernet or Wi-Fi client (Windows, macOS, Linux, iOS, Android); powered via USB-C (5V/3A) and includes a USB 3.0 port for local storage or tethering.",
      uses: ["travel router", "OpenWrt", "WireGuard", "OpenVPN", "VLAN", "network segmentation", "Wi-Fi 6", "2.5G WAN"]
    },
    {
      id: "gl-inet-gl-axt1800",
      name: "GL.iNet GL-AXT1800 (Slate AX)",
      categoryId: "network-devices",
      category: "Network Devices",
      shortRole: "travel router",
      summary: "Dual-band Wi-Fi 6 travel router with three Gigabit ports and microSD storage for portable lab deployments.",
      image: null,
      pendingFilename: "images/devices/gl-inet-gl-axt1800.jpg",
      imageCredit: "",
      whatItDoes: "The GL-AXT1800 (Slate AX) functions as a portable OpenWrt gateway for fieldwork, remote troubleshooting, and classroom labs. Its extra Gigabit LAN ports allow multiple wired test hosts, Raspberry Pis, or diagnostic probes to sit behind a single managed firewall.",
      features: [
        "Wi-Fi 6 (AX1800) with 1 Gigabit WAN port and 2 Gigabit LAN ports",
        "OpenWrt operating system with LuCI web interface and SSH administration",
        "Built-in WireGuard and OpenVPN support for encrypted site-to-lab links",
        "USB 3.0 and microSD card slot for local configuration backups or shared lab files"
      ],
      practicalExample: "Connect a wired packet-capture appliance and a test laptop to the two LAN ports while bridging upstream Wi-Fi to observe DHCP and DNS behaviour safely.",
      compatibility: "Standard IEEE 802.11ax/ac/n Wi-Fi and RJ45 Ethernet; powered by USB-C (5V/4A recommended) and manageable from any modern web browser.",
      uses: ["travel router", "OpenWrt", "Gigabit Ethernet", "VPN", "lab gateway", "Wi-Fi 6", "microSD"]
    },
    {
      id: "netally-linkrunner-at-3000",
      name: "NetAlly LinkRunner AT 3000",
      categoryId: "network-devices",
      category: "Network Devices",
      shortRole: "Ethernet network tester",
      summary: "Rugged handheld Ethernet and fiber auto-tester for verifying switch ports, PoE load, and cable integrity.",
      image: null,
      pendingFilename: "images/devices/netally-linkrunner-at-3000.jpg",
      imageCredit: "",
      whatItDoes: "The NetAlly LinkRunner AT 3000 helps network engineers and lab technicians validate copper and fiber links in seconds. It identifies the connected switch, VLAN, and port via LLDP/CDP, verifies Power over Ethernet (PoE) under real load, and runs wiremap and ping/TCP connectivity checks.",
      features: [
        "10G-capable RJ45 copper and SFP/SFP+ fiber link verification",
        "TruePower loaded PoE testing up to 90W (IEEE 802.3af/at/bt)",
        "Automatic switch, slot, port, and VLAN discovery via CDP, LLDP, and EDP",
        "Touchscreen AutoTest profiles with cloud or local PDF test reporting"
      ],
      practicalExample: "Plug into an unlabelled wall jack in a teaching lab to confirm which switch port and VLAN it terminates on and verify 802.3bt PoE delivery before mounting an access point.",
      compatibility: "Supports twisted-pair RJ45 cabling (Cat5e/6/6A/8) and standard SFP/SFP+ optical transceivers; operates standalone without requiring a laptop.",
      uses: ["Ethernet tester", "PoE", "LLDP", "CDP", "VLAN discovery", "cable wiremap", "switch diagnostics", "SFP"]
    },
    {
      id: "fluke-networks-linkiq",
      name: "Fluke Networks LinkIQ Cable+Network Tester",
      categoryId: "network-devices",
      category: "Network Devices",
      shortRole: "cable and network tester",
      summary: "Handheld cable qualifier and network tester that validates cabling performance up to 10GBASE-T alongside switch and PoE diagnostics.",
      image: null,
      pendingFilename: "images/devices/fluke-networks-linkiq.jpg",
      imageCredit: "",
      whatItDoes: "The Fluke Networks LinkIQ measures frequency-based cable performance from 100BASE-TX up to 10GBASE-T while also checking live switch connectivity. Instead of only testing pin continuity, it calculates whether installed cabling can reliably carry multi-gigabit speeds and identifies fault distances.",
      features: [
        "Frequency-based cable qualification up to 10GBASE-T with distance-to-fault",
        "Wiremap testing for split pairs, opens, shorts, and miswires using remote IDs",
        "Nearest switch name, port, VLAN, and advertised speed detection",
        "PoE class verification and load test up to Class 8 (90W)"
      ],
      practicalExample: "Qualify an older Cat6 patch run between two lab racks to confirm whether it passes 2.5G/5G/10G noise margins and locate a crimped connector 14 metres down the run.",
      compatibility: "Works with unshielded and shielded RJ45 twisted-pair cabling; exports detailed PDF certification-style reports via Fluke LinkWare PC software on Windows.",
      uses: ["cable tester", "10GBASE-T", "wiremap", "PoE load test", "LinkWare", "network troubleshooting"]
    },

    /* ── 2. Hacking & Security Lab Devices ──────────────────────────────── */
    {
      id: "flipper-zero",
      name: "Flipper Zero",
      categoryId: "hacking-security-lab",
      category: "Hacking & Security Lab Devices",
      shortRole: "handheld hardware multitool",
      summary: "Portable multi-protocol hardware tool for inspecting sub-GHz radio, NFC, RFID, infrared, and GPIO signals in authorised labs.",
      image: "images/devices/flipper-zero.jpg",
      pendingFilename: "images/devices/flipper-zero.jpg",
      imageCredit: "Turbospok via Wikimedia Commons (CC BY-SA 4.0)",
      whatItDoes: "Flipper Zero packs several common benchtop interfaces—sub-GHz transceiver, 13.56 MHz NFC, 125 kHz RFID, infrared transceiver, iButton 1-Wire, and 3.3V GPIO—into a pocket device with an open-source firmware ecosystem. In defensive education, students use it to observe how everyday wireless protocols, badges, and serial buses work.",
      features: [
        "Sub-GHz frequency analyser and signal reader (300–928 MHz regional bands)",
        "13.56 MHz NFC and 125 kHz LF RFID tag reader for protocol inspection",
        "USB-to-UART/SPI/I2C bridge and 3.3V logic-level GPIO header",
        "Infrared learning receiver and FIDO U2F token mode over USB"
      ],
      practicalExample: "Use the built-in Frequency Analyzer and UART terminal in a classroom lab to measure an ISM-band weather sensor's carrier frequency and read serial boot logs from a microcontroller board.",
      compatibility: "Connects to Windows, macOS, Linux, iOS, and Android via USB-C or Bluetooth LE with the official qFlipper and Flipper Mobile companion apps; stores logs on microSD.",
      uses: ["sub-GHz", "NFC", "RFID", "infrared", "GPIO", "UART bridge", "U2F", "protocol inspection"]
    },
    {
      id: "hak5-usb-rubber-ducky",
      name: "Hak5 USB Rubber Ducky",
      categoryId: "hacking-security-lab",
      category: "Hacking & Security Lab Devices",
      shortRole: "USB keyboard emulation device for authorised lab demonstrations",
      summary: "Programmable USB HID keyboard emulator used in authorised labs to demonstrate endpoint hardening and automate repetitive setup.",
      image: null,
      pendingFilename: "images/devices/hak5-usb-rubber-ducky.jpg",
      imageCredit: "",
      whatItDoes: "The Hak5 USB Rubber Ducky enumerates to a host computer as a standard USB Human Interface Device (HID) keyboard rather than a mass-storage drive. In security awareness training and authorised blue-team labs, instructors use it to demonstrate why OS USB device-control policies, screen locking, and HID allowlisting matter, as well as to automate repetitive provisioning steps.",
      features: [
        "USB-A and USB-C dual-connector enclosure for modern and legacy test hosts",
        "Hardware HID keyboard emulation programmable with DuckyScript",
        "MicroSD storage for switching between authorised lab demonstration profiles",
        "Supports VID/PID configuration for testing USB device allowlist policies"
      ],
      practicalExample: "Demonstrate in an endpoint-hardening lab how a Windows or Linux USB device-control policy detects and blocks an unapproved HID keyboard identifier before any keystrokes are accepted.",
      compatibility: "Works with USB-A and USB-C hosts running Windows, macOS, or Linux; profiles are compiled locally in a browser or offline encoder and stored on microSD.",
      uses: ["USB HID", "endpoint hardening", "USB allowlisting", "security awareness", "lab automation", "DuckyScript"]
    },
    {
      id: "great-scott-gadgets-cynthion",
      name: "Great Scott Gadgets Cynthion",
      categoryId: "hacking-security-lab",
      category: "Hacking & Security Lab Devices",
      shortRole: "USB protocol analyser and development tool",
      summary: "Open-source FPGA-based USB protocol analyser and test instrument supporting Low, Full, and High Speed USB.",
      image: "images/devices/great-scott-gadgets-cynthion.jpg",
      pendingFilename: "images/devices/great-scott-gadgets-cynthion.jpg",
      imageCredit: "Great Scott Gadgets — cynthion repository (BSD 3-Clause)",
      whatItDoes: "Cynthion is an all-in-one open-hardware USB test instrument powered by a Lattice ECP5 FPGA and three USB-C/A target and control ports. Using the Packetry desktop analyser or LUNA Python framework, engineers capture real-time USB traffic without software-side distortion, prototype custom USB peripherals, and audit USB device descriptors.",
      features: [
        "Passive hardware USB 2.0 protocol capture (Low, Full, and High Speed 480 Mbps)",
        "Three isolated USB ports (Control, Aux, Target) with USB-A and USB-C passthrough",
        "Reconfigurable Lattice ECP5 FPGA supporting LUNA gateware and Facedancer",
        "Dual Pmod expansion headers for connecting external logic or status peripherals"
      ],
      practicalExample: "Place Cynthion inline between a workstation and a newly built embedded USB peripheral, then open Packetry to inspect enumeration descriptors and SOF timing.",
      compatibility: "Open-source host tools (Packetry, LUNA, Facedancer) run on Linux, macOS, and Windows via Python and USB-C; hardware and gateware are openly documented.",
      uses: ["USB analyser", "Packetry", "LUNA", "FPGA", "USB descriptors", "protocol debugging", "open hardware"]
    },
    {
      id: "great-scott-gadgets-greatfet-one",
      name: "Great Scott Gadgets GreatFET One",
      categoryId: "hacking-security-lab",
      category: "Hacking & Security Lab Devices",
      shortRole: "embedded electronics interface",
      summary: "Open-hardware Hi-Speed USB peripheral for interfacing a host computer directly with SPI, I2C, UART, JTAG, and GPIO buses.",
      image: null,
      pendingFilename: "images/devices/great-scott-gadgets-greatfet-one.jpg",
      imageCredit: "",
      whatItDoes: "GreatFET One acts as a Swiss Army knife between your laptop's Python environment and bare hardware buses on a workbench. Built around a dual-core NXP LPC4330 microcontroller with Hi-Speed USB, it lets engineers read SPI flash chips, talk to I2C sensors, bit-bang custom protocols, and build add-on daughterboards called Neighbors.",
      features: [
        "Hi-Speed USB (480 Mbps) interface driven by an NXP LPC4330 dual-core MCU",
        "Native Python API for SPI, I2C, UART, JTAG, ADC, DAC, and GPIO control",
        "Expandable 80-pin Neighbor header system for custom test shields",
        "Open-source firmware, schematics, and PCB design files"
      ],
      practicalExample: "Connect GreatFET One to an evaluation board's SPI flash chip in a firmware lab to read back and verify the stored bootloader checksum via Python.",
      compatibility: "Requires Linux, macOS, or Windows with Python 3 and libusb/greatfet host packages; interfaces with 3.3V logic targets (level-shift for 1.8V or 5V boards).",
      uses: ["SPI", "I2C", "UART", "JTAG", "GPIO", "Python hardware", "firmware verification", "open hardware"]
    },

    /* ── 3. Electronics & Debugging ─────────────────────────────────────── */
    {
      id: "raspberry-pi-debug-probe",
      name: "Raspberry Pi Debug Probe",
      categoryId: "electronics-debugging",
      category: "Electronics & Debugging",
      shortRole: "microcontroller debugging accessory",
      summary: "Compact, low-cost USB-to-SWD and USB-to-UART debug adapter powered by the RP2040 microcontroller.",
      image: "images/devices/raspberry-pi-debug-probe.jpg",
      pendingFilename: "images/devices/raspberry-pi-debug-probe.jpg",
      imageCredit: "Raspberry Pi Documentation (CC BY-SA 4.0)",
      whatItDoes: "The Raspberry Pi Debug Probe gives embedded developers an official, plug-and-play CMSIS-DAP debugger and serial console over a single USB cable. It replaces fragile jumper setups when flashing firmware, setting breakpoints in OpenOCD/GDB, or reading UART debug output from Raspberry Pi Pico and other Arm Cortex-M boards.",
      features: [
        "Standard CMSIS-DAP over USB for Arm Serial Wire Debug (SWD)",
        "Simultaneous USB-to-UART serial bridge with TX/RX indicator LEDs",
        "Includes 3-pin JST-SH debug cables with both female and male 0.1-inch header leads",
        "Powered by RP2040 with open-source firmware and protective transparent case"
      ],
      practicalExample: "Attach the 3-pin SWD and UART leads to a Raspberry Pi Pico to step through C/C++ firmware in VS Code while viewing live serial telemetry.",
      compatibility: "Driverless CMSIS-DAP and CDC UART support on Linux, macOS, and Windows; works with OpenOCD, probe-rs, pyOCD, and 3.3V Arm Cortex-M targets.",
      uses: ["SWD", "CMSIS-DAP", "UART", "OpenOCD", "GDB", "RP2040", "microcontroller debugging", "firmware"]
    },
    {
      id: "saleae-logic-8",
      name: "Saleae Logic 8",
      categoryId: "electronics-debugging",
      category: "Electronics & Debugging",
      shortRole: "logic analyser",
      summary: "Eight-channel USB logic analyser and mixed-signal recorder for decoding digital buses and capturing analogue waveforms.",
      image: "images/devices/saleae-logic-8.jpg",
      pendingFilename: "images/devices/saleae-logic-8.jpg",
      imageCredit: "Myself248 via Wikimedia Commons — Logic 8 PCB view (CC BY-SA 2.0)",
      whatItDoes: "Saleae Logic 8 captures high-speed digital transitions and optional analogue voltages across eight channels simultaneously, streaming recordings directly to your desktop. Its protocol analysers automatically decode SPI, I2C, UART, CAN, and 1-Wire traffic so you can spot timing glitches, wrong baud rates, or missing acknowledgements.",
      features: [
        "8 digital channels up to 100 MS/s (plus analogue capture up to 10 MS/s)",
        "Supports 1.2V to 5.5V CMOS logic thresholds across mixed-voltage systems",
        "Built-in protocol decoders for SPI, I2C, UART, CAN, I2S, and custom Python HLA",
        "Cross-platform Logic 2 desktop software with long-duration USB streaming"
      ],
      practicalExample: "Probe SDA and SCL lines on an unresponsive sensor board to verify pull-up rise times and confirm whether the target device acknowledges its 7-bit I2C address.",
      compatibility: "Connects via USB to Windows, macOS, and Linux running Saleae Logic 2 software; safe for 1.2V–5.5V digital signals (photo shows internal Logic 8 PCB assembly).",
      uses: ["logic analyser", "I2C", "SPI", "UART", "CAN", "protocol decoding", "timing analysis", "hardware debugging"]
    },
    {
      id: "digilent-analog-discovery-3",
      name: "Digilent Analog Discovery 3",
      categoryId: "electronics-debugging",
      category: "Electronics & Debugging",
      shortRole: "USB electronics test instrument",
      summary: "Pocket USB mixed-signal oscilloscope, waveform generator, logic analyser, and programmable power supply in one enclosure.",
      image: null,
      pendingFilename: "images/devices/digilent-analog-discovery-3.jpg",
      imageCredit: "",
      whatItDoes: "The Digilent Analog Discovery 3 puts an entire electronics bench into a USB-C device paired with WaveForms software. Students and hardware engineers use it to inspect analogue signals, sweep filter frequency responses, power breadboard circuits, and decode digital buses from one unified interface.",
      features: [
        "2-channel differential oscilloscope (125 MS/s, 14-bit) and 2-channel waveform generator",
        "16-channel digital logic analyser and pattern generator at up to 125 MS/s",
        "Dual programmable DC power supplies (±0.5V to ±5V) with USB-C host connection",
        "Spectrum analyser, impedance analyser, and Bode plot network tools in WaveForms"
      ],
      practicalExample: "Use the waveform generator and oscilloscope together to run a Bode frequency sweep on a low-pass RC filter and verify its -3 dB cutoff point.",
      compatibility: "USB-C connection to Windows, macOS, and Linux (x86_64 and Arm/Raspberry Pi) using the free Digilent WaveForms application and SDK.",
      uses: ["oscilloscope", "waveform generator", "logic analyser", "Bode plot", "WaveForms", "power supply", "electronics lab"]
    },
    {
      id: "segger-j-link-base",
      name: "SEGGER J-Link BASE",
      categoryId: "electronics-debugging",
      category: "Electronics & Debugging",
      shortRole: "embedded firmware debug probe",
      summary: "Industry-standard JTAG and SWD debug probe for fast firmware flashing, Real-Time Transfer logging, and multi-architecture debugging.",
      image: null,
      pendingFilename: "images/devices/segger-j-link-base.jpg",
      imageCredit: "",
      whatItDoes: "SEGGER J-Link BASE connects a workstation to embedded microcontrollers over JTAG or SWD for deterministic debugging and high-speed flash programming. It supports thousands of Arm Cortex, RISC-V, and PIC32 chips and provides RTT (Real-Time Transfer) so firmware can stream diagnostic logs with minimal timing impact.",
      features: [
        "Broad MCU support across Arm Cortex-M/R/A, RISC-V, and Renesas RX cores",
        "Fast flash download speeds up to 1 MB/s with unlimited flash breakpoints option",
        "Real-Time Transfer (RTT) for low-latency bidirectional debug console output",
        "Standard 20-pin 0.1-inch JTAG/SWD ribbon header with wide target voltage sensing (1.2V–5V)"
      ],
      practicalExample: "Flash a firmware build onto an STM32 development board and capture high-speed RTT diagnostic messages without tying up a hardware UART.",
      compatibility: "Cross-platform host software on Windows, macOS, and Linux; integrates with GDB, VS Code Cortex-Debug, Ozone, STM32CubeIDE, Keil, and IAR.",
      uses: ["JTAG", "SWD", "RTT", "GDB", "firmware debugging", "Arm Cortex", "RISC-V", "flash programming"]
    },

    /* ── 4. Radio & Digital Forensics ───────────────────────────────────── */
    {
      id: "rtl-sdr-blog-v4",
      name: "RTL-SDR Blog V4",
      categoryId: "radio-digital-forensics",
      category: "Radio & Digital Forensics",
      shortRole: "USB software-defined radio receiver",
      summary: "Shielded USB software-defined radio receiver with built-in HF upconverter covering 500 kHz to 1.766 GHz.",
      image: null,
      pendingFilename: "images/devices/rtl-sdr-blog-v4.jpg",
      imageCredit: "",
      whatItDoes: "The RTL-SDR Blog V4 turns a computer or single-board computer into a wideband receive-only radio spectrum monitor. Thanks to its integrated HF upconverter, R828D tuner, and 1 PPM temperature-compensated oscillator, learners can observe AM/FM broadcasts, ADS-B aircraft beacons, NOAA weather satellites, and ISM telemetry without transmitting.",
      features: [
        "Receive frequency range from 500 kHz to 1.766 GHz with built-in HF upconverter",
        "1 PPM TCXO frequency stability inside a thermally coupled aluminium enclosure",
        "Software-selectable 4.5V bias-tee for powering external low-noise amplifiers",
        "Tri-band front-end filtering and improved notch filtering over earlier revisions"
      ],
      practicalExample: "Connect a dipole antenna and open SDR++ or GQRX to inspect the 1090 MHz ADS-B band and decode local civil aviation telemetry.",
      compatibility: "USB-A dongle with SMA female antenna connector; works on Windows, macOS, Linux, and Android with SDR++, SDR#, GQRX, and dump1090 (requires V4-updated librtlsdr drivers).",
      uses: ["SDR", "spectrum monitoring", "ADS-B", "HF upconverter", "bias-tee", "RF education", "receive-only"]
    },
    {
      id: "airspy-mini",
      name: "Airspy Mini",
      categoryId: "radio-digital-forensics",
      category: "Radio & Digital Forensics",
      shortRole: "compact software-defined radio receiver",
      summary: "High-dynamic-range USB SDR dongle offering up to 6 MHz of real-time spectrum bandwidth across 24–1800 MHz.",
      image: null,
      pendingFilename: "images/devices/airspy-mini.jpg",
      imageCredit: "",
      whatItDoes: "Airspy Mini is a compact VHF/UHF/L-band software-defined radio receiver built around a 12-bit ADC rather than an 8-bit TV tuner chip. That extra dynamic range reduces overload near strong local transmitters and gives RF labs a wider, cleaner waterfall for studying trunked radio, satellite passes, and narrowband telemetry.",
      features: [
        "24 MHz to 1800 MHz continuous receive tuning range (extendable down to HF via SpyVerter)",
        "12-bit ADC delivering high dynamic range and minimal image spurs",
        "Up to 6 MHz panoramic spectrum view at 10/6/3 MS/s sample rates",
        "0.5 PPM high-precision clock with software-controlled 4.5V bias-tee"
      ],
      practicalExample: "Monitor a noisy urban VHF band where nearby FM broadcast towers would saturate an 8-bit dongle, cleanly isolating weak meteorological sonde telemetry.",
      compatibility: "Standard USB 2.0 Type-A plug and SMA antenna port; supported natively by SDR#, SDR++, GQRX, SoapySDR, and SpyServer on Windows, Linux, and macOS.",
      uses: ["SDR", "12-bit ADC", "VHF/UHF", "spectrum analysis", "SpyServer", "RF monitoring"]
    },
    {
      id: "tableau-t8u-forensic-usb-3-bridge",
      name: "Tableau T8u Forensic USB 3.0 Bridge",
      categoryId: "radio-digital-forensics",
      category: "Radio & Digital Forensics",
      shortRole: "forensic USB write blocker",
      summary: "Hardware write-blocking bridge that lets examiners acquire USB 3.0 storage media without altering evidence.",
      image: "images/devices/tableau-t8u-forensic-usb-3-bridge.jpg",
      pendingFilename: "images/devices/tableau-t8u-forensic-usb-3-bridge.jpg",
      imageCredit: "Tony Webster via Wikimedia Commons (CC BY-SA 2.0)",
      whatItDoes: "The OpenText Tableau T8u sits between a forensic acquisition workstation and suspect USB flash drives or external USB drives to enforce strict read-only access in hardware. Even if the host operating system attempts to mount a filesystem or update timestamps, the T8u blocks every write command while preserving cryptographic hash integrity.",
      features: [
        "Hardware-enforced read-only protection for USB 3.0, 2.0, and 1.1 mass storage devices",
        "Backlit LCD showing drive model, capacity, sector count, and write-block status",
        "Read/Write mode toggle option (via internal DIP switch) for controlled lab sanitisation",
        "High-speed USB 3.0 host interface for rapid E01 or raw dd forensic imaging"
      ],
      practicalExample: "Attach a practice USB flash drive through the T8u, verify that the green 'Wrt Block' LED is lit, and capture a bit-for-bit image whose SHA-256 hash matches before and after acquisition.",
      compatibility: "Works with any USB mass-storage device and standard forensic workstations running Windows, Linux, or macOS without requiring proprietary host imaging drivers.",
      uses: ["write blocker", "digital forensics", "evidence preservation", "USB 3.0", "forensic imaging", "chain of custody"]
    },
    {
      id: "cru-wiebetech-forensic-ultradock-v5-5",
      name: "CRU WiebeTech Forensic UltraDock v5.5",
      categoryId: "radio-digital-forensics",
      category: "Radio & Digital Forensics",
      shortRole: "forensic drive dock",
      summary: "Multi-interface hardware write-blocking drive dock for acquiring SATA, IDE, and optional adapter-based drives.",
      image: null,
      pendingFilename: "images/devices/cru-wiebetech-forensic-ultradock-v5-5.jpg",
      imageCredit: "",
      whatItDoes: "The CRU WiebeTech Forensic UltraDock v5.5 is a benchtop write-blocking dock built for digital forensics labs handling bare 2.5-inch and 3.5-inch hard drives and SSDs. It supplies regulated power to the suspect drive, blocks all write commands in hardware, and exposes HPA/DCO hidden areas for complete acquisition.",
      features: [
        "Hardware write-blocking for bare SATA and legacy PATA/IDE drives",
        "Multiple host interfaces: USB 3.0, eSATA, and FireWire 400/800",
        "Built-in LCD menu displaying drive geometry, SMART status, and HPA/DCO detection",
        "Optional adapters support M.2, mSATA, and ZIF drives in mixed-evidence labs"
      ],
      practicalExample: "Dock a decommissioned SATA workstation drive in a forensics classroom to inspect SMART health and acquire a verified image without modifying drive metadata.",
      compatibility: "Connects to Windows, Linux, or macOS acquisition hosts via USB 3.0, eSATA, or FireWire; includes external AC power brick for 3.5-inch drives.",
      uses: ["forensic dock", "write blocker", "SATA", "IDE", "HPA/DCO", "digital forensics", "drive imaging"]
    },

    /* ── 5. Hardware Authentication ─────────────────────────────────────── */
    {
      id: "yubico-yubikey-5-nfc",
      name: "Yubico YubiKey 5 NFC",
      categoryId: "hardware-authentication",
      category: "Hardware Authentication",
      shortRole: "USB-A and NFC security key",
      summary: "Multi-protocol USB-A and NFC hardware security key supporting FIDO2 passkeys, PIV smart card, and OpenPGP.",
      image: "images/devices/yubico-yubikey-5-nfc.png",
      pendingFilename: "images/devices/yubico-yubikey-5-nfc.png",
      imageCredit: "Wikimedia Commons contributor (CC BY-SA 4.0)",
      whatItDoes: "The YubiKey 5 NFC provides phishing-resistant hardware authentication by keeping private cryptographic keys inside a tamper-resistant secure element. With both a standard USB-A plug and contactless NFC, a single key protects desktop logins, Git commits, SSH keys, and mobile accounts without relying on SMS codes.",
      features: [
        "Supports FIDO2/WebAuthn passkeys, FIDO U2F, PIV smart card, OpenPGP, and OATH TOTP",
        "Dual USB-A and NFC tap-to-authenticate interfaces",
        "IP68 water- and crush-resistant monolithic body requiring no batteries",
        "Capacitive gold touch contact verifies human user presence before signing"
      ],
      practicalExample: "Register a resident FIDO2 SSH key (`ssh-keygen -t ed25519-sk`) onto the YubiKey 5 NFC so SSH logins to lab servers require a physical touch on the key.",
      compatibility: "Works natively on Windows, macOS, Linux, ChromeOS, Android (NFC), and iOS (NFC) across major browsers and Yubico Authenticator.",
      uses: ["FIDO2", "WebAuthn", "NFC", "USB-A", "SSH key", "PIV", "OpenPGP", "MFA"]
    },
    {
      id: "yubico-yubikey-5c-nfc",
      name: "Yubico YubiKey 5C NFC",
      categoryId: "hardware-authentication",
      category: "Hardware Authentication",
      shortRole: "USB-C and NFC security key",
      summary: "USB-C and NFC hardware security key delivering multi-protocol phishing-resistant authentication for modern laptops and phones.",
      image: "images/devices/yubico-yubikey-5c-nfc.jpg",
      pendingFilename: "images/devices/yubico-yubikey-5c-nfc.jpg",
      imageCredit: "Addshore via Wikimedia Commons (CC BY-SA 4.0)",
      whatItDoes: "The YubiKey 5C NFC pairs the full YubiKey 5 cryptographic suite with a reversible USB-C connector and NFC antenna. It plugs directly into modern USB-C laptops, tablets, and Android phones without dongles while also tapping effortlessly against mobile NFC readers.",
      features: [
        "Full FIDO2/WebAuthn, U2F, PIV (X.509), OpenPGP, and OATH-TOTP/HOTP support",
        "Reversible USB-C connector plus contactless NFC",
        "Hardware-backed cryptographic signing with physical touch confirmation",
        "Durable glass-fibre reinforced casing rated IP68"
      ],
      practicalExample: "Store an OpenPGP signing subkey on the YubiKey 5C NFC to sign Git commits directly from a USB-C laptop without keeping private keys on disk.",
      compatibility: "Driverless CCID/HID/FIDO support on Windows, macOS, Linux, ChromeOS, Android (USB-C & NFC), and iOS (USB-C iPhones/iPads & NFC).",
      uses: ["FIDO2", "USB-C", "NFC", "OpenPGP", "Git signing", "WebAuthn", "PIV", "passkeys"]
    },
    {
      id: "yubico-yubikey-5ci",
      name: "Yubico YubiKey 5Ci",
      categoryId: "hardware-authentication",
      category: "Hardware Authentication",
      shortRole: "USB-C and Lightning security key",
      summary: "Dual-connector hardware security key featuring both USB-C and MFi Lightning plugs for cross-device authentication.",
      image: null,
      pendingFilename: "images/devices/yubico-yubikey-5ci.jpg",
      imageCredit: "",
      whatItDoes: "The YubiKey 5Ci bridges older Lightning-port iPhones/iPads and modern USB-C workstations using a single dual-ended token. Because it communicates directly over wired connectors rather than NFC, it is especially useful in RF-restricted environments or on iOS devices where physical plug-in authentication is preferred.",
      features: [
        "Dual physical plugs: USB-C on one end, Apple MFi-certified Lightning on the other",
        "Supports FIDO2/WebAuthn, U2F, PIV smart card, OpenPGP, and OATH",
        "Side-mounted dual capacitive touch sensors for effortless verification",
        "No batteries or wireless radios—pure wired cryptographic signing"
      ],
      practicalExample: "Authenticate an administrator into a password manager or cloud console on a Lightning-era iPad and then plug the opposite USB-C end straight into a Linux workstation.",
      compatibility: "Compatible with Windows, macOS, Linux, Android (USB-C), and iOS/iPadOS (Lightning and USB-C); note that the 5Ci does not include NFC.",
      uses: ["USB-C", "Lightning", "iOS MFA", "FIDO2", "WebAuthn", "PIV", "wired authentication"]
    },
    {
      id: "nitrokey-3a-nfc",
      name: "Nitrokey 3A NFC",
      categoryId: "hardware-authentication",
      categoryId_note: "Hardware Authentication",
      category: "Hardware Authentication",
      shortRole: "USB-A and NFC hardware security token",
      summary: "Open-source USB-A and NFC security key supporting FIDO2 passkeys, OpenPGP SmartCard, and encrypted password storage.",
      image: null,
      pendingFilename: "images/devices/nitrokey-3a-nfc.jpg",
      imageCredit: "",
      whatItDoes: "The Nitrokey 3A NFC is an open-source hardware security token designed for organisations and learners who want auditable firmware alongside strong cryptography. Written in Rust and backed by a dedicated secure element, it handles FIDO2 passkeys, OpenPGP email/code signing, and OTP generation over USB-A or NFC.",
      features: [
        "Open-source Rust firmware and open hardware design for independent verification",
        "Supports FIDO2/WebAuthn, OpenPGP Card, PIV, and OATH OTP",
        "USB-A connector paired with contactless NFC and touch sensor",
        "Updateable firmware managed via pynitrokey and Nitrokey App 2"
      ],
      practicalExample: "Enrol a Nitrokey 3A NFC with GnuPG and WebAuthn in a privacy-engineering lab to compare open-firmware token lifecycle management and key backup procedures.",
      compatibility: "Works across Linux, Windows, macOS, and Android/iOS (NFC) with standard FIDO2 browsers, GnuPG, OpenSSH, and Nitrokey App 2.",
      uses: ["open source", "FIDO2", "OpenPGP", "NFC", "USB-A", "Rust firmware", "hardware token"]
    }
  ];

  /* Clean helper normalization in case an edited entry omits optional metadata */
  DEVICES.forEach(function (d) {
    delete d.categoryId_note;
  });

  global.CYBER_LAB_CATEGORIES = CATEGORIES;
  global.CYBER_LAB_DEVICES = DEVICES;
})(window);
