/* Seasonal secret on the event TOP page; heart.js/heart.css are preserved for restoration. */
(function(){
 'use strict';
 const brandSelector='#dls-global-header .dls-gh-brand';
 let clicks=0,first=0;
 function onBrandClick(e){
  // Capture owns the five-click gesture; original heart.js remains stored but inactive. 
  if(document.body.dataset.sykMode==='on')return;
  // Keep modified clicks native (open new tab, copy link etc.).
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();e.stopPropagation();
  const now=performance.now();
  if(!first||now-first>3000){first=now;clicks=0;}
  if(++clicks!==5)return;
  first=0;clicks=0;
  // The original heart listener is intentionally not reached.
  const enabled=document.body.dataset.christmasMode!=='on';
  if(enabled){delete document.body.dataset.heartMode;document.body.dataset.christmasMode='on';}
  else delete document.body.dataset.christmasMode;
 }
 function init(){
  const brand=document.querySelector(brandSelector);
  if(!brand)return;
  brand.addEventListener('click',onBrandClick,true);
  // Ensure legacy heart mode is not left on when Christmas is activated.
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();
