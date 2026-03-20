export default class Cl_vGroup {
    btProcesarPersona;
    lblCantPersonas;
    lblCantMujeres;
    lblCantHombres;
    lblNombreMayor;
    lblEdadMayor;
    lblPromedioMujeres;
    lblPromedioHombres;
    constructor() {
        this.lblCantPersonas = document.getElementById("body_lblCantPersonas");
        this.lblCantMujeres = document.getElementById("body_lblCantMujeres");
        this.lblCantHombres = document.getElementById("body_lblCantHombres");
        this.lblNombreMayor = document.getElementById("body_lblMayorNombre");
        this.lblEdadMayor = document.getElementById("body_lblMayorEdad");
        this.lblPromedioMujeres = document.getElementById("body_lblPromedioMujeres");
        this.lblPromedioHombres = document.getElementById("body_lblPromedioHombres");
        this.btProcesarPersona = document.getElementById("body_btProcesarPersona");
    }
    reportar({ grupo }) {
        this.lblCantPersonas.innerHTML = `${grupo.cantPersonas}`;
        this.lblCantMujeres.innerHTML = `${grupo.cantMujeres}`;
        this.lblCantHombres.innerHTML = `${grupo.cantHombres}`;
        this.lblNombreMayor.innerHTML = `${grupo.nombreMayor}`;
        this.lblEdadMayor.innerHTML = `${grupo.edadMayor}`;
        this.lblPromedioMujeres.innerHTML = `${grupo.promedioMujeres}`;
        this.lblPromedioHombres.innerHTML = `${grupo.promedioHombres}`;
    }
}
//# sourceMappingURL=Cl_vGrupo.js.map