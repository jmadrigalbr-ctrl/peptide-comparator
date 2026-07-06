#!/usr/bin/env python3
"""Multi-threaded static file server for peptide-comparator."""
import http.server
import socketserver
import os

PORT = 8675
DIR = os.path.dirname(os.path.abspath(__file__))

os.chdir(DIR)

class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

if __name__ == '__main__':
    handler = http.server.SimpleHTTPRequestHandler
    with ThreadedHTTPServer(('0.0.0.0', PORT), handler) as httpd:
        print(f'Serving {DIR} on 0.0.0.0:{PORT}', flush=True)
        httpd.serve_forever()
