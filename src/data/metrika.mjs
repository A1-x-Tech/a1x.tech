// Счётчик Яндекс Метрики — тот же, что на прежнем сайте. Номер один на весь сайт: его берут код счётчика в шапке страницы (astro.config.mjs)
// и запасная картинка для браузеров без JavaScript (src/components/SkipLink.astro).
export const metrikaId = 111761082

// Адрес, на котором счётчик работает. С локальной копии и с проверочных сборок визиты в статистику не идут.
export const metrikaHost = 'a1x.tech'

// Код счётчика с прежнего сайта, с теми же настройками. Изменено одно: код обёрнут в проверку адреса сайта.
export const metrikaScript = `if (location.hostname === '${metrikaHost}') {
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${metrikaId}', 'ym');

    ym(${metrikaId}, 'init', {webvisor:true, clickmap:true, accurateTrackBounce:true, trackLinks:true});
}`
