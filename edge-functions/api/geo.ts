export function onRequest(context) {
  const { request } = context;
  
  // 提取 EdgeOne 提供的元数据
  const eo = request.eo || {};
  const geo = eo.geo || {};

  // 根据调试信息，IP 存储在 eo.clientIp 中
  const ip = eo.clientIp || 
             request.headers.get('eo-client-ip') || 
             request.headers.get('x-real-ip') || 
             request.headers.get('cf-connecting-ip') || 
             request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 
             '127.0.0.1';

  const responseData = {
    ip: ip,
    asn: geo.asn || null,
    countryName: geo.countryName || 'unknown',
    countryCodeAlpha2: geo.countryCodeAlpha2 || 'unknown',
    countryCodeAlpha3: geo.countryCodeAlpha3 || 'unknown',
    countryCodeNumeric: geo.countryCodeNumeric || 'unknown',
    regionName: geo.regionName || 'unknown',
    regionCode: geo.regionCode || 'unknown',
    cityName: geo.cityName || 'unknown',
    latitude: geo.latitude || null,
    longitude: geo.longitude || null,
    cisp: geo.cisp || 'unknown'
  };

  // 处理 OPTIONS 请求（CORS 预检）
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  // 返回地理位置信息并设置 CORS 头部
  return new Response(JSON.stringify(responseData), {
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
