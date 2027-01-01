# Virage · Kart Club

Race with up to 14 drivers. Play solo against bots, invite friends over a local network or [play together online](https://virage-kart.onrender.com/).

## [Download for Windows x64 · ZIP · 42.9 MB](https://github.com/m4r1ng/virage-kart-play/archive/refs/heads/windows-x64-2.0.6.zip)

**Version 2.0.6** includes the Windows runtime. You’ll need Windows 10 or 11 x64 and a browser with WebGL 2. The downloads on this page include all 20 languages. The older 2.0.5 release uses Russian.

1. Extract the entire ZIP and open the extracted **virage-kart-play-windows-x64-2.0.6** folder.
2. Double-click **Play.cmd** and leave the server window open. The first launch verifies and unpacks the included runtime offline. If the game doesn’t open, visit [127.0.0.1:8087](http://127.0.0.1:8087/).
3. Select **Create room**, enter a name, choose a track and start the race.

![A race through Neon Metropolis](dist/client/tracks/0.webp)

## Choose your language

The game starts in English. Use the globe on the main menu or **Settings → Language**. Your browser remembers your choice. The downloads include all 20 languages, so switching works offline.

English · Русский · 简体中文 · हिन्दी · Español · العربية · Français · বাংলা · Português · Bahasa Indonesia · اردو · Deutsch · 日本語 · Naijá · مصري · मराठी · Tiếng Việt · తెలుగు · Kiswahili · Hausa

Для русского интерфейса нажмите **English** рядом с глобусом и выберите **Русский**.

## Play with friends

- **On the same Wi-Fi or LAN**, the host runs **Play-LAN.cmd** and creates a room. Friends open the address marked **LAN players** in the host’s server window and choose **Join by code**.
- **Over the internet**, everyone opens [the online game](https://virage-kart.onrender.com/). The host shares the room code or invite link. Online and local rooms are separate.

Use **WASD** or the arrow keys to drive, **Space** to drift, **X** to jump and **Q** or **E** to use an item. Check **Controls** for shortcuts and key bindings.

## macOS, Linux or Windows with Node.js

[Download the smaller ZIP · 2.7 MB](https://github.com/m4r1ng/virage-kart-play/raw/refs/heads/downloads-2.0.6/Virage-2.0.6-Node.zip) or choose **Code → Download ZIP**. Both require [Node.js 24](https://nodejs.org/). No npm install is needed.

In a terminal inside the extracted folder, run `sh Play.sh` for solo play or `sh Play.sh --lan` to host a LAN room. On Windows run the matching .cmd file. Open the address shown in the server window. Press **Ctrl+C** to stop the server. Restarting clears the rooms.

[Earlier releases](https://github.com/m4r1ng/virage-kart-play/releases) · [SHA-256 checksums](SHA256SUMS.txt) · [Library licenses](dist/legal)
