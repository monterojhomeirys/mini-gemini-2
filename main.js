function generarRespuestaLocal(text){
  text = text.toLowerCase();

  // SALUDO
  if(text.includes("hola")) return "Hola 👋, ¿en qué puedo ayudarte?";

  // PROGRAMACIÓN
  if(text.includes("html")) return "HTML es el lenguaje que estructura las páginas web.";
  if(text.includes("css")) return "CSS se usa para dar estilos y diseño a una página web.";
  if(text.includes("javascript")) return "JavaScript permite agregar lógica e interactividad a las páginas web.";

  // REDES
  if(text.includes("dhcp")) return "DHCP es un protocolo que asigna direcciones IP automáticamente en una red.";
  if(text.includes("sla")) return "SLA es un acuerdo de nivel de servicio que define la calidad de un servicio.";

  // IA
  if(text.includes("inteligencia artificial")) return "La inteligencia artificial es la simulación de procesos humanos por máquinas.";

  // MATEMÁTICAS
  if(text.includes("2+2")) return "2 + 2 = 4";

  // DEFINICIÓN GENERAL
  if(text.includes("que es") || text.includes("qué es")){
    let palabra = text.replace("que es","").replace("qué es","").trim();
    return "Definición básica de " + palabra + ": es un concepto importante dentro de su área.";
  }

  // RESPUESTA GENERAL INTELIGENTE
  return "Entiendo tu pregunta sobre '" + text + "'. Actualmente estoy en modo offline, pero el sistema está funcionando correctamente.";
}