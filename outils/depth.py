import onnxruntime as ort, numpy as np, glob, os, sys
from PIL import Image, ImageFilter
s = ort.InferenceSession("outils/modeles/depth_anything_v2_vits.onnx", providers=["CPUExecutionProvider"])
i = s.get_inputs()[0]; print(i.name, i.shape, [o.shape for o in s.get_outputs()])
src = sys.argv[1] if len(sys.argv)>1 else "photos"; out = sys.argv[2] if len(sys.argv)>2 else "depth"; os.makedirs(out, exist_ok=True)
mean = np.array([0.485,0.456,0.406]); std = np.array([0.229,0.224,0.225])
for f in sorted(glob.glob(src+"/*.jpg")):
    if "plan" in f: continue
    im = Image.open(f).convert("RGB"); W,H = im.size
    # keep aspect, multiple of 14, long side 518
    w = h = 518
    x = (np.asarray(im.resize((w,h), Image.BICUBIC))/255.0 - mean)/std
    x = x.transpose(2,0,1)[None].astype(np.float32)
    d = s.run(None, {i.name: x})[0].squeeze()
    d = (d - d.min())/(d.max()-d.min()+1e-6)   # disparity: 1 = near
    dm = Image.fromarray((d*255).astype(np.uint8)).resize((W//2, H//2), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5))
    dm.save(f"{out}/{os.path.basename(f)[:-4]}.png"); print(os.path.basename(f), d.shape)
