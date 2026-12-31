#!/usr/bin/env python3
"""Servidor de Último puesto para hasta 4 jugadores en la misma red WiFi. Uso: python3 servidor.py"""
import json, os, re, socket, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PUERTO = 8080
PAGINA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html")
# 0 es quien crea la partida; 1 a 3, los que se unen
sitios = [{"s": None, "n": 0, "d": None, "t": 0} for _ in range(4)]

class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True  # envía cada respuesta sin esperar

    def enviar(self, tipo, datos):
        self.send_response(200)
        self.send_header("Content-Type", tipo)
        self.send_header("Content-Length", str(len(datos)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        try:
            self.wfile.write(datos)
        except (BrokenPipeError, ConnectionResetError):
            self.close_connection = True

    def do_GET(self):
        if self.path in ("/sonidos.js", "/armas.js", "/personajes.js"):
            with open(os.path.join(os.path.dirname(PAGINA), self.path[1:]), "rb") as f:
                return self.enviar("text/javascript", f.read())
        if re.fullmatch(r"/audio/(sfx|voces)/[a-z0-9_]+\.mp3", self.path):
            ruta = os.path.join(os.path.dirname(PAGINA), self.path[1:])
            if not os.path.exists(ruta):
                return self.send_error(404)
            with open(ruta, "rb") as f:
                return self.enviar("audio/mpeg", f.read())
        if self.path not in ("/", "/index.html"):
            return self.send_error(404)
        with open(PAGINA, "rb") as f:
            self.enviar("text/html; charset=utf-8", f.read())

    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        if self.path != "/sync" or n > 500_000:
            self.close_connection = True
            return self.send_error(400)
        m = json.loads(self.rfile.read(n))
        ahora = time.time()
        if m["who"] == "host":
            n = 0
            if m["s"] != sitios[0]["s"] and ahora - sitios[0]["t"] < 4:
                return self.responder({"lleno": True})
        else:  # el mismo sitio de antes, o el primero libre (1 a 3)
            n = next((i for i in (1, 2, 3) if sitios[i]["s"] == m["s"]), None)
            if n is None:
                n = next((i for i in (1, 2, 3) if ahora - sitios[i]["t"] > 4), None)
            if n is None:
                return self.responder({"lleno": True})
        yo = sitios[n]
        if m["s"] != yo["s"] or m["n"] > yo["n"]:  # ignora mensajes atrasados
            yo.update(s=m["s"], n=m["n"], d=m["d"], t=ahora)
        if n == 0:
            self.responder({"j": {i: {"d": sitios[i]["d"], "age": ahora - sitios[i]["t"]} for i in (1, 2, 3)}})
        else:
            self.responder({"yo": n, "d": sitios[0]["d"], "age": ahora - sitios[0]["t"]})

    def responder(self, datos):
        self.enviar("application/json", json.dumps(datos).encode())

    def log_message(self, *a):
        pass

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
try:
    s.connect(("10.255.255.255", 1))
    ip = s.getsockname()[0]
except OSError:
    ip = "IP-de-tu-portatil"
print(f"Abran todos:  http://{ip}:{PUERTO}\nPara cerrar: Ctrl+C")
ThreadingHTTPServer(("0.0.0.0", PUERTO), H).serve_forever()
