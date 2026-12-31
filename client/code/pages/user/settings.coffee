app = require '/app'
unmount = null

exports.start = ->
    node = document.getElementById "settingsapp"
    Promise.all([
        JinrouFront.loadI18n().then((i18n)-> i18n.getI18nFor())
        JinrouFront.loadUserSettings()
    ])
        .then ([i18n, userSettings])->
            return unless node.isConnected
            userSettings.place({
                i18n: i18n
                node: node
                onChangePhoneUI: app.setPhoneUI
            }).then (u)->
                if node.isConnected then unmount = u.unmount else u.unmount()

exports.end = ->
    if unmount?
        unmount()
        unmount = null
