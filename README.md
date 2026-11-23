# Around The U.S. 🌎

Aplicación web interactiva que permite explorar lugares de Estados Unidos mediante tarjetas con fotografías, nombres y descripciones. Los usuarios pueden personalizar su perfil, agregar nuevos lugares, marcar favoritos y eliminar tarjetas.

Este proyecto fue desarrollado como una práctica de desarrollo web frontend, aplicando programación orientada a objetos (POO), TypeScript y manipulación del DOM.

## 📌 Descripción del proyecto

Around The U.S. es una página web que ofrece una experiencia interactiva para descubrir diferentes lugares de Estados Unidos.

La aplicación permite gestionar información del perfil y las tarjetas de manera dinámica, utilizando componentes y clases para mantener el código organizado, reutilizable y fácil de mantener.

## 🚀 Funcionalidades

- **Edición del perfil:** permite modificar el nombre y la descripción del usuario.
- **Agregar tarjetas:** permite crear nuevas tarjetas con una imagen y un título.
- **Eliminar tarjetas:** permite eliminar tarjetas mediante una confirmación.
- **Sistema de favoritos:** permite marcar y desmarcar tarjetas mediante un botón de Me gusta.
- **Visualización de imágenes:** permite abrir las fotografías en una ventana emergente para observarlas en mayor tamaño.
- **Validación de formularios:** comprueba los campos antes de permitir el envío de información.
- **Ventanas emergentes (Popups):** utiliza ventanas modales para editar el perfil, crear tarjetas y visualizar imágenes.
- **Alertas personalizadas:** integra SweetAlert2 para mostrar mensajes de confirmación y notificaciones.
- **Diseño adaptable:** interfaz diseñada para diferentes tamaños de pantalla.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML | Estructura de la página. |
| CSS | Estilos y diseño adaptable. |
| TypeScript | Lógica y desarrollo de la aplicación. |
| JavaScript | Código ejecutado por el navegador después de la compilación. |
| SweetAlert2 | Alertas y confirmaciones personalizadas. |
| Git | Control de versiones. |
| GitHub | Almacenamiento y gestión del código fuente. |

## 📁 Arquitectura del proyecto

El proyecto utiliza una estructura modular basada en clases de TypeScript.

Entre los módulos principales se encuentran:

- **Card:** administra la creación y el comportamiento de las tarjetas.
- **Section:** permite renderizar y organizar colecciones de elementos.
- **FormValidator:** administra la validación de los formularios y sus mensajes de error.
- **Popup:** clase base para gestionar ventanas emergentes.
- **PopupWithForm:** administra ventanas emergentes que contienen formularios.
- **PopupWithImage:** permite visualizar imágenes en una ventana emergente.
- **UserInfo:** administra la información del perfil del usuario.

Esta organización permite separar las responsabilidades de cada módulo y facilita el mantenimiento y la ampliación de la aplicación.

## 💻 Implementación de TypeScript

Una de las principales mejoras del proyecto fue la implementación de TypeScript para desarrollar una aplicación con código más estructurado y seguro.

Se utilizaron diferentes características del lenguaje:

- **Clases:** para organizar la lógica de cada componente.
- **Interfaces:** para definir la estructura de los datos.
- **Tipado estático:** para establecer los tipos de datos de variables, parámetros y métodos.
- **Encapsulamiento:** mediante propiedades y métodos privados.
- **Herencia:** para reutilizar funcionalidades entre clases.
- **Módulos:** para separar el código en diferentes archivos e importarlos cuando sea necesario.

### Compilación de TypeScript

TypeScript necesita ser compilado a JavaScript para que el navegador pueda ejecutar el código.

El proyecto utiliza un archivo `tsconfig.json` para configurar el comportamiento del compilador, incluyendo las opciones de compilación y el directorio de salida de los archivos JavaScript.

## 📱 Diseño y experiencia de usuario

La interfaz está diseñada para ofrecer una navegación sencilla e intuitiva.

Se utilizan ventanas emergentes para realizar acciones sin necesidad de recargar la página. Además, los mensajes de confirmación permiten que el usuario tenga una respuesta visual cuando realiza determinadas operaciones.

## ⚙️ Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone URL_DEL_REPOSITORIO
   ```

2. Entrar en la carpeta del proyecto:

   ```bash
   cd web_project_around_es
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Ejecutar el comando de compilación configurado en `package.json` para generar los archivos JavaScript.

5. Abrir la aplicación mediante el servidor de desarrollo configurado para el proyecto.

## 🎯 Objetivo del proyecto

El objetivo principal es aplicar los conocimientos de desarrollo web adquiridos durante el proceso de formación, especialmente en programación orientada a objetos, TypeScript, organización modular, validación de formularios y manipulación del DOM.

Este proyecto representa una evolución desde JavaScript hacia TypeScript, buscando construir aplicaciones más organizadas, mantenibles y escalables.

## 👨‍💻 Autor
CAMILO ANDRES HERNANDEZ CARRASCAL
Proyecto desarrollado como parte del proceso de formación en desarrollo web Full Stack.