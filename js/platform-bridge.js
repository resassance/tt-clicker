const Bridge = (function () {
    'use strict';

    let platform = 'none';

    let ysdk = null;
    let yaPlayer = null;

    let hooks = {
        onPause: null,
        onResume: null
    };


    function detectPlatformName() {
        const host = window.location.hostname || '';
        if (host.endsWith('yandex.ru') || host.endsWith('yandex.net') || host.endsWith('y-games.ru')) return 'yandex';
        return 'none';
    }

    function loadYandexSdk() {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = '/sdk.js';
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Не удалось загрузить SDK Яндекс Игр (/sdk.js)'));
            document.body.appendChild(script);
        });
    }


    /**
     * @param {Object} opts
     * @param {Function} [opts.onPause]
     * @param {Function} [opts.onResume]
     */
    async function init(opts = {}) {
        hooks.onPause = opts.onPause || null;
        hooks.onResume = opts.onResume || null;

        const target = detectPlatformName();

        if (target === 'yandex') {
            await initYandex();
            return;
        }

        platform = 'none';
        console.warn('Bridge: игра запущена вне известной платформы (standalone режим).');
    }

    async function initYandex() {
        try {
            await loadYandexSdk();
            if (typeof YaGames === 'undefined') throw new Error('YaGames не определён после загрузки скрипта');

            ysdk = await YaGames.init();
            platform = 'yandex';

            ysdk.on('game_api_pause', () => {
                if (hooks.onPause) hooks.onPause();
            });
            ysdk.on('game_api_resume', () => {
                if (hooks.onResume) hooks.onResume();
            });

            try {
                yaPlayer = await ysdk.getPlayer({ scopes: false });
            } catch (e) {
                console.warn('Bridge(yandex): игрок недоступен, облачные сохранения выключены:', e);
            }
        } catch (err) {
            console.error('Bridge(yandex): ошибка инициализации SDK:', err);
            platform = 'none';
        }
    }

    function getPlatform() {
        return platform;
    }


    /** @returns {'ru'|'en'|null} */
    function getEnvLanguage() {
        if (platform === 'yandex' && ysdk) {
            try {
                return ysdk.environment.i18n.lang === 'ru' ? 'ru' : 'en';
            } catch (e) {
                return null;
            }
        }
        return null;
    }


    /** @returns {boolean} */
    function toggleFullscreen() {
        if (platform === 'yandex' && ysdk && ysdk.screen && ysdk.screen.fullscreen) {
            if (ysdk.screen.fullscreen.status === 'on') {
                ysdk.screen.fullscreen.exit();
            } else {
                ysdk.screen.fullscreen.request();
            }
            return true;
        }

        return false;
    }


    /**
     * @param {{onOpen?:Function, onClose?:Function, onError?:Function, onOffline?:Function}} cbs
     * @returns {boolean}
     */
    function showInterstitial(cbs = {}) {
        if (platform === 'yandex' && ysdk && ysdk.adv) {
            ysdk.adv.showFullscreenAdv({
                callbacks: {
                    onOpen: () => cbs.onOpen && cbs.onOpen(),
                    onClose: (wasShown) => cbs.onClose && cbs.onClose(wasShown),
                    onError: (e) => cbs.onError && cbs.onError(e),
                    onOffline: () => cbs.onOffline && cbs.onOffline()
                }
            });
            return true;
        }

        return false;
    }

    /**
     * @param {{onRewarded?:Function, onClose?:Function, onError?:Function}} cbs
     * @returns {boolean}
     */
    function showRewarded(cbs = {}) {
        if (platform === 'yandex' && ysdk && ysdk.adv) {
            ysdk.adv.showRewardedVideo({
                callbacks: {
                    onRewarded: () => cbs.onRewarded && cbs.onRewarded(),
                    onClose: () => cbs.onClose && cbs.onClose(),
                    onError: (e) => cbs.onError && cbs.onError(e)
                }
            });
            return true;
        }

        return false;
    }

    /** @returns {Promise<boolean>} */
    async function hasAdblock() {
        if (platform === 'yandex' && ysdk && ysdk.adv) {
            try {
                return await ysdk.adv.checkAdBlock ? await ysdk.adv.checkAdBlock() : false;
            } catch (e) {
                return false;
            }
        }
        return false;
    }


    function notifyGameplayStart() { }

    function notifyGameplayStop() { }

    function notifyLoadingStart() { }

    function notifyLoadingStop() { }

    function notifyHappyMoment() { }

    /**
     * Call this ONLY after the game screen is fully rendered and interactive
     * (i.e. at the very end of boot, after DOM render, not right after SDK init).
     */
    function notifyGameReady() {
        if (platform === 'yandex' && ysdk && ysdk.features && ysdk.features.LoadingAPI) {
            ysdk.features.LoadingAPI.ready();
        }
    }


    /** @returns {boolean}  */
    function hasCloudSave() {
        if (platform === 'yandex') return !!yaPlayer;
        return false;
    }

    /** @returns {Promise<Object|null>} данные из облака либо null */
    async function loadCloudData() {
        if (platform === 'yandex' && yaPlayer) {
            try {
                const data = await yaPlayer.getData();
                return (data && Object.keys(data).length > 0) ? data : null;
            } catch (e) {
                console.warn('Bridge(yandex): не удалось загрузить облачное сохранение:', e);
                return null;
            }
        }

        return null;
    }

    /**
     * @param {Object} data
     * @param {boolean} [flush]
     * @returns {Promise<void>}
     */
    function saveCloudData(data, flush) {
        if (platform === 'yandex' && yaPlayer) {
            return yaPlayer.setData(data, !!flush).catch(err => {
                console.warn('Bridge(yandex): не удалось сохранить в облако:', err);
            });
        }

        return Promise.resolve();
    }

    return {
        init,
        getPlatform,
        getEnvLanguage,
        toggleFullscreen,
        showInterstitial,
        showRewarded,
        hasAdblock,
        notifyGameplayStart,
        notifyGameplayStop,
        notifyLoadingStart,
        notifyLoadingStop,
        notifyHappyMoment,
        notifyGameReady,
        hasCloudSave,
        loadCloudData,
        saveCloudData
    };
})();
