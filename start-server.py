#!/usr/bin/env python3
"""
Simple HTTP server for Breathe: The Weight of Air Interactive Prototype
Handles CORS and serves static files with appropriate MIME types
"""

import http.server
import socketserver
import webbrowser
import sys
import os
from pathlib import Path

class BreatheHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Custom request handler with CORS support and proper MIME types"""
    
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        
        # Add security headers
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-XSS-Protection', '1; mode=block')
        
        super().end_headers()
    
    def guess_type(self, path):
        """Enhanced MIME type detection"""
        mime_type, encoding = super().guess_type(path)
        
        # Add specific MIME types for our assets
        if path.endswith('.js'):
            return 'application/javascript'
        elif path.endswith('.json'):
            return 'application/json'
        elif path.endswith('.woff2'):
            return 'font/woff2'
        elif path.endswith('.mp3'):
            return 'audio/mpeg'
        elif path.endswith('.wav'):
            return 'audio/wav'
        elif path.endswith('.webm'):
            return 'video/webm'
        elif path.endswith('.mp4'):
            return 'video/mp4'
        
        return mime_type, encoding
    
    def log_message(self, format, *args):
        """Custom logging with colors"""
        message = format % args
        if '200' in message:
            print(f"\033[92m✓\033[0m {message}")
        elif '404' in message:
            print(f"\033[93m⚠\033[0m {message}")
        else:
            print(f"\033[91m✗\033[0m {message}")

def find_free_port(start_port=8000):
    """Find a free port starting from start_port"""
    import socket
    
    for port in range(start_port, start_port + 100):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.bind(('localhost', port))
                return port
        except OSError:
            continue
    
    raise RuntimeError("Could not find a free port")

def main():
    """Main server function"""
    
    # Change to script directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    print("\n🫁 Breathe: The Weight of Air - Interactive Prototype Server")
    print("=" * 60)
    
    # Find available port
    try:
        port = find_free_port(8000)
    except RuntimeError as e:
        print(f"\033[91m❌ Error: {e}\033[0m")
        sys.exit(1)
    
    # Create server
    handler = BreatheHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", port), handler) as httpd:
            server_url = f"http://localhost:{port}"
            demo_url = f"{server_url}/demo.html"
            app_url = f"{server_url}/index.html"
            
            print(f"\n🚀 Server starting on port {port}")
            print(f"📍 Demo page: \033[94m{demo_url}\033[0m")
            print(f"📍 Full app:  \033[94m{app_url}\033[0m")
            print(f"📍 Docs:      \033[94m{server_url}/README.md\033[0m")
            
            print(f"\n💡 Features available:")
            print(f"   • Breathing calibration and synchronization")
            print(f"   • Emotion AI with adaptive content")
            print(f"   • Full accessibility (AUSLAN, captions, audio descriptions)")
            print(f"   • 20 interactive chapters with branching narratives")
            print(f"   • Adaptive audio and visual responses")
            print(f"   • Personal BreathPrint generation")
            
            print(f"\n🎮 Controls:")
            print(f"   • Alt+A: Toggle AUSLAN  • Alt+C: Toggle captions")
            print(f"   • Alt+D: Audio descriptions  • F1: Help")
            print(f"   • Ctrl+←/→: Navigate chapters")
            
            print(f"\n♿ Accessibility:")
            print(f"   • Full keyboard navigation")
            print(f"   • Screen reader optimized")
            print(f"   • High contrast mode available")
            print(f"   • Motor impairment accommodations")
            
            print(f"\n🔧 Technical:")
            print(f"   • CORS enabled for local development")
            print(f"   • Proper MIME types for all assets")
            print(f"   • Auto-save every 30 seconds")
            print(f"   • Local storage for user preferences")
            
            print(f"\n\033[92m✅ Server ready! Opening demo page...\033[0m")
            print(f"\033[90mPress Ctrl+C to stop the server\033[0m")
            
            # Open browser
            try:
                webbrowser.open(demo_url)
            except Exception:
                print(f"\n⚠️  Could not open browser automatically.")
                print(f"Please manually navigate to: {demo_url}")
            
            # Start serving
            print(f"\n📡 Serving requests...")
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print(f"\n\n🛑 Server stopped by user")
        print(f"Thank you for exploring Breathe: The Weight of Air!")
        
    except Exception as e:
        print(f"\n\033[91m❌ Server error: {e}\033[0m")
        sys.exit(1)

if __name__ == "__main__":
    main()