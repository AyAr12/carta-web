export function detectPlatform(): 'ios' | 'android' | 'unknown' {
  if (typeof navigator === 'undefined') return 'unknown'
  
  const ua = navigator.userAgent.toLowerCase()
  
  if (/iphone|ipad|ipod/.test(ua)) {
    return 'ios'
  }
  
  if (/android/.test(ua)) {
    return 'android'
  }
  
  return 'unknown'
}

export function getAppStoreUrl(platform: 'ios' | 'android' | 'unknown'): string {
  const urls = {
    ios: 'https://apps.apple.com/app/carta',
    android: 'https://play.google.com/store/apps/details?id=com.carta',
    unknown: 'https://apps.apple.com/app/carta',
  }
  return urls[platform]
}

export function getAppSchemeUrl(code: string): string {
  return `carta://join/${code}`
}
