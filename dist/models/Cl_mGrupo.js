export default class Cl_mGrupo {
    cntMujeres = 0;
    cntHombres = 0;
    cntPersonas = 0;
    mayEdad = 0;
    auxNombre = "";
    procesarPersona(p) {
        this.cntPersonas = this.cntPersonas + 1;
        if (p.sexo === "F" || p.sexo === "f") {
            this.cntMujeres = this.cntMujeres + 1;
        }
        else if (p.sexo === "M" || p.sexo === "m") {
            this.cntHombres = this.cntHombres + 1;
        }
        if (p.edad > this.mayEdad) {
            this.mayEdad = p.edad;
            this.auxNombre = p.nombre;
        }
    }
    get cantMujeres() {
        return this.cntMujeres;
    }
    get cantHombres() {
        return this.cntHombres;
    }
    get cantPersonas() {
        return this.cntPersonas;
    }
    get edadMayor() {
        return this.mayEdad;
    }
    get nombreMayor() {
        return this.auxNombre;
    }
    get promedioMujeres() {
        return this.cntMujeres * 100 / this.cntPersonas;
    }
    get promedioHombres() {
        return this.cntHombres * 100 / this.cntPersonas;
    }
}
//# sourceMappingURL=Cl_mGrupo.js.map