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

Veamos ahora los servicios que se ejecutan en estos puertos.

```bash
nmap -sCV -p 22,80 10.20.2.19 oN target.txt
```

```text
...
PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 10.3 (protocol 2.0)
80/tcp open  http    Werkzeug httpd 3.1.8 (Python 3.14.3)
|_http-title: Site doesn't have a title (text/html; charset=utf-8).
|_http-server-header: Werkzeug/3.1.8 Python/3.14.3
...
```

De acuerdo a esta salida la version de `ssh` que se esta ejecutando en el puerto `22` no tiene vulnerabilidades conocidas, por otro lado en el puerto `80`
se esta ejecutando un servidor `werkzeug` en la version `3.1.8`, podemos enumerar el servidor para ver rutas accesibles y comprobar en el navegador si existe
algún sitio corriendo.

![web]({{'/assets/img/blindspot/01-web.png'|relative_url}})

Aparentemente no hay mucho que ver, ya que solo hay un texto queno dice mucho, herramientas como `dirsearch` o `dirb`, tampoco arrojan rutas accesibles a 
directorios o archivos. Utilizaremos `curl` para ver la informacion de cabeceras y buscar algo que no sea perceptible a la vista.

```bash
curl -s -D - -o /dev/null http://10.20.2.19 
```

- `-D -`: Vuelca las cabeceras a la salida estandar (`-`=stdout )
- `-o /dev/null`: descarta el cuerpo de la página.

```text
HTTP/1.1 200 OK
Server: Werkzeug/3.1.8 Python/3.14.3
Date: Fri, 11 Dec 2026 17:03:03 GMT
Content-Type: text/html; charset=utf-8
Content-Length: 616
Connection: close
```

De aquí lo interesante es el parametro `Content-Length` con un valor de 616 bytes, podemos investigar un poco mas para eso descargeramos la pagina completa.

```bash
curl -s http://10.20.2.19/ -o page.html
```

```bash
wc -c page.html
616 page.html
```

```bash
wc -m page.html
216 page.html
```

| Métrica | Valor | Comentario |
|---|---|---|
| `wc -c` | **616** | bytes reales |
| `wc -m` | **216** | 16 visibles + 200 invisibles |


