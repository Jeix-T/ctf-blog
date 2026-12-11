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

````bash`
sudo arp-scan -I enp0s3 --localnet 
```

