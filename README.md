# EdgeOne Pages Functions Geo

一个使用 **EdgeOne Pages Functions** 构建的免费的地理位置 API。

- **在线演示**：https://api-geo.tianhw.top/

## 描述

此项目利用 **EdgeOne Pages Functions** 功能创建一个轻量级、无服务器的 API，该 API 返回客户端请求的详细地理和网络信息。它直接从 EdgeOne 运行时提供的 `context.request.eo` 对象中提取数据，而无需外部 IP 地理位置数据库。

## 功能

- 直接在 **腾讯云 EdgeOne 全球节点** 上运行。
- 返回全面的地理位置数据，包括：
  - IP 地址
  - 国家（名称、ISO 代码）
  - 地区/省份
  - 城市
  - 纬度和经度
  - ASN（自治系统编号）
  - ISP（CISP）
- 支持 **CORS** 以进行跨域请求。
- 以 **标准 JSON 格式** 输出数据。

## 部署

1. **前提条件**：
   - 已有 EdgeOne 国内/国际站账号

2. **部署**：
   - 您可以手动克隆仓库，也可以点击下方的一键部署按钮快速部署
   - [![使用 EdgeOne Pages 部署](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?repository-url=https://github.com/H2O-ME/EdgeOne-Pages-Functions-Geo)

## 使用示例

### HTTP 请求
```
GET https://your-domain.com/api/geo
```

### 示例响应
```json
{
  "ip": "45.221.98.10",
  "asn": 140869,
  "countryName": "United States of America",
  "countryCodeAlpha2": "US",
  "countryCodeAlpha3": "USA",
  "countryCodeNumeric": "840",
  "regionName": "California",
  "regionCode": "US-CA",
  "cityName": "Los Angeles",
  "latitude": 34.05223083496094,
  "longitude": -118.24368286132812,
  "cisp": "Turing Group Limited"
}
```

## 响应参数

| 字段                | 类型   | 描述                          |
|----------------------|--------|--------------------------------------|
| `ip`                | String | 客户端的公共 IP 地址           |
| `asn`               | Number | 自治系统编号             |
| `countryName`       | String | 国家名称 (英文)               |
| `countryCodeAlpha2` | String | 2 字母 ISO 国家代码 (例如，`CN`) |
| `countryCodeAlpha3` | String | 3 字母 ISO 国家代码 (例如，`CHN`) |
| `countryCodeNumeric`| String | 数字 ISO 国家代码             |
| `regionName`        | String | 省份/地区名称                 |
| `regionCode`        | String | 地区代码 (例如，`CN-SD`)          |
| `cityName`          | String | 城市名称                            |
| `latitude`          | Number | 纬度坐标                  |
| `longitude`         | Number | 经度坐标                 |
| `cisp`              | String | ISP (互联网服务提供商) 名称 |

## 注意事项

更多细节，请参阅 [博客文章](https://blog.tianhw.top/posts/edgeone-pages-functions-geo/)。
