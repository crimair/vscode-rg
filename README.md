# vscode-rg

A VSCode extension providing a powerful buffer search interface with keyboard-centric navigation.

## Features

- Buffer style search interface for quick navigation and filtering.
- Keyboard shortcuts for efficient list movement and selection.
- Supports up/down, page up/down, jump, and directory level navigation.

## Keybindings

| Command                                 | Key         | Description                          |
|------------------------------------------|-------------|--------------------------------------|
| Move selection up in search list         | Up / Ctrl+k | Move selection up                    |
| Move selection down in search list       | Down / Ctrl+j | Move selection down                  |
| Page down in search list                 | Ctrl+f      | Page down                            |
| Page up in search list                   | Ctrl+b      | Page up                              |
| Preview selected result to the side        | Ctrl+Enter  | Keep focus on the search results     |
| Jump to selected item in search list     | Enter       | Jump to selected item                |
| Page left in search list                 | Left        | Page left                            |
| Page right in search list                | Right       | Page right                           |
| Move search directory up one level       | Ctrl+h      | Move directory up (in input box)     |
| Close buffer search                      | Escape      | Close the buffer search              |

## Installation

1. Download or clone this repository.
2. Run `npm install` to install dependencies.
3. Run `npm run package` to build the VSIX package.
4. Install the generated `.vsix` file in VSCode.

## Usage

- Activate the buffer search via the command palette (`vscode-rg: FindGrep`).
- Use the keyboard shortcuts to navigate and select items.
- The extension is active when the buffer search is open.

## Requirements

- Visual Studio Code version 1.99.0 or higher.

## License

MIT License

## Install ripgrep

### Windows
```
winget install BurntSushi.ripgrep.MSVC
```

### Linux
```
apt install ripgrep
```

### macOS
```
brew install ripgrep
```

## Search syntax

- `foo bar` matches both terms on the same line in either order. Repeated and surrounding ASCII spaces are ignored. Multi-term searches require ripgrep with PCRE2.
- `foo|bar baz` matches either foo or bar and also requires baz. Each term is a regular expression.
- Use `foo[ ]bar` for one literal space. Spaces inside parentheses or character classes stay in the expression.

Ctrl+Enter previews the selected match beside the search results. Enter or a click opens the match normally. Ending the search (including Esc) closes temporary previews created by this search. Edited or pinned tabs stay open.
