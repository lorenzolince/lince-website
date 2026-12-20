// Contenido de la guía de Generate Service (español).
// Cada capítulo genera una página estática: /generate-service/guia/<slug>/
//
// Bloques disponibles:
//   { p: "texto" }                         párrafo
//   { lista: ["…", "…"] }                  viñetas
//   { pasos: [{ titulo, texto, img }] }    pasos numerados (img opcional)
//   { img: "/images/…", alt: "…" }         captura existente
//   { captura: "descripción" }             captura pendiente (solo se ve en modo dev)
//   { nota: "texto", tipo: "info|ok|aviso" }
//   { tabla: { cab: [...], filas: [[...]] } }
//   { codigo: "texto" }
//   { flujo: ["Paso", "Paso", ...] }       diagrama de pasos en línea
//
// Texto con **negritas** y `código` se interpreta en Bloques.jsx.

export const grupos = [
  { id: "inicio", titulo: "Primeros pasos" },
  { id: "tutorial", titulo: "Tutorial" },
  { id: "config", titulo: "Configuración" },
  { id: "cliente", titulo: "Cliente local" },
  { id: "conceptos", titulo: "Conceptos" },
  { id: "operacion", titulo: "Operación" },
  { id: "reglas", titulo: "Reglas de Generate Service" },
  { id: "ayuda", titulo: "Seguridad y ayuda" },
];

