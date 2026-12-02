// Writes a greyscale foreground mask for a photo using Apple's Vision framework (macOS 14+).
// Usage: swift scripts/subject-mask.swift <input photo> <output mask.png>
import CoreImage
import Foundation
import Vision

let args = CommandLine.arguments
guard args.count == 3, let image = CIImage(contentsOf: URL(fileURLWithPath: args[1])) else {
  print("usage: subject-mask.swift <in> <out.png>"); exit(1)
}
let handler = VNImageRequestHandler(ciImage: image)
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let result = request.results?.first else { print("no subject found"); exit(2) }
let buffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
let mask = CIImage(cvPixelBuffer: buffer)
try CIContext().writePNGRepresentation(
  of: mask, to: URL(fileURLWithPath: args[2]), format: .L8,
  colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
