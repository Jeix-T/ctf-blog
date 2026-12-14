---
title: "Hackmyvm - Fyzamaze"
machine: Fyzamaze
---


## 1. Reconocimiento

Iniciamos con el reconocimiento del objetivo de ataque.

```bash
arp-scan -I enp0s3 10.20.2.0/24
```

```text
...
10.20.2.1       52:54:00:12:35:00       QEMU
10.20.2.2       52:54:00:12:35:00       QEMU
10.20.2.3       08:00:27:8e:56:1e       PCS Systemtechnik GmbH
10.20.2.26      08:00:27:a0:9c:7e       PCS Systemtechnik GmbH
...
```

Hacemos ping

```bash
ping -c 4 10.20.2.26
```

```text
PING 10.20.2.26 (10.20.2.26) 56(84) bytes de datos.
64 bytes desde 10.20.2.26: icmp_seq=1 ttl=64 tiempo=0.598 ms
64 bytes desde 10.20.2.26: icmp_seq=2 ttl=64 tiempo=0.476 ms
64 bytes desde 10.20.2.26: icmp_seq=3 ttl=64 tiempo=0.593 ms
64 bytes desde 10.20.2.26: icmp_seq=4 ttl=64 tiempo=0.372 ms
```

Aparentemente estamos frrente aun SO Linux, ejecutemos `nmap` para descubrir puertos abiertos.

```bash
nmap -p- --open -sS --min-rate 5000 -vvv -n -Pn 10.20.2.26 -oG allPorts
```

```text
...
PORT    STATE SERVICE REASON
22/tcp  open  ssh     syn-ack ttl 64
80/tcp  open  http    syn-ack ttl 64
443/tcp open  https   syn-ack ttl 64
MAC Address: 08:00:27:A0:9C:7E (Oracle VirtualBox virtual NIC)
...
```

## 2. Enumeración

Ahora veamos más detalladamente que servicios se ejecutan en los puertos encontrados

```bash
nmap -sCV -p 22,80,443 10.20.2.26 -oN target.txt
```

 ```text
 PORT    STATE SERVICE  VERSION
 22/tcp  open  ssh      OpenSSH 10.0p2 Debian 7+deb13u4 (protocol 2.0)
 80/tcp  open  http     Werkzeug httpd 3.1.9 (Python 3.13.5)
 |_http-title: AmazeCTF - Home
 |_http-server-header: Werkzeug/3.1.9 Python/3.13.5
 443/tcp open  ssl/http Werkzeug httpd 3.1.9 (Python 3.13.5)
 |_http-title: AmazeCTF - Home
 | tls-alpn: 
 |   http/1.1
 |_  h2
 |_http-server-header: Werkzeug/3.1.9 Python/3.13.5
 | ssl-cert: Subject: commonName=192.168.124.132/organizationName=AmazeCTF/stateOrProvinceName=State/countryName=US
 | Not valid before: 2026-10-24T09:39:28
 |_Not valid after:  2027-10-24T09:39:28
 |_ssl-date: TLS randomness does not represent time
 MAC Address: 08:00:27:A0:9C:7E (Oracle VirtualBox virtual NIC)
 Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
 ```

 
