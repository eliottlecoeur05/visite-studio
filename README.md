# Visite Studio

Outil pour transformer les photos et le plan d'une location (Airbnb, Abritel…) en visite virtuelle : maquette 3D « maison de poupée », visite photo 2.5D avec flèches, et vidéo verticale pour les réseaux.

Logement pilote : appartement de 72 m² à l'Alpe d'Huez.

## Ce qu'il y a dans le dépôt

| Fichier | Rôle |
|---|---|
| `studio.html` | **Le studio d'édition.** On dépose le plan, on trace les murs, portes, fenêtres et pièces, on pose les meubles, et la maquette 3D se met à jour en direct. Export/import du projet en JSON. |
| `index.html` | **La visite livrée au client.** Visite photo en 2.5D (relief calculé par IA), maquette 3D cliquable, mode film (`#film`). |
| `dollhouse.js` | Moteur 3D commun (Three.js r128). Un logement = un objet `LISTING` (murs, ouvertures, pièces, meubles). API : `Dollhouse.open / update / close`. |
| `dh-assets.js` | Meubles 3D et éclairage embarqués en base64 (généré, ne pas éditer à la main). |
| `photos/`, `depth/`, `blur/` | Photos de l'annonce, cartes de profondeur et versions floutées. |
| `models/`, `env/` | Modèles 3D Kenney (CC0) et HDRI Poly Haven (CC0), sources de `dh-assets.js`. |
| `outils/` | Scripts : profondeur IA, rendu de la vidéo, reconstruction des assets. |

## Lancer en local

```bash
python3 -m http.server 8765
# puis ouvrir http://localhost:8765/studio.html  (studio)
#        ou http://localhost:8765/index.html   (visite)
```

## Nouveau logement, pas à pas

1. Ouvrir `studio.html`, cliquer **Nouveau logement**, déposer l'image du plan.
2. Régler l'**échelle** (mètres par pixel du plan), ou cliquer **Lire le plan avec Claude** pour une première esquisse automatique (fonctionne dans la version publiée sur claude.ai).
3. Tracer les murs (W), portes (D), fenêtres (F), baies (B), pièces (R), puis poser les meubles (M). Raccourcis : V sélection, H déplacer la vue, C mesurer, R tourner le meuble sélectionné, Suppr effacer, Ctrl+Z annuler.
4. Associer une photo à chaque pièce dans le panneau de droite.
5. **Exporter** le projet (JSON) pour le garder ou le reprendre plus tard.

## Outils

- **Profondeur des photos** (pour l'effet 2.5D) : télécharger `depth_anything_v2_vits.onnx` depuis la release GitHub `fabio-sim/Depth-Anything-ONNX` v2.0.0 dans `outils/modeles/`, puis
  `pip install onnxruntime pillow numpy && python3 outils/depth.py photos depth`
- **Vidéo 9:16** : serveur local lancé, puis `npm i playwright && node outils/render-film.js` (ffmpeg requis).
- **Assets 3D** : après ajout d'un `.glb` dans `models/`, `python3 outils/build-assets.py`.

## Licences des ressources

- Meubles : [Kenney Furniture Kit](https://kenney.nl), CC0 (voir `models/LICENSE-kenney.txt`).
- Éclairage : HDRI « apartment » de [Poly Haven](https://polyhaven.com), CC0.
- Three.js : licence MIT.
- Les photos et le plan appartiennent au propriétaire du logement.
