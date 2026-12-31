socids=[]
lobby_view = null
generation = 0

exports.start=->
    current = ++generation
    Promise.all([
        JinrouFront.loadLobby()
        Index.app.getI18n()
        Index.app.getApplicationConfig()
    ]).then ([lb, i18n, appConfig])->
        return unless current == generation
        lobby_view = lb.place {
            i18n: i18n
            node: document.getElementById "lobby-app"
            reportForm: appConfig.reportForm
            onSay:(comment)->
                ss.rpc "lobby.say", comment, (result)->
                    if result?.error?
                        Index.util.message "错误", result.error
            onReportFormSubmit:(query)->
                query.room = -1
                query.userAgent = navigator.userAgent
                ss.rpc "app.reportForm", query, ->
        }
        store = lobby_view.store
        getlog=(log,channel)->
            if channel=="lobby" || typeof(channel) == "number"
                store.append log
        heartbeat=-> ss.rpc "lobby.heartbeat", ->
        socids=[
            Index.socket.on "log",null,getlog
            Index.socket.on "enter",null,store.enter
            Index.socket.on "bye",null,store.leave
            Index.socket.on "lobby_heartbeat",null,heartbeat
        ]
        ss.rpc "lobby.enter", (obj)->
            return unless current == generation
            if obj.error?
                Index.util.message "错误", String(obj.error)
            else
                store.initialize obj

exports.end=->
    generation++
    lobby_view?.unmount()
    lobby_view = null
    ss.rpc "lobby.bye", ->
    Index.socket.off socid for socid in socids
    socids = []
