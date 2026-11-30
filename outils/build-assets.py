"""Regénère dh-assets.js : embarque models/*.glb et env/apartment.exr en base64
(les artefacts Claude ne servent pas les fichiers .glb/.exr).
Usage : python3 outils/build-assets.py"""
import base64, glob, json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
b64 = lambda p: base64.b64encode(open(p, "rb").read()).decode()
data = {"env": b64(os.path.join(root, "env/apartment.exr")),
        "models": {os.path.basename(p)[:-4]: b64(p) for p in sorted(glob.glob(os.path.join(root, "models/*.glb")))}}
with open(os.path.join(root, "dh-assets.js"), "w") as f:
    f.write("/* CC0 assets: Kenney Furniture Kit (kenney.nl) and Poly Haven HDRI via @pmndrs/assets, base64-embedded */\n")
    f.write("window.DH_ASSETS = " + json.dumps(data) + ";\n")
print("dh-assets.js :", len(data["models"]), "modèles")
