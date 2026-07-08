#include "httplib.h"
#include <iostream>
#include <string>
#include <array>
#include <memory>
#include <cstdio>
#include <stdexcept>
#include <vector>

// Helper to execute a shell command, read its stdout/stderr, and get its exit status
struct ExecResult {
    int exit_status;
    std::string output;
};

ExecResult exec(const char* cmd) {
    std::array<char, 128> buffer;
    std::string output;
    
    // Open pipe
    FILE* pipe = popen(cmd, "r");
    if (!pipe) {
        return {-1, "popen() failed!"};
    }
    
    // Read output
    while (fgets(buffer.data(), buffer.size(), pipe) != nullptr) {
        output += buffer.data();
    }
    
    // Close pipe and get status
    int status = pclose(pipe);
    int exit_status = -1;
    if (WIFEXITED(status)) {
        exit_status = WEXITSTATUS(status);
    }
    
    return {exit_status, output};
}

// Helper to escape a string for JSON inclusion
std::string escapeJSON(const std::string& input) {
    std::string output;
    output.reserve(input.length() * 1.2); // Preallocate some extra space
    for (char c : input) {
        switch (c) {
            case '"': output += "\\\""; break;
            case '\\': output += "\\\\"; break;
            case '\b': output += "\\b"; break;
            case '\f': output += "\\f"; break;
            case '\n': output += "\\n"; break;
            case '\r': output += "\\r"; break;
            case '\t': output += "\\t"; break;
            default:
                if ('\x00' <= c && c <= '\x1f') {
                    char buf[10];
                    snprintf(buf, sizeof(buf), "\\u%04x", static_cast<unsigned char>(c));
                    output += buf;
                } else {
                    output += c;
                }
        }
    }
    return output;
}

int main() {
    httplib::Server svr;

    // Serve static files from the frontend directory
    if (!svr.set_mount_point("/", "./web-editor")) {
        std::cerr << "Error: Could not mount ./web-editor directory. Ensure it exists.\n";
        return 1;
    }

    // Default route to serve index.html if the user hits /
    svr.Get("/", [](const httplib::Request&, httplib::Response& res) {
        res.set_redirect("/index.html");
    });

    // Explicitly serve the live yaml file from keymap-drawer
    svr.Get("/eyelash_corne.yaml", [](const httplib::Request&, httplib::Response& res) {
        FILE* f = fopen("keymap-drawer/eyelash_corne.yaml", "rb");
        if (f) {
            fseek(f, 0, SEEK_END);
            size_t size = ftell(f);
            fseek(f, 0, SEEK_SET);
            std::vector<char> buffer(size);
            fread(buffer.data(), 1, size, f);
            fclose(f);
            res.set_content(std::string(buffer.begin(), buffer.end()), "application/x-yaml");
        } else {
            res.status = 404;
            res.set_content("File not found", "text/plain");
        }
    });

    // API Endpoint for compilation
    svr.Post("/api/export", [](const httplib::Request& req, httplib::Response& res) {
        std::cout << "[POST] /api/export - Exporting keymap...\n";
        
        FILE* f = fopen("temp_layout.json", "w");
        if (f) {
            fwrite(req.body.c_str(), 1, req.body.length(), f);
            fclose(f);
        }

        std::cout << "Running Python parser...\n";
        ExecResult r = exec("python3 update_keymap.py");
        if (r.code != 0) {
            res.status = 500;
            res.set_content("Error updating keymap: " + r.output, "text/plain");
            return;
        }

        res.set_content("Success", "text/plain");
    });

    svr.Post("/api/compile", [](const httplib::Request& req, httplib::Response& res) {
        std::cout << "[POST] /api/compile - Starting build...\n";
        
        // Write JSON body to temp file
        FILE* f = fopen("temp_layout.json", "w");
        if (f) {
            fwrite(req.body.c_str(), 1, req.body.size(), f);
            fclose(f);
        }
        
        std::string full_output = "";
        
        // 1. Update Keymap
        ExecResult update_res = exec("python3 update_keymap.py 2>&1");
        full_output += update_res.output + "\n";
        
        int final_status = 1;
        if (update_res.exit_status == 0) {
            // 2. Execute the build script
            ExecResult build_res = exec("./build.sh 2>&1");
            full_output += build_res.output + "\n";
            final_status = build_res.exit_status;
        }
        
        std::string status_str = (final_status == 0) ? "success" : "error";
        
        // Construct JSON manually
        std::string json = "{\n";
        json += "  \"status\": \"" + status_str + "\",\n";
        json += "  \"output\": \"" + escapeJSON(full_output) + "\"\n";
        json += "}";
        
        res.set_content(json, "application/json");
        std::cout << "[POST] /api/compile - Build finished with exit code: " << final_status << "\n";
    });

    svr.Get("/api/status", [](const httplib::Request& req, httplib::Response& res) {
        ExecResult r = exec("python3 auto_flash.py --check");
        res.set_content(r.output, "application/json");
    });

    svr.Get("/api/layout", [](const httplib::Request& req, httplib::Response& res) {
        std::ifstream ifs("temp_layout.json");
        if (ifs.is_open()) {
            std::string content((std::istreambuf_iterator<char>(ifs)), (std::istreambuf_iterator<char>()));
            res.set_content(content, "application/json");
        } else {
            res.status = 404;
            res.set_content("{\"error\": \"not found\"}", "application/json");
        }
    });

    svr.Post("/api/transfer", [](const httplib::Request& req, httplib::Response& res) {
        std::cout << "[POST] /api/transfer - Starting transfer...\n";
        ExecResult r = exec("python3 auto_flash.py");
        std::string status_str = (r.exit_status == 0) ? "success" : "error";
        std::string json = "{\"status\": \"" + status_str + "\", \"output\": \"" + escapeJSON(r.output) + "\"}";
        res.set_content(json, "application/json");
    });

    std::cout << "=== Kevboard C++ Server ===\n";
    std::cout << "Serving web-editor/ at http://localhost:8000\n";
    std::cout << "API endpoints enabled: /api/compile, /api/status, /api/transfer\n";
    std::cout << "Press Ctrl+C to stop.\n";

    // Bind and listen
    svr.listen("0.0.0.0", 8000);

    return 0;
}
