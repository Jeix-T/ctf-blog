---
title: "Baby - HackMyVM"
machine: Baby
platform: HackMyVM
os: Linux
difficulty: Easy
vector:
tags:
---

## 1. RECONICIMIENTO

Primero obtenemos la `IP` de la máquina objetivo, para ello en esta ocasión utilizaremos `nmap`.

```bash
nmap -sn 10.20.2.0/24
```

```text
Starting Nmap 7.991 ( https://nmap.org ) at 2026-12-08 12:55 -0600
Nmap scan report for 10.20.2.1
Host is up (0.00020s latency).
MAC Address: 52:54:00:12:35:00 (QEMU virtual NIC)
Nmap scan report for 10.20.2.2
Host is up (0.00012s latency).
MAC Address: 52:54:00:12:35:00 (QEMU virtual NIC)
Nmap scan report for 10.20.2.3
Host is up (0.00011s latency).
MAC Address: 08:00:27:A9:45:61 (Oracle VirtualBox virtual NIC)
Nmap scan report for 10.20.2.23
Host is up (0.00033s latency).
MAC Address: 08:00:27:09:D4:2E (Oracle VirtualBox virtual NIC)
Nmap scan report for 10.20.2.22
Host is up.
Nmap done: 256 IP addresses (5 hosts up) scanned in 3.00 seconds
```

La dirección `IP` de nuestra computadora es la `.2.22`, por lo cual enviaremos in `ping` a la dirección `10.20.2.23` para ver su `TTL` y tratar de determinar el SO.

```bash
ping -c 1 10.20.2.23
```

```text
PING 10.20.2.23 (10.20.2.23) 56(84) bytes of data.
64 bytes from 10.20.2.23: icmp_seq=1 ttl=64 time=0.837 ms

--- 10.20.2.23 ping statistics ---
1 packets transmitted, 1 received, 0% packet loss, time 0ms
rtt min/avg/max/mdev = 0.837/0.837/0.837/0.000 ms
```

Con esto comprobamos que el sistema operativo es de tipo Unix, probablemente un Linux, ahora utilizaremos nuevamente `nmap` para hacer un reconocimiento de puertos abiertos

```bash
nmap -p- --open -sS --min-rate 5000 -vvv -n -Pn 10.20.2.23 -oG allPorts
```

```text
PORT   STATE SERVICE REASON
22/tcp open  ssh     syn-ack ttl 64
80/tcp open  http    syn-ack ttl 64
MAC Address: 08:00:27:09:D4:2E (Oracle VirtualBox virtual NIC)

Read data files from: /usr/share/nmap
Nmap done: 1 IP address (1 host up) scanned in 12.13 seconds
           Raw packets sent: 65536 (2.884MB) | Rcvd: 65536 (2.621MB)
```

## 2. ENUMERACIÓN

En esta ocasión el objetivo tiene abiertos dos puertos: `22 y 80`, lanzaremos otro escaneo con `nmap` para enumerar los servicios que se estan ejecutando en esos puertos y verificar
si existe alguna vulnerabilidad conocida que se pueda aprovechar.

```bash
nmap -sCV -p 22,80 10.20.2.23
```

```text
Starting Nmap 7.991 ( https://nmap.org ) at 2026-12-08 14:38 -0600
Nmap scan report for 10.20.2.23
Host is up (0.00037s latency).

PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 8.4p1 Debian 5+deb11u3 (protocol 2.0)
| ssh-hostkey: 
|   3072 f6:a3:b6:78:c4:62:af:44:bb:1a:a0:0c:08:6b:98:f7 (RSA)
|   256 bb:e8:a2:31:d4:05:a9:c9:31:ff:62:f6:32:84:21:9d (ECDSA)
|_  256 3b:ae:34:64:4f:a5:75:b9:4a:b9:81:f9:89:76:99:eb (ED25519)
80/tcp open  http    Apache httpd 2.4.62 ((Debian))
|_http-server-header: Apache/2.4.62 (Debian)
|_http-title: Site doesn't have a title (text/html; charset=UTF-8).
MAC Address: 08:00:27:09:D4:2E (Oracle VirtualBox virtual NIC)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
```

En esta salida de `nmap`, podemos observar que no hay en los servicios que se ejecutan vulnerabilidades reconosibles por el NSE de `nmap`, sin embargo podemos revisar en el navegador
para ver que se esta ejecutando en el servidor apache.

![web]({{'/assets/img/baby/01-web.png'|relative_url}})


