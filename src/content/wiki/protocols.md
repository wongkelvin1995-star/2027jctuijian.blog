---
title: "机场常见网络协议有哪些？协议知识百科"
seoTitle: "SS、VLESS、Trojan、Hysteria2 协议差异"
description: "介绍 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 几种常见代理协议的基本原理与差异，解释 TLS 与 REALITY 两个传输层概念，并说明协议与客户端支持的关系。"
order: 3
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
related: [client-compatibility, jichang-vs-vpn, stability]
---

## 定义

代理协议规定客户端与节点之间怎样认证身份、怎样加密或包装数据。机场订阅里的每个节点都写明了协议，客户端必须支持这种协议才能连接。下文的技术说法以各项目公开文档为依据，细节会随版本变化，具体以官方文档为准。

## 常见协议

### Shadowsocks

Shadowsocks 是 2012 年前后出现的轻量加密代理协议。现行实现使用 AEAD 加密方式，例如 aes-256-gcm、chacha20-ietf-poly1305，另有名为 Shadowsocks 2022 的新版规范。它结构简单、客户端支持面广，本身不使用 TLS。

### VMess 与 VLESS

两者来自 V2Ray 及其分支 Xray 项目。VMess 自带加密，并要求客户端与服务器的系统时间相差不大，否则无法连接。VLESS 是更精简的设计，本身不负责加密，安全性依赖外层的 TLS 或 REALITY，所以谈 VLESS 时一般要连同传输层一起看。

### Trojan

Trojan 的思路是让代理流量与普通 HTTPS 访问相似：客户端先和服务器完成标准的 TLS 握手，再用密码认证。部署时通常需要域名和有效证书。

### Hysteria2

Hysteria2 基于 QUIC，使用 UDP 传输，并带有自己的拥塞控制方式，设计目标是在丢包较多的网络里保持吞吐。它依赖 UDP，如果所在网络对 UDP 限速或不稳定，表现可能下降。

## TLS 与 REALITY

TLS 是 HTTPS 使用的安全协议，负责加密和验证服务器身份，许多代理协议把它作为外层包装。REALITY 是 Xray 项目提出的一种传输方式，不需要自备域名证书，而是借用某个真实网站的 TLS 握手特征。它的实现细节较新、变化较多，本站不对其效果下结论，以 Xray 项目文档为准。

需要说明：没有任何协议能保证不被网络设备识别。协议之间的差别，主要体现在客户端兼容性、部署方式和特定网络环境下的表现上。

## 资料库中的例子

以下为品牌宣称，资料核对时间为 2026-12-09，本站未逐一核验：

- [无忧连接](/brands/wuyou/)宣称支持 VLESS、Trojan、Hysteria2 三种协议。
- [隐形人](/brands/invisible/)宣称使用 VLESS，并配合 TLS / REALITY。
- 资料库中多数品牌标注的协议为 VLESS 或 Shadowsocks，也有品牌同时提供两种。

## 普通用户需要关心什么

多数情况下，协议由服务商决定，用户要做的是确认客户端支持它。例如原版 Clash 内核不支持 VLESS，Hysteria2 和 REALITY 一般需要 Mihomo、sing-box 等较新的内核。连接失败时，先检查客户端版本和协议支持，再考虑节点本身的问题。如果同一份订阅里有多种协议的节点，在某种网络环境下某一类节点普遍连不上，可以换另一类试试，并把情况反馈给服务商。

## 延伸阅读

- [客户端兼容性](/wiki/client-compatibility/)
- [网络稳定性知识](/wiki/stability/)
- [客户端兼容性深度解读](/clients/client-compatibility/)
- [网络与线路专题](/network/)
