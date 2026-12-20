/**
 * Runs before first paint (inlined in <head>):
 *  - applies the saved / system theme (no flash of the wrong theme)
 *  - marks `motion-ok` when JS runs and reduced motion is not requested
 *  - marks repeat visits so the preloader is skipped
 */
export const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.setAttribute('data-theme',t);d.style.colorScheme=t;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-ok')}if(localStorage.getItem('sy:visited')){d.setAttribute('data-visited','')}else{localStorage.setItem('sy:visited','1')}}catch(e){}})();`;
