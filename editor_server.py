import http.server
import socketserver
import subprocess
import json
import os

PORT = 8000
WEB_DIR = "web-editor"

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WEB_DIR, **kwargs)

    def do_GET(self):
        # Override to serve the live yaml file directly from keymap-drawer during local dev
        # so you don't have to manually copy it into web-editor/ every time you change it.
        if self.path == '/eyelash_corne.yaml':
            try:
                with open('keymap-drawer/eyelash_corne.yaml', 'rb') as f:
                    self.send_response(200)
                    self.send_header("Content-type", "application/x-yaml")
                    self.end_headers()
                    self.wfile.write(f.read())
            except Exception as e:
                self.send_error(404, "File not found")
            return
            
        super().do_GET()

    def do_POST(self):
        if self.path == '/api/compile':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            try:
                # Run the build.sh script from the parent directory
                print("Triggering local build...")
                result = subprocess.run(['./build.sh'], capture_output=True, text=True)
                response = {
                    "status": "success" if result.returncode == 0 else "error", 
                    "output": result.stdout + result.stderr
                }
                print("Build finished with status:", response["status"])
            except Exception as e:
                print("Error triggering build:", e)
                response = {"status": "error", "output": str(e)}
                
            self.wfile.write(json.dumps(response).encode())
            return
            
        self.send_error(404, "Not Found")

print(f"=== Kevboard Local Editor Server ===")
print(f"Serving web-editor/ at http://localhost:{PORT}")
print(f"API endpoints enabled: /api/compile")
print(f"Press Ctrl+C to stop.")

with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
