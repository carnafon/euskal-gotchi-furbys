# Euskal-Gotchi — Tamagotchi Web de Furbys Euskaldunes

Aplicación web interactiva estilo Tamagotchi con **10 Furbys Euskaldunes**, **10 emociones** y **31 vídeos emocionales reales** generados con IA (Wan 2.2 + LTX-Video), lista para desplegarse gratis en **Render**.

## Características
- **Modo Tamagotchi vivo:** Hambre, Felicidad, Energía, Higiene, Salud, XP/Niveles y guardado automático en `localStorage`.
- **Cuidados y minijuego:** Dar pintxos, jugar a *¿Ezkerra ala Eskuina?*, apagar la luz para dormir, curar fiebre (`Gaixo`), baño con burbujas, mimos y sustos.
- **Galería de emociones:** Reproduce al instante los **31 vídeos `.mp4`** (incluyendo las 10 emociones completas de Lauburu).
- **5 carcasas Euskaldunes** + sintetizador de pitidos retro WebAudio + botones táctiles **A / B / C** y atajos de teclado.

## Ejecutar en local
```bash
npm start
```
Abre `http://localhost:3000`.

## Desplegar en Render (Gratis, Static Site sin hibernación)
1. Sube esta carpeta (`euskal-gotchi-web`) a un repositorio en GitHub.
2. En [Render Dashboard](https://dashboard.render.com/blueprint/new), selecciona **New + → Blueprint** y elige tu repositorio.
3. Render detectará automáticamente `render.yaml` y publicará la web en `https://euskal-gotchi-furbys.onrender.com` en ~30 segundos.
