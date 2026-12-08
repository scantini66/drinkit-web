(function(){var t='navy',c={cocktail:'#24102f',lounge:'#140a1c'};try{var v=localStorage.getItem('drinkit.theme');if(v==='classic'||v==='cocktail'||v==='lounge')t=v}catch(e){}
document.documentElement.setAttribute('data-theme',t);
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',c[t]||'#13153a')})();