export const capitulos = [
  // ------------------------------------------------------------------ INICIO
  {
    slug: "como-funciona",
    grupo: "inicio",
    titulo: "Cómo funciona Generate Service",
    resumen: "Qué hace la plataforma, qué recibe y qué te entrega.",
    secciones: [
      {
        bloques: [
          { p: "Generate Service convierte la lógica que ya tienes en tu base de datos —procedimientos, funciones, packages y queries— en **microservicios Spring Boot listos para producción**. Tú eliges qué publicar, en qué tecnología y cómo quieres recibirlo; la plataforma escribe el proyecto completo por ti." },
          { flujo: ["Tu base de datos o tu esquema", "Eliges qué publicar", "Generate Service genera", "Recibes tu microservicio"] },
          { img: "/images/guia/portada.webp", alt: "Portada de Generate Service: de tus fuentes de datos a APIs listas" },
        ],
      },
      {
        titulo: "1. De dónde sale la información",
        bloques: [
          { p: "Generate Service trabaja con la **descripción** de tus objetos de base de datos (nombres, parámetros y tipos), nunca con tus datos. Hay dos formas de dársela:" },
          { tabla: { cab: ["Forma", "Cómo funciona", "Ideal para"], filas: [
            ["**Datasource**", "Registras la conexión en la plataforma, que lee la metadata y te muestra un árbol con los objetos publicables.", "Bases de desarrollo o de pruebas accesibles desde internet."],
            ["**Archivo de esquema**", "El **cliente local** corre dentro de tu red, lee la base y genera un archivo de esquema. Solo ese archivo viaja a la plataforma.", "Empresas con políticas de seguridad estrictas: las credenciales se quedan en tu red."],
          ] } },
        ],
      },
      {
        titulo: "2. En qué tecnología se expone",
        bloques: [
          { p: "Un mismo procedimiento puede publicarse como **REST, GraphQL, gRPC, SOAP o WebSocket**, o conectarse a **Kafka, RabbitMQ, ActiveMQ, JMS, SFTP, SMB, archivos o schedulers** (Spring y Quartz). Con **Multi Tech** combinas varias tecnologías y orquestas pasos en un solo proyecto. El detalle está en [Tecnologías disponibles](/generate-service/guia/tecnologias/)." },
        ],
      },
      {
        titulo: "3. Cómo lo recibes",
        bloques: [
          { tabla: { cab: ["Modalidad", "Qué recibes"], filas: [
            ["**Código fuente (SRC)**", "El proyecto Maven completo para abrirlo, extenderlo con tu lógica y compilarlo."],
            ["**Binario (BUILD)**", "El JAR listo, con Dockerfile, docker-compose, `.env` y scripts para ejecutarlo."],
            ["**Prueba local (TEST)**", "Tu cliente local compila y levanta la API en tu máquina para probarla."],
            ["**Esquemas (XSD)**", "Solo los contratos: JSON, XSD, PROTO o SDL, reutilizables para nuevos servicios."],
            ["**CI/CD (DEVOPS)**", "El proyecto viaja a tu pipeline (GitLab, Jenkins, Azure DevOps…) y se despliega, por ejemplo, en Kubernetes."],
          ] } },
          { p: "Más detalle en [Modos de generación](/generate-service/guia/modos-de-generacion/)." },
        ],
      },
      {
        titulo: "4. Un recorrido típico",
        bloques: [
          { pasos: [
            { titulo: "Configura tu origen", texto: "Registra un datasource o instala el cliente local para generar esquemas dentro de tu red." },
            { titulo: "Elige el módulo", texto: "REST, GraphQL, WebSocket, gRPC, SOAP o Multi Tech desde el menú superior; mensajería, archivos y schedulers desde el menú lateral." },
            { titulo: "Selecciona qué publicar", texto: "Marca procedimientos, funciones, packages o escribe tus queries. Cada objeto se convierte en un endpoint." },
            { titulo: "Elige cómo lo quieres y genera", texto: "Código fuente, binario, prueba local, esquemas o CI/CD. Un clic en **Generar**." },
          ] },
          { p: "El **menú lateral** (botón ☰ arriba a la izquierda) agrupa los servicios de mensajería, archivos y schedulers, las configuraciones (datasources, CI/CD, cliente webhook, variables de entorno) y la administración (eventos, operaciones generadas, créditos)." },
          { img: "/images/guia/full-menu.webp", alt: "Menú lateral de la plataforma" },
        ],
      },
    ],
  },
  {
    slug: "crear-cuenta",
    grupo: "inicio",
    titulo: "Crear tu cuenta y prueba gratis",
    resumen: "Inicio de sesión, términos de servicio y período de prueba.",
    secciones: [
      {
        titulo: "Inicia sesión",
        bloques: [
          { p: "Entra a [generate-service.com](https://generate-service.com) y elige cómo iniciar sesión:" },
          { lista: ["**Google** o **GitHub**: un clic, sin formularios.", "**Correo electrónico**: completa tus datos y confirma el código que te llega por correo."] },
          { img: "/images/guia/login.webp", alt: "Ventana de inicio de sesión de Generate Service" },
        ],
      },
      {
        titulo: "¿Olvidaste tu contraseña?",
        bloques: [
          { p: "Si te registraste con correo y contraseña, en la ventana de inicio de sesión pulsa **¿Olvidaste tu contraseña?**:" },
          { img: "/images/guia/recuperar-contrasena.webp", alt: "Ventana de inicio de sesión con el enlace ¿Olvidaste tu contraseña?" },
          { pasos: [
            { titulo: "Pide el código", texto: "Escribe tu correo y pulsa **Enviar código**. Si el correo tiene una cuenta, te llega un código válido por **10 minutos**; revisa también la carpeta de spam." },
            { titulo: "Crea la contraseña nueva", texto: "Escribe el código, la contraseña nueva (de **10 a 64 caracteres**) y su confirmación. Tienes 3 intentos para escribir bien el código." },
            { titulo: "Vuelve a entrar", texto: "Al cambiarla se cierran las sesiones abiertas de tu cuenta y te avisamos por correo. Entra con tu contraseña nueva." },
          ] },
          { nota: "Si tu cuenta entra con **Google** o **GitHub**, no tiene una contraseña propia: te llega un correo que te recuerda usar ese botón. Por seguridad, la pantalla muestra siempre el mismo mensaje, tenga o no cuenta el correo.", tipo: "info" },
        ],
      },
      {
        titulo: "Acepta los términos de servicio",
        bloques: [
          { p: "La primera vez que entras verás los **Términos de Servicio y Licencia**. Resumen de lo más importante:" },
          { lista: [
            "El **código fuente generado es tuyo**: puedes usarlo, modificarlo y extenderlo en tu infraestructura.",
            "Las bibliotecas de Lince que incluye el proyecto se usan dentro de ese proyecto.",
            "Cada API funciona durante la **vigencia del plan** con el que se generó.",
          ] },
          { img: "/images/guia/terminos-servicio.webp", alt: "Términos de Servicio y Licencia en el primer inicio de sesión" },
        ],
      },
      {
        titulo: "Tu período de prueba",
        bloques: [
          { p: "Las cuentas nuevas pueden usar la plataforma gratis durante el período de prueba vigente, que se informa en el sitio. Durante la prueba tienes acceso a todos los módulos para generar y probar tus APIs." },
          { nota: "Cuando compras créditos, tu cuenta pasa a ser una cuenta de pago y la prueba termina. Los créditos se mantienen en tu cuenta hasta que los uses.", tipo: "info" },
        ],
      },
      {
        titulo: "Orden recomendado para empezar",
        bloques: [
          { pasos: [
            { titulo: "Configura un datasource", texto: "O instala el cliente local si tu base no puede salir de tu red. Ver [Datasources](/generate-service/guia/datasources/)." },
            { titulo: "Configura el cliente local (opcional)", texto: "Necesario para la prueba local (TEST). Ver [Cliente local y webhook](/generate-service/guia/cliente-local/)." },
            { titulo: "Configura tu CI/CD (opcional)", texto: "Si quieres desplegar automáticamente. Ver [CI/CD](/generate-service/guia/ci-cd/)." },
            { titulo: "Genera tu primera API", texto: "Sigue el [tutorial paso a paso](/generate-service/guia/primera-api-rest/)." },
          ] },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ TUTORIAL
  {
    slug: "primera-api-rest",
    grupo: "tutorial",
    titulo: "Tu primera API REST, paso a paso",
    resumen: "Del procedimiento en la base de datos a una API funcionando, con el proyecto de prueba gratuito.",
    secciones: [
      {
        bloques: [
          { p: "En este tutorial publicas un procedimiento como **API REST** y la pruebas en tu máquina. Usamos el proyecto de prueba gratuito **generate-service-test**, que trae bases de datos listas para Oracle, SQL Server, PostgreSQL, MySQL y MariaDB." },
          { nota: "Necesitas Docker instalado. Todo corre en tu máquina; no necesitas servidores.", tipo: "info" },
        ],
      },
      {
        titulo: "1. Prepara la base de datos de prueba",
        bloques: [
          { codigo: "git clone https://github.com/lorenzolince/generate-service-test.git\ncd generate-service-test" },
          { p: "Entra a la carpeta del motor que quieres probar (por ejemplo `mariaDb/` u `OracleDb/`) y levanta la base con Docker siguiendo su README. Los scripts SQL crean tablas, procedimientos y funciones de ejemplo." },
        ],
      },
      {
        titulo: "2. Abre el módulo REST y completa el proyecto",
        bloques: [
          { p: "En la plataforma, menú superior → **Rest**. Completa los datos del proyecto:" },
          { tabla: { cab: ["Campo", "Ejemplo", "Para qué sirve"], filas: [
            ["Nombre del proyecto", "`personas`", "Nombre único; se usa como prefijo en rutas y artefactos."],
            ["Dominio", "`com.empresa.demo`", "Paquete base de las clases Java."],
            ["Servidor de aplicaciones", "EMBEDDED", "Embebido (Docker/Kubernetes), WildFly, WebLogic o Tomcat."],
            ["Origen", "DATABASE", "DATABASE usa un datasource; API_SOURCE usa un archivo de esquema."],
            ["Tipo de base de datos", "MariaDB", "Motor de tu base."],
          ] } },
          { img: "/images/guia/generate-api-rest.webp", alt: "Módulo REST: proyecto, métodos a generar y panel «Cómo recibir tu API»" },
        ],
      },
      {
        titulo: "3. Elige el origen: datasource o archivo de esquema",
        bloques: [
          { p: "**Con datasource:** selecciona la conexión y el esquema (owner), y en **Procedimientos** pulsa **Editar**. Verás un árbol con packages, procedimientos y funciones." },
          { img: "/images/guia/elegir-procedimiento.webp", alt: "Árbol de selección de procedimientos y funciones" },
          { p: "**Con archivo de esquema:** elige API_SOURCE, pulsa el ícono de agregar y, en la ventana **Origen de datos del método**, sube el archivo con **Subir archivo**. El proyecto de prueba ya trae esquemas listos en la carpeta `schemas/` de cada motor, o puedes generarlos con el cliente local." },
          { img: "/images/guia/origen-esquema.webp", alt: "Ventana Origen de datos del método con la carga de un archivo de esquema" },
        ],
      },
      {
        titulo: "4. Selecciona qué publicar",
        bloques: [
          { p: "Cada objeto que marques se convierte en un endpoint. También puedes escribir tus propias queries con **Agregar query**: una sola sentencia `SELECT`, `INSERT`, `UPDATE` o `DELETE` por método, con los parámetros escritos como `:nombre`:" },
          { codigo: "SELECT last_name, first_name FROM owner.person WHERE email = :param_email" },
          { img: "/images/guia/agregar-query.webp", alt: "Agregar un método desde una consulta SQL, con plantillas y el formato de la consulta" },
          { p: "Las queries agregadas quedan en una lista dentro de la ventana: pasa el cursor sobre una para ver su SQL, o quítala con la papelera. Pasan a la tabla junto con los procedimientos al pulsar **Agregar**." },
          { img: "/images/guia/query-agregada.webp", alt: "Lista de queries agregadas con su tipo" },
          { p: "Cada método **se valida al agregarlo**: la plataforma lee su metadata una sola vez, arma su **esquema** y te avisa en ese momento si algo no está bien. Al generar se usa ese esquema guardado, así que la generación no depende de que la base siga disponible." },
          { img: "/images/guia/metodos-con-esquema.webp", alt: "Tabla Métodos a generar con el botón de esquema en cada fila" },
          { p: "El ícono de la columna **Esquema** abre el esquema del método: ves de dónde salió (datasource o archivo) y cuándo se leyó. Puedes editarlo y guardarlo, o pulsar **Volver a leer** para tomar de nuevo la metadata de la base si cambiaste el procedimiento." },
          { img: "/images/guia/editar-esquema.webp", alt: "Ventana del esquema de un método con los botones Volver a leer, Cerrar y Guardar" },
          { nota: "Al guardar se valida la **estructura** del esquema. Los cambios al contenido son tu responsabilidad: si no coinciden con el procedimiento real, la API no podrá llamarlo.", tipo: "aviso" },
          { p: "Si sales del módulo o recargas la página con métodos en la lista, la plataforma te pide confirmación, porque la lista no se conserva." },
        ],
      },
      {
        titulo: "5. Elige el modo y genera",
        bloques: [
          { p: "En **Cómo recibir tu API** eliges la entrega: **Binario, Prueba local, Solo esquemas, Código fuente, CI/CD, CI/CD + prueba o CI/CD + código**; al pasar el cursor sobre cada una ves qué entrega y, sobre el botón, los créditos. Marca **Prueba local** para que tu cliente local compile y levante la API en tu máquina (necesitas el [cliente local configurado](/generate-service/guia/cliente-local/)). Si prefieres el código, marca **Src**; si quieres el ejecutable, **Build**. Al pasar el mouse sobre el botón verás cuántos créditos consumirá." },
          { img: "/images/guia/modo-entrega.webp", alt: "Panel Cómo recibir tu API con las siete entregas" },
        ],
      },
      {
        titulo: "6. Prueba tu API",
        bloques: [
          { p: "El cliente local compila el proyecto, crea el contenedor y te muestra la API en ejecución. Ábrela en **Swagger** y prueba cada endpoint con datos reales." },
          { img: "/images/test/ViewRunApisInGenerateServiceClinet.png", alt: "APIs en ejecución en el cliente local" },
          { img: "/images/guia/base-prueba-docker.webp", alt: "El proyecto generado, su Swagger con los endpoints y el contenedor corriendo en Docker" },
          { nota: "¡Listo! Ya tienes tu primera API. Cuando estés conforme, genera el código fuente (SRC) o el binario (BUILD), o envíala a tu pipeline de CI/CD.", tipo: "ok" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ CONFIGURACIÓN
  {
    slug: "datasources",
    grupo: "config",
    titulo: "Configurar datasources",
    resumen: "Registra la conexión a Oracle, SQL Server, PostgreSQL, MySQL o MariaDB.",
    secciones: [
      {
        bloques: [
          { p: "Un **datasource** es una conexión a tu base de datos registrada en la plataforma. Con él, Generate Service lee la metadata y te muestra los objetos que puedes publicar. Es opcional: si tu base no puede recibir conexiones externas, usa el [cliente local](/generate-service/guia/cliente-local/) y trabaja con archivos de esquema." },
          { p: "Menú lateral → **Origen de Datos** → elige el motor:" },
          { lista: ["Oracle", "SQL Server", "MySQL", "MariaDB", "PostgreSQL"] },
        ],
      },
      {
        titulo: "Datos de la conexión",
        bloques: [
          { tabla: { cab: ["Campo", "Descripción"], filas: [
            ["Nombre", "Un nombre para reconocerla, por ejemplo `ORA_DESARROLLO`."],
            ["Host y puerto", "Dirección del servidor de base de datos."],
            ["Usuario y contraseña", "Un usuario con permiso para leer la metadata de los esquemas."],
            ["Service Name / base de datos", "En Oracle, el *service name*; en los demás motores, el nombre de la base."],
            ["Esquemas", "Los esquemas (owners) que quieres explorar."],
          ] } },
          { img: "/images/guia/config-datasource.webp", alt: "Formulario de un datasource Oracle con la ayuda de cada campo" },
        ],
      },
      {
        titulo: "Prueba y guarda",
        bloques: [
          { pasos: [
            { titulo: "Prueba la conexión", texto: "Usa **Probar conexión**. Si es correcta, verás «Conexión exitosa» y la lista de esquemas disponibles." },
            { titulo: "Elige los esquemas", texto: "Selecciona los esquemas que quieres usar al generar." },
            { titulo: "Guarda", texto: "El datasource queda disponible en todos los módulos de generación." },
          ] },
          { nota: "Puedes registrar varios datasources (desarrollo, pruebas, distintos motores) y elegir cuál usar en cada generación.", tipo: "info" },
        ],
      },
      {
        titulo: "Bases en una red privada: túnel SSH",
        bloques: [
          { p: "Si tu base no tiene una IP pública pero tienes un servidor SSH (bastión) accesible desde internet, usa la pestaña **Túnel SSH (opcional)** del datasource. Generate Service entra a tu bastión y desde ahí se conecta a la base, igual que lo hace pgAdmin o DBeaver." },
          { img: "/images/guia/datasource-ssh.webp", alt: "Pestaña Túnel SSH del formulario de un datasource" },
          { lista: [
            "**Servidor SSH y puerto:** IP pública o dominio del bastión (puerto 22 por defecto).",
            "**Usuario y autenticación:** con contraseña o con una **llave privada `.pem`** (con su frase, si la tiene).",
            "En **Base de datos** escribes el host **tal como lo ve el bastión** (por ejemplo, su IP privada).",
            "Con el servidor SSH en blanco, la conexión es directa.",
          ] },
          { nota: "El túnel lo usa solo la plataforma para leer la metadata y generar. La API generada se conecta directo a la base con la URL de su `.env`, dentro de tu red. Las claves SSH nunca vuelven a mostrarse en la pantalla.", tipo: "info" },
        ],
      },
      {
        titulo: "Buenas prácticas",
        bloques: [
          { lista: [
            "Usa un **usuario de solo lectura de metadata**, no el usuario dueño de los datos.",
            "Conecta una base de **desarrollo o pruebas**, no la de producción.",
            "Si la política de tu empresa no permite que la base reciba conexiones externas, usa el **cliente local**.",
          ] },
        ],
      },
    ],
  },
  {
    slug: "cliente-local",
    grupo: "cliente",
    titulo: "Cliente local y webhook",
    resumen: "El agente que corre en tu red: genera esquemas, compila y prueba sin exponer credenciales.",
    secciones: [
      {
        bloques: [
          { p: "El **cliente local** (generate-service-client) es una aplicación que instalas una sola vez en tu red con Docker. Hace tres cosas:" },
          { lista: [
            "**Genera archivos de esquema** desde tu base de datos, sin que las credenciales salgan de tu red.",
            "**Recibe los proyectos** que generas en la plataforma (a través de un *webhook*), los compila y levanta las APIs para probarlas.",
            "Te muestra todo en su **interfaz web**: APIs en ejecución, artefactos y esquemas.",
          ] },
          { flujo: ["Generate Service", "Webhook", "Cliente local en tu red", "Tu API corriendo"] },
        ],
      },
      {
        titulo: "1. Instala el cliente",
        bloques: [
          { p: "En la plataforma, menú lateral → **Configuraciones** → **Cliente local (webhook)**, pulsa **Descargar docker-compose.yml** y levanta el cliente:" },
          { img: "/images/guia/cliente-instalar.webp", alt: "Instalación del cliente local: los tres pasos y la descarga del docker-compose.yml" },
          { codigo: "docker compose up -d" },
          { img: "/images/test/RunClientGenerateService.png", alt: "Cliente local en ejecución" },
        ],
      },
      {
        titulo: "2. Conecta tu base de datos en el cliente",
        bloques: [
          { p: "En la interfaz del cliente registras la conexión a tu base. Esa configuración **vive solo en tu red**." },
          { img: "/images/client/ConfigConexionLocalDatabase.png", alt: "Configuración de la conexión local en el cliente" },
        ],
      },
      {
        titulo: "3. Genera esquemas",
        bloques: [
          { p: "Elige los procedimientos, funciones o queries y genera el archivo de esquema. Luego lo adjuntas en la plataforma con el origen **API_SOURCE**." },
          { img: "/images/client/GenerarSchemaLocal.png", alt: "Generar un esquema en el cliente local" },
          { img: "/images/client/DownLoadSchemaLocal.png", alt: "Descargar el esquema generado" },
        ],
      },
      {
        titulo: "4. Registra el webhook en la plataforma",
        bloques: [
          { p: "Para que la plataforma pueda enviarle proyectos al cliente (modo **Test**), regístralo en la misma pantalla **Client webhook** con **Add**:" },
          { tabla: { cab: ["Campo", "Descripción"], filas: [
            ["Nombre", "Un nombre para el cliente, por ejemplo `cliente-oficina`."],
            ["Local", "Define desde dónde se llama al cliente (ver abajo)."],
            ["URL", "Dirección del cliente."],
            ["Token", "Clave que valida que los envíos vienen de tu cuenta. Trátala como una contraseña."],
          ] } },
          { img: "/images/guia/config-client-webhook.webp", alt: "Página del cliente local: instalación, webhooks y el registro de un webhook" },
        ],
      },
      {
        titulo: "Local o público: cómo se comunica la plataforma con tu cliente",
        bloques: [
          { tabla: { cab: ["", "Con **Local** marcado", "Con **Local** desmarcado"], filas: [
            ["Quién llama al cliente", "**Tu navegador**, desde tu propia máquina.", "**El servidor de Generate Service**, por internet."],
            ["URL", "Fija: `http://localhost:8082/clg_service`. No se puede cambiar.", "Una **URL pública** de tu cliente, accesible desde internet."],
            ["Ideal para", "Probar en tu computador. Es la opción recomendada.", "Un cliente instalado en un servidor de tu empresa."],
          ] } },
          { nota: "Por seguridad, en modo local solo se permite `localhost` con el puerto `8082`. Es una regla fija de la plataforma.", tipo: "aviso" },
          { p: "**Con una URL pública**, tu equipo configura el proxy (por ejemplo nginx o un balanceador, con HTTPS) para que el tráfico llegue de internet al cliente, y la dirección pública debe coincidir con la interna del cliente." },
          { p: "El cliente usa dos variables de su `docker-compose.yml` para indicar dónde quedan publicadas las APIs que levanta:" },
          { codigo: "environment:\n  NGNX_DOMAIN: \"http://localhost\"   # dominio donde se publican las APIs\n  NGNX_PORT: 8082                   # puerto de ese dominio" },
          { p: "Al terminar una prueba, el cliente le informa a Generate Service el dominio y el puerto donde quedó la API, y con ellos se arman los enlaces de **Swagger**, la interfaz de **GraphQL** y los demás. Los valores por defecto sirven para uso local. Si publicas el cliente en internet, ajústalos para que coincidan con tu proxy." },
          { nota: "El cliente está pensado para pruebas. Para producción, despliega tus APIs con el código fuente, el binario o tu pipeline de CI/CD.", tipo: "info" },
          { nota: "Sin webhook también puedes trabajar: el cliente sigue generando esquemas, y la plataforma te entrega código fuente o binarios para descargar.", tipo: "info" },
        ],
      },
      {
        titulo: "5. Recibe y prueba tus APIs",
        bloques: [
          { p: "Cuando generas en modo TEST, el cliente compila el proyecto y levanta la API. La ves en su interfaz y la pruebas con Swagger." },
          { img: "/images/test/ProceessCLientBuildApi.png", alt: "El cliente compila el proyecto recibido" },
          { img: "/images/test/ViewContainerApi.png", alt: "Contenedor de la API en ejecución" },
        ],
      },
    ],
  },
  {
    slug: "configurar-cliente",
    grupo: "cliente",
    titulo: "Configurar el cliente local",
    resumen: "Conexiones, variables de SFTP, SMB y mensajería, APIs locales y artefactos.",
    secciones: [
      {
        bloques: [
          { p: "El cliente tiene su propia interfaz web en `http://localhost:8082/clg_service`. Su menú se organiza en tres partes:" },
          { tabla: { cab: ["Sección", "Opciones", "Para qué sirve"], filas: [
            ["Espacio de trabajo", "Generar esquema · APIs locales · Artefactos", "Generar esquemas y ver lo que el cliente compiló y levantó."],
            ["Configuración", "Conexiones de datos · Variables de entorno · SFTP · SMB · Mensajería", "Los valores con los que corren las APIs que prueba el cliente."],
            ["Herramientas", "Validación y protección", "Firma de PDF, Base64 y cifrado AES. Ver [PDF, firma digital y cifrado](/generate-service/guia/pdf-firma-cifrado/)."],
          ] } },
          { nota: "Toda esta configuración vive en tu red: no viaja a la plataforma.", tipo: "ok" },
        ],
      },
      {
        titulo: "Conexiones de datos",
        bloques: [
          { p: "Una conexión por motor (Oracle, PostgreSQL, MySQL, MariaDB y SQL Server) con host, puerto, servicio o base, usuario y contraseña. Marca **Activo** en la que quieras usar: el cliente la inyecta en las APIs que levanta en modo Test." },
          { p: "La segunda tabla, **Parámetros de conexión para Quartz**, es la base donde los schedulers Quartz guardan el estado de sus tareas para funcionar en clúster." },
          { img: "/images/guia/client-conf-db.webp", alt: "Conexiones de datos del cliente local y conexiones para Quartz" },
        ],
      },
      {
        titulo: "SFTP, SMB y mensajería",
        bloques: [
          { p: "Cada pantalla lista las variables que usan las APIs de esa tecnología, con su descripción. Ajusta el valor, marca **Active** y pulsa **Guardar**: las variables activas se aplican a las APIs que el cliente levanta en modo Test." },
          { tabla: { cab: ["Pantalla", "Ejemplos de variables"], filas: [
            ["SFTP", "`SFTP_HOST`, `SFTP_PORT`, `SFTP_KEY` (clave RSA en Base64), `SFTP_REMOTE_PATH`, carpetas de procesados y fallidos, Redis para evitar duplicados con varias réplicas"],
            ["SMB", "`SMB_HOST`, `SMB_PORT`, `SMB_DOMAIN`, `FILE_DIRECTORY_BASE`, `LOCAL_PATH` (salida de PDF, TXT, CSV, HTML…), `PDF_TEMPLATE_PATH`"],
            ["Mensajería", "RabbitMQ (`AMQP_*`), ActiveMQ (`ACMQ_*`) y Kafka (`KAFKA_*`)"],
          ] } },
          { img: "/images/guia/client-conf-env-sftp.webp", alt: "Variables de SFTP en el cliente local" },
          { img: "/images/guia/client-conf-env-smb.webp", alt: "Variables de SMB en el cliente local" },
          { img: "/images/guia/client-conf-env-messages.webp", alt: "Variables de mensajería: RabbitMQ, ActiveMQ y Kafka" },
        ],
      },
      {
        titulo: "APIs locales y artefactos",
        bloques: [
          { p: "**APIs locales** lista las APIs que el cliente levantó, con su tipo y el enlace para abrirlas (Swagger, GraphQL…)." },
          { img: "/images/guia/client-list-apis.webp", alt: "APIs locales en ejecución" },
          { p: "**Artefactos** guarda los binarios que el cliente compiló (modo Build), listos para descargar." },
          { nota: "**Eliminar es definitivo.** En APIs locales, detiene y borra el contenedor de la API, su proyecto en disco (con su `docker-compose.yml` y su configuración en el proxy del cliente) y el registro de la lista. En Artefactos, borra el archivo del disco. Para volver a tenerlos, genera de nuevo desde la plataforma.", tipo: "aviso" },
          { img: "/images/guia/client-list-binary.webp", alt: "Artefactos compilados por el cliente" },
        ],
      },
    ],
  },
  {
    slug: "pdf-firma-cifrado",
    grupo: "cliente",
    titulo: "PDF, firma digital y cifrado",
    resumen: "Documentos PDF desde plantillas, firma opcional y datos sensibles cifrados con AES.",
    secciones: [
      {
        titulo: "Documentos PDF desde plantillas",
        bloques: [
          { p: "Cuando eliges enviar el resultado de un endpoint como archivo —a un servidor **SFTP**, a una carpeta **SMB** o por **correo**—, la API puede generar un **PDF**. Generate Service entrega una **plantilla FreeMarker** (`.ftl`) armada a partir del contrato de salida del endpoint; tú la personalizas con tu diseño. La carpeta de plantillas se define con `PDF_TEMPLATE_PATH`." },
        ],
      },
      {
        titulo: "Firma digital (opcional)",
        bloques: [
          { p: "Si necesitas PDF firmados, la API los firma con tu certificado. Necesitas tu **keystore** (JKS o PKCS12) y la **cadena de certificados**, convertidos a **Base64**, que es como los lee la API:" },
          { tabla: { cab: ["Variable", "Contenido"], filas: [
            ["`PDF_SIGN_PFX`", "Llave privada (desde tu keystore), en Base64"],
            ["`PDF_SIGN_PFX_PASSWORD`", "Contraseña de la llave"],
            ["`PDF_SIGN_CERT`", "Certificados, en Base64"],
            ["`PDF_SIGN_AREA`", "Zona de la página donde se dibuja la firma"],
            ["`PDF_SIGN_URL_TSA`, `PDF_SIGN_USER_TSA`, `PDF_SIGN_PASSW_TSA`", "Opcional: servidor de sello de tiempo (TSA)"],
          ] } },
          { p: "En el cliente, **Herramientas → Validación y protección** te ayuda a preparar y comprobar todo esto en tu máquina:" },
          { pasos: [
            { titulo: "Prepara el certificado", texto: "En **Preparar certificado PEM** seleccionas tu keystore, escribes la contraseña, el alias y el tipo (JKS o PKCS12), y pulsas **Generar PEM**. Marca **Encriptar** si vas a guardar el valor cifrado en base de datos." },
            { titulo: "Convierte a Base64", texto: "En **Transformación de datos** codificas o decodificas valores en Base64." },
            { titulo: "Valida el PDF firmado", texto: "En **Validar firma de PDF** subes un PDF generado por tu API y los certificados en Base64: el cliente confirma si la firma es válida." },
          ] },
          { img: "/images/guia/client-valid-sign-pdf.webp", alt: "Validar firma de PDF y preparar certificado PEM" },
          { img: "/images/guia/client-valid-sign-pdf2.webp", alt: "Transformación de datos en Base64" },
        ],
      },
      {
        titulo: "Datos sensibles en base de datos: cifrado AES",
        bloques: [
          { p: "Además de las variables de entorno, cada envío puede tomar su configuración desde **tu base de datos**: por ejemplo, las credenciales del servidor SFTP o SMB de destino, o el certificado para firmar ese documento. Así cada registro puede ir a un destino distinto." },
          { p: "Esos valores sensibles deben guardarse **cifrados con AES**. La API generada los descifra con la clave `AES_SECRET`." },
          { p: "Con **Comprobar cifrado AES** cifras un valor con tu clave y verificas que se descifra correctamente. Usa el **mismo algoritmo que la API generada**, así lo que guardes en tu base será compatible." },
          { img: "/images/guia/client-valid-sign-pdf3.webp", alt: "Comprobar cifrado AES: cifrar y descifrar" },
          { nota: "Guarda la clave `AES_SECRET` como un secreto de tu infraestructura y usa la misma en la API y en la herramienta. Sin la clave correcta, la API no puede leer los valores cifrados.", tipo: "aviso" },
        ],
      },
    ],
  },
  {
    slug: "variables-de-entorno",
    grupo: "config",
    titulo: "Variables de entorno",
    resumen: "Define una vez los valores de configuración y aplícalos en cada proyecto generado.",
    secciones: [
      {
        bloques: [
          { p: "Los proyectos generados leen su configuración (conexiones, puertos, colas, rutas) desde variables de entorno. En menú lateral → **Configuraciones** → **Environment** defines tus valores **una sola vez**, y Generate Service los aplica en cada proyecto que generas." },
          { p: "Para eso existe esta pantalla: si conoces las [reglas de las variables](/generate-service/guia/reglas-variables/), puedes agregar las que quieras **antes de generar** —incluidas las dinámicas por método, como `API_REST_ENDPOINT_GSSPDELETEPERSONA`— con el valor que prefieras. **Tu valor reemplaza al que trae el proyecto por defecto y es el que prevalece.**" },
          { tabla: { cab: ["Campo", "Descripción"], filas: [
            ["Nombre", "Nombre de la variable, por ejemplo `DB_MARIADB_HOST`."],
            ["Valor", "El valor que quieres usar."],
            ["Descripción", "Para qué sirve, como referencia."],
            ["**En el .env**", "Escribe el valor en el archivo `.env` del proyecto generado. Es lo recomendado, sobre todo para contraseñas."],
            ["**En el código**", "Usa el valor como predeterminado dentro de `application.properties`. Evítalo con contraseñas o tokens."],
          ] } },
          { img: "/images/guia/variables-entorno.webp", alt: "Variables de entorno con la explicación de cómo se aplican" },
        ],
      },
      {
        titulo: "Cuándo conviene usarlas",
        bloques: [
          { lista: [
            "Para que tus APIs salgan ya apuntando a tu base de **desarrollo** o de **pruebas**.",
            "Para no repetir puertos, colas o rutas SFTP en cada generación.",
            "Para que tu pipeline de CI/CD reciba los valores correctos desde el primer despliegue.",
          ] },
          { img: "/images/client/ConfigEnviromentIn Clinet.png", alt: "Variables de entorno de una API en el cliente local" },
          { nota: "Las contraseñas y secretos se manejan en tu infraestructura. En el flujo de CI/CD de ejemplo, los secretos se cifran en el repositorio de manifiestos.", tipo: "aviso" },
        ],
      },
      {
        titulo: "Plataforma o cliente local: ¿dónde las defino?",
        bloques: [
          { tabla: { cab: ["", "Environment en la plataforma", "Variables en el cliente local"], filas: [
            ["Dónde se aplican", "**En todo lo que generas**: código fuente, binario, pruebas y **CI/CD** (tu pipeline las recibe desde el primer despliegue)", "Solo en las **pruebas locales** (modo Test) que corren en tu máquina"],
            ["Cuándo usarlas", "Para dejar tus APIs configuradas a tu medida desde el origen", "Para probar con valores de tu red sin cambiar lo que entregas"],
          ] } },
        ],
      },
    ],
  },
  {
    slug: "ci-cd",
    grupo: "config",
    titulo: "CI/CD: despliegue automático",
    resumen: "Conecta Generate Service con tu pipeline y despliega en Kubernetes.",
    secciones: [
      {
        bloques: [
          { p: "Con una integración de CI/CD, la plataforma envía el proyecto generado a tu pipeline (GitLab CI, Jenkins, Azure DevOps…), que lo compila y lo despliega. Tu equipo decide la estrategia de despliegue; Generate Service se integra con ella." },
          { flujo: ["Generate Service", "Tu pipeline compila", "Registro de imágenes", "GitOps (ArgoCD)", "Kubernetes"] },
        ],
      },
      {
        titulo: "1. Registra tu pipeline",
        bloques: [
          { p: "Menú lateral → **Configuraciones** → **CI/CD**:" },
          { tabla: { cab: ["Campo", "Descripción"], filas: [
            ["Nombre", "Un nombre para la integración."],
            ["Servidor de aplicaciones", "Embebido, Tomcat, WildFly o WebLogic. La integración solo se ofrece para proyectos con ese servidor."],
            ["URL y método", "El endpoint que dispara tu pipeline (por ejemplo, el *trigger* de GitLab o `buildWithParameters` de Jenkins)."],
            ["Autenticación", "Sin autenticación, usuario y contraseña (Basic) o token, según tu proveedor."],
            ["Parámetros", "El **primero** siempre lleva el proyecto generado y no se puede borrar: ponle el nombre que espera tu pipeline (`project` en Jenkins, `variables[PROJECT]` en GitLab); su valor lo pone Generate Service al disparar el pipeline. Los demás se envían tal cual (por ejemplo, el token del job o del trigger)."],
            ["Webhook (opcional)", "Si tu CI/CD es interno, el cliente local hace de puente."],
          ] } },
          { img: "/images/guia/config-ci-cd.webp", alt: "Configuración de una integración de CI/CD: pipeline, autenticación, parámetros y webhook" },
          { p: "Las integraciones guardadas quedan en la lista; al generar con CI/CD eliges una de ellas." },
          { img: "/images/guia/ci-cd-lista.webp", alt: "Lista de integraciones de CI/CD configuradas" },
        ],
      },
      {
        titulo: "Pipeline público o interno",
        bloques: [
          { tabla: { cab: ["", "Sin webhook", "Con webhook"], filas: [
            ["Quién dispara tu pipeline", "El **servidor de Generate Service**.", "Tu **cliente local**, que recibe el proyecto y llama al pipeline."],
            ["Requisito", "La URL de tu pipeline debe ser accesible desde internet.", "El pipeline solo necesita ser accesible desde tu cliente."],
            ["Ideal para", "GitLab, Jenkins o Azure DevOps en la nube.", "CI/CD interno de tu empresa, sin abrirlo a internet."],
          ] } },
          { p: "Con un webhook **local**, el recorrido es:" },
          { flujo: ["Servidor de Generate Service", "Tu navegador (plataforma)", "Cliente local", "Tu pipeline"] },
          { p: "Con un webhook **público**, el servidor de Generate Service llama directamente a tu cliente, y el cliente llama a tu pipeline. Las reglas de URL son las mismas que en [Local o público](/generate-service/guia/cliente-local/)." },
        ],
      },
      {
        titulo: "2. Prepara tu proveedor",
        bloques: [
          { p: "Tu pipeline recibe el parámetro del proyecto y ejecuta la imagen pública `lorenzolince/generate-devops`, que descarga el proyecto generado y lo compila. Desde ahí, tu pipeline construye la imagen o publica el WAR y despliega." },
          { codigo: "docker run --rm -v \"$WORKSPACE\":/app/data -e \"PROJECT=$project\" lorenzolince/generate-devops:latest" },
          { p: "En el repositorio público [generate-service-pipelines](https://github.com/lorenzolince/generate-service-pipelines) tienes pipelines de ejemplo listos para adaptar, organizados por proveedor:" },
          { tabla: { cab: ["Despliega en", "Jenkins (jenkins/)", "GitLab (gitlab/pipelines/)", "Servidor en la integración"], filas: [
            ["Contenedor Docker", "`docker.jenkinsfile`", "`docker.yml`", "Embebido"],
            ["Kubernetes con Helm (chart mínimo incluido)", "`kubernetes.jenkinsfile`", "`kubernetes.yml`", "Embebido"],
            ["Apache Tomcat", "`tomcat.jenkinsfile`", "`tomcat.yml`", "Tomcat"],
            ["WildFly", "`wildfly.jenkinsfile`", "`wildfly.yml`", "WildFly"],
            ["Oracle WebLogic", "`weblogic.jenkinsfile`", "`weblogic.yml`", "WebLogic"],
          ] } },
          { p: "Tomcat, WildFly y WebLogic se despliegan con la API de administración de cada servidor (`curl`), sin Maven ni plugins. Kubernetes construye la imagen con el `Dockerfile` del proyecto y la instala con Helm." },
          { nota: "**Jenkins:** registra la URL `…/job/<job>/buildWithParameters` con método **GET**; el primer parámetro es `project` y agrega `token` con el token del job (*Trigger builds remotely*).", tipo: "info" },
          { nota: "**GitLab:** crea un *pipeline trigger* y registra `https://<tu-gitlab>/api/v4/projects/<id>/trigger/pipeline` con método **POST** y parámetros como **formulario**: `variables[PROJECT]` (primero), `token`, `ref` (por ejemplo `main`) y `variables[TARGET]` (`docker`, `kubernetes`, `tomcat`, `wildfly` o `weblogic`). Los pipelines solo corren por el trigger: en el repositorio solo se guardan los pipelines. Azure DevOps, Bitbucket y GitHub Actions llegarán al mismo repositorio.", tipo: "info" },
          { img: "/images/ci-cd/gitlap-triger.png", alt: "Trigger de pipeline en GitLab" },
          { img: "/images/ci-cd/RepoApiPipeline.png", alt: "Repositorio con la plantilla de pipeline" },
        ],
      },
      {
        titulo: "3. Genera y despliega",
        bloques: [
          { p: "Al generar, elige la entrega **CI/CD** (despliegue), **CI/CD + código** (enviar el código a tu pipeline) o **CI/CD + prueba** (despliegue temporal para pruebas), pulsa **Enviar a CI/CD** y elige la integración." },
          { img: "/images/guia/ci-cd-enviar.webp", alt: "Elegir la integración continua y enviar al pipeline" },
          { img: "/images/ci-cd/FinshPipeline.png", alt: "Pipeline terminado con todos los pasos en verde" },
          { p: "En el flujo de ejemplo, los secretos se cifran en el repositorio de manifiestos y **ArgoCD** sincroniza y despliega en Kubernetes." },
          { img: "/images/ci-cd/encriptEnviromnetforSeccrets.png", alt: "Secretos cifrados en el repositorio de manifiestos" },
          { img: "/images/ci-cd/ArgocdDeployd.png", alt: "Aplicación desplegada y sincronizada en ArgoCD" },
          { nota: "Lince Technology puede acompañarte con plantillas de pipeline e integración si lo necesitas.", tipo: "info" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ CONCEPTOS
  {
    slug: "tecnologias",
    grupo: "conceptos",
    titulo: "Tecnologías disponibles",
    resumen: "Cómo exponer, de dónde leer y a dónde enviar.",
    secciones: [
      {
        titulo: "Exposición: cómo se consume tu API",
        bloques: [
          { tabla: { cab: ["Módulo", "Tecnologías", "Dónde está"], filas: [
            ["APIs", "REST, GraphQL, WebSocket (STOMP), gRPC, SOAP", "Menú superior"],
            ["Mensajería", "RabbitMQ, ActiveMQ, Kafka, JMS WebLogic, JMS WildFly", "Menú lateral → Servicios → Messaging Listener"],
            ["Archivos", "Carpeta local, SFTP, SMB", "Menú lateral → Servicios"],
            ["Programación", "Jobs de Spring, Quartz (cluster)", "Menú lateral → Servicios"],
            ["Multi Tech", "Varias tecnologías y orquestación en un proyecto", "Menú superior"],
          ] } },
        ],
      },
      {
        titulo: "Origen: de dónde sale la información",
        bloques: [
          { p: "Además de bases de datos (Oracle, SQL Server, PostgreSQL, MySQL y MariaDB), un endpoint puede llamar a otros servicios **REST, SOAP, GraphQL o gRPC**." },
        ],
      },
      {
        titulo: "Envío: qué pasa al terminar",
        bloques: [
          { p: "Al terminar, el resultado puede enviarse a otra API, a una cola, a un archivo o por **correo**. Así encadenas procesos sin escribir el código de integración." },
        ],
      },
      {
        titulo: "Multi Tech y orquestación",
        bloques: [
          { p: "**Multi Tech** es el único módulo que combina tecnologías en un mismo proyecto y orquesta pasos internos: en secuencia (un paso detrás de otro) o en paralelo, reuniendo los resultados." },
          { nota: "En un mismo proyecto, REST, GraphQL y WebSocket no se combinan con SOAP o gRPC.", tipo: "aviso" },
        ],
      },
    ],
  },
  {
    slug: "otra-api-como-origen",
    grupo: "conceptos",
    titulo: "Otra API como origen o destino: llamada y autenticación",
    resumen: "Cómo llama tu API a otro servicio REST, GraphQL, SOAP o gRPC y cómo se autentica, incluido el login automático.",
    secciones: [
      {
        titulo: "Cómo se llama a una API REST",
        bloques: [
          { p: "Cuando un método lee de otra API REST, en la ventana **Origen de datos del método** (o en el paso **Llamada al origen** de Multi Tech) defines cómo se hace la llamada:" },
          { tabla: { cab: ["Campo", "Opciones", "Qué hace"], filas: [
            ["**Método HTTP**", "GET, POST, PUT, PATCH, DELETE", "El verbo de la llamada."],
            ["**Cómo se envían los datos**", "En el cuerpo (JSON), en la URL (query) o formulario", "Con JSON, el request completo va en el cuerpo; con query o formulario, cada campo del request va como parámetro."],
            ["**Path parameters**", "Encendido o apagado", "Para rutas como `/clientes/{clienteId}`: los valores se toman del request."],
            ["**Endpoint**", "URL completa", "Va a la variable `API_[MÉTODO]_URL` del `.env`, así cambia por ambiente sin recompilar."],
            ["**Encabezados**", "Nombre y valor", "Se envían en cada llamada; cada uno queda en una variable `HEADER_[NOMBRE]`."],
          ] } },
          { p: "Con **Path parameters** encendido, la URL se divide en dos: el **Servidor** (lo que cambia por ambiente, por ejemplo `https://api.empresa.com/v1`) va a `API_[MÉTODO]_URL`, y la **Ruta** queda fija en la API. Los botones de la ruta insertan los campos del request como `{campo}`:" },
          { img: "/images/guia/origen-rest-path.webp", alt: "Origen REST con Path parameters: servidor, ruta y botones de campos" },
          { lista: [
            "Solo se pueden usar en la ruta los **campos simples de primer nivel** del request.",
            "Los valores se codifican para la URL automáticamente.",
            "Con query o formulario, los campos que van en la ruta **no se repiten** como parámetros. Con JSON, el cuerpo lleva el request completo.",
          ] },
          { p: "Los tiempos de espera de todas las llamadas HTTP se ajustan con `HTTP_CONNECT_TIMEOUT` (10 s por defecto) y `HTTP_READ_TIMEOUT` (60 s), en milisegundos." },
        ],
      },
      {
        titulo: "Autenticación: tres opciones",
        bloques: [
          { tabla: { cab: ["Opción", "Cómo funciona", "Cuándo usarla"], filas: [
            ["**Sin autenticación**", "La llamada va sin el encabezado `Authorization`.", "APIs abiertas o protegidas por la red."],
            ["**Con autenticación**", "Envía un valor fijo en `Authorization`, tomado del `.env` (por ejemplo `API_[MÉTODO]_AUTH`).", "API keys o tokens que no vencen."],
            ["**Token dinámico (login automático)**", "La API hace login sola, guarda el token y lo envía en cada llamada.", "APIs con login y tokens que vencen: OAuth2, Keycloak, JWT."],
          ] } },
          { p: "En los **envíos** de Multi Tech, Job y Quartz las opciones son las mismas: **Sin autenticación**, **Con autenticación** y **Token dinámico** (este último en REST, GraphQL, SOAP y gRPC; WebSocket solo tiene las dos primeras). Con **Con autenticación** escribes el valor completo del encabezado, por ejemplo `Basic …` o `Bearer …`." },
          { nota: "Los valores de autenticación de los **envíos** (`REST_[MÉTODO]_AUTH_ACCES` y equivalentes) llegan **vacíos** en el `.env`: complétalos con tus credenciales.", tipo: "info" },
        ],
      },
      {
        titulo: "Token dinámico (login automático)",
        bloques: [
          { p: "Disponible en los **orígenes** y los **envíos** REST, GraphQL, SOAP y gRPC. En la pantalla solo eliges la opción; el login se configura en el `.env`:" },
          { img: "/images/guia/token-dinamico.webp", alt: "Autenticación Token dinámico con la casilla Compartir el login con los demás métodos" },
          { lista: [
            "La API hace **login antes de la primera llamada** y guarda el token en memoria.",
            "Lo **renueva antes de que venza**: toma la duración de `expires_in`, del `exp` del token JWT o de la variable `…_AUTH_TTL`.",
            "Si el servicio rechaza el token, hace login de nuevo y **reintenta una vez**. Cuenta como rechazo un **HTTP 401** y, según la tecnología, un error `UNAUTHENTICATED` de GraphQL, un **Fault de sesión** de SOAP o el estado `UNAUTHENTICATED` de gRPC (ver más abajo).",
            "Con muchas llamadas a la vez, hace **un solo login**.",
            "El token **nunca se escribe en los logs**.",
          ] },
          { p: "**Compartir el login.** La casilla **Compartir el login con los demás métodos** viene marcada: todos los métodos marcados, sean REST, GraphQL, SOAP o gRPC, usan **un solo login** con las variables `API_AUTH_*`, que se configuran una vez. Desmárcala en el método que necesite otro login: el origen usa `API_[MÉTODO]_AUTH_*` y el envío `SEND_[MÉTODO]_AUTH_*`. El ícono ⓘ muestra las variables de cada caso:" },
          { img: "/images/guia/token-dinamico-variables.webp", alt: "Ayuda de la casilla con la lista de variables del login" },
          { tabla: { cab: ["Variable (login compartido)", "Para qué", "Por defecto"], filas: [
            ["`API_AUTH_URL`", "URL del login", "obligatoria"],
            ["`API_AUTH_BODY`", "Cuerpo completo del login, en texto o `base64:…`", "obligatoria"],
            ["`API_AUTH_HEADERS`", "Encabezados del login, pares `clave:valor` separados por `|`", "`Content-Type:application/json`"],
            ["`API_AUTH_METHOD`", "Método del login", "`POST`"],
            ["`API_AUTH_TOKEN_FIELD`", "Campo de la respuesta con el token (admite rutas como `data.login.token`)", "`access_token`"],
            ["`API_AUTH_TOKEN_PREFIX`", "Prefijo del token; si ya viene en la respuesta no se duplica; vacío = tal cual", "`Bearer`"],
            ["`API_AUTH_HEADER`", "Encabezado donde se envía el token", "`Authorization`"],
            ["`API_AUTH_TTL`", "Duración en segundos si la respuesta no la trae", "`300`"],
            ["`API_AUTH_FAULTS`", "Solo SOAP: códigos de Fault extra que indican sesión vencida, separados por coma", "vacía"],
          ] } },
          { p: "Login con usuario y contraseña en JSON:" },
          { codigo: 'API_AUTH_URL=https://api.empresa.com/auth/login\nAPI_AUTH_BODY={"usuario":"integracion","clave":"…"}' },
          { p: "OAuth2 *client credentials* (por ejemplo **Keycloak**) para un método con login propio:" },
          { codigo: "API_FACTURAS_AUTH_URL=https://keycloak.empresa.com/realms/<realm>/protocol/openid-connect/token\nAPI_FACTURAS_AUTH_HEADERS=Content-Type:application/x-www-form-urlencoded\nAPI_FACTURAS_AUTH_BODY=grant_type=client_credentials&client_id=<cliente>&client_secret=<secreto>" },
          { nota: "Los **envíos** son asíncronos: si el login o el envío fallan, quien llamó a tu API no se entera; el error queda en el log y se aplican los reintentos configurados.", tipo: "info" },
          { p: "El proyecto de prueba [generate-service-test](https://github.com/lorenzolince/generate-service-test) trae en `token-dinamico/` contratos (JSON, GraphQL, XSD y proto) y un servidor de prueba REST, GraphQL, SOAP y gRPC para practicar el token dinámico en tu máquina." },
        ],
      },
      {
        titulo: "SOAP: token, Faults y SOAPAction",
        bloques: [
          { p: "Con **Token dinámico**, el token viaja en el encabezado HTTP (`Authorization: Bearer …` o el encabezado que indiques en `…_AUTH_HEADER`). La API hace login de nuevo cuando el servicio responde:" },
          { lista: [
            "**HTTP 401**, o",
            "un **Fault de sesión**, devuelto con HTTP 500 o 200, en SOAP 1.1 o 1.2. Se reconocen `FailedAuthentication`, `InvalidSecurityToken` y `Unauthorized` (con o sin prefijo, por ejemplo `wsse:InvalidSecurityToken`).",
          ] },
          { p: "Si tu servicio usa otro código para la sesión vencida, agrégalo en `API_AUTH_FAULTS` (o `API_[MÉTODO]_AUTH_FAULTS` / `SEND_[MÉTODO]_AUTH_FAULTS` con login propio), separado por comas. Los demás Faults son errores del negocio y llegan a tu API sin repetir el login." },
          { codigo: "API_AUTH_FAULTS=TokenExpired,SessionTimeout" },
          { p: "**SOAPAction.** Si el servicio exige el encabezado `SOAPAction`, defínelo en `SOAP_[MÉTODO]_ACTION` (origen) o `SEND_[MÉTODO]_SOAP_ACTION` (envío). Vacía, no se envía. Las comillas se agregan solas." },
          { codigo: "SOAP_CONSULTARSTOCK_ACTION=urn:consultarStock" },
          { nota: "El token va en el encabezado HTTP, no dentro del sobre SOAP (WS-Security). Si tu servicio lo exige en el sobre, escríbenos.", tipo: "info" },
        ],
      },
      {
        titulo: "gRPC: token en los metadatos y TLS",
        bloques: [
          { lista: [
            "Con **Token dinámico**, el token viaja en los **metadatos** de la llamada (`authorization: Bearer …` o el nombre de `…_AUTH_HEADER`).",
            "La API hace login de nuevo solo cuando el servicio responde con el estado **`UNAUTHENTICATED`**. `PERMISSION_DENIED` significa falta de permisos y llega como error, sin repetir el login.",
            "El login se hace por HTTP (REST u OAuth2), con las mismas variables `…_AUTH_*`, y puede compartirse con los métodos REST, GraphQL y SOAP.",
          ] },
          { p: "**TLS.** Por defecto la conexión gRPC es en texto plano. Para usar TLS con los certificados de la JVM, ponla en `true` con `GRPC_[MÉTODO]_TLS` (origen) o `SEND_[MÉTODO]_GRPC_TLS` (envío). Con un token, úsala siempre fuera de tu red interna." },
          { codigo: "GRPC_CONSULTARSTOCK_TLS=true" },
          { nota: "En el **envío** gRPC, los campos de la respuesta que no existen en el `.proto` del destino se ignoran y la API escribe un aviso (WARN) en el log con sus nombres.", tipo: "info" },
        ],
      },
    ],
  },
  {
    slug: "modos-de-generacion",
    grupo: "conceptos",
    titulo: "Modos de generación",
    resumen: "Código fuente, binario, prueba local, esquemas o CI/CD.",
    secciones: [
      {
        bloques: [
          { p: "El modo de generación define **cómo recibes** el proyecto. Los endpoints son los mismos en todos los modos." },
          { tabla: { cab: ["Modo", "Qué hace", "Requisitos"], filas: [
            ["**Src**", "Descarga el proyecto Maven completo para extenderlo con tu lógica.", "Créditos comprados"],
            ["**Build**", "Descarga el JAR con Dockerfile, docker-compose, `.env` y scripts `RunJar` / `RunDocker`.", "—"],
            ["**Test**", "Envía el proyecto a tu cliente local, que lo compila y lo levanta para probarlo.", "Cliente local con webhook"],
            ["**Schema**", "Descarga solo los esquemas: JSON (REST), XSD (SOAP), PROTO (gRPC) o SDL (GraphQL).", "—"],
            ["**devops**", "Envía el proyecto a tu pipeline para desplegarlo.", "Integración CI/CD"],
            ["**devops_src**", "Envía el código fuente a tu pipeline.", "Integración CI/CD y créditos comprados"],
            ["**devops_test**", "Despliegue temporal para pruebas a través de tu pipeline.", "Integración CI/CD"],
          ] } },
        ],
      },
      {
        titulo: "Esquemas: contratos reutilizables",
        bloques: [
          { p: "Con **Solo esquemas** descargas un `.zip` con los esquemas de los endpoints seleccionados. Puedes adjuntarlos después como origen **API_SOURCE** para generar nuevos servicios sin volver a conectarte a la base." },
          { img: "/images/guia/modo-entrega.webp", alt: "Panel Cómo recibir tu API: Solo esquemas, Código fuente, Binario y las entregas a CI/CD" },
        ],
      },
      {
        titulo: "Código fuente: tuyo para extender",
        bloques: [
          { img: "/images/guia/descargar-codigo.webp", alt: "Descarga del código fuente del proyecto generado" },
          { img: "/images/src/EdirSourceCode.png", alt: "Código fuente abierto en el editor" },
          { img: "/images/src/CompileSorceCode.png", alt: "Compilación del código fuente" },
        ],
      },
      {
        titulo: "Binario: listo para ejecutar",
        bloques: [
          { img: "/images/guia/modo-binario.webp", alt: "Entrega Binario elegida al generar" },
          { img: "/images/build/EstructruaArtefactJar.png", alt: "Estructura del artefacto generado" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ OPERACIÓN
  {
    slug: "creditos-y-planes",
    grupo: "operacion",
    titulo: "Créditos y planes",
    resumen: "Cómo se calcula el consumo, qué define el plan, cómo comprar y la factura.",
    secciones: [
      {
        titulo: "Cómo se consumen los créditos",
        bloques: [
          { lista: [
            "Cada **endpoint** consume los créditos de su tecnología. Una API con varios endpoints suma los créditos de cada uno.",
            "Al pedir el **código fuente (Src)** se suman los créditos de Src **por cada endpoint**, además de los de su tecnología.",
            "El **código fuente** necesita créditos comprados: el período de prueba incluye las demás entregas, pero no el código fuente.",
            "Las **pruebas (Test)** tienen un costo fijo que incluye varias ejecuciones de prueba según tu plan; se descuentan a medida que las usas.",
            "Los **esquemas** y las ejecuciones de **CI/CD** también tienen su propio costo, indicado en la tabla.",
            "Los créditos **se mantienen en tu cuenta** hasta que los uses.",
          ] },
          { p: "La tabla completa de créditos por tecnología está en la página **Plans**:" },
          { img: "/images/guia/plans2.webp", alt: "Créditos requeridos por tecnología y endpoint" },
          { p: "Antes de generar, pasa el mouse sobre el botón **Generar API**: verás la tecnología, los endpoints y los créditos que consumirá esa generación." },
          { img: "/images/guia/tooltips-credits-consume.webp", alt: "Resumen de créditos antes de generar una prueba" },
        ],
      },
      {
        titulo: "Qué define el plan",
        bloques: [
          { p: "El plan define **cuánto tiempo funciona cada API** que generas, contado desde el día en que la generas: 3, 6, 9 o 12 meses, o permanente. Los planes más largos incluyen un descuento por crédito. Te avisamos antes de que termine la vigencia, para que la generes de nuevo o pases al plan permanente." },
          { nota: "Los precios vigentes se muestran siempre en la página **Plans** de la plataforma; los de las imágenes de esta guía son de referencia.", tipo: "info" },
        ],
      },
      {
        titulo: "Comprar créditos",
        bloques: [
          { pasos: [
            { titulo: "Cotiza", texto: "Menú superior → **Plans**. Elige el plan y la cantidad de créditos y pulsa **Cotizar** (la primera vez te pide tus datos de facturación): verás el detalle, el ITBMS (7 %, solo para compras desde Panamá) y hasta cuándo funcionarán tus APIs. Si cambias el plan o la cantidad, el total se recalcula solo.", img: "/images/guia/plans.webp" },
            { titulo: "Paga con PayPal", texto: "Con tu cuenta de PayPal o con **tarjeta de débito o crédito**, sin salir de la plataforma." },
            { titulo: "Créditos cargados", texto: "Al confirmarse el pago, los créditos se cargan en tu cuenta y recibes la confirmación." },
            { titulo: "Tu factura", texto: "Recibes la factura por correo y queda en menú lateral → **Administración** → **Mis facturas**, donde puedes descargarla en PDF.", img: "/images/guia/mis-facturas.webp" },
          ] },
          { p: "La factura incluye el detalle de la compra, el ITBMS y la **firma digital de Lince Technology**, con un código QR y un código de verificación:" },
          { img: "/images/guia/factura.webp", alt: "Factura firmada de la compra de créditos (datos del cliente de ejemplo)" },
          { p: "Para comprobar que una factura es auténtica, escanea su QR o entra a [generate-service.com/verificar](https://generate-service.com/verificar): puedes escribir el código o subir el PDF. Cualquier cambio en el documento se detecta." },
          { img: "/images/guia/verificar-factura.webp", alt: "Página pública para verificar una factura" },
          { nota: "¿Tu empresa necesita un paquete corporativo con orden de compra y factura? Escríbenos desde la página Plans y lo diseñamos a tu medida.", tipo: "info" },
        ],
      },
      {
        titulo: "Consultar tu saldo",
        bloques: [
          { p: "Menú lateral → **Administración** → **Créditos**: el total comprado, lo disponible, lo usado en pruebas, en esquemas y en CI/CD, y la vigencia de las APIs de tu plan." },
          { img: "/images/guia/creditos-saldo.webp", alt: "Saldo de créditos y consumo por tipo" },
        ],
      },
    ],
  },
  {
    slug: "eventos-y-reintentos",
    grupo: "operacion",
    titulo: "Eventos y reintentos",
    resumen: "El historial de tus generaciones y cómo recuperar una descarga.",
    secciones: [
      {
        titulo: "Eventos: tu historial",
        bloques: [
          { p: "Menú lateral → **Administración** → **Eventos**. Cada generación del mes queda registrada con el nombre del proyecto, el origen, el tipo de entrega (código fuente, binario, prueba local, solo esquemas o CI/CD), la tecnología, el servidor, la fecha y la cantidad de endpoints. Pulsa el número de **Endpoints** para ver el detalle de cada generación." },
          { p: "Arriba verás los totales del mes por tipo de entrega; pasa el cursor sobre cada uno para ver qué cuenta. Puedes buscar y cambiar de mes." },
          { img: "/images/guia/eventos.webp", alt: "Eventos del mes con totales por tipo" },
        ],
      },
      {
        titulo: "Operaciones generadas: volver a procesar",
        bloques: [
          { p: "Menú lateral → **Administración** → **Operaciones generadas** muestra cada transacción con su webhook, el evento, la fecha y cuántas veces se reintentó. Si una descarga o un envío a tu cliente se interrumpe, vuelve a procesarla **sin consumir créditos** adicionales: **Descargar** para código fuente y esquemas, **Reenviar al cliente** para binario y prueba local, y **Disparar CI/CD** para las integraciones." },
          { nota: "Cada operación admite hasta **5 entregas** (la primera descarga y 4 reintentos) durante los **5 días** siguientes a la generación.", tipo: "info" },
          { img: "/images/guia/operaciones-reintentar.webp", alt: "Operaciones generadas con el contador de reintentos y la acción de cada fila" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ REGLAS
  {
    slug: "reglas-nombres",
    grupo: "reglas",
    titulo: "Nombres: proyecto, clases, métodos y endpoints",
    resumen: "Cómo se transforman los nombres de tu base de datos en el código y las rutas de tu API.",
    secciones: [
      {
        titulo: "Nombre del proyecto y dominio",
        bloques: [
          { lista: [
            "Usan solo **letras, números, puntos y guiones bajos**, sin espacios.",
            "No empiezan ni terminan con punto o guion bajo, y no repiten dos seguidos.",
            "El **nombre del proyecto** se usa para la carpeta, el JAR, la imagen y el contenedor Docker, y la carpeta de plantillas.",
            "El **dominio** es el paquete base de las clases Java, por ejemplo `com.empresa.ventas`.",
          ] },
          { tabla: { cab: ["Servidor de aplicaciones", "Ruta base de la API"], filas: [
            ["EMBEDDED (Docker / Kubernetes)", "La raíz: `/`"],
            ["Tomcat, WildFly o WebLogic", "`/<nombre-del-proyecto>`"],
          ] } },
        ],
      },
      {
        titulo: "De la base de datos al código",
        bloques: [
          { p: "Cada procedimiento, función o query se convierte en una **clase** y un **método**. La regla:" },
          { lista: [
            "Se separa el nombre por guiones bajos; cada palabra empieza con mayúscula y sigue en minúsculas.",
            "La **clase** empieza con mayúscula (PascalCase) y el **método** con minúscula (camelCase).",
            "Si el nombre ya viene en camelCase o PascalCase, se respeta.",
            "Se ignoran los guiones bajos al inicio y al final.",
          ] },
          { tabla: { cab: ["En la base de datos", "Clase", "Método", "Endpoint REST"], filas: [
            ["`GS_SP_DELETE_PERSONA`", "`GsSpDeletePersona`", "`gsSpDeletePersona`", "`/api/gsSpDeletePersona`"],
            ["`gs_fn_count_personas`", "`GsFnCountPersonas`", "`gsFnCountPersonas`", "`/api/gsFnCountPersonas`"],
            ["`getPersonaById`", "`GetPersonaById`", "`getPersonaById`", "`/api/getPersonaById`"],
          ] } },
          { p: "Los parámetros y columnas siguen la misma regla en camelCase: `P_ID_PERSONA` → `pIdPersona`." },
          { nota: "**Recomendación:** nombra procedimientos, funciones, parámetros y columnas en **snake_case** (`GS_SP_DELETE_PERSONA`, `P_ID_PERSONA`). Así los nombres de clases, métodos, endpoints y variables salen limpios y predecibles.", tipo: "ok" },
        ],
      },
      {
        titulo: "Forma de los endpoints REST",
        bloques: [
          { lista: [
            "Todos los endpoints REST usan el método **POST**.",
            "Reciben un cuerpo **Request** solo si el procedimiento tiene parámetros de entrada.",
            "Devuelven un cuerpo **Response** solo si el procedimiento tiene salida (parámetros de salida, cursores o valor de retorno).",
          ] },
          { p: "Las fechas siguen un formato estándar en todas las APIs generadas:" },
          { tabla: { cab: ["Tipo en la base", "Formato"], filas: [
            ["Fecha (`DATE`)", "`yyyy-MM-dd`"],
            ["Fecha y hora (`TIMESTAMP`)", "`yyyy-MM-dd HH:mm:ss`"],
          ] } },
        ],
      },
      {
        titulo: "Cambiar la ruta de un endpoint",
        bloques: [
          { p: "La ruta de cada endpoint REST se puede cambiar sin tocar el código, con una variable de entorno armada con el nombre del método **en mayúsculas**:" },
          { codigo: "API_REST_ENDPOINT_GSSPDELETEPERSONA=/personas/eliminar" },
          { p: "Las demás variables por método siguen el mismo patrón: ver [Variables de entorno](/generate-service/guia/reglas-variables/)." },
        ],
      },
    ],
  },
  {
    slug: "reglas-tipos",
    grupo: "reglas",
    titulo: "Tipos de datos y valores nulos",
    resumen: "Los mismos tipos en la base, el código y todos los contratos: decimales exactos, enteros y fechas.",
    secciones: [
      {
        bloques: [
          { p: "Generate Service usa **un solo criterio de tipos** para la base de datos, el código Java y los contratos que exporta (JSON, XSD, `.proto` y GraphQL). Así, un micro que consume el contrato de otro arma exactamente los mismos tipos, sin perder precisión en el camino." },
          { tabla: { cab: ["En la base de datos", "Java", "JSON", "XSD (SOAP)", "Protobuf (gRPC)", "GraphQL"], filas: [
            ["`NUMBER`, `NUMERIC`, `DECIMAL`, `MONEY`, `FLOAT`, `REAL`, `DOUBLE`, `BINARY_FLOAT`, `BINARY_DOUBLE`", "`BigDecimal`", "`123.45`", "`xs:decimal`", "`string` + `// decimal`", "`BigDecimal`"],
            ["`INTEGER`, `INT`, `SMALLINT`, `TINYINT`, `SERIAL`", "`int`", "`123`", "`xs:int`", "`int32`", "`Int`"],
            ["`BIGINT`, `INT8`", "`long`", "`1234567890123`", "`xs:long`", "`int64`", "`Long`"],
            ["`BOOLEAN`", "`boolean`", "`true`", "`xs:boolean`", "`bool`", "`Boolean`"],
            ["`VARCHAR2`, `VARCHAR`, `CHAR`, `CLOB`, `TEXT`, `JSON`", "`String`", "`\"texto\"`", "`xs:string`", "`string`", "`String`"],
            ["`DATE`", "`Date`", "`\"yyyy-MM-dd\"`", "`xs:date`", "`google.type.Date`", "`Date`"],
            ["`TIMESTAMP`, `DATETIME`", "`Timestamp`", "`\"yyyy-MM-dd HH:mm:ss\"`", "`xs:dateTime`", "`google.protobuf.Timestamp`", "`Timestamp`"],
            ["`BLOB`, `BYTEA`, `RAW`", "`byte[]`", "Texto en Base64", "`xs:base64Binary`", "`bytes`", "`ByteArray`"],
          ] } },
        ],
      },
      {
        titulo: "Decimales: siempre BigDecimal",
        bloques: [
          { p: "Todo número con decimales se maneja como **`BigDecimal`**: guarda el valor exacto, con todos sus dígitos. Un monto como `0.1` o un número de 30 dígitos llega intacto de la base al cliente y de un micro a otro." },
          { lista: [
            "**JSON:** el contrato muestra un **valor de ejemplo** de cada campo (`123.45` para un decimal, `1234567890123` para un entero largo). Al leer un contrato JSON, todo número con decimales se interpreta como `BigDecimal`.",
            "**SOAP:** el XSD declara los decimales como `xs:decimal`, el tipo estándar para valores exactos.",
            "**gRPC:** Protobuf no tiene un tipo decimal exacto, así que el decimal viaja como **texto** con la marca `// decimal` al final de la línea: `string monto = 4; // decimal`. Con esa marca, quien consume el `.proto` arma el campo como `BigDecimal`. Si escribes el `.proto` a mano, agrega la marca a tus decimales.",
            "**GraphQL:** el esquema declara `scalar BigDecimal`.",
          ] },
          { nota: "En **PostgreSQL**, los parámetros `float8`, `float4` y `smallint` se envían con su tipo exacto: la función se encuentra y responde aunque en Java el valor sea `BigDecimal` o `int`.", tipo: "info" },
        ],
      },
      {
        titulo: "Valores nulos",
        bloques: [
          { p: "Los enteros y booleanos usan tipos **primitivos** de Java (`int`, `long`, `boolean`) por rendimiento. Un primitivo siempre tiene valor: si el campo no viene o la base devuelve `NULL`, llega como `0` o `false`." },
          { p: "Cuando necesites distinguir un **nulo** de un cero:" },
          { lista: [
            "Usa un tipo de texto en el procedimiento (`VARCHAR2`, `VARCHAR`) para ese dato: un `String` puede ir vacío o nulo.",
            "Usa **decimales** (`NUMBER`, `NUMERIC`): `BigDecimal` acepta nulos.",
            "Usa **tipos objeto** (Oracle `OBJECT`, tipos compuestos): el objeto completo puede ir nulo.",
          ] },
          { nota: "En **GraphQL**, los campos primitivos son **obligatorios** en la entrada (`Int!`, `Boolean!`): envía `0` o `false` cuando no apliquen, por ejemplo `idPersona: 0` al insertar.", tipo: "aviso" },
        ],
      },
    ],
  },
  {
    slug: "reglas-variables",
    grupo: "reglas",
    titulo: "Variables de entorno: fijas y dinámicas",
    resumen: "Cómo se llaman las variables de tu API y cómo se arman las que dependen de cada método.",
    secciones: [
      {
        bloques: [
          { p: "En las APIs generadas **todo está parametrizado**: rutas, colas, servidores, formatos y opciones se cambian con **variables de entorno**, sin recompilar, para ajustarlas a tu gusto. Hay dos tipos:" },
          { tabla: { cab: ["Tipo", "Cómo se llaman", "Ejemplos"], filas: [
            ["**Fijas**", "Un nombre único para toda la API", "`AES_SECRET`, `PDF_SIGN_CERT`, `SPRINGDOC_UI_ENABLED`, `PORT`"],
            ["**Dinámicas**", "Incluyen el nombre del método **en mayúsculas**", "`RABBIT_QUEUE_GSSPDELETEPERSONA`, `CRON_GSFNCOUNTPERSONAS_EXPRESSION`"],
          ] } },
          { p: "Para armar una variable dinámica, toma el nombre del método (por ejemplo `gsSpDeletePersona`), pásalo a mayúsculas (`GSSPDELETEPERSONA`) y reemplázalo en el patrón `[NAME_METHOD_TO_UPPERCASE]`." },
          { nota: "**Para qué te sirven estas reglas:** con ellas puedes predefinir cualquier variable en **Environment** (menú lateral → Configuraciones) **antes de generar**, con el valor que quieras. Ese valor reemplaza al que trae el proyecto por defecto y llega a todo lo que generas, incluido tu pipeline de CI/CD. Ver [Variables de entorno](/generate-service/guia/variables-de-entorno/).", tipo: "ok" },
        ],
      },
      {
        titulo: "Variables dinámicas más usadas",
        bloques: [
          { tabla: { cab: ["Para", "Patrón"], filas: [
            ["Ruta de un endpoint REST", "`API_REST_ENDPOINT_[MÉTODO]`"],
            ["Destino WebSocket", "`API_WEBSOCKET_DESTINATION_[MÉTODO]`"],
            ["Colas y topics que escucha", "`RABBIT_QUEUE_[MÉTODO]`, `KAFKA_TOPIC_[MÉTODO]`, `JMS_QUEUE_[MÉTODO]`"],
            ["Rutas de archivos que escucha", "`FILE_REMOTE_PATH_METHOD_[MÉTODO]`, `SFTP_REMOTE_PATH_METHOD_[MÉTODO]`, `SMB_REMOTE_PATH_METHOD_[MÉTODO]`"],
            ["Programación de tareas", "`CRON_[MÉTODO]_EXPRESSION`, `JOB_[MÉTODO]_LOCK_AT_MOST_FOR`"],
            ["Servicio externo que consume", "`API_[MÉTODO]_URL`, `GRAPHQL_[MÉTODO]_URL`, `SOAP_[MÉTODO]_URL`, `GRPC_[MÉTODO]_TARGET` y su `_AUTH`"],
            ["Login automático (token dinámico)", "Compartido: `API_AUTH_*` (una sola vez). Propio: `API_[MÉTODO]_AUTH_*` en el origen y `SEND_[MÉTODO]_AUTH_*` en el envío. Ver [token dinámico](/generate-service/guia/otra-api-como-origen/)."],
            ["SOAPAction y TLS de gRPC", "`SOAP_[MÉTODO]_ACTION` / `SEND_[MÉTODO]_SOAP_ACTION`; `GRPC_[MÉTODO]_TLS` / `SEND_[MÉTODO]_GRPC_TLS` (`false` por defecto). Ver [SOAP y gRPC](/generate-service/guia/otra-api-como-origen/)."],
            ["A dónde envía el resultado", "`[MÉTODO]_SEND_REST`, `[MÉTODO]_SEND_QUEUE`, `[MÉTODO]_SEND_SOAP`, `[MÉTODO]_SEND_GRAPHQL`"],
            ["Envío de archivos", "`SFTP_[MÉTODO]_SENDER_HOST`, `SMB_[MÉTODO]_SENDER_HOST` (y puerto, usuario, contraseña)"],
            ["Nombres de los campos al enviar", "`[MÉTODO]_SEND_NAMING` (`camel`, `pascal` o `snake`)"],
            ["Reintentos al escuchar colas", "`RABBIT_[MÉTODO]_RETRY`, `JMS_WEBLOGIC_[MÉTODO]_RETRY`, `JMS_WILDFLY_[MÉTODO]_RETRY` (y fijas `ACMQ_RETRY`, `KAFKA_RETRY`). Ver [Errores, reintentos y trazas](/generate-service/guia/reglas-errores/)."],
            ["Caché de la respuesta", "`CACHE_[MÉTODO]_ENABLED`"],
            ["Cabeceras HTTP", "`HEADER_[PARÁMETRO]`"],
          ] } },
        ],
      },
      {
        titulo: "Archivos: rutas, formatos y fechas",
        bloques: [
          { tabla: { cab: ["Qué", "Variable", "Por defecto"], filas: [
            ["Carpeta remota que escucha un listener SFTP", "`SFTP_REMOTE_PATH_METHOD_[MÉTODO]`", "El nombre del método (sale de tu esquema de base de datos o de la API)"],
            ["Separador de los archivos CSV", "`FILE_CSV_DELIMITER`", "Coma (`,`)"],
            ["Nodo raíz de los archivos XML", "`FILE_ROOT_NODE_[MÉTODO]`", "El nombre del DTO de entrada, por ejemplo `GsSpDeletePersonaRequest`"],
            ["Fecha agregada al nombre de los archivos enviados", "`LOCAL_DATE_FORMAT`", "`yyyy-MM-dd-HH.mm.ss`"],
            ["Zona horaria de esa fecha", "`LOCAL_TIME_ZONE`", "`America/Panama`"],
            ["Mover el archivo procesado a `.success` o `.error`", "`FILE_MOVE` (SFTP: `SFTP_FILE_MOVE`)", "`true`"],
            ["Fecha al inicio del nombre del archivo movido (`<fecha>-<archivo>`)", "`FILE_FORMAT_MOVE` (SFTP: `SFTP_FILE_FORMAT_MOVE`)", "`yyyyMMdd-HHmmss`"],
            ["Puerto del servidor SMB que escucha", "`SMB_PORT`", "`445`"],
            ["Puerto del servidor SMB de destino", "`SMB_[MÉTODO]_SENDER_PORT`", "`445`"],
            ["Recurso y carpeta base SMB", "`FILE_DIRECTORY_BASE`", "`sharename/input/`"],
          ] } },
          { lista: [
            "En SMB, el **primer segmento** de `FILE_DIRECTORY_BASE` es el **recurso compartido** del servidor; lo demás es la carpeta dentro de él. Ejemplo: `facturas/entrada/` = recurso `facturas`, carpeta `entrada`.",
            "File y SMB usan la misma regla para nombrar los archivos movidos; con `FILE_MOVE=false` el archivo se elimina después de procesarlo.",
            "Cada archivo procesado deja una línea en el log con el método y el nombre (`File processed method=… file=…`); un archivo con error deja **una sola** línea con el motivo.",
          ] },
        ],
      },
    ],
  },
  {
    slug: "reglas-activar",
    grupo: "reglas",
    titulo: "Qué viene desactivado y cómo activarlo",
    resumen: "Health activo para tus sondas; Swagger, consolas de prueba, métricas, caché y herramientas de Quartz apagados por seguridad, a un clic de activarse.",
    secciones: [
      {
        bloques: [
          { p: "Por seguridad, la API generada sale a producción **con lo mínimo expuesto**. Las herramientas de documentación, prueba y monitoreo vienen apagadas, y las activas con una variable cuando las necesitas:" },
          { tabla: { cab: ["Herramienta", "Variable", "Por defecto"], filas: [
            ["Swagger UI", "`SPRINGDOC_UI_ENABLED`", "`false`"],
            ["Documentación OpenAPI", "`SPRINGDOC_ENABLED`", "`false`"],
            ["Consola de GraphQL", "`GRAPHQL_SPQR_GUI_ENABLED`", "`false`"],
            ["Interfaz de prueba de WebSocket", "`TEST_WEBSOCKET_UI_ENABLED`", "`false`"],
            ["Endpoints de Actuator (info, métricas)", "`ACTUATOR_ENDPOINTS_ENABLED_BY_DEFAULT`", "`false`"],
            ["Métricas Prometheus", "`PROMETHEUS_ENDPOINTS_ENABLE`", "`false`"],
            ["Herramientas de Quartz", "`QUARTZ_TOOLS_ENABLED`", "`false`"],
            ["Caché por método", "`CACHE_[MÉTODO]_ENABLED`", "`false`"],
          ] } },
          { nota: "En el modo **Test**, el cliente local activa Swagger, la consola de GraphQL y la interfaz de WebSocket automáticamente para que pruebes tu API.", tipo: "info" },
          { p: "Para un ambiente de desarrollo, actívalas desde **Environment** en la plataforma; para producción, actívalas solo si las necesitas y protégelas con tu proxy o API Gateway." },
        ],
      },
      {
        titulo: "Salud de la API (health): activa desde el inicio",
        bloques: [
          { p: "Todas las APIs generadas responden su estado de salud, listo para las sondas de Docker, Kubernetes o tu balanceador. Es lo único de Actuator que viene encendido:" },
          { tabla: { cab: ["Ruta", "Para qué sirve"], filas: [
            ["`/actuator/health`", "Estado general: `UP` o `DOWN`"],
            ["`/actuator/health/liveness`", "Sonda de vida: el proceso está corriendo"],
            ["`/actuator/health/readiness`", "Sonda de disponibilidad: la API está lista para recibir tráfico"],
          ] } },
          { tabla: { cab: ["Qué", "Variable", "Por defecto"], filas: [
            ["Activar o apagar el health", "`ACTUATOR_HEALTH_ENABLED`", "`true`"],
            ["Detalle de la respuesta (`never`, `when-authorized`, `always`)", "`ACTUATOR_HEALTH_DETAILS`", "`never`: solo el estado"],
          ] } },
          { p: "En las APIs **gRPC**, el puerto principal (8080) es de gRPC y el health HTTP responde en **`HEALTH_PORT`** (por defecto `8081`). Además, la API expone el servicio estándar **`grpc.health.v1`** en el mismo puerto gRPC, que usan las sondas gRPC de Kubernetes; se controla con `GRPC_HEALTH_ENABLED` (`true`)." },
          { codigo: "livenessProbe:\n  httpGet:\n    path: /actuator/health/liveness\n    port: 8080\nreadinessProbe:\n  httpGet:\n    path: /actuator/health/readiness\n    port: 8080" },
        ],
      },
      {
        titulo: "Servidor web siempre disponible",
        bloques: [
          { p: "Todas las APIs levantan su servidor web, incluidas las que solo escuchan colas, archivos o tareas programadas: así tienen health y, si las activas, las herramientas de Quartz. Si prefieres una API sin servidor web, defínelo con una variable:" },
          { tabla: { cab: ["Variable", "Valores", "Por defecto"], filas: [
            ["`WEB_APPLICATION_TYPE`", "`servlet` (con servidor web) o `none` (sin servidor web)", "`servlet`"],
          ] } },
          { nota: "Con `none`, la API sigue procesando colas, archivos y tareas; sin servidor web tampoco hay health por HTTP, así que las sondas deben ser de otro tipo (por ejemplo, revisar el proceso).", tipo: "info" },
        ],
      },
      {
        titulo: "Herramientas de Quartz: protegidas con llave",
        bloques: [
          { p: "Las APIs con **Quartz** traen un endpoint para consultar y administrar sus tareas sin reiniciar: `/api/tools/quartz/jobs`. Viene apagado; al activarlo, cada llamada exige una llave:" },
          { tabla: { cab: ["Variable", "Para qué"], filas: [
            ["`QUARTZ_TOOLS_ENABLED=true`", "Activa el endpoint"],
            ["`QUARTZ_TOOLS_KEY`", "La llave que se envía en el encabezado **`X-Tools-Key`**. Usa un valor largo y guárdalo como secreto"],
          ] } },
          { lista: [
            "`GET /api/tools/quartz/jobs`: lista las tareas con su estado y su próxima ejecución.",
            "Operaciones: `STATUS`, `PAUSE`, `RESUME`, `TRIGGER` (ejecutar ya), `RESCHEDULE` (nuevo cron y zona horaria) y `SUSPEND`.",
            "Un `TRIGGER` sobre una tarea en pausa queda en espera y corre al hacer `RESUME`; la respuesta lo indica.",
            "Respuestas de error con el formato estándar: llave ausente o incorrecta → **401**; tarea inexistente → **404**; cron, zona horaria u operación inválidos → **400**.",
          ] },
          { nota: "Si activas el endpoint y dejas `QUARTZ_TOOLS_KEY` vacía, la API rechaza todas las llamadas con 401 y lo avisa en el log al arrancar.", tipo: "aviso" },
        ],
      },
    ],
  },
  {
    slug: "reglas-configuracion",
    grupo: "reglas",
    titulo: "Configuración por variable o por base de datos",
    resumen: "Valores generales en variables de entorno; valores por registro desde tu base, con datos sensibles cifrados.",
    secciones: [
      {
        bloques: [
          { p: "Los envíos de archivos (SFTP, SMB, correo) y los PDF se pueden configurar de dos formas:" },
          { tabla: { cab: ["", "Variables de entorno", "Base de datos"], filas: [
            ["Alcance", "Un valor general para toda la API", "Un valor por registro: cada envío puede ir a un destino distinto"],
            ["Dónde se define", "`.env`, Kubernetes o **Environment** en la plataforma", "El procedimiento devuelve un JSON o tipo con la configuración del envío"],
            ["Datos sensibles", "Como secretos de tu infraestructura", "**Cifrados con AES**; la API los descifra con `AES_SECRET`"],
          ] } },
          { p: "Si un registro trae su propia configuración, esa tiene prioridad; si no, la API usa la de las variables de entorno." },
          { nota: "Los nombres de los campos que lee la API son **fijos**, por ejemplo `senderSftp`, `senderSmb`, `fileName` o `signPv`. El formato detallado de cada uno se documentará en esta sección.", tipo: "aviso" },
          { p: "Para cifrar y comprobar los valores, usa la herramienta del cliente local: ver [PDF, firma digital y cifrado](/generate-service/guia/pdf-firma-cifrado/)." },
        ],
      },
      {
        titulo: "Plantillas de PDF",
        bloques: [
          { lista: [
            "Generate Service entrega **una plantilla FreeMarker por método**, en `templates/<nombreDelMétodo>.ftl`, armada con el contrato de salida.",
            "Es una **plantilla base**: modifícala con tu diseño, tus estilos y tu logo.",
            "La carpeta de plantillas se define con `PDF_TEMPLATE_PATH`.",
          ] },
        ],
      },
      {
        titulo: "Firma del PDF: se activa desde la plantilla",
        bloques: [
          { p: "La firma es **opcional** y se activa en la propia plantilla, con etiquetas `<meta sign>`. La plantilla base ya las trae **comentadas**: para firmar, quita el comentario y escribe tu texto. Cada etiqueta es una línea del recuadro visible de la firma:" },
          { codigo: "<!-- habilita la propiedad meta sign para firmas digitales -->\n<meta sign=\"Firmado digitalmente por: Nombre de la Firma\">\n<meta sign=\"Cédula: Firmante\">\n<meta sign=\"Fecha: ${fecha}\">" },
          { lista: [
            "**Sin etiquetas `sign`**, el PDF se genera sin firma.",
            "**Con al menos una**, la API firma el documento con el certificado configurado (`PDF_SIGN_*` o los datos de la base) y, si definiste un TSA, le agrega sello de tiempo.",
            "La posición del recuadro se define con `PDF_SIGN_AREA` (x, y, ancho, alto). Por defecto: `50,80,300,80`.",
          ] },
          { p: "Con etiquetas `<meta name=\"…\" content=\"…\">` agregas **propiedades al documento** (autor, creador o datos propios como canal o identificación), que quedan guardadas en los metadatos del PDF. La plantilla base también trae ejemplos comentados." },
        ],
      },
    ],
  },
  {
    slug: "reglas-modulos",
    grupo: "reglas",
    titulo: "Bases de datos y tareas programadas",
    resumen: "Un motor de base de datos por proyecto y dos formas de programar tareas: instancia única o varias réplicas.",
    secciones: [
      {
        titulo: "Un motor de base de datos por proyecto",
        bloques: [
          { lista: [
            "En los módulos REST, GraphQL, WebSocket, gRPC, SOAP, mensajería, archivos y schedulers, cada proyecto trabaja con **un solo motor** de base de datos.",
            "**Multi Tech** permite combinar **varios motores** en el mismo proyecto.",
          ] },
        ],
      },
      {
        titulo: "WebLogic con tipos objeto de Oracle",
        bloques: [
          { p: "Si tus procedimientos de Oracle usan **tipos objeto o colecciones** (`OBJECT`, `TABLE OF`, `VARRAY`) y la API corre en **WebLogic**, el datasource de WebLogic debe entregar las conexiones sin envolver los tipos de datos:" },
          { lista: [
            "Consola de WebLogic: **Datasource → Connection Pool → Advanced** → desmarca **Wrap Data Types**.",
            "Con WLST: `JDBCConnectionPoolParams.setWrapTypes(false)`.",
            "Reinicia el datasource para aplicar el cambio.",
          ] },
          { p: "Con la opción por defecto, Oracle responde `ORA-17004 Invalid column type` al enviar un tipo objeto. Tomcat, WildFly y la API embebida no requieren este ajuste." },
        ],
      },
      {
        titulo: "Tareas programadas: dos opciones",
        bloques: [
          { p: "Cada tarea tiene su propio disparador con una **expresión cron**, que cambias con `CRON_[MÉTODO]_EXPRESSION` (por defecto, cada minuto: `0 0/1 * ? * *`). Si el método necesita datos de entrada, se los das en Base64 con `JSON_[MÉTODO]_REQUEST`." },
          { tabla: { cab: ["", "Jobs Scheduled (Spring)", "Quartz Scheduler"], filas: [
            ["Ideal para", "**Una sola instancia**, o varias con bloqueo", "**Varias instancias** en clúster"],
            ["Qué necesita", "Nada extra con una instancia. Con varias réplicas, activa el **escalamiento** del job: usa **Redis** para que la tarea corra en una sola réplica a la vez", "Una **base de datos fija** donde Quartz guarda el estado de sus tareas (`CRON_DB_URL`, `CRON_DB_USER_NAME`, `CRON_DB_PASSWORD`…)"],
            ["Variables propias", "`JOB_[MÉTODO]_LOCK_AT_LEAST_FOR` (50 s) y `JOB_[MÉTODO]_LOCK_AT_MOST_FOR` (5 min); `SPRING_DATA_REDIS_*`", "`CRON_DB_*`"],
          ] } },
          { nota: "En el cliente local, la base de Quartz se configura en **Conexiones de datos → Parámetros de conexión para Quartz**.", tipo: "info" },
          { p: "Las tablas de Quartz (`QRTZ_*`) las crea la propia API según `INITIALIZE_SCHEMA`:" },
          { tabla: { cab: ["Valor", "Qué hace", "Cuándo usarlo"], filas: [
            ["`always` (por defecto)", "Borra y vuelve a crear las tablas en **cada arranque**", "Una sola instancia, o para empezar limpio"],
            ["`never`", "Usa las tablas que ya existen", "**Varias réplicas** o cuando debes conservar las tareas reprogramadas entre reinicios"],
          ] } },
          { nota: "Con varias réplicas, crea las tablas una vez (con `always` en un solo arranque o con el script de Quartz) y deja `never` en todas: así una réplica que reinicia no borra el estado de las demás.", tipo: "aviso" },
        ],
      },
    ],
  },
  {
    slug: "reglas-integracion",
    grupo: "reglas",
    titulo: "Integrar microservicios entre sí",
    resumen: "Encadena microservicios con protocolos distintos: la transformación es transparente para ti.",
    secciones: [
      {
        bloques: [
          { p: "Un microservicio generado puede **consumir a otro** y **enviar su resultado** a un tercero, aunque cada uno hable un protocolo distinto. Generate Service se encarga de la transformación entre protocolos: tú solo eliges el origen y el destino." },
          { p: "Por ejemplo, un flujo de facturación:" },
          { flujo: ["API REST recibe el pedido", "Consulta a una API gRPC", "Envía el resultado a RabbitMQ", "Otro micro lo toma", "Genera el PDF y lo envía por correo o SFTP"] },
          { nota: "Esta integración funciona entre microservicios independientes. Para orquestar varios pasos **dentro de un mismo proyecto**, usa el módulo Multi Tech: [Multi Tech y orquestación](/generate-service/guia/reglas-multitech/).", tipo: "info" },
        ],
      },
      {
        titulo: "La regla de los contratos",
        bloques: [
          { p: "Cuando todas las APIs se generan con Generate Service, **la comunicación y la transformación están garantizadas**, porque todas comparten las mismas reglas de contrato." },
          { p: "Generate Service también puede consumir **APIs que no generó**, siempre que su contrato siga el estándar que espera:" },
          { tabla: { cab: ["Tecnología", "Contrato que espera"], filas: [
            ["REST", "JSON Schema del request y del response"],
            ["SOAP", "XSD con un **par de elementos por operación**: primero el request y luego el response (`<operación>Request` / `<operación>Response`, estilo document/literal)"],
            ["GraphQL", "Esquema SDL estándar"],
            ["gRPC", "Archivo Protobuf (`.proto`) estándar"],
          ] } },
          { p: "Para conocer el formato exacto, genera un esquema con el modo **Schema** desde cualquier endpoint y úsalo como referencia." },
        ],
      },
      {
        titulo: "Nombres de los campos al enviar y al recibir",
        bloques: [
          { p: "Cada sistema nombra sus campos a su manera: `amount_total`, `amountTotal` o `AmountTotal`. Para integrarlos sin programar:" },
          { lista: [
            "**Al recibir**, la API lee los tres estilos como el mismo campo: `amount_total` = `amountTotal` = `AmountTotal`.",
            "**Al enviar** por REST, RabbitMQ, ActiveMQ, Kafka, JMS o WebSocket, la variable `[MÉTODO]_SEND_NAMING` elige el estilo: `camel`, `pascal` o `snake`. Vacía, se usan los nombres del contrato. Puedes fijarla en **Environment** antes de generar.",
            "**SOAP y gRPC** usan los nombres de su contrato (XSD o `.proto`).",
            "Con origen **base de datos**, los nombres salen del procedimiento en camelCase (`AMOUNT_TOTAL` → `amountTotal`).",
          ] },
          { p: "Si necesitas un nombre puntual distinto y tienes el código fuente, agrega `@JsonProperty(\"nombre_externo\")` al campo del DTO. Ese ajuste se pierde si vuelves a generar." },
        ],
      },
    ],
  },
  {
    slug: "reglas-errores",
    grupo: "reglas",
    titulo: "Errores, reintentos y trazas",
    resumen: "Un formato de error estándar en todas las tecnologías, reintentos con tope en las colas y un identificador que sigue cada petición.",
    secciones: [
      {
        titulo: "Un formato de error para todas las APIs",
        bloques: [
          { p: "Las APIs generadas responden los errores con el estándar **RFC 9457** (`application/problem+json`), con los mismos campos en todas las tecnologías:" },
          { codigo: "{\n  \"type\": \"about:blank\",\n  \"title\": \"The database rejected the data\",\n  \"status\": 422,\n  \"detail\": \"El cliente ya existe\",\n  \"instance\": \"/api/gsSpInsertPersona\",\n  \"code\": \"DATA_ERROR\",\n  \"method\": \"gsSpInsertPersona\",\n  \"traceId\": \"5c0ed16b998c47bc81fc3e65007a45b7\",\n  \"timestamp\": \"2026-12-18T02:53:26-05:00\"\n}" },
          { tabla: { cab: ["Código", "HTTP", "Cuándo ocurre", "¿Se reintenta?"], filas: [
            ["`VALIDATION_ERROR`", "400", "La petición no cumple el contrato: JSON mal formado, tipo inválido, campo obligatorio ausente", "No"],
            ["`UNAUTHORIZED`", "401", "Falta la credencial o es incorrecta (por ejemplo, la llave de las herramientas de Quartz)", "No"],
            ["`LICENSE_INVALID`", "403", "La licencia de la API no es válida o venció", "No"],
            ["`NOT_FOUND`", "404", "El recurso pedido no existe", "No"],
            ["`DATA_ERROR`", "422", "La base rechazó los datos: dato obligatorio, duplicado, llave foránea, longitud, o un error lanzado por tu procedimiento", "No"],
            ["`RULE_REJECTED`", "422", "Una regla JSONata del método rechazó los datos con `$error` (ver [Lógica por método con JSONata](/generate-service/guia/reglas-multitech/))", "No"],
            ["`INTERNAL_ERROR`", "500", "Error inesperado", "Sí"],
            ["`UPSTREAM_ERROR`", "502", "La API de origen respondió con error", "Sí"],
            ["`DATABASE_ERROR`", "503", "La base no está disponible, o la tabla o el procedimiento no existen", "Sí"],
            ["`UPSTREAM_TIMEOUT`", "504", "La API de origen no respondió a tiempo", "Sí"],
          ] } },
          { p: "En `detail` llega el **mensaje de tu procedimiento** cuando lo lanzas tú (por ejemplo, `RAISE_APPLICATION_ERROR` en Oracle, `RAISE EXCEPTION` en PostgreSQL o `SIGNAL` en MySQL). Los errores técnicos responden un texto general, sin datos internos." },
          { tabla: { cab: ["Tecnología", "Dónde llega el error"], filas: [
            ["REST", "Cuerpo `application/problem+json` con el estado HTTP del código"],
            ["GraphQL", "`errors[].extensions` con los mismos campos (HTTP 200, como define GraphQL)"],
            ["SOAP", "Fault `Client` (errores 4xx) o `Server` (5xx), con los campos en `detail` (espacio de nombres `http://generate-service.com/error`)"],
            ["gRPC", "Status estándar (`INVALID_ARGUMENT`, `FAILED_PRECONDITION`, `NOT_FOUND`, `UNAUTHENTICATED`, `UNAVAILABLE`, `DEADLINE_EXCEEDED`…) y metadatos `x-error-code`, `x-error-status`, `x-error-method`, `x-trace-id`"],
            ["WebSocket", "Solo a quien envió el mensaje, en `/user/queue/errors`"],
          ] } },
        ],
      },
      {
        titulo: "traceId: sigue cada petición de punta a punta",
        bloques: [
          { p: "Cada petición lleva un identificador, el **traceId**, que aparece en **cada línea del log** y en la respuesta de error. Si el cliente envía el encabezado **`X-Trace-Id`**, la API usa ese valor; si no, crea uno y lo devuelve en la respuesta." },
          { lista: [
            "Cuando un micro llama a otro (REST, GraphQL, SOAP, gRPC) o envía a una cola (RabbitMQ, Kafka, JMS, WebSocket), el traceId **viaja con la llamada**: buscas un solo valor y ves el recorrido completo en los logs de todos los micros.",
            "En las colas, todos los reintentos de un mensaje conservan el mismo traceId.",
            "Si el origen es otro micro de Generate Service y **rechaza los datos** (`VALIDATION_ERROR` o `DATA_ERROR`), el que llama responde **422 `DATA_ERROR`** con el motivo del origen y su traceId en `detail`, y ese error no se reintenta. Los demás errores del origen responden 502 o 504.",
          ] },
        ],
      },
      {
        titulo: "Colas: reintentos con tope y espera",
        bloques: [
          { p: "Al escuchar una cola o un topic, cada mensaje sigue esta regla:" },
          { lista: [
            "**Mensaje fuera de contrato** (JSON mal formado, tipo inválido): se registra una línea de error con el motivo y el mensaje se confirma. Repetirlo daría el mismo resultado.",
            "**Error de datos** (`DATA_ERROR`): igual, se registra y se confirma.",
            "**Error técnico** (base caída, origen sin respuesta): se reintenta con **tope y espera**. Por defecto, **3 reintentos** cada **60 segundos**.",
          ] },
          { tabla: { cab: ["Tecnología", "Reintentos", "Espera (ms)", "Al llegar al tope"], filas: [
            ["RabbitMQ", "`RABBIT_[MÉTODO]_RETRY`", "`RABBIT_[MÉTODO]_RETRY_DELAY`", "Se registra y se descarta"],
            ["ActiveMQ", "`ACMQ_RETRY`", "`ACMQ_RETRY_DELAY`", "Pasa a la cola `ActiveMQ.DLQ`"],
            ["Kafka", "`KAFKA_RETRY`", "`KAFKA_RETRY_DELAY`", "Se registra y se descarta"],
            ["JMS WebLogic", "`JMS_WEBLOGIC_[MÉTODO]_RETRY`", "La define el servidor (Redelivery Delay)", "Se registra y se confirma"],
            ["JMS WildFly", "`JMS_WILDFLY_[MÉTODO]_RETRY`", "La define el servidor (`redelivery-delay`)", "Se registra y se confirma"],
          ] } },
          { nota: "**RabbitMQ:** para esperar entre intentos, la API crea junto a tu cola un exchange `<cola>.dl` y una cola de espera `<cola>.dl.<espera>`. Si actualizas una API que ya escuchaba esa cola, **borra la cola (vacía) antes de desplegar** la nueva versión: RabbitMQ no permite cambiar los argumentos de una cola existente y la API no consumiría (`PRECONDITION_FAILED`).", tipo: "aviso" },
          { p: "En **Kafka**, mientras un mensaje espera su reintento, la partición espera con él: los mensajes siguientes de esa partición se procesan después." },
          { p: "En RabbitMQ también puedes usar los reintentos en memoria de Spring Boot, según tu escenario, con sus variables estándar `SPRING_RABBITMQ_LISTENER_SIMPLE_RETRY_ENABLED`, `SPRING_RABBITMQ_LISTENER_SIMPLE_RETRY_MAX_ATTEMPTS` y `SPRING_RABBITMQ_LISTENER_SIMPLE_RETRY_INITIAL_INTERVAL`." },
        ],
      },
      {
        titulo: "Envíos: confirmación y reintentos",
        bloques: [
          { p: "**Regla de RabbitMQ: las colas y exchanges los crea quien consume.** La API que envía publica en la cola de destino y espera la confirmación del servidor:" },
          { lista: [
            "Si la cola no existe, se registra un error claro con el método, la cola y el traceId (`312 NO_ROUTE; the consumer must create it`). Crea la cola desde el consumidor y vuelve a enviar.",
            "Si RabbitMQ no está disponible, el envío se reintenta: `RETRY_RABBIT_COUNT` reintentos además del primero (3) cada `RETRY_RABBIT_DELAY` ms (60000).",
            "El mensaje viaja con el encabezado `X-Trace-Id`.",
          ] },
          { p: "El generador publica directo en la cola. Si necesitas publicar en un **exchange con routing key**, la biblioteca lo permite desde el código fuente con `convertAndSend(exchange, routingKey, mensaje)`." },
          { p: "Los demás envíos también se reintentan, por defecto 1 vez a los 3 segundos: en REST con `RETRY_HTTP_COUNT` y `RETRY_REST_DELAY`; en las demás tecnologías con `RETRY_[TECNOLOGÍA]_COUNT` y `RETRY_[TECNOLOGÍA]_DELAY`, donde la tecnología es `SOAP`, `GRAPHQL`, `GRPC`, `KAFKA`, `JMS`, `WEBSOCKET`, `SFTP`, `SMB` o `MAIL`. Un envío que falla en segundo plano deja una línea `Async send failed method=…` con el motivo (por ejemplo, la carpeta SFTP inexistente), el método y el traceId." },
        ],
      },
      {
        titulo: "Logs: nivel, tamaño y trazas",
        bloques: [
          { p: "Cada línea del log tiene fecha, nivel, traceId, clase y mensaje. El tamaño se controla con variables:" },
          { tabla: { cab: ["Qué", "Variable", "Por defecto"], filas: [
            ["Nivel general", "`LOG_LEVEL`", "`INFO`"],
            ["Largo máximo de cada mensaje (caracteres)", "`LOG_MESSAGE_MAX`", "`2000`"],
            ["Líneas de traza por cada causa de un error (`full` = completa)", "`LOG_STACKTRACE_LINES`", "`20`"],
            ["Nivel de la biblioteca de llamadas y envíos", "`DEGUG_API`", "`WARN`"],
          ] } },
          { p: "Cada error deja **una sola traza** por mensaje o petición. Para usar tu propio archivo de logback, apunta `LOGGING_CONFIG` a su ruta." },
        ],
      },
    ],
  },
  {
    slug: "reglas-multitech",
    grupo: "reglas",
    titulo: "Multi Tech y orquestación (avanzado)",
    resumen: "Combina tecnologías y encadena pasos en un solo proyecto: Request o Response, pipeline, agregación y lógica por método con JSONata.",
    secciones: [
      {
        titulo: "Qué es Multi Tech",
        bloques: [
          { p: "**Multi Tech** (menú superior) es el módulo para proyectos con **varios métodos y varias tecnologías**: por ejemplo, un Job que consulta una API y deja un archivo en SFTP, y un listener que toma ese archivo, arma un PDF y lo envía por correo. Cada método puede leer de una base de datos o de otra API (REST, SOAP, GraphQL o gRPC) y enviar su resultado a otro destino." },
          { p: "También es el módulo para **orquestar pasos dentro del mismo proyecto**: encadenarlos uno detrás de otro o ejecutarlos en paralelo y reunir sus resultados." },
          { nota: "Si tu API publica procedimientos de una sola tecnología, los módulos REST, GraphQL, WebSocket, gRPC o SOAP son más directos. Multi Tech es el módulo más completo y el de mayor consumo de créditos.", tipo: "info" },
          { img: "/images/guia/multitech.webp", alt: "Módulo Multi Tech con el asistente para agregar un método" },
        ],
      },
      {
        titulo: "Los pasos del asistente",
        bloques: [
          { pasos: [
            { titulo: "Método", texto: "**Nombre del método**, **tipo de tecnología** (REST, colas, archivos, SFTP, Job, Quartz…) y **tipo de fuente**: base de datos u otra API. Aquí también eliges si el método **se integra** con otro: al elegir **Sí** aparece el paso **Envío**.", img: "/images/guia/multitech-1.webp" },
            { titulo: "Envío (si lo activaste)", texto: "A dónde envía el método su resultado (otro servicio, una cola, un archivo, un correo o un Service Activator), el formato y si envía el **Request** o el **Response**. La ventana explica qué se envía en cada caso.", img: "/images/guia/multitech-2.webp" },
            { titulo: "Origen", texto: "**Base de datos:** eliges el motor y si usas un **datasource configurado** o **subes un archivo de esquema**, y después el procedimiento, la función o la query. **Otra API:** primero subes su **contrato** (paso **Contrato del origen**) y luego defines la **llamada**: endpoint, método HTTP, cómo se envían los datos, path parameters, autenticación y encabezados (ver [Otra API como origen o destino](/generate-service/guia/otra-api-como-origen/)). Con **Request** en el envío, la llamada al origen se salta (ver más abajo).", img: "/images/guia/multitech-3.webp" },
            { titulo: "Detalle del origen", texto: "El procedimiento, la función o la query del datasource, o el archivo de esquema que subes.", img: "/images/guia/multitech-4.webp" },
            { titulo: "Resumen", texto: "Revisas el método y lo **registras** en la lista: solo aparece lo que aplica a ese método, incluida la autenticación del origen y del envío. Repite los pasos para cada método y genera el proyecto completo. Cada campo del asistente tiene un ícono ⓘ que explica su uso y la variable del `.env` que le corresponde.", img: "/images/guia/multitech-token-dinamico.webp" },
          ] },
        ],
      },
      {
        titulo: "La lista de métodos",
        bloques: [
          { p: "Cada método registrado queda en la tabla **Métodos** con su tecnología, su origen y su tipo de envío. Abajo eliges cómo recibir la API; el tooltip del botón muestra los créditos que consumirá." },
          { img: "/images/guia/multitech-fin.webp", alt: "Lista de métodos de Multi Tech y el panel «Cómo recibir tu API»" },
        ],
      },
      {
        titulo: "Enviar datos del: Request o Response",
        bloques: [
          { p: "Cuando un método envía su resultado a otro destino, el interruptor **Enviar datos del** decide **qué** se envía:" },
          { tabla: { cab: ["Opción", "Qué hace", "Cuándo usarla"], filas: [
            ["**Response**", "Consulta la fuente (base de datos o API) y envía **su respuesta**.", "Un Job que consulta una API y deja el resultado en SFTP."],
            ["**Request**", "Envía **lo que llega al método, tal cual**, sin consultar la fuente.", "Un listener que recibe un CSV y lo convierte en PDF para enviarlo por correo."],
          ] } },
          { lista: [
            "Con **Request**, el esquema del request debe tener **la misma forma que los datos que llegan**: por ejemplo, las columnas del CSV. Como no se consulta ninguna fuente, el asistente **salta el paso de la fuente**.",
            "Con **Request**, el método no devuelve respuesta: su trabajo es entregar los datos al destino.",
            "Los **Job** y **Quartz** siempre trabajan con **Response**: se disparan solos y consultan su fuente.",
            "Cuando el destino es un **Service Activator** en secuencia (PIPELINE), el método de entrada puede usar **Request**: pasa lo que recibe al primer paso de la cadena, sin consultar su propia fuente, y responde con el resultado del **último** paso.",
            "Los **Service Activator** y las cadenas en paralelo (AGGREGATED) trabajan con **Response**.",
          ] },
        ],
      },
      {
        titulo: "Orquestación interna: Service Activator",
        bloques: [
          { p: "Un **Service Activator** es un paso **interno** del proyecto: no se publica como endpoint y nadie lo llama desde fuera. Lo dispara otro método del mismo proyecto. Hay dos formas de encadenarlos:" },
          { tabla: { cab: ["Tipo", "Cómo funciona", "Ejemplo"], filas: [
            ["**PIPELINE** (en secuencia)", "El resultado de un paso pasa al siguiente. Si un paso falla, se detiene la cadena.", "Insertar un cliente y, a continuación, devolver la lista actualizada."],
            ["**AGGREGATED** (en paralelo)", "Varios pasos se ejecutan a la vez con la misma entrada, y sus resultados se reúnen en **una sola respuesta**.", "Consultar un cliente en Oracle y su historial en SQL Server, y devolver ambos juntos."],
          ] } },
          { p: "En **AGGREGATED**, cada petición reúne solo las respuestas de sus propios pasos, aunque lleguen muchas peticiones a la vez. Si un paso no responde, el grupo incompleto se descarta pasado el tiempo de `AGGREGATOR_TIMEOUT` (en milisegundos; por defecto 120000)." },
          { flujo: ["Método público recibe la petición", "Service Activator 1", "Service Activator 2", "Respuesta al cliente"] },
          { p: "**Reglas para armar la cadena:**" },
          { lista: [
            "El método que referencias en **Método de integración** debe **existir antes**: crea primero los Service Activator y después el método que los usa.",
            "El punto de entrada siempre es un **método público** (REST, GraphQL, WebSocket, cola, archivo, Job…). Un Service Activator nunca es el punto de entrada.",
            "Cada grupo de pasos pertenece a **un solo método público**, y cada Service Activator se usa en **un solo grupo**.",
            "En un mismo proyecto puede haber **varios grupos** de orquestación.",
            "Los Service Activator **consumen créditos** como cualquier otro método.",
          ] },
          { nota: "**Una sola transacción:** si una cadena en secuencia (PIPELINE) tiene **varios pasos de base de datos del mismo motor**, todos corren en **una sola transacción**: si un paso falla, se deshacen los cambios de los anteriores. Con motores distintos, cada paso confirma por su cuenta.", tipo: "ok" },
        ],
      },
      {
        titulo: "Interna o externa: cuál elegir",
        bloques: [
          { tabla: { cab: ["", "Orquestación interna (Multi Tech)", "Orquestación externa"], filas: [
            ["Dónde ocurre", "Dentro de **un mismo proyecto**", "Entre **microservicios independientes**"],
            ["Cómo se comunica", "Llamadas internas (Service Activator)", "REST, GraphQL, SOAP, gRPC, WebSocket, colas o archivos"],
            ["Cuándo conviene", "Pasos que siempre van juntos y se despliegan juntos", "Piezas que escalan, cambian o las mantienen equipos distintos"],
          ] } },
          { p: "La orquestación externa se explica en [Integrar microservicios entre sí](/generate-service/guia/reglas-integracion/)." },
        ],
      },
      {
        titulo: "Esquemas cuando la fuente es otra API",
        bloques: [
          { p: "Si un método lee de una API REST o GraphQL, cargas un **ejemplo en JSON** con dos raíces: primero el **request** y después el **response**. Generate Service arma las clases a partir de ese ejemplo:" },
          { lista: [
            "El **tipo** de cada campo sale del **valor de ejemplo**: texto, número, booleano, fecha, objeto o lista.",
            "Una **lista** toma el tipo de su primer elemento.",
            "Para un campo libre, que puede traer cualquier estructura, usa el valor `\"JSON\"`: se recibe y se reenvía tal cual.",
            "El **response** es un objeto. Los campos que no declares se ignoran al leer la respuesta, así que basta con declarar los que usas.",
          ] },
          { codigo: '{\n  "PedidosRequest": { "domain": "JSON", "limit": 50 },\n  "PedidosResponse": { "records": [ { "name": "S00012", "amount_total": 150.75 } ] }\n}' },
        ],
      },
      {
        titulo: "Lógica por método con JSONata",
        bloques: [
          { p: "Cada método de Multi Tech puede llevar **reglas opcionales** escritas en [JSONata](https://jsonata.org/), un lenguaje estándar para consultar y transformar JSON. Con ellas calculas campos, validas datos o decides si se envía un mensaje, **sin programar en Java**. Se configuran con el botón **Lógica** de cada fila de la tabla **Métodos**; el número en el botón indica cuántas reglas tiene." },
          { img: "/images/guia/multitech-logica.webp", alt: "Tabla de métodos de Multi Tech con la columna Lógica: el número indica cuántas reglas tiene el método" },
          { tabla: { cab: ["Pestaña", "Cuándo se aplica", "Qué recibe y qué devuelve", "Archivo en el proyecto"], filas: [
            ["**Transformar request**", "Antes de consultar la fuente", "Recibe el request y devuelve el request que se usará", "`<metodo>.request.jsonata`"],
            ["**Transformar respuesta**", "Después de la fuente, antes de responder y de enviar", "Recibe la respuesta de la fuente y devuelve la que se entrega", "`<metodo>.jsonata`"],
            ["**Condición de envío**", "Antes de enviar (solo métodos con envío)", "Recibe lo que se va a enviar y devuelve `true` (se envía) o `false` (no se envía)", "`<metodo>.send.jsonata`"],
          ] } },
          { p: "Las reglas viajan dentro del microservicio, en `src/main/resources/transform/`. Sin reglas, el método funciona igual que siempre." },
          { p: "**Cómo se usa el botón Lógica:**" },
          { pasos: [
            { titulo: "Escribe o adjunta la regla", texto: "Escríbela en el editor o usa **Adjuntar archivo** para subir un `.jsonata`." },
            { titulo: "Valida", texto: "**Validar** revisa la sintaxis; si hay un error, indica la **línea y la columna**." },
            { titulo: "Prueba con un ejemplo", texto: "En el campo de ejemplo, debajo del editor, aparece en gris el **contrato del método**: los campos que recibe esa pestaña. Pulsa **Probar** con el ejemplo vacío para probar con ese contrato, o escribe tu propio JSON con otros valores.", img: "/images/guia/multitech-logica-response.webp" },
            { titulo: "Guarda", texto: "**Guardar** deja la regla en el método. **Quitar** la elimina." },
          ] },
          { p: "**Ejemplos** (método `gsSpGetPersona`, que devuelve `pPersona`):" },
          { p: "Transformar request: si no llega el id, consulta la persona 1. `$merge([$, {…}])` toma el request (`$`) y le agrega o reemplaza solo los campos indicados; los demás se conservan:" },
          { codigo: '$merge([$, { "pIdPersona": $exists(pIdPersona) and pIdPersona != null ? pIdPersona : 1 }])' },
          { p: "Para cambiar un campo dentro de un objeto, anida `$merge`: `$merge([$, { \"pPersona\": $merge([pPersona, { \"canal\": \"web\" }]) }])`." },
          { img: "/images/guia/multitech-logica-request.webp", alt: "Pestaña Transformar request con la regla y el contrato del request en gris" },
          { p: "Transformar respuesta: arma la respuesta campo por campo, calcula valores y rechaza datos fuera de rango con `$error`:" },
          { codigo: '(\n  $p := pPersona;\n  $p.edad > 120 ? $error("Edad fuera de rango: " & $p.edad);\n  {\n    "pPersona": $p ? {\n      "idPersona": $p.idPersona,\n      "nombre": $p.nombre & " " & $p.apellido,\n      "edad": $p.edad,\n      "email": $lowercase($p.email),\n      "activo": $p.edad >= 18\n    }\n  }\n)' },
          { p: "Condición de envío: solo se envían las personas activas de 30 años o más:" },
          { codigo: "pPersona.activo = true and pPersona.edad >= 30" },
          { img: "/images/guia/multitech-logica-envio.webp", alt: "Pestaña Condición de envío probada con un ejemplo: se envía" },
          { p: "**Reglas que debes conocer:**" },
          { lista: [
            "La respuesta transformada **debe respetar el contrato** del método: los campos que no estén en el contrato se descartan. Si necesitas un campo calculado, decláralo en el contrato.",
            "La **condición de envío** recibe lo que se envía: la respuesta ya transformada o, con **Request** en el envío, el request. Si la transformación cambia la estructura, escribe la condición con la estructura nueva.",
            "Con **envío múltiple** (**Multiples envios** = **YES**), la condición se evalúa **por cada registro** de la lista, sin prefijo: por ejemplo `edad >= 40`. La respuesta trae la lista completa y solo los registros que cumplen se envían, uno por mensaje.",
            "Con `false` en la condición **no se envía**, pero el método responde igual a quien lo llamó, y la cadena de orquestación continúa.",
            "`$error(\"mensaje\")` en una regla responde **422 `RULE_REJECTED`** con tu mensaje en `detail`; no se reintenta.",
            "Si una regla falla al ejecutarse (por ejemplo, supera el tiempo máximo), la respuesta es **500** y el log indica el método y el motivo. Si falla la condición de envío, ese mensaje no se envía.",
            "Las reglas no tienen acceso a archivos, red ni código Java: solo transforman el JSON que reciben.",
            "Usa `$merge` para copiar y modificar. El operador de copia de JSONata `| … | … |` convierte los números a `double` y redondea los decimales de más de 15 dígitos; `$merge` conserva los valores exactos.",
            "Un campo **JSON** del PL (`JSON`/`JSONB`) llega a la regla como objeto: puedes leer sus campos y agregarle otros con `$merge`. Es la forma de enviar campos que no están en el contrato.",
          ] },
          { tabla: { cab: ["Variable del `.env`", "Valor por defecto", "Para qué sirve"], filas: [
            ["`TRANSFORM_TIMEOUT_MS`", "`1000`", "Tiempo máximo de cada regla, en milisegundos."],
            ["`TRANSFORM_MAX_DEPTH`", "`100`", "Profundidad máxima de llamadas dentro de una regla (evita recursiones sin fin)."],
          ] } },
          { p: "**Las reglas según cómo recibes la API:**" },
          { tabla: { cab: ["Entrega", "Reglas"], filas: [
            ["**Binario**, **Prueba local** y **CI/CD** (con o sin prueba)", "Quedan **fijas** en el microservicio: si alguien cambia una regla dentro del jar, la API responde **403 `LICENSE_INVALID`**. Para cambiarlas, edítalas en Multi Tech y vuelve a generar."],
            ["**Código fuente** y **CI/CD + código**", "Van en `src/main/resources/transform/` y **puedes editarlas** en tu código cuando quieras. También puedes **agregar reglas nuevas** (ver abajo)."],
            ["**Solo esquemas**", "No las incluye. Si hay métodos con lógica, la plataforma te avisa antes de generar."],
          ] } },
          { p: "**Agregar reglas en el código fuente:** si el proyecto se generó con al menos una regla, **todos los métodos** quedan preparados para usarlas. Para agregar una regla a cualquier método basta con crear su archivo en `src/main/resources/transform/` y volver a compilar (`mvn clean install`), sin tocar el código Java:" },
          { tabla: { cab: ["Para", "Crea el archivo"], filas: [
            ["Transformar el request", "`<metodo>.request.jsonata`"],
            ["Transformar la respuesta", "`<metodo>.jsonata`"],
            ["Condición de envío (solo métodos con envío)", "`<metodo>.send.jsonata`"],
          ] } },
          { p: "`<metodo>` es el nombre del método tal como aparece en Multi Tech (por ejemplo `gsSpGetPersonas.jsonata`). Para confirmar qué reglas cargó el microservicio, arráncalo con `DEGUG_API=INFO`: el log muestra `Transform rules loaded request=[…] response=[…] send=[…]`." },
          { nota: "Si generas el código fuente **sin ninguna regla**, los métodos no quedan preparados: agrega al menos una regla en Multi Tech antes de generar; puede ser una que no cambie nada, por ejemplo `$` en **Transformar request** (devuelve el request tal cual).", tipo: "info" },
          { nota: "La lógica está disponible solo en Multi Tech y **no consume créditos adicionales**.", tipo: "info" },
        ],
      },
      {
        titulo: "Ejemplo real: del pedido al documento",
        bloques: [
          { p: "Un proyecto Multi Tech con dos métodos integra un ERP con archivos y correo, sin programar:" },
          { flujo: ["Job cada minuto", "Consulta los pedidos confirmados en la API del ERP (Response)", "Deja un CSV en SFTP", "Listener SFTP toma el CSV (Request)", "Arma un PDF con la plantilla", "Lo envía por correo"] },
          { p: "Cambiar el destino (una cola en lugar del correo, otra carpeta SFTP o un WebSocket) es configuración del método, no código." },
        ],
      },
      {
        titulo: "Tecnologías que se combinan",
        bloques: [
          { lista: [
            "**REST, GraphQL y WebSocket** se combinan entre sí y con mensajería, archivos, schedulers y Service Activator.",
            "**SOAP** y **gRPC** se combinan con mensajería, archivos, schedulers y Service Activator.",
            "REST, GraphQL y WebSocket van en proyectos **distintos** de SOAP y gRPC: si necesitas ambos, genera dos microservicios e intégralos entre sí.",
          ] },
          { nota: "Este capítulo se ampliará con capturas del asistente y más ejemplos.", tipo: "info" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ AYUDA
  {
    slug: "seguridad",
    grupo: "ayuda",
    titulo: "Seguridad y privacidad",
    resumen: "Qué viaja a la plataforma y qué se queda en tu red.",
    secciones: [
      {
        bloques: [
          { tabla: { cab: ["Se queda en tu red", "Viaja a la plataforma"], filas: [
            ["Tus datos y tu base de datos", "El esquema: nombres, parámetros y tipos de los objetos que eliges"],
            ["Credenciales (con el cliente local)", "Los datos del proyecto: nombre, dominio, tecnología"],
            ["Tus APIs en ejecución y su tráfico", "—"],
          ] } },
          { lista: [
            "**La plataforma genera, no ejecuta:** tus APIs corren en tu infraestructura.",
            "**El código fuente es tuyo:** puedes revisarlo, auditarlo y mantenerlo con tu equipo.",
            "**Datos personales:** se tratan conforme a la Ley 81 de 2019 de Panamá; no vendemos tus datos.",
          ] },
          { p: "Los detalles legales están en los Términos de Servicio y Licencia que aceptas al entrar a la plataforma." },
        ],
      },
      {
        titulo: "Cerrar tu cuenta",
        bloques: [
          { p: "Puedes dar de baja tu cuenta cuando quieras escribiendo a **lorenzolince@lincetechnology.net** desde el correo con el que entras a la plataforma. Al darla de baja:" },
          { lista: [
            "**Se eliminan** tus procesos, eventos, conexiones (datasources), webhooks, configuraciones de CI/CD, variables de entorno y **todos los créditos disponibles en ese momento**.",
            "**Conservas** el código fuente que recibiste, y **tus APIs ya generadas siguen funcionando** hasta que venza su licencia.",
            "Te enviamos un correo de confirmación. Si tienes la plataforma abierta, verás un aviso y tu sesión se cerrará.",
            "Puedes volver cuando quieras con el mismo correo: empiezas con tu cuenta en limpio y vuelves a aceptar los Términos.",
          ] },
        ],
      },
    ],
  },
  {
    slug: "preguntas-frecuentes",
    grupo: "ayuda",
    titulo: "Preguntas frecuentes",
    resumen: "Respuestas rápidas a las dudas más comunes.",
    secciones: [
      {
        bloques: [
          { tabla: { cab: ["Pregunta", "Respuesta"], filas: [
            ["¿Necesito exponer mi base de datos?", "No. Con el cliente local generas el esquema dentro de tu red y solo ese archivo viaja a la plataforma."],
            ["¿Puedo modificar el código generado?", "Sí. El código fuente es tuyo para extenderlo con tu propia lógica."],
            ["¿Qué motores soporta?", "Oracle, SQL Server, PostgreSQL, MySQL y MariaDB."],
            ["Mi base está en una red privada, ¿puedo usarla?", "Sí: con un [túnel SSH](/generate-service/guia/datasources/) en el datasource, o con el cliente local, que genera el esquema dentro de tu red."],
            ["Olvidé mi contraseña", "Pulsa **¿Olvidaste tu contraseña?** en el inicio de sesión y te enviamos un código. [Ver detalles](/generate-service/guia/crear-cuenta/)."],
            ["La API que consumo pide login y su token vence", "Usa el **token dinámico**: tu API hace login sola y renueva el token. [Ver detalles](/generate-service/guia/otra-api-como-origen/)."],
            ["¿Dónde corren mis APIs?", "En tu infraestructura: Docker, Kubernetes o tu servidor de aplicaciones (Tomcat, WildFly, WebLogic)."],
            ["¿Se pierden mis créditos?", "Se mantienen en tu cuenta hasta que los uses o des de baja tu cuenta."],
            ["¿Cómo doy de baja mi cuenta?", "Escríbenos a lorenzolince@lincetechnology.net desde tu correo de acceso. Los créditos disponibles se eliminan con la cuenta. [Ver detalles](/generate-service/guia/seguridad/)."],
            ["Se cortó una descarga, ¿pierdo los créditos?", "No. Reinténtala desde Operaciones generadas, sin costo adicional."],
            ["¿Puedo probar sin instalar nada en servidores?", "Sí. Con el proyecto generate-service-test y Docker en tu máquina."],
            ["¿Ofrecen acompañamiento?", "Sí. Lince Technology ofrece soporte, plantillas de CI/CD y acompañamiento para empresas."],
          ] } },
          { p: "¿Tienes otra pregunta? Escríbenos desde la página de [contacto](/contactos/)." },
        ],
      },
    ],
  },
];

export const capituloPorSlug = Object.fromEntries(capitulos.map((c) => [c.slug, c]));
