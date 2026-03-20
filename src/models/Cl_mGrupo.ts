import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mGrupo{
    private cntMujeres = 0;
    private cntHombres = 0;
    private cntPersonas = 0;
    private mayEdad = 0;
    private auxNombre = "";

    procesarPersona(p: Cl_mPersona):void {
        this.cntPersonas = this.cntPersonas+1

    if (p.sexo === "F" || p.sexo === "f") {
        this.cntMujeres = this.cntMujeres + 1;
    } else if (p.sexo === "M" || p.sexo === "m") {
        this.cntHombres = this.cntHombres + 1;
    }

    if (p.edad>this.mayEdad){
        this.mayEdad = p.edad;
        this.auxNombre = p.nombre;
    }
        
    }

    get cantMujeres():number {
        return this.cntMujeres;
    }
    
    get cantHombres():number {
        return this.cntHombres;
    }

    get cantPersonas():number {
        return this.cntPersonas;
    }

    get edadMayor():number {
        return this.mayEdad;
    }

    get nombreMayor():string {
        return this.auxNombre;
    }

    get promedioMujeres(): number {
        return this.cntMujeres*100 / this.cntPersonas;
    }
    get promedioHombres(): number {
        return this.cntHombres*100 / this.cntPersonas;
    }
}