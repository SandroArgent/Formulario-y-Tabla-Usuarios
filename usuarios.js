

export class Usuario {

  

  constructor(nombre, edad, email) {
    this.nombre = nombre;
    this.edad = edad;
    this.email = email;
  }

//guardO todos los usuarios de manera centralizada dentro de la clase Usuario
static item = [];

  static{
    const data = localStorage.getItem("usuarios");
    if (data){
      //// Convertimos el JSON a objetos reales de Usuario
      const array = JSON.parse(data);
       // se vuelve a crear las instancias correctamente
      this.item = array.map(u => new Usuario(u.nombre, u.edad, u.email));
    }
  }

  //FUNCION para guardar usuarios en Localstorage, convirtiendo a Usuario.item a JSON
  static guardarEnLocal(){
    localStorage.setItem("usuarios", JSON.stringify(this.item));
  }

}

