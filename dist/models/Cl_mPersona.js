export default class Cl_mPersona {
    _nombre = "";
    _sexo = "";
    _edad = 0;
    constructor({ nombre, sexo, edad } = {
        nombre: "",
        sexo: "",
        edad: 0,
    }) {
        this.sexo = sexo;
        this.nombre = nombre;
        this.edad = +edad;
    }
    set sexo(sexo) {
        this._sexo = sexo;
    }
    get sexo() {
        return this._sexo;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set edad(edad) {
        this._edad = +edad;
    }
    get edad() {
        return this._edad;
    }
}
//# sourceMappingURL=Cl_mPersona.js.map