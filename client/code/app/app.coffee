# Client-side Code

# Bind to socket events
app=require '/app'
util=require '/util'

# placement of server connection info.
serverConnectionPlace = null
activePage = null
# 少し待って初期化
setTimeout (()->
    Promise.all([
        getI18n()
        JinrouFront.loadServerConnection()
    ]).then(([i18n, sc])->
        serverConnectionPlace = sc.place {
            i18n: i18n,
            node: document.getElementById 'serverconnection'
            connected: navigator.onLine ? true
        }
    )), 100
ss.server.on 'disconnect', ->
    if serverConnectionPlace?
        serverConnectionPlace.store.setConnection false
    else
        # fallback to legacy way of notifying user
        util.message "服务器","连接已断开。"
ss.server.on 'reconnect', ->
    if serverConnectionPlace?
        serverConnectionPlace.store.setConnection true
        # activate the registed reconnect event.
        activePage?.reconnect?()
    else
        # fallback to legacy way of notifying user
        util.message "服务器","连接已恢复，请刷新页面。"
libban = require '/ban'


# 全体告知
ss.event.on 'grandalert', (msg)->
    util.message msg.title,msg.message
# 強制リロード
ss.event.on 'forcereload', ()->
    location.reload()

# This method is called automatically when the websocket connection is established. Do not rename/delete

# cached values
my_userid=null
application_config=null
# Callbacks waiting for application_config.
application_config_callbacks = []

updateNavigation = null
exports.init = ->
    updateNavigation = JinrouFront.mountNavigation document.getElementById("site-header")
    # 固定リンク
    document.addEventListener "click", (je)->
        return if je.defaultPrevented || je.button != 0 || je.ctrlKey || je.metaKey || je.shiftKey || je.altKey
        t = je.target.closest? "a[href]"
        return unless t? && t.href && !t.hasAttribute("download")
        # Flag to prevent link feature to work
        return if t.classList.contains "no-jump"

        href = t.href
        unless t.classList.contains "mode-change-link"
            if application_config?.application?.modes?
                curidx = -1
                hrefidx = -1
                modes = application_config.application.modes
                for mode, i in modes
                    if location.href.indexOf(mode.url) == 0
                        curidx = i
                    if href.indexOf(mode.url) == 0
                        hrefidx = i
                if curidx >= 0 && hrefidx >= 0 && hrefidx != curidx
                    # hrefを書き換え
                    href = modes[curidx].url + href.slice(modes[hrefidx].url.length)
        if href != t.href
            t.href = href

        return if t.target=="_blank"
        je.preventDefault()


        app.showUrl href
        return
    # ヘルプアイコン
    document.addEventListener "click", (je)->
        t = je.target.closest? "[data-helpicon]"
        return unless t?
        JinrouFront.loadDialog().then (dialog)->
            dialog.showMessageDialog {
                title: "帮助"
                message: t.getAttribute("data-title") || t.getAttribute('title')
                ok: "OK"
            }
    # スマートフォンUIのON/OFF
    window.addEventListener "storage", (e)->
        if e.key == "usePhoneUI"
            use = e.newValue != "false"
            setPhoneUI use
    setPhoneUI (localStorage.usePhoneUI != "false")


    # 自動ログイン
    if localStorage.userid && localStorage.password
        login localStorage.userid, localStorage.password,(result)->
            p = location.href
            if result
                p = location.href
                if location.pathname == "/" then p = "/my"
            else
                #p="/"
                # 無効
                localStorage.removeItem "userid"
                localStorage.removeItem "password"
            showUrl p
    else
        ss.rpc "user.hello", {}, (e)->
            if e.banid
                libban.saveBanData e.banid
            else if e.forgive
                libban.removeBanData()
            else
                checkBanData()

        showUrl location.href

    # 履歴の移動
    window.addEventListener "popstate",((e)->
        # location.pathname
        showUrl location.pathname, util.searchHash(location.search), true
    ),false
    # application configを取得
    loadApplicationConfig()

exports.page=page=(templatename,params=null,pageobj,startparam)->
    activePage?.end?()
    activePage = pageobj
    # Jade templates now only supply the mount points for React.
    document.getElementById("content").innerHTML = JT[templatename](params)
    activePage?.start startparam

sitePage = (kind, param)-> page 'site', null, Index.site, {kind, param}

