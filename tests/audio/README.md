# Test audio files

The audio files in this folder are used only by the `MediaPlayer` UI tests (`tests/ui/apps/MediaPlayer`) and
screenshot tests (`tests/screenshot/apps/components/MediaPlayer.js`). Bundling them with the tests means media
playback does not depend on an external host being reachable from the test environment.

## Origin

The files are synthetic sine tones generated programmatically for this repository. They contain no recorded,
sampled or third-party audio material.

| File        | Tone              | Length | Format                         |
|-------------|-------------------|--------|--------------------------------|
| `tone1.wav` | 440.00 Hz (A4)    | 20 s   | WAV, 8-bit PCM, mono, 8000 Hz  |
| `tone2.wav` | 554.37 Hz (C#5)   | 20 s   | WAV, 8-bit PCM, mono, 8000 Hz  |
| `tone3.wav` | 659.25 Hz (E5)    | 20 s   | WAV, 8-bit PCM, mono, 8000 Hz  |

Each file is a plain sine wave at low amplitude (sample value `128 + 12 * sin(2π * frequency * t)`), written with a
standard 44-byte RIFF/WAVE header.

## License

These files are covered by the same license as the rest of this repository:

Copyright (c) 2012-2026 LG Electronics

Licensed under the Apache License, Version 2.0 (the "License"); you may not use these files except in compliance with
the License. You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on
an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the
specific language governing permissions and limitations under the License.
