# Guía de Markdown

Referencia rápida para escribir páginas y reflexiones del curso.

## Encabezados
Usa `#` para los títulos y encabezados más pequeños.

```markdown
# Título de la página
## Sección
### Subsección
```

## Párrafos y saltos de línea
Las líneas en blanco separan los párrafos. Termina una línea con dos espacios para un salto suave.

```markdown
Primera línea con un salto suave.  
Segunda línea en el mismo párrafo.
```

## Énfasis

```markdown
*cursiva* o _cursiva_
**negrita**
***negrita y cursiva***
```

## Listas
Listas no ordenadas, ordenadas y de tareas.

```markdown
- elemento con viñeta
- otro elemento

1. primero
2. segundo

- [x] hecho
- [ ] por hacer
```

## Enlaces e imágenes
Usa rutas relativas dentro del repositorio.

```markdown
[Reflexión de la Semana 01](../reflections/week01.md)
[Recurso externo](https://example.com)
![Texto alternativo: diagrama de red de plataformas sociales](../makes/week08-network-map.png)
```

### Incorporar imágenes locales
- Coloca las imágenes del proyecto en la carpeta correspondiente, como `makes/` o `reflections/`.
- Desde una página dentro de `pages/`, enlaza a una imagen del proyecto con `../makes/nombre-del-archivo.ext`.
- Escribe un texto alternativo útil que describa la imagen.

```markdown
![Texto alternativo: análisis de Voyant de The Cask of Amontillado](../makes/week05-voyant.png)
```

## Código y citas

```markdown
`código` en línea dentro de una oración.

```
bloque de código de varias líneas
```

> Las citas en bloque son útiles para citar fuentes.
```

## Tablas

```markdown
| Elemento | Detalle |
| --- | --- |
| Fila 1 | Texto |
| Fila 2 | Más texto |
```

## Reglas horizontales y caracteres de escape

```markdown
---
\*Caracteres de escape\* para que se muestren literalmente.
```

## Notas al pie (opcionales)

```markdown
Aquí aparece una nota al pie.[^1]

[^1]: Texto de la nota al pie aquí.
```

## Consejos del curso
- Mantén los nombres de archivo en minúsculas y con guiones (sin espacios).
- Coloca las imágenes en la carpeta del proyecto y enlaza desde `pages/` usando una ruta como `../makes/filename.png`.
- Previsualiza Markdown en VS Code (integrado) antes de enviar.
- Mantén los encabezados en orden (no pases directamente de # a ###).
- Usa texto alternativo descriptivo para las imágenes (lo que alguien se perdería si la imagen no se cargara).
- Al copiar desde Word o Google Docs, pega como texto sin formato para evitar caracteres extraños.

## Plantilla semanal de reflexión

Usa esta estructura para las reflexiones semanales (ajusta las indicaciones según sea necesario).

```markdown
# Reflexión de la Semana 13

## Indicación 1: Idea clave
Escribe 3-5 oraciones que respondan a la pregunta. Concéntrate en lo que te sorprendió o cambió tu perspectiva.

## Indicación 2: Ejemplo o evidencia
- Describe brevemente un artefacto, lectura o actividad de clase.
- Explica cómo apoya o cuestiona tu forma de pensar.

## Indicación 3: Próximos pasos
1. ¿Qué intentarás la próxima semana?
2. ¿Qué necesitas seguir aprendiendo o aclarando?

## Medios (opcionales)
![Texto alternativo: descripción breve](../makes/week08-network-map.png)
```

Consejos para las reflexiones
- Comienza con un título claro en H1: `# Reflexión de la Semana X`.
- Mantén las secciones en orden; evita saltarte niveles de encabezado.
- Prefiere párrafos breves y listas con viñetas a bloques largos.
- Si incluyes imágenes, explica por qué son importantes en el texto que las rodea.
