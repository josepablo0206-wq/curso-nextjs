---
description: Este workflow nos ayudará a hacer commit y pushear nuestros cambios
---
tÃ­tulo: Flujo de Commit y Push en Git
# descripciÃ³n: GuÃ­a al usuario a travÃ©s de un flujo tÃ­pico de Git â€” revisar el estado, preparar (staging), hacer commit y hacer push â€” con puntos de control para confirmaciÃ³n del usuario en cada paso.

## Paso 1: Verificar el estado de Git

Ejecuta el siguiente comando:

```bash
git status
```

## Paso 2: Preguntar si deseas continuar

Pregunta:

> Â¿Quieres continuar con la preparaciÃ³n de los cambios? (sÃ­/no)

- Si **sÃ­**, continÃºa al Paso 3.  
- Si **no**, finaliza el flujo de trabajo.  

## Paso 3: Preparar todos los cambios

Ejecuta el siguiente comando:

```bash
git add .
```

## Paso 4: Preguntar si deseas hacer commit

Pregunta:

> Â¿Quieres hacer commit de los cambios ahora? (sÃ­/no)

- Si **sÃ­**, continÃºa al Paso 5.  
- Si **no**, finaliza el flujo de trabajo.  

## Paso 5: Obtener mensaje de commit

Pregunta:

> Por favor, ingresa tu mensaje de commit:

Luego ejecuta:

```bash
git commit -m "<user-input>"
```

## Paso 6: Preguntar si deseas hacer push

Pregunta:

> Â¿Quieres hacer push del commit al repositorio remoto? (sÃ­/no)

- Si **sÃ­**, continÃºa al Paso 7.  
- Si **no**, finaliza el flujo de trabajo.  

## Paso 7: Hacer push al repositorio remoto

Ejecuta el siguiente comando:

```bash
git push
```