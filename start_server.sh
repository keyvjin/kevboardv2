#!/bin/bash
set -e

# Compile the server if the executable doesn't exist or if server.cpp is newer
if [ ! -f "server" ] || [ "server.cpp" -nt "server" ]; then
    echo "Compiling C++ server..."
    g++ -O3 -std=c++11 server.cpp -o server
fi

# Run the server
./server
