# RoleTag Auto Generator (ComfyUI-RoleTagAutoGenerator)

> English | [中文文档](README.md)

A ComfyUI character-tag auto generator node: pick **Category -> Work -> Character** and it builds a ready-to-use positive prompt. Ships with 300+ female characters from games/anime/manga, CN/EN switching, random characters & camera variations, identity lock, style presets, and separate **Person + Outfit** dropdowns for free costume swapping.

## Features

- **3-level selection**: Category (Game/Anime/Manga) -> Work -> Character, auto-combining `work name + character name + traits + outfit + scene`.
- **343 built-in characters**: popular female characters from games, anime and manga, including Overwatch idol skins, KOF classic females, Disney women, classic Chinese TV characters, etc.
- **CN/EN switching**: category/work/character names stay Chinese, other tags auto-translate to English (6,192-entry translation table).
- **3 densities**: Lite / Standard / Detailed.
- **Random mode**: picks a character by seed; the same character also gets camera/lighting/time/weather variations by seed.
- **Person + Outfit dropdowns**: each can be set to "unused"; cross-character costume swap supported (character A's face + character B's outfit).
- **Identity lock weight**: applies weight to work/character/trait tags to stop the model distorting the face.
- **Random de-duplication**: random mode excludes the last N generated characters.
- **Style presets**: Anime Illustration / Japanese Anime / Game Concept Art / 3D Render / Realistic / Thick Paint, appended at the end.
- **Custom character data**: paste JSON to add your own characters.
- **Hot-reload**: editing the character DB or translation table takes effect on the next execution without restarting ComfyUI.
- **Aspect-ratio output**: returns recommended width/height (2:3, 3:4, 1:1, 3:2, 16:9).

## Inputs

| Input | Type | Description |
| --- | --- | --- |
| Category | combo | Game / Anime / Manga |
| Work | combo | works under the category (full DB) |
| Person | combo | all characters; select "unused" to output only the outfit part |
| Outfit | combo | follow person (default) / unused / any character·costume (swap) |
| Density | combo | Lite / Standard / Detailed |
| Random Mode | bool | random character by seed when on |
| Language | combo | Chinese / English |
| Seed | int | random seed |
| Custom Data | string | custom character JSON (optional) |
| Identity Lock | float | 0=off; suggested 1.1~1.3 |
| Style Preset | combo | none / anime illustration / japanese anime / game concept art / 3D render / realistic / thick paint |
| Exclude Recent | int | exclude last N random characters; 0=off |
| Free Prompt | string | extra content appended at the end (optional) |

## Outputs

| Output | Type | Use |
| --- | --- | --- |
| Prompt | `STRING` | connect to CLIP Text Encode |
| Recommended Width | `INT` | latent width |
| Recommended Height | `INT` | latent height |
| Selected Character | `STRING` | category / work / character used |

## Person + Outfit (costume swap)

| Person | Outfit | Output |
| --- | --- | --- |
| a character | follow person (default) | full character + outfit |
| a character | unused | person only (work/character/hair/eyes...) |
| unused | a character·costume | that outfit only |
| a character | another character·costume | swap: character A's look + character B's outfit |

Scene follows the outfit part: if Outfit is "unused", the scene is omitted too.

## Custom character data format

Paste JSON into the "Custom Data" field:

```json
{
  "Game": {
    "My Work": {
      "My Character": {
        "traits": ["long silver hair", "red eyes"],
        "outfit": ["black gown", "gold jewelry"],
        "scene": ["castle", "night"],
        "ratio": "2:3"
      }
    }
  }
}
```

Optional `suits`: `{"suit name": ["outfit tags", ...]}` defines multiple costumes that show up in the Outfit dropdown.

## Install

### Git

```bash
git clone https://github.com/wenfeima/ComfyUI-RoleTagAutoGenerator.git
```

into `ComfyUI/custom_nodes/`, then restart ComfyUI. The node is under the **Character/TagBuilder** category, named **RoleTag Auto Generator**.

### Manual

Copy the whole folder to `ComfyUI/custom_nodes/ComfyUI-RoleTagAutoGenerator` and restart ComfyUI. No third-party dependencies, no `pip install`.

## Data files

| File | Description |
| --- | --- |
| `custom_characters.json` | character DB (343 characters) |
| `tag_translate.json` | CN/EN translation table (6,192 entries, hot-reloadable) |
| `phrase_library/` | random variation pools (camera/lighting/time/weather...) |
| `web/js/theme_filter.js` | front-end script |

## Compatibility

- Target: ComfyUI 0.31.1+
- Processes strings and ints only; loads no models, uses no VRAM
- Python 3.10+

## Version

- Version: `1.0.0`
- GitHub: [wenfeima/ComfyUI-RoleTagAutoGenerator](https://github.com/wenfeima/ComfyUI-RoleTagAutoGenerator)
- License: MIT

## License

[MIT License](LICENSE)
