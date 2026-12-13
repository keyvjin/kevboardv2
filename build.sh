#!/bin/bash
set -e

# Usage:
#   ./build.sh           -> Fast incremental build of left half (central / keymap)
#   ./build.sh --all     -> Build left, right, and settings_reset
#   ./build.sh --clean   -> Pristine (clean) rebuild of left half
#   ./build.sh --all --clean -> Pristine rebuild of all targets

BUILD_ALL=false
CLEAN_FLAG=""
for arg in "$@"; do
    case "$arg" in
        --all)   BUILD_ALL=true ;;
        --clean) CLEAN_FLAG="-p" ;;
    esac
done

# Config
REPO_ROOT="$(pwd)"
WORKSPACE_DIR="${REPO_ROOT}/.zmk-workspace"
FIRMWARE_DIR="${REPO_ROOT}/firmware"
DOCKER_IMG="zmkfirmware/zmk-build-arm:stable"

echo "=== ZMK Local Build Setup ==="

# 1. Initialize West workspace if it hasn't completed west update yet
if [ ! -f "${WORKSPACE_DIR}/.west-ready" ]; then
    echo "Initializing ZMK Workspace in ${WORKSPACE_DIR}..."
    mkdir -p "${WORKSPACE_DIR}"

    echo "Pulling ZMK Docker Image..."
    docker pull "${DOCKER_IMG}"

    if [ ! -d "${WORKSPACE_DIR}/.west" ]; then
        echo "Running west init..."
        # Mount repo config/ at /workspace/config so `west init -l /workspace/config`
        # creates /workspace/.west inside .zmk-workspace/ (not in the repo root).
        docker run --rm \
            -v "${WORKSPACE_DIR}:/workspace" \
            -v "${REPO_ROOT}/config:/workspace/config" \
            -w /workspace "${DOCKER_IMG}" \
            west init -l /workspace/config
    fi

    echo "Updating West modules (this takes a few minutes on the first run only)..."
    docker run --rm \
        -v "${WORKSPACE_DIR}:/workspace" \
        -v "${REPO_ROOT}/config:/workspace/config" \
        -w /workspace "${DOCKER_IMG}" \
        west update

    touch "${WORKSPACE_DIR}/.west-ready"
fi

mkdir -p "${FIRMWARE_DIR}"

# Helper to run an incremental (or pristine on first build / --clean) west build
run_west_build() {
    local build_dir="$1"
    local board="$2"
    local west_args="$3"
    local cmake_args="$4"
    local out_name="$5"

    local pristine="${CLEAN_FLAG}"
    if [ ! -f "${WORKSPACE_DIR}/zmk/app/${build_dir}/build.ninja" ]; then
        pristine="-p"
    fi

    echo "Building ${out_name} (${board})..."
    # Pass Zephyr_DIR explicitly because ZMK's CMakeLists.txt only hints ../zephyr
    # and --rm containers don't persist `west zephyr-export` in /root/.cmake.
    # Mount the repo's local boards/ (Zephyr 3.5 / ZMK v0.3.0) via BOARD_ROOT
    # since upstream eyelash_corne main migrated to Zephyr 4.1 shield format.
    docker run --rm \
        -e ZEPHYR_BASE=/workspace/zephyr \
        -v "${WORKSPACE_DIR}:/workspace" \
        -v "${REPO_ROOT}/config:/workspace/config" \
        -v "${REPO_ROOT}/boards:/workspace/local_boards/boards" \
        -w /workspace/zmk/app \
        "${DOCKER_IMG}" \
        west build -d "${build_dir}" ${pristine} -b "${board}" ${west_args} -- -DZephyr_DIR=/workspace/zephyr/share/zephyr-package/cmake -DBOARD_ROOT=/workspace/local_boards ${cmake_args}

    cp "${WORKSPACE_DIR}/zmk/app/${build_dir}/zephyr/zmk.uf2" "${FIRMWARE_DIR}/${out_name}"
    echo "Copied firmware to ${FIRMWARE_DIR}/${out_name}"
}

# 2. Build the Left Half (central controller with keymap + ZMK Studio RPC)
run_west_build "build/left" "eyelash_corne_left" \
    "-S studio-rpc-usb-uart" \
    "-DSHIELD=nice_view -DZMK_CONFIG=/workspace/config -DCONFIG_ZMK_STUDIO=y -DCONFIG_ZMK_STUDIO_LOCKING=n" \
    "eyelash_corne_left.uf2"

# 3. Optionally build Right Half and Settings Reset (pass --all)
if [ "${BUILD_ALL}" = true ]; then
    run_west_build "build/right" "eyelash_corne_right" \
        "" \
        "-DSHIELD=nice_view -DZMK_CONFIG=/workspace/config" \
        "eyelash_corne_right.uf2"

    run_west_build "build/reset" "nice_nano_v2" \
        "" \
        "-DSHIELD=settings_reset -DZMK_CONFIG=/workspace/config" \
        "settings_reset.uf2"
fi

echo "=== Build Complete ==="
echo "You can find your .uf2 files in the firmware/ directory."