exports.showUrl=showUrl=(url,query={},nohistory=false)->
    try
        u = new URL url
        if u.origin == location.origin
            url = u.pathname
            # urlSearchParams
            query = util.searchHash u.search
        else
            location.href = url
            return
    catch e
        # fallback
        if result=url.match /(https?:\/\/.+?)(\/.+)$/
            if result[1]=="#{location.protocol}//#{location.host}" #location.origin
                # no query support!
                body = result[2]
                # search部分を探す
                idx = body.indexOf '?'
                if idx >= 0
                    url = body.slice 0, idx
                    idx2 = body.indexOf '#', idx
                    query = util.searchHash url.slice(idx, (if idx2 < 0 then undefined else idx2))
                else
                    idx2 = body.indexOf '#'
                    if idx2 >= 0
                        url = body.slice 0, idx2
                    else
                        url = body
            else
                location.href=url
                return

    unless /^\/manual\/job\//.test url
        updateNavigation? {path: url}
    switch url
        when "/my"
            # プロフィールとか
            pf = ()=>
                ss.rpc "user.myProfile", (user)->
                    unless user?
                        # ログインしていない
                        showUrl "/", {}, nohistory
                        return
                    user[x]?="" for x in ["userid","name","comment"]
                    page "user-profile",user,Index.user.profile,user

            if query.token?.match?(/^\w{128}$/) && query.timestamp?.match?(/^\d{13}$/)
                ss.rpc "user.confirmMail", {
                    token: query.token
                    timestamp: query.timestamp
                }, (result)->
                    if result?.error?
                        Index.util.message "错误",result.error
                        return
                    if result?.info?
                        Index.util.message "通知",result.info
                    if result?.reset
                        showUrl "/", {}, nohistory
                    else
                        pf()
            else
                pf()
        when "/my/log"
            sitePage "stats"
        when "/my/settings"
            # ユーザー設定
            page "user-settings", {
            }, Index.user.settings, null
        when "/my/prize"
            # 称号設定
            ss.rpc "user.getMyPrizes", (result)->
                if result?.error?
                    # TODO
                    Index.util.message "错误",result.error
                    return

                page "user-prize", {}, Index.user.prize, {
                    prizes: result?.prizes ? []
                    nowprize: result?.nowprize ? []
                }
        when "/reset"
            # 重置密码
            sitePage "reset"
        when "/rooms"
            # 部屋一覧
            page "game-rooms", {
                my: false
            }, Index.game.rooms, {
                page: Number query.page || 0
            }
        when "/rooms/old"
            # 古い部屋
            page "game-rooms", {
                my: false
            }, Index.game.rooms, {
                mode: "old"
                page: Number query.page || 0
            }
        when "/rooms/log", "/logs"
            # The old search endpoint is disabled. Both routes use published rooms.
            page "game-rooms", {
                my: false
            },Index.game.rooms, {
                mode: "log"
                page: Number query.page || 0
            }
        when "/rooms/my"
            # ぼくの部屋
            page "game-rooms", {
                my: true
            }, Index.game.rooms, {
                mode: "my"
                page: Number query.page || 0
            }
        when "/newroom"
            # 新しい部屋
            ss.rpc "game.themes.getThemeList", (docs)->
                if docs.error?
                    # ?
                    console.error docs.error
                    docs = []
                page "game-newroom", null, Index.game.newroom, {
                    themes: docs
                }
        when "/lobby"
            # ロビー
            page "lobby",null,Index.lobby,null
        when "/manual"
            # マニュアルトップ
            sitePage "manual", "top"
        when "/admin"
            # 管理者ページ
            sitePage "admin"
        when "/logout"
            # ログアウト
            ss.rpc "user.logout", ->
                my_userid=null
                localStorage.removeItem "userid"
                localStorage.removeItem "password"
                updateNavigation? {user: null}
                showUrl "/", {}, nohistory
        when "/tutorial/game"
            # ゲーム画面のチュートリアル
            page "tutorial-game", null, Index.tutorial.game, null
        else
            if result=url.match /^\/room\/-?(\d+)$/
                # ルーム
                # preload game-start-control assets.
                JinrouFront.loadGameStartControl()
                page "game-game",null,Index.game.game,parseInt result[1]
            else if result=url.match /^\/user\/(\w+|替身君|%E6%9B%BF%E8%BA%AB%E5%90%9B)$/
                userid = result[1]
                if userid == "%E6%9B%BF%E8%BA%AB%E5%90%9B"
                    userid = "替身君"
                # ユーザー
                sitePage "player", userid
            else if result=url.match /^\/manual\/job\/(\w+)$/
                # ジョブ情報を表示
                Promise.all([
                    JinrouFront.loadManual().then((m)-> m.loadRoleManual(result[1])),
                    JinrouFront.loadDialog(),
                ]).then ([renderContent, dialog])->
                    dialog.showRoleDescDialog {
                        modal: false
                        name: query.jobname || undefined
                        role: result[1]
                        renderContent: renderContent
                    }
                return
            else if result=url.match /^\/manual\/casting\/(.*)$/
                # キャスティング情報
                if result[1]=="index" || result[1]==""
                    # 一览
                    sitePage "castlist"
                else
                    sitePage "casting", result[1]
            else if result=url.match /^\/manual\/([-\w]+)$/
                sitePage "manual", result[1]
            else if result=url.match /^\/backdoor\/(\w+)$/
                ss.rpc "app.backdoor", result[1],(url)->
                    if url?
                        location.replace url
            else
                page "top",null,Index.top,null
    unless nohistory
        pushState url, query
    unless url.match /^\/room\/-?(\d+)$/
        document.getElementById("content").classList.remove "wide"
