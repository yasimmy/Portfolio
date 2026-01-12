import crypto from 'crypto';

export function hashString(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex');
}

export function generateVisitorId(ip: string, userAgent: string): string {
  return hashString(`${ip}:${userAgent}`);
}

export function anonymizeIP(ip: string): string {
  // Remove last octet for IPv4, last 64 bits for IPv6
  if (ip.includes('.')) {
    const parts = ip.split('.');
    return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
  }
  if (ip.includes(':')) {
    const parts = ip.split(':');
    return parts.slice(0, -2).join(':') + '::';
  }
  return ip;
}

