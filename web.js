/* 웹에서만 도는 것: 브라우저의 뒤로 가기, 화면을 떠날 때 멈추기, 첫 화면 알림, 오프라인 */
const $ = s => document.querySelector(s), depth = () => +$('#home').hidden + !$('#scene').hidden + !!$('#walk') + !!$('dialog[open]');
// 열린 화면 수(지도 1, 장면 2, 걷기 3)만큼 방문 기록을 쌓는다. 뒤로 가면 그만큼 닫고, 단추로 닫으면 기록도 되돌린다
let leaving = false; const at = () => history.state?.waratlas ?? 0;
function mark() { if (leaving) return; const d = depth(); if (d < at()) { leaving = true; history.go(d - at()); } else for (let i = at() + 1; i <= d; i++) history.pushState({ waratlas: i }, ''); }
addEventListener('popstate', () => { if (leaving) leaving = false; else for (let n = 5; n-- && depth() > at();) window.back_?.(); mark(); });
new MutationObserver(mark).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'open'] });
document.addEventListener('visibilitychange', () => { if (document.hidden) window.rest_?.(); });
// 시기 단추에 글이 들어오면 준비가 끝난 것이다
const boot = $('#boot'), done = () => { if (!$('#eraList b')) return false; boot.classList.add('gone'); setTimeout(() => boot.remove(), 400); return true; };
if (!done()) { const o = new MutationObserver(() => done() && o.disconnect()); o.observe($('#eraList'), { childList: true, subtree: true }); }
const local = ['localhost', '127.0.0.1'].includes(location.hostname) && !location.search.includes('sw');
if ('serviceWorker' in navigator && !local) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
