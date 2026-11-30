# Práctica 1 · Arquitectura web y HTTP (RA2)

## Parte A · HTTP, cabeceras, HTTPS, DNS y Raspberry Pi


### Actividad A1 · `example.org` (DevTools)

- **URL:** `https://example.org`
- **Herramienta:** DevTools → Network (`F12`)
- **Resultado:**
  - **Request URL:** `https://example.org/` · **Method:** `GET` · **Status:** `200 OK`
  - **Content-Type:** `text/html; charset=utf-8`
  - **Peticiones observadas:** 2 (`https://example.org/` de tipo `document` y `https://example.org/s.js` de tipo `script`).

![Captura DevTools example.org](capturas/devtools-example.png)

- **Demostración:** El navegador solicita `/` por `GET` sobre HTTPS y el servidor responde `200 OK` con el documento HTML y un único script adicional.

---

### Actividad A2 · MDN (DevTools)

- **URL:** `https://developer.mozilla.org/en-US/docs/Web/HTTP`
- **Herramienta:** DevTools → Network (`F12`)
- **Resultado:** 50 peticiones observadas en la carga inicial (`28 script`, `11 image`, `7 stylesheet`, `2 font`, `1 fetch`, `1 ping`).
  - **CSS (`stylesheet`):** `https://developer.mozilla.org/static/client/styles-logo.aea5ff6edf1b9cfb.css` · `200 OK` · `232 B` (`br`)
  - **JS (`script`):** `https://developer.mozilla.org/static/client/5909.43e719af6373c71b.js` · `200 OK` · `9647 B` (`br`)
  - **Imagen (`image`):** `https://developer.mozilla.org/static/client/chevron-right.a81fc439dd5e4839.svg` · `200 OK` · `135 B` (`br`)
  - **Fetch:** `https://developer.mozilla.org/api/v1/whoami`

![Captura DevTools MDN](capturas/devtools-mdn.png)

- **Demostración:** Un único documento HTML referencia múltiples recursos (CSS, JS, imágenes, fuentes y APIs) que el navegador descarga por separado, pudiendo alojarse tanto en el mismo dominio como en dominios externos o CDNs.

---

### Actividad A3 · Consultas `curl.exe` desde PowerShell

```powershell
curl.exe -I https://example.org
```
![Captura Curl example](capturas/curlExample.png)

```powershell
curl.exe -L -I https://developer.mozilla.org/en-US/docs/Web/HTTP
```
![Captura Curl mozilla](capturas/curlMozilla.png)

- **Diferencia documento vs CSS/JS/imagen:** El documento (`text/html`) define la estructura de la página y dispara las peticiones secundarias; los recursos estáticos devuelven su tipo MIME específico (`text/css`, `application/javascript`, `image/svg+xml`) y suelen cachearse durante más tiempo.

---

### Actividad A4 · Códigos de estado con `httpbin.org`

```powershell
curl.exe -i https://httpbin.org/get
```
![Captura Curl httpbin.org/get](capturas/curlHttpbin.png)

```powershell
curl.exe -i https://httpbin.org/status/404
```
![Captura Curl httpbin.org/status/404](capturas/curlHttpbin404.png)

```powershell
curl.exe -i https://httpbin.org/redirect/1
```
![Captura Curl httpbin.org/status/404](capturas/curlHttpbin1i.png)

```powershell
curl.exe -L -I https://httpbin.org/redirect/1
```
![Captura Curl httpbin.org/status/404](capturas/curlHttpbin1.png)

- **Demostración:** `/get` responde `200 OK` con cuerpo JSON; `/status/404` responde `404 Not Found` sin cuerpo (`content-length: 0`); `/redirect/1` responde `302 Found` con la cabecera `location: /get`, que al seguirse con `-L` finaliza en `200 OK`.

---

### Actividad A5 · HTTPS, certificado y cabeceras (MDN)

- **URL:** `https://developer.mozilla.org/en-US/docs/Web/HTTP`
- **Certificado:** Conexión protegida mediante HTTPS (TLS) con certificado válido para `developer.mozilla.org`.
- **Cabeceras observadas:** `content-type: text/html`, `cache-control: public, max-age=3600`, `strict-transport-security: max-age=63072000`, `x-frame-options: DENY`, `x-content-type-options: nosniff`.
- **Demostración:** HTTPS cifra el tráfico y autentica la identidad del dominio en tránsito, pero no garantiza la veracidad ni la fiabilidad del contenido publicado por el sitio.

---

### Actividad A6 · Consultas DNS reales

```powershell
nslookup www.wikipedia.org
# Nombre: dyna.wikimedia.org | Addresses: 2a02:ec80:600:ed1a::1, 185.15.58.224

nslookup -type=AAAA www.wikipedia.org
# Nombre: dyna.wikimedia.org | Address: 2a02:ec80:600:ed1a::1

nslookup -type=MX wikipedia.org
# wikipedia.org MX preference = 10, mail exchanger = mx-in1001.wikimedia.org
# wikipedia.org MX preference = 10, mail exchanger = mx-in2001.wikimedia.org

nslookup developer.mozilla.org
# Nombre: mozilla.map.fastly.net | Addresses: 2a04:4e42:45::347, 199.232.33.91

Resolve-DnsName www.wikipedia.org -Type A | Select-Object Name,Type,IPAddress,TTL
# www.wikipedia.org  CNAME  (TTL 62265) -> dyna.wikimedia.org  A  185.15.58.224  (TTL 150)
```

