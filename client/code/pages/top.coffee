toppage_view = null

exports.start=->
    node = document.getElementById 'top-app'
    pi18n = JinrouFront.loadDefaultI18n()
    papp = JinrouFront.loadTopPage()

    Promise.all([pi18n, papp]).then ([i18n, app])->
        return unless node.parentNode
        toppage_view = app.place {
            i18n: i18n
            node: node
            onLogin: (query)->
                new Promise (resolve)->
                    Index.app.login query.userId, query.password, (result)->
                        if result
                            if query.rememberMe
                                # 記憶
                                localStorage.setItem "userid", query.userId
                                localStorage.setItem "password", query.password
                            Index.app.showUrl "/my"
                            resolve {}
                        else
                            resolve {
                                error: "loginError"
                            }
            onSignup: (query)->
                q=
                    userid: query.userId
                    password: query.password
                new Promise (resolve)->
                    ss.rpc "user.newentry", q,(result)->
                        if result?.error?
                            resolve {
                                error: result.error
                            }
                            return
                        Index.app.processLoginResult query.userId, result, (success)->
                            if success
                                localStorage.setItem "userid", query.userId
                                localStorage.setItem "password", query.password
                                Index.app.showUrl "/my"
                        resolve {}

        }

exports.end = ->
    toppage_view?.unmount()
    toppage_view = null
