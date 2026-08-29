# CORTEX V1.3 Voice System

CORTEX voice has two independent browser pipelines:

1. **Audio recording** — `getUserMedia()` + `MediaRecorder`.
2. **Live transcript / voice commands** — `SpeechRecognition` / `webkitSpeechRecognition` when the browser exposes it.

The V1.3 recorder does not depend on speech recognition. If transcription fails, audio keeps recording.

## Voice note flow

Capture → Voice → Start voice note

CORTEX now:

- requests microphone permission explicitly,
- verifies a live audio track,
- records in 1-second MediaRecorder chunks,
- shows a recording timer,
- shows a live microphone level meter,
- attempts live speech recognition at the same time,
- restarts recognition after normal silence/end events while recording,
- keeps recording if recognition fails,
- lets the user stop,
- provides an audio playback preview,
- lets the user edit the transcript,
- saves audio + transcript only after **Save voice note** is clicked.

## Required environment

Microphone capture must run in a secure browser context: HTTPS or localhost. The deployed Netlify URL is HTTPS. Do not judge microphone support from an embedded preview/iframe that has not been granted microphone permission.

## Browser reality

MediaRecorder is broadly available on current browsers. Live Web Speech recognition is more limited. Chrome/Edge desktop and Chrome on Android are the recommended targets for the full live-transcript experience.

If live transcript is unavailable, the audio recording still works and the transcript field can be edited manually.

## Diagnostics

Settings → System Diagnostics → **Test microphone now**.

This requests a microphone stream, verifies that the audio track is live, then releases it immediately.
