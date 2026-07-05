import http.server
import socketserver
import webbrowser

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

print(f"Menjalankan Daop 6 Rail Map di http://localhost:{PORT}")
print("Tekan Ctrl+C untuk menghentikan server.")

# Otomatis membuka peta di browser default laptop kamu
webbrowser.open(f"http://localhost:{PORT}")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")