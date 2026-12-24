#!/usr/bin/env python3
"""
CP6 — per-route client-bundle size measurement (gzip + raw), Turbopack layout.

For every route directory carrying a *_client-reference-manifest.js, parse the
client module → chunk mapping, collect the route's chunk set, and measure the
chunk files under .next/static/chunks (gzip-9 + raw bytes). The numbers are
the ROUTE-SPECIFIC payload (excluding the shared framework chunks every route
loads — reported separately as the shared set).
"""
import gzip
import json
import os
import re
import sys

NEXT_DIR = sys.argv[1] if len(sys.argv) > 1 else '.next'
OUT = sys.argv[2] if len(sys.argv) > 2 else None

manifest_re = re.compile(r'globalThis\.__RSC_MANIFEST\["([^"]+)"\] = (\{.*?\});?\s*$', re.S)


def route_manifests(server_app):
    for root, _dirs, files in os.walk(server_app):
        for f in files:
            if f.endswith('_client-reference-manifest.js'):
                path = os.path.join(root, f)
                route_key = f[:-len('_client-reference-manifest.js')] or 'page'
                yield route_key, path


def parse_chunks(path):
    """Extract chunk URLs from a client-reference manifest (module → chunks)."""
    chunks = set()
    text = open(path, encoding='utf-8', errors='replace').read()
    for m in re.finditer(r'"chunks":(\[[^\]]*\])', text):
        for c in re.findall(r'"(/_next/static/chunks/[^"]+)"', m.group(1)):
            chunks.add(c)
    return chunks


def main():
    server_app = os.path.join(NEXT_DIR, 'server', 'app')
    static = os.path.join(NEXT_DIR, 'static')
    routes = {}
    for route_key, path in route_manifests(server_app):
        rel_dir = os.path.relpath(os.path.dirname(path), server_app)
        route_name = '/' + rel_dir.replace(os.sep, '/') if rel_dir != '.' else '/'
        chunks = parse_chunks(path)
        raw = 0
        gz = 0
        found = 0
        for c in chunks:
            fs_path = os.path.join(static, c.replace('/_next/static/', '').replace('static/', '', 1)) \
                if c.startswith('/_next/static/') else None
            # path shape: /_next/static/chunks/<file> → .next/static/chunks/<file>
            rel = c[len('/_next/'):] if c.startswith('/_next/') else c.lstrip('/')
            fs_path = os.path.join(NEXT_DIR, rel)
            if os.path.exists(fs_path):
                data = open(fs_path, 'rb').read()
                raw += len(data)
                gz += len(gzip.compress(data, 9))
                found += 1
        routes[route_name] = {
            'chunks': len(chunks),
            'chunks_measured': found,
            'gzip_bytes': gz,
            'raw_bytes': raw,
        }
    result = dict(sorted(routes.items(), key=lambda kv: kv[0]))
    if OUT:
        json.dump(result, open(OUT, 'w'), indent=1)
    for r, v in result.items():
        print(f"{r}: {v['chunks_measured']} chunks · gzip {v['gzip_bytes']/1024:.1f} kB · raw {v['raw_bytes']/1024:.1f} kB")


if __name__ == '__main__':
    main()
