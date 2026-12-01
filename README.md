# Trabajo práctico Final Módulo 4

## Enlace Netlify: (https://gameshelfproject.netlify.app/)

## Qué es

Pagina web de catálogo de videojuegos para explorar y marcar tus juegos favoritos, con sistemas de registro de usuarios y perfiles para cada usuario con la posibilidad de crear perfiles con restricciones para menores de edad. Dentro de la pagina, los administradores podran agregar, editar y eliminar videojuegos y los usuarios podran explorar el catalogo, añadir cualquier juego a favoritos y filtrar la lista segun el año de lanzamiento y el rating de edad de cada juego.


## API utilizada 

RAWG: "https://rawg.io/"
RAWG Documentacion: "https://rawg.io/apidocs"


## Uso de IA

Para este tp utilicé la ia para, ademas de crear los estilos como en los tp anteriores, para resolver ciertos problemas de codigo que no supe resolver por mi cuenta en su momento. Los cambios principales fueron: en el archivo de instanciamiento de axios (api.js - frontend) la creacion del interceptor de axios que antes de enviar la peticion http y dice que, si la url lleva alguna direccion de las que se determinan ahi, utilizara un token u otro, esto para que el programa sepa que token del local storage utilizar en cada ocasion. Luego, en el custom hook useLocalStorage (frontend) cree un efecto diferente para que este recupere datos que ya estan guardados en el local storage, esto principalmente para que el programa sepa que juegos estan guardados en favoritos de cada perfil y al volver a seleccionar ese perfil recupere los datos ya existentes. Y por ultimo, en el servicio para obtener los videojuegos de la base de datos (videojuegosService.js - backend) donde cree una serie de filtros para que, al aplicarselos a la funcion, esta busque en la base de datos directamente entre los juegos que cumplen los requisitos enviados, y ademas tambien para crear una paginacion para el frontend para que solo muestre una cierta cantidad de juegos por pagina.


## Como ejecutarlo (en local)

npm i && npm run dev


## Herramientas utilizadas

- Visual Studio Code
- React
- TailwindCSS
- Axios
- React Hook Form
- React Router
- Node.js
- Express
- Express validator
- MongoDB Atlas
- Cors
- Dotenv
- VS Code Copilot