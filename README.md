# Reze — Violet Afterglow

A Reze-inspired Revenge theme: near-black plum surfaces, electric violet accents, cherry-blossom pink highlights, and the original Reze background.

## Install the theme now

This repository keeps a legacy theme JSON for the official **Legacy Themes** importer:

1. In Discord, open **Settings → Revenge → Themes**.
2. Open **Manage theme plugins** and install **Legacy Themes** if it is not already installed.
3. Open the Legacy Themes plugin settings and import this URL:

   `https://raw.githubusercontent.com/Rakuu27/reze-revenge-theme/main/reze.json`

4. Return to **Themes → Colors** and select **Reze — Violet Afterglow**.
5. Set Background to **From theme** and reload if prompted.

## Current Themes API source

`themes/reze-violet-afterglow/` contains the current Revenge Themes API plugin source. It registers the same palette with the current API and is kept alongside the legacy JSON for compatibility. It is source code, not a prebuilt install ZIP yet.

## About effects

The official Themes API supports colors, backgrounds, fonts, icons, and emoji packs. It does **not** expose animated text glow or tap-ripple effects. Those need a separate UI plugin that hooks Discord components; this repository does not pretend those effects are included in the color theme.

## Background

The theme keeps the original image URL unchanged, with blur set to zero and full opacity. Background crop behavior is controlled by Discord's background component and may vary by screen.
