import Cl_mGrupo from "../models/Cl_mGrupo.js";
import Cl_vGrupo from "../views/Cl_vGrupo.js";
import Cl_cPersona from "./Cl_cPersonas.js";
export default class Cl_cGrupo {
    mGrupo = new Cl_mGrupo();
    vGrupo = new Cl_vGrupo();
    constructor() {
        this.vGrupo.btProcesarPersona.onclick = () => this.procesarPersona();
    }
    procesarPersona() {
        new Cl_cPersona({
            callback: (persona) => {
                if (persona) {
                    this.mGrupo.procesarPersona(persona);
                    this.vGrupo.reportar({ grupo: this.mGrupo });
                }
            },
        });
    }
}
//# sourceMappingURL=Cl_cGrupo.js.map