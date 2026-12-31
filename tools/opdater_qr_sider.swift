// Sætter QR-koden ind i plakaten og mailbilledet. Kør: swift tools/opdater_qr_sider.swift <adresse> qr/a4.html qr/mail.html
import AppKit
import CoreImage
let f = CIFilter(name: "CIQRCodeGenerator")!
f.setValue(CommandLine.arguments[1].data(using: .utf8), forKey: "inputMessage")
f.setValue("H", forKey: "inputCorrectionLevel")
let qr = f.outputImage!, alt = Int(qr.extent.width), n = alt - 2 // Apple lægger 1 felt luft udenom
var px = [UInt8](repeating: 0, count: alt * alt * 4)
CIContext().render(qr, toBitmap: &px, rowBytes: alt * 4, bounds: qr.extent, format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
func sort(_ x: Int, _ y: Int) -> Bool { px[((y + 1) * alt + x + 1) * 4] < 128 }
var d = ""
for y in 0..<n {
  var x = 0
  while x < n {
    if !sort(x, y) { x += 1; continue }
    let start = x
    while x < n && sort(x, y) { x += 1 }
    d += "M\(start) \(y)h\(x - start)v1h-\(x - start)z"
  }
}
// Logo: samme forhold som i make_qr.swift
let hel = Double(alt + 8), w = hel * 0.38, h = w / 2, luft = hel * 0.015, m = Double(n) / 2
func t(_ v: Double) -> String { String(format: "%.3f", v) }
let svg = "<svg class=\"qr\" viewBox=\"0 0 \(n) \(n)\" shape-rendering=\"crispEdges\"><path d=\"\(d)\"/><rect x=\"\(t(m - w / 2 - luft))\" y=\"\(t(m - h / 2 - luft))\" width=\"\(t(w + 2 * luft))\" height=\"\(t(h + 2 * luft))\" rx=\"1\" fill=\"#fff\"/><image href=\"../icons/logo.png\" x=\"\(t(m - w / 2))\" y=\"\(t(m - h / 2))\" width=\"\(t(w))\" height=\"\(t(h))\"/></svg>"
for fil in CommandLine.arguments.dropFirst(2) {
  var s = try! String(contentsOfFile: fil, encoding: .utf8)
  let a = s.range(of: "<svg class=\"qr\"")!, b = s.range(of: "</svg>")!
  s.replaceSubrange(a.lowerBound..<b.upperBound, with: svg)
  try! s.write(toFile: fil, atomically: true, encoding: .utf8)
}
print("Felter:", n)
