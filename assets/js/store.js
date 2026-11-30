const store = {
  usuarios:  { list, get, create, update },
  clases:    { list, get, create, update, join },
  proyectos: { list, get, create, update },
  etapas:    { listByProyecto, save },
  eventos:   { list, create, update, remove },
  notifs:    { list, marcarLeida, archivar, borrar },
  mensajes:  { listThreads, listByThread, send },
  contactos: { list, add },
  recompensas: { list, otorgar },
  xp:        { add, get },
};