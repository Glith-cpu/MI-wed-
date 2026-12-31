#!/usr/bin/env python3
"""Un solo comando: arranca el juego y crea un link público. Uso: python3 jugar.py"""
import os, re, subprocess, sys, time, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
TUNEL = os.path.join(AQUI, "cloudflared")
URL = "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64"

if not os.path.exists(TUNEL):
    print("Descargando cloudflared (solo la primera vez)...")
    urllib.request.urlretrieve(URL, TUNEL + ".parte")
    os.replace(TUNEL + ".parte", TUNEL)
os.chmod(TUNEL, 0o755)

servidor = subprocess.Popen([sys.executable, os.path.join(AQUI, "servidor.py")], stdout=subprocess.DEVNULL)
time.sleep(1)
if servidor.poll() is not None:
    sys.exit("El puerto 8080 está ocupado. Cierra el servidor anterior (Ctrl+C) y vuelve a probar.")
tunel = subprocess.Popen([TUNEL, "tunnel", "--url", "http://localhost:8080"],
                         stderr=subprocess.PIPE, stdout=subprocess.DEVNULL, text=True)
print("Creando el link, espera unos segundos...")
try:
    for linea in tunel.stderr:
        m = re.search(r"https://[a-z0-9-]+\.trycloudflare\.com", linea)
        if m:
            print(f"\n  TÚ abre:        http://localhost:8080   -> Crear partida"
                  f"\n  LOS DEMÁS abren:  {m.group(0)}   -> Unirme"
                  "\n\nNo cierres esta ventana mientras juegan. Para terminar: Ctrl+C\n")
        elif " ERR " in linea:
            print(linea.strip())
    print("El túnel se cerró. Revisa tu internet y vuelve a ejecutar.")
except KeyboardInterrupt:
    pass
finally:
    tunel.terminate()
    servidor.terminate()
