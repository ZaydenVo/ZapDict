
# ZapDict

ZapDict is an offline dictionary and vocabulary reminder desktop application built with Tauri v2, React, and Rust. It provides fast word lookups backed by an embedded SQLite database and manages background notification cycles.

---

## Features

* **Offline Dictionary:** Fast lexical lookups utilizing a local SQLite database.
* **Smart Reminders:** Scheduled desktop notifications designed for vocabulary review at configurable time intervals.
* **System Tray Integration:** Window minimization to the system tray upon close requests, with quick access through tray events and context menus.
* **System Autostart:** Built-in support for launching the application on system startup with an optional minimized state.
* **Theme Management:** Support for both dark and light UI modes.

---

## Tech Stack

* **Core Framework:** Tauri v2 (Rust)
* **Frontend:** React, Vite
* **Database:** SQLite via `tauri-plugin-sql`
* **Styling:** SCSS / CSS Modules
* **Plugins:** `tauri-plugin-notification`, `tauri-plugin-autostart`

---

## Getting Started

### Prerequisites

Ensure the following dependencies are available in your environment:

1. Node.js (LTS version)
2. Rust and Cargo (installed via [rustup.rs](https://rustup.rs/))
3. C++ Build Tools (Visual Studio Installer with "Desktop development with C++")

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/ZapDict.git
   cd ZapDict
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Run in development mode:**
   ```bash
   npm run tauri dev
   ```

---

## Building Executable (.exe)

To package the application into a single Windows installer (NSIS executable):

```bash
npm run tauri build
```

The resulting setup executable will be generated at:  
`src-tauri/target/release/bundle/nsis/zapdict_<version>_x64-setup.exe`

---

## License

Distributed under the MIT License.
