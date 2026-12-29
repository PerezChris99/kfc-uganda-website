const CONSENT_KEY='kfc-analytics-consent';
export function setAnalyticsConsent(consent){try{localStorage.setItem(CONSENT_KEY,consent?'granted':'denied');}catch{return false;}return true;}
export function recordEvent(name,properties={}) {
 try {
  if(localStorage.getItem(CONSENT_KEY)!=='granted')return false;
  if(!/^[a-z0-9_-]{1,60}$/i.test(name))return false;
  window.dispatchEvent(new CustomEvent('kfc:analytics',{detail:{name,properties}}));
  return true;
 } catch { return false; }
}