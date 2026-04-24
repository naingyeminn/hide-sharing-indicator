# GNOME Shell Extension: Hide Screen Sharing Indicator

A simple, reactive GNOME Shell extension to hide the screen sharing/recording indicator from the top panel.

## Why this exists
In recent GNOME versions, the screen sharing indicator is a persistent UI element. This extension is designed for users who want a clean desktop environment or who need to record their screen without the orange indicator being visible in the final footage.

## Features
- **Modern ES Module Support**: Built for GNOME 45+ (tested up to GNOME 50.1).
- **Reactive Hiding**: Uses GObject signals to ensure the icon stays hidden even if sharing is started/stopped multiple times.
- **Lightweight**: Zero dependencies and minimal resource footprint.

## Installation

### Manual Installation
1. Copy the extension into the extension directory:
   ```bash
   git clone https://github.com/naingyeminn/hide-sharing-indicator.git
   mkdir -p ~/.local/share/gnome-shell/extensions
   cp -r hide-sharing-indicator/hide-sharing-indicator@knowyourlinux.xyz ~/.local/share/gnome-shell/extensions/
   ```
2. Restart GNOME Shell:
   - Wayland: Log out and log back in.
   - X11: Press Alt+F2, type r, and press Enter.

3. Enable the extension using Extension Manager or the command line:
   ```bash
   gnome-extensions enable hide-sharing-indicator@knowyourlinux.xyz
   ```

## Security Disclaimer
This extension hides a native GNOME security feature meant to inform you when your screen is being recorded or broadcast. Use this extension only with software you trust.
