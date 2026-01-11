#!/usr/bin/env python3
"""
Custom HTTP Server with proper UTF-8 encoding support
"""
import http.server
import socketserver

class UTF8HTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Force UTF-8 encoding for HTML files
        if self.path.endswith('.html'):
            self.send_header('Content-Type', 'text/html; charset=UTF-8')
            self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

PORT = 8000

with socketserver.TCPServer(("", PORT), UTF8HTTPRequestHandler) as httpd:
    print(f"Server running at http://localhost:{PORT}/")
    print("Serving with proper UTF-8 encoding for emoji icons...")
    httpd.serve_forever()
