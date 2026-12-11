---
title: "BlindSpod - HacMyVM"
machine: Blindspot
platform: HackMyVM
os: Linux
difficulty: Easy
vector:
tags: []
---

## 1. RECONOCIMIENTO

Iciamos como siempre tratando de identificar cual es la `IP` que vamos a auditar, para ello usamos `arp-scan` y podemos confirmar con `ping`.

```bash
sudo arp-scan -I enp0s3 --localnet 
```

```text
Interface: enp0s3, type: EN10MB, MAC: 08:00:27:f8:4c:85, IPv4: 10.20.2.18
Starting arp-scan 1.10.0 with 256 hosts (https://github.com/royhills/arp-scan)
10.20.2.1       52:55:0a:14:02:01       (Unknown: locally administered)
10.20.2.2       08:00:27:c7:12:d2       PCS Systemtechnik GmbH
10.20.2.19      08:00:27:d8:4a:28       PCS Systemtechnik GmbH
```

```bash
ping -c 1 10.20.2.19
```

```text
PING 10.20.2.19 (10.20.2.19) 56(84) bytes of data.
64 bytes from 10.20.2.19: icmp_seq=1 ttl=64 time=4.93 ms
```

Realizando el `ping` a la dirección `10.20.2.19` obtenemos un `ttl=64`, por lo que podemos intuir que es un 
sistema tipo `Unix/Linux`. Ejecutaremos `nmap` sobre esta IP, para ver que puertos tiene abiertos.

```bash
nmap -p- --open -sS --min-rate 5000 -vvv -n -Pn 10.20.2.19 -oG allPorts
```

```text
...
PORT   STATE SERVICE REASON
22/tcp open  ssh     syn-ack ttl 64
80/tcp open  http    syn-ack ttl 64
MAC Address: 08:00:27:D8:4A:28 (Oracle VirtualBox virtual NIC)
...
```

## 2. Enumeración


