#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
AI_UI_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
SRC_DIR="$AI_UI_DIR/java-runner/src"
OUT_CLASSES="$AI_UI_DIR/java-runner/build"
OUT_JAR="$AI_UI_DIR/public/workers/java-runner.jar"

rm -rf "$OUT_CLASSES"
mkdir -p "$OUT_CLASSES" "$(dirname "$OUT_JAR")"

# Compile targeting Java 8 bytecode so the runner JAR works across CheerpJ
# JDK 8, 11, 17, 21, and 25 without needing separate JAR builds.
javac --release 8 -encoding UTF-8 -Xlint:all -d "$OUT_CLASSES" \
  "$SRC_DIR/com/enggbot/Bridge.java" \
  "$SRC_DIR/com/enggbot/InMemoryRunner.java"

jar --create --file "$OUT_JAR" -C "$OUT_CLASSES" .
echo "Built $OUT_JAR ($(wc -c < "$OUT_JAR" | tr -d ' ') bytes)"