exports.pushState=pushState=(url, query)->
    history.pushState null, null, "#{url}#{util.hashSearch query}"


exports.refresh=->showUrl location.pathname, util.searchHash(location.search), true

exports.login=login=(uid,ups,cb)->
    ss.rpc "user.login", {userid:uid,password:ups},(result)->
        processLoginResult uid, result, cb
# Promise version of login.
# Also it saves user into to localStorage.
exports.loginPromise = (uid, ups)->
    new Promise (resolve)->
        login uid, ups, (result)->
            if result
                # succeeded to login.
                localStorage.setItem "userid", uid
                localStorage.setItem "password", ups
                resolve true
            else
                resolve false

exports.processLoginResult = processLoginResult = (uid, result, cb)->
    if result.banid
        libban.saveBanData result.banid
    else if result.forgive
        libban.removeBanData()
    if result.login
        # OK
        my_userid=uid
        updateNavigation? {user: uid}
        if result.lastNews && localStorage.latestNews
            # 最終ニュースを比較
            last=new Date result.lastNews
            latest=new Date localStorage.latestNews
            if last.getTime() > latest.getTime()
                # 新着ニュースあり
                # お知らせを入れる
                notice=document.createElement "div"
                notice.classList.add "notice"
                notice.id="newNewsNotice"
                notice.textContent="有新的通知，请前往个人页面查看。"
                content = document.getElementById "content"
                content.parentNode.insertBefore notice, content

        cb? true
    else
        cb? false
    unless result.banid
        # banではない?
        checkBanData()
exports.userid=->my_userid
exports.setUserid=(id)->
    my_userid=id
    updateNavigation? {user: id}

# Returns a Promise which resolves to the application config.
exports.getApplicationConfig = getApplicationConfig = ()->
    if application_config?
        return Promise.resolve application_config
    else
        return new Promise((resolve)->
            application_config_callbacks.push(resolve))

# Returns a Promise which resolves to an i18n instance with appropreate language setting.
exports.getI18n = getI18n = ()->
    Promise.all([
        getApplicationConfig()
        JinrouFront.loadI18n()
    ])
        .then(([ac, i18n])-> i18n.getI18nFor(ac.language.value))

# Dynamically set usage of phone ui.
exports.setPhoneUI = setPhoneUI = (use)->
    content = if use
        "width=device-width,initial-scale=1"
    else
        ""
    document.getElementById("viewport-meta").setAttribute "content", content

loadApplicationConfig = ()->
    ss.rpc "app.applicationconfig", (conf)->
        application_config = conf
        # call callbacks.
        for f in application_config_callbacks
            f conf
        # HTTP/HTTPS切り替えのための
        # ツールバーを設定
        modes = application_config.application.modes
        updateNavigation? {modes: modes ? []}
        # preload front-end assets
        JinrouFront.loadI18n()
            .then((i18n)-> i18n.preload conf.language.value)
checkBanData = ()->
    libban.loadBanData (data)->
        if data?
            console.log "bay", data
            ss.rpc "user.requestban", data, (result)->
                if result.banid
                    libban.saveBanData result.banid
                else if result.forgive
                    libban.removeBanData()
