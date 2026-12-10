---
title: "机场客户端怎么选？客户端兼容性百科"
seoTitle: "机场客户端兼容性：Clash、小火箭、sing-box"
description: "说明官方客户端与 Clash/Mihomo、Shadowrocket、sing-box 等第三方客户端的区别，解释订阅链接的几种格式和导入失败的常见原因，并以资料库中品牌公开的订阅获取方式为例。"
order: 10
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
related: [protocols, what-is-jichang, buying-risks]
---

## 定义

客户端兼容性指一个客户端能否在你的系统上运行、能否读取服务商的订阅格式，以及能否支持节点使用的协议。三者有一项不满足，就会出现无法导入或无法连接。

## 常见客户端

### 官方客户端

由品牌自己发布，用账号登录即可，节点和分流规则已经配置好。优点是省事；缺点是只能用于这一家品牌，功能和更新节奏取决于品牌方。

### Clash 与 Mihomo

Clash 是按规则分流的代理内核，用 YAML 格式的配置文件描述节点和规则。原版 Clash 内核已停止维护，社区分支 Mihomo（原名 Clash.Meta）继续更新，并支持 VLESS、Hysteria2、REALITY 等较新的协议和传输方式。Clash Verge Rev 等图形界面客户端使用的就是 Mihomo 内核。

### Shadowrocket

iOS 上常见的付费代理客户端，中文用户俗称“小火箭”，一般需要通过非中国大陆地区的 App Store 账号获取。

### sing-box

一个通用代理平台，支持的协议较多，配置文件为 JSON 格式，与 Clash 的 YAML 配置不能直接通用，项目也提供各平台的图形客户端。

## 订阅导入

订阅链接返回的内容有多种格式，例如 Clash 的 YAML 配置、Base64 编码的节点链接列表、sing-box 的 JSON 配置。服务商通常会按客户端类型返回对应格式，或提供不同的订阅地址。导入失败的常见原因有：格式不匹配、协议不被当前内核支持、订阅已过期、客户端版本过旧。协议支持问题见[网络协议知识](/wiki/protocols/)。

## 资料库中的例子

说明：以下关于灵动云的内容是品牌方提供的资料。

- [灵动云](/brands/lingdongyun/)：Windows、macOS、Android 使用官方客户端，iOS 使用 Nextin 客户端（获取方式需联系客服）；订阅链接不在用户中心直接显示，所有套餐都可以联系客服获取，用于 Clash、Mihomo 等兼容客户端（品牌方提供，2026-12-09 资料）。
- [梯子云](/brands/laddercloud/)：宣称联系客服获取的订阅链接可用于 Clash、Clash Verge、Shadowrocket、sing-box 等客户端（品牌宣称，2026-12-09 资料）。

资料库中不少品牌采用类似做法：以官方客户端为主，第三方客户端需要的订阅链接由客服另行提供。

## 选择时的要点

- 先确认节点使用的协议，再选择支持该协议的客户端和内核版本。
- 只从客户端项目的官方发布页或品牌官网下载，不使用网盘转发的安装包。
- 订阅链接不要分享，怀疑泄露时联系客服重置。

## 延伸阅读

- [客户端兼容性深度解读](/clients/client-compatibility/)
- [网络协议知识](/wiki/protocols/)
- [机场是什么](/wiki/what-is-jichang/)
- [客户端专题](/clients/)
