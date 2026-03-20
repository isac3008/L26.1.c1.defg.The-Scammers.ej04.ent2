import Cl_mGrupo from "../models/Cl_mGrupo";

export default class Cl_vGroup{
    btProcesarPersona: HTMLButtonElement;
    lblCantPersonas: HTMLLabelElement;
    lblCantMujeres: HTMLLabelElement;
    lblCantHombres: HTMLLabelElement;
    lblNombreMayor: HTMLLabelElement;
    lblEdadMayor: HTMLLabelElement;
    lblPromedioMujeres: HTMLLabelElement;
    lblPromedioHombres: HTMLLabelElement;

    constructor(){
        this.lblCantPersonas = document.getElementById("body_lblCantPersonas") as HTMLLabelElement;
        this.lblCantMujeres = document.getElementById("body_lblCantMujeres") as HTMLLabelElement;
        this.lblCantHombres = document.getElementById("body_lblCantHombres") as HTMLLabelElement;
        this.lblNombreMayor = document.getElementById("body_lblMayorNombre") as HTMLLabelElement;
        this.lblEdadMayor = document.getElementById("body_lblMayorEdad") as HTMLLabelElement;
        this.lblPromedioMujeres = document.getElementById("body_lblPromedioMujeres") as HTMLLabelElement;
        this.btProcesarPersona = document.getElementById("body_btProcesarPersona") as HTMLButtonElement;
        this.lblPromedioHombres = document.getElementById("body_lblPromedioHombres") as HTMLLabelElement;
    }

    reportar({ grupo }: { grupo: Cl_mGrupo }): void {
        this.lblCantPersonas!.innerHTML = `${grupo.cantPersonas}`;
        this.lblCantMujeres!.innerHTML = `${grupo.cantMujeres}`;
        this.lblCantHombres!.innerHTML = `${grupo.cantHombres}`;
        this.lblNombreMayor!.innerHTML = `${grupo.nombreMayor}`;
        this.lblEdadMayor!.innerHTML = `${grupo.edadMayor}`;
        this.lblPromedioMujeres!.innerHTML = `${grupo.promedioMujeres}`;
        this.lblPromedioHombres!.innerHTML = `${grupo.promedioHombres}`;
    }
}