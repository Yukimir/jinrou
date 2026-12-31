# The router hands each page its original SocketStream callbacks. A fresh
# placeholder identifies the route across asynchronous module loads.
view = null
rpc = (method, args...)->
    new Promise (resolve)-> ss.rpc method, args..., resolve

manual = (name)->
    key = "manual_#{name}"
    new Promise (resolve, reject)->
        if sessionStorage[key]
            resolve sessionStorage[key]
            return
        xhr = new XMLHttpRequest()
        xhr.open "GET", "/rawmanual/#{name}"
        xhr.onload = ->
            unless 200 <= xhr.status < 300
                reject new Error "无法载入参考手册"
                return
            try
                sessionStorage[key] = xhr.responseText
            resolve xhr.responseText
        xhr.onerror = -> reject new Error "无法载入参考手册"
        xhr.send()

exports.start = ({kind, param})->
    node = document.getElementById 'site-page'
    info = switch kind
        when 'player'
            rpc("user.userData", param, null).then (result)-> {userid: param, result}
        when 'stats'
            if Index.app.userid()?
                rpc("user.getMyuserlog").then (result)->
                    result: result
                    teams: Shared.game.teams
                    onChange: (q)-> rpc "user.changeDataOpenSetting", q
            else
                {result: null}
        when 'reset'
            onReset: (q)-> rpc "user.resetPassword", q
        when 'manual'
            manual(param).then (html)-> {html, jobs: Shared.game.jobs}
        when 'castlist'
            groups: Shared.game.jobrules
        when 'casting'
            try
                param = decodeURIComponent(param)
            id = param.split('-').join('.')
            {id, preset: Shared.game.getrulefunc(id)}
        when 'admin'
            actions = {}
            for name in ['register','getBlacklist','addBlacklist','removeBlacklist','restoreBlacklist','spreadGrandalert','dataExport','doCommand','update','end','getNews','addNews']
                actions[name] = rpc.bind(null, "admin.#{name}")
            {actions}
    Promise.all([JinrouFront.loadSitePages(), Index.app.getI18n(), info])
        .then ([pages, i18n, props])->
            return unless node?.parentNode
            view = pages.place node, i18n, Object.assign({kind}, props)
            window.scrollTo 0,0
        .catch (err)->
            if node?.parentNode
                node.textContent = String(err)
exports.end = ->
    view?.unmount()
    view = null
