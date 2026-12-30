#!/bin/bash
# One-time setup in a fresh session (about 3-5 minutes). Run from the kit folder.
set -e; cd "$(dirname "$0")"; mkdir -p voice/asr build out
npm ci --silent
python3 -c "import kokoro_onnx,sherpa_onnx,pyworld,soundfile,scipy,numpy" 2>/dev/null || pip install -q --break-system-packages kokoro-onnx==0.6.1 sherpa-onnx==2.0.4 pyworld==0.3.5 soundfile scipy numpy
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s voice/kokoro-v1.0.onnx ] || curl -fsSL -o voice/kokoro-v1.0.onnx $K/kokoro-v1.0.onnx
[ -s voice/voices-v1.0.bin ] || curl -fsSL -o voice/voices-v1.0.bin $K/voices-v1.0.bin
[ -d voice/asr/sherpa-onnx-whisper-base.en ] || { curl -fsSL -o /tmp/w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2; tar xjf /tmp/w.tar.bz2 -C voice/asr; rm /tmp/w.tar.bz2; }
which ffmpeg montage >/dev/null || echo "WARNING: ffmpeg or montage (ImageMagick) is missing"
[ -e /opt/pw-browsers/chromium ] || echo "WARNING: no Chromium at /opt/pw-browsers/chromium; edit shoot.js"
echo SETUP OK
