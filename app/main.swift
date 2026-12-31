import UIKit
import WebKit
import AVFoundation

/// The game is one offline web page. Saves are mirrored to UserDefaults so they survive web-storage cleanup.
final class GameVC: UIViewController, WKScriptMessageHandler, WKNavigationDelegate {
    private var web: WKWebView!
    private let page = Bundle.main.url(forResource: "game", withExtension: "html")!
    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscape }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.071, green: 0.078, blue: 0.102, alpha: 1)
        let c = WKWebViewConfiguration()
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.add(self, name: "save")
        let saved = UserDefaults.standard.dictionary(forKey: "saves") as? [String: String] ?? [:]
        if let d = try? JSONSerialization.data(withJSONObject: saved), let s = String(data: d, encoding: .utf8) {
            let js = "try{const s=\(s);for(const k in s)localStorage.setItem(k,s[k])}catch(e){}"
            c.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        web = WKWebView(frame: view.bounds, configuration: c)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.isOpaque = false
        web.backgroundColor = view.backgroundColor
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsLinkPreview = false
        web.navigationDelegate = self
        view.addSubview(web)
        load()
    }
    private func load() { web.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent()) }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { load() }
    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let b = m.body as? [String: Any], let k = b["k"] as? String, let v = b["v"] as? String else { return }
        var s = UserDefaults.standard.dictionary(forKey: "saves") as? [String: String] ?? [:]
        s[k] = v.isEmpty ? nil : v
        UserDefaults.standard.set(s, forKey: "saves")
    }
}

final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ a: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
        window = UIWindow(frame: UIScreen.main.bounds)
        window!.rootViewController = GameVC()
        window!.makeKeyAndVisible()
        return true
    }
}
UIApplicationMain(CommandLine.argc, CommandLine.unsafeArgv, nil, NSStringFromClass(AppDelegate.self))