- **Recorrido `DNS → conexión → HTTP` (`https://www.wikipedia.org/`):** El cliente resuelve `www.wikipedia.org` mediante DNS (`CNAME dyna.wikimedia.org` → IPv4 `185.15.58.224` / IPv6 `2a02:ec80:600:ed1a::1`), establece conexión TCP/TLS al puerto `443` y envía `GET /`, obteniendo `200 OK`. Una sola IP no indica cuántos servidores reales hay detrás si se usa un proxy inverso o una CDN.

---

### Actividades A7 y A8 · Raspberry Pi (SSH, Nginx y PHP)

- **Conexión SSH y comprobación local en la Raspberry (`USUARIO@IP_RASPBERRY`):**
  ```bash
  ssh USUARIO@IP_RASPBERRY
  whoami
  hostname
  hostname -I
  systemctl is-active nginx
  curl -I http://127.0.0.1/
  exit
  ```
  ```text
  [Pegar salida de whoami, hostname, hostname -I, systemctl is-active nginx y curl -I http://127.0.0.1/]
  ```

- **Comprobación HTTP remota desde Windows:**
  ```powershell
  curl.exe -I http://IP_RASPBERRY/
  ```
  ```text
  [Pegar salida de curl.exe -I http://IP_RASPBERRY/]
  ```

- **Página PHP (`http://IP_RASPBERRY/RUTA_PHP_REAL.php`):**
  - **Estado / Content-Type:** `200 OK` · `text/html; charset=UTF-8` (HTML generado, sin código fuente PHP).
  - **Diferencia HTTP vs SSH y ejecución de PHP:** HTTP sirve para solicitar recursos web a Nginx; SSH abre una sesión de administración remota sobre el sistema. El código PHP lo ejecuta el servidor en la Raspberry y el navegador recibe únicamente el HTML resultante.

---

## Parte B · Comparación real, rendimiento y conclusiones

### Actividad B1 · Tabla comparativa: Wikipedia vs MDN

![Captura Curl httpbin.org/status/404](capturas/TablaComparativa.png)

---

### Actividad B2 · Rendimiento en MDN

- **Con `Disable cache`:** `[N.º recursos]` · `[Tamaño transferido]` · `[Tiempo de carga]`
- **Con caché normal:** `[N.º recursos]` · `[Tamaño transferido]` · `[Tiempo de carga]`
- **Interpretación:** Con la caché activa se reduce el tamaño transferido al reutilizar recursos estáticos locales (`memory/disk cache`), aunque dos mediciones no bastan para sacar conclusiones estadísticas debido a la variabilidad de la red. En conexión lenta se ven más afectados el documento HTML (`~222 KB`), los JS y las fuentes `.woff2`.

---

### Actividad B3 · Respuestas razonadas

1. **Diferencia entre petición HTTP y consulta DNS:** El DNS traduce el dominio a IP antes de conectar; la petición HTTP solicita el recurso concreto una vez establecida la conexión TCP/TLS.
2. **DNS resuelve, pero el servidor responde 404:** La resolución de nombre y la conexión de red funcionan, pero la ruta solicitada no existe en el servidor (como en `httpbin.org/status/404`).
3. **Por qué 404, 502 y fallo de conexión son distintos:** `404` indica recurso inexistente en el servidor; `502` indica error de un proxy/gateway al comunicarse con el servidor de origen; el fallo de conexión impide siquiera recibir respuesta HTTP.
4. **Qué garantiza HTTPS y qué no:** Garantiza cifrado, integridad en tránsito y autenticidad del dominio, pero no la fiabilidad ni veracidad del contenido publicado.
5. **Por qué una web con 200 puede cargar despacio:** Por latencia de red, recursos pesados, exceso de peticiones secuenciales, ausencia de caché o lentitud del backend.
6. **HTML/CSS estático vs PHP en la Raspberry:** El estático se sirve tal cual desde disco; el PHP se ejecuta en el servidor y solo se envía al navegador el HTML generado.
7. **Uso de SSH frente a Wikipedia:** SSH es para administrar servidores propios autorizados (la Raspberry); las webs públicas solo se consultan por HTTP/HTTPS y DNS.
8. **Evidencia de CDN o balanceador:** En MDN: `CNAME mozilla.map.fastly.net`, `via: 1.1 google, 1.1 varnish`, `X-Served-By` y `X-Cache`. En Wikipedia: `CNAME dyna.wikimedia.org`, `x-cache` y `server-timing`. En `example.org`: `Server: cloudflare`, `cf-cache-status: HIT` y `CF-RAY`.

---

### Conclusión

Las pruebas verifican el flujo completo `DNS → HTTPS/TLS → HTTP`, diferenciando códigos de estado (`200`, `302`, `404`), políticas de caché e infraestructuras CDN en webs reales, así como la separación entre el acceso web por HTTP y la administración remota por SSH y ejecución de PHP en la Raspberry Pi.
