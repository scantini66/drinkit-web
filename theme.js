(function(){var t='navy';try{var v=localStorage.getItem('drinkit.theme');if(v==='classic')t=v}catch(e){}
document.documentElement.setAttribute('data-theme',t);
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#13153a')})();
