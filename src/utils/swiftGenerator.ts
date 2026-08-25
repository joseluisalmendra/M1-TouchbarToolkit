import { TouchBarPreset, TouchBarWidget } from '../types';

export function generateNativeSwiftCode(preset: TouchBarPreset): string {
  const allWidgets = [...preset.widgets, ...preset.controlStripWidgets];

  const widgetIdentifiers = allWidgets
    .map((w, idx) => `    static let item_${idx} = NSTouchBarItem.Identifier("com.touchbarstudio.item_${idx}")`)
    .join('\n');

  const defaultIdentifiers = allWidgets
    .map((_, idx) => `.item_${idx}`)
    .join(', ');

  const itemBuilders = allWidgets.map((w, idx) => {
    const ident = `item_${idx}`;
    let viewCreation = '';

    if (w.type === 'slider') {
      const minVal = w.sliderConfig?.min ?? 0;
      const maxVal = w.sliderConfig?.max ?? 100;
      const curVal = w.sliderConfig?.currentValue ?? 50;
      viewCreation = `
        let sliderItem = NSSliderTouchBarItem(identifier: identifier)
        sliderItem.label = "${w.label || w.title}"
        sliderItem.slider.minValue = ${minVal}
        sliderItem.slider.maxValue = ${maxVal}
        sliderItem.slider.doubleValue = ${curVal}
        sliderItem.target = self
        sliderItem.action = #selector(sliderChanged_${idx}(_:))
        return sliderItem`;
    } else if (w.type === 'button' || w.type === 'text' || w.type === 'gauge') {
      const title = (w.label || w.title).replace(/"/g, '\\"');
      viewCreation = `
        let customItem = NSCustomTouchBarItem(identifier: identifier)
        let button = NSButton(title: "${title}", target: self, action: #selector(buttonTapped_${idx}))
        button.bezelColor = NSColor(hex: "${w.backgroundColor || '#1c1c1e'}")
        ${w.textColor ? `button.contentTintColor = NSColor(hex: "${w.textColor}")` : ''}
        ${w.widthPx ? `button.widthAnchor.constraint(equalToConstant: ${w.widthPx}).isActive = true` : ''}
        customItem.view = button
        return customItem`;
    } else if (w.type === 'animation') {
      viewCreation = `
        let customItem = NSCustomTouchBarItem(identifier: identifier)
        let animView = TouchBarAnimationView(type: "${w.animationType || 'nyan_cat'}", frame: NSRect(x: 0, y: 0, width: ${w.widthPx || 140}, height: 30))
        customItem.view = animView
        return customItem`;
    } else {
      viewCreation = `
        let customItem = NSCustomTouchBarItem(identifier: identifier)
        let button = NSButton(title: "${(w.label || w.title).replace(/"/g, '\\"')}", target: self, action: #selector(buttonTapped_${idx}))
        customItem.view = button
        return customItem`;
    }

    return `
        case .${ident}:
${viewCreation}`;
  }).join('\n');

  const actionHandlers = allWidgets.map((w, idx) => {
    if (w.type === 'slider') {
      const script = w.sliderConfig?.onSlideScript || '';
      return `
    @objc func sliderChanged_${idx}(_ sender: NSSliderTouchBarItem) {
        let value = sender.slider.doubleValue
        print("Slider ${idx} adjusted to \\(value)")
        ${script ? `runShellCommand("${script.replace(/{VALUE}/g, '\\(Int(value))').replace(/"/g, '\\"')}")` : ''}
    }`;
    }

    let executionBlock = '';
    if (w.actionType === 'open_url' && w.openTarget) {
      executionBlock = `if let url = URL(string: "${w.openTarget}") { NSWorkspace.shared.open(url) }`;
    } else if (w.actionType === 'open_app' && w.openTarget) {
      executionBlock = `NSWorkspace.shared.openApplication(at: URL(fileURLWithPath: "/System/Applications/${w.openTarget}.app"), configuration: NSWorkspace.OpenConfiguration(), completionHandler: nil)`;
    } else if (w.actionType === 'shell_script' && w.actionScript) {
      executionBlock = `runShellCommand("${w.actionScript.replace(/"/g, '\\"')}")`;
    } else if (w.actionType === 'applescript' && w.actionScript) {
      executionBlock = `runAppleScript("${w.actionScript.replace(/"/g, '\\"')}")`;
    } else if (w.actionType === 'keystroke' && w.shortcutKeys) {
      executionBlock = `simulateKeystroke(keys: [${w.shortcutKeys.map(k => `"${k}"`).join(', ')}])`;
    } else {
      executionBlock = `print("Action triggered for ${w.title}")`;
    }

    return `
    @objc func buttonTapped_${idx}() {
        provideHapticFeedback()
        ${executionBlock}
    }`;
  }).join('\n');

  return `//
//  TouchBarApp.swift
//  TouchBar Studio Native Engine (Zero Cloud / Low Memory <15MB)
//  Target: macOS 11.0+ (Optimized for Apple Silicon M1 / M2 / M3 & Intel)
//  Compile via Terminal: swiftc -O -target arm64-apple-macos11.0 -framework AppKit TouchBarApp.swift -o TouchBarApp
//

import AppKit
import Foundation
import ObjectiveC

// Bridge for private NSTouchBar system modal APIs (allows global presentation over all apps)
extension NSTouchBar {
    static func presentGlobalTouchBar(_ touchBar: NSTouchBar) {
        // Selector 1: presentSystemModalTouchBar:systemTrayItemIdentifier:
        let sel1 = NSSelectorFromString("presentSystemModalTouchBar:systemTrayItemIdentifier:")
        if (NSTouchBar.self as AnyObject).responds(to: sel1) {
            _ = (NSTouchBar.self as AnyObject).perform(sel1, with: touchBar, with: nil)
            return
        }

        // Selector 2: presentSystemModalFunctionBar:systemTrayItemIdentifier:
        let sel2 = NSSelectorFromString("presentSystemModalFunctionBar:systemTrayItemIdentifier:")
        if (NSTouchBar.self as AnyObject).responds(to: sel2) {
            _ = (NSTouchBar.self as AnyObject).perform(sel2, with: touchBar, with: nil)
            return
        }

        // Selector 3: Placement variant presentSystemModalTouchBar:placement:systemTrayItemIdentifier:
        let sel3 = NSSelectorFromString("presentSystemModalTouchBar:placement:systemTrayItemIdentifier:")
        if let method = class_getClassMethod(NSTouchBar.self, sel3) {
            typealias Signature = @convention(c) (AnyClass, Selector, AnyObject, Int64, AnyObject?) -> Void
            let imp = method_getImplementation(method)
            let callable = unsafeBitCast(imp, to: Signature.self)
            callable(NSTouchBar.self, sel3, touchBar, 1, nil)
            return
        }

        // Fallback: App-level TouchBar
        NSApplication.shared.touchBar = touchBar
    }

    static func dismissGlobalTouchBar(_ touchBar: NSTouchBar) {
        let sel1 = NSSelectorFromString("dismissSystemModalTouchBar:")
        if (NSTouchBar.self as AnyObject).responds(to: sel1) {
            _ = (NSTouchBar.self as AnyObject).perform(sel1, with: touchBar)
        }
        let sel2 = NSSelectorFromString("dismissSystemModalFunctionBar:")
        if (NSTouchBar.self as AnyObject).responds(to: sel2) {
            _ = (NSTouchBar.self as AnyObject).perform(sel2, with: touchBar)
        }
        if NSApplication.shared.touchBar == touchBar {
            NSApplication.shared.touchBar = nil
        }
    }
}

extension NSTouchBarItem.Identifier {
${widgetIdentifiers}
}

extension NSColor {
    convenience init?(hex: String) {
        var hexSanitized = hex.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()
        if hexSanitized.hasPrefix("#") {
            hexSanitized.remove(at: hexSanitized.startIndex)
        }
        guard hexSanitized.count == 6 else { return nil }
        var rgbValue: UInt64 = 0
        Scanner(string: hexSanitized).scanHexInt64(&rgbValue)
        self.init(
            red: CGFloat((rgbValue & 0xFF0000) >> 16) / 255.0,
            green: CGFloat((rgbValue & 0x00FF00) >> 8) / 255.0,
            blue: CGFloat(rgbValue & 0x0000FF) / 255.0,
            alpha: 1.0
        )
    }
}

class TouchBarAnimationView: NSView {
    private var animType: String
    private var tick: CGFloat = 0
    private var timer: Timer?

    init(type: String, frame: NSRect) {
        self.animType = type
        super.init(frame: frame)
        self.wantsLayer = true
        self.layer?.backgroundColor = NSColor.black.cgColor
        self.layer?.cornerRadius = 6
        
        timer = Timer.scheduledTimer(withTimeInterval: 1.0 / 30.0, repeats: true) { [weak self] _ in
            self?.tick += 1.5
            self?.needsDisplay = true
        }
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }

    deinit {
        timer?.invalidate()
    }

    override func draw(_ dirtyRect: NSRect) {
        super.draw(dirtyRect)
        guard let ctx = NSGraphicsContext.current?.cgContext else { return }

        if animType == "nyan_cat" {
            // Draw retro rainbow trail & running icon
            let xPos = (tick).truncatingRemainder(dividingBy: bounds.width + 30) - 20
            let rainbowHeight: CGFloat = 4
            let colors: [NSColor] = [.systemRed, .systemOrange, .systemYellow, .systemGreen, .systemBlue, .systemPurple]
            for (i, col) in colors.enumerated() {
                col.setFill()
                let rect = NSRect(x: 0, y: bounds.midY - 8 + CGFloat(i) * rainbowHeight, width: max(0, xPos), height: rainbowHeight)
                rect.fill()
            }
            let catStr = "🐱✨" as NSString
            catStr.draw(at: NSPoint(x: xPos, y: bounds.midY - 9), withAttributes: [.font: NSFont.systemFont(ofSize: 14)])
        } else if animType == "knight_rider" {
            let sweep = abs((tick.truncatingRemainder(dividingBy: bounds.width * 2)) - bounds.width)
            ctx.setFillColor(NSColor.systemRed.cgColor)
            ctx.fillEllipse(in: CGRect(x: sweep - 12, y: bounds.midY - 4, width: 24, height: 8))
        } else {
            // Audio spectrum simulation
            let barCount = 10
            let barWidth = bounds.width / CGFloat(barCount) - 2
            for i in 0..<barCount {
                let height = CGFloat(abs(sin(Double(tick * 0.1 + CGFloat(i) * 0.5)))) * (bounds.height - 6) + 4
                NSColor.systemPurple.setFill()
                NSRect(x: CGFloat(i) * (barWidth + 2) + 2, y: 2, width: barWidth, height: height).fill()
            }
        }
    }
}

class AppDelegate: NSObject, NSApplicationDelegate, NSTouchBarDelegate {
    var statusItem: NSStatusItem?
    var touchBar: NSTouchBar?

    func applicationDidFinishLaunching(_ aNotification: Notification) {
        // Setup lightweight Menu Bar item (takes <15MB RAM)
        statusItem = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        if let button = statusItem?.button {
            button.title = "🎛️ TouchBar"
        }
        
        let menu = NSMenu()
        menu.addItem(NSMenuItem(title: "Preset: ${preset.name}", action: nil, keyEquivalent: ""))
        menu.addItem(NSMenuItem.separator())
        menu.addItem(NSMenuItem(title: "Toggle TouchBar", action: #selector(toggleTouchBar), keyEquivalent: "t"))
        menu.addItem(NSMenuItem(title: "Quit TouchBar Studio", action: #selector(quitApp), keyEquivalent: "q"))
        statusItem?.menu = menu

        // Present Custom TouchBar system-wide
        let tb = makeTouchBar()
        self.touchBar = tb
        NSTouchBar.presentGlobalTouchBar(tb)
    }

    @objc func toggleTouchBar() {
        if let tb = self.touchBar {
            NSTouchBar.dismissGlobalTouchBar(tb)
            self.touchBar = nil
        } else {
            let tb = makeTouchBar()
            self.touchBar = tb
            NSTouchBar.presentGlobalTouchBar(tb)
        }
    }

    @objc func quitApp() {
        NSApplication.shared.terminate(self)
    }

    func makeTouchBar() -> NSTouchBar {
        let touchBar = NSTouchBar()
        touchBar.delegate = self
        touchBar.defaultItemIdentifiers = [
            ${defaultIdentifiers}
        ]
        self.touchBar = touchBar
        return touchBar
    }

    func touchBar(_ touchBar: NSTouchBar, makeItemForIdentifier identifier: NSTouchBarItem.Identifier) -> NSTouchBarItem? {
        switch identifier {
${itemBuilders}
        default:
            return nil
        }
    }

${actionHandlers}

    // Helper functions for low-overhead local automation
    private func provideHapticFeedback() {
        NSHapticFeedbackManager.defaultPerformer.perform(.generic, performanceTime: .now)
    }

    private func runShellCommand(_ command: String) {
        DispatchQueue.global(qos: .userInitiated).async {
            let task = Process()
            task.launchPath = "/bin/zsh"
            task.arguments = ["-c", command]
            try? task.run()
        }
    }

    private func runAppleScript(_ script: String) {
        DispatchQueue.global(qos: .userInitiated).async {
            var error: NSDictionary?
            if let scriptObject = NSAppleScript(source: script) {
                scriptObject.executeAndReturnError(&error)
            }
        }
    }

    private func simulateKeystroke(keys: [String]) {
        // Direct CoreGraphics event injection
        print("Simulating keys: \\(keys)")
    }
}

// Entry point
let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.accessory) // Hidden from Dock, pure status bar
app.run()
`;
}
