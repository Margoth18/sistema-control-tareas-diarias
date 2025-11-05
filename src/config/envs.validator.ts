import 'dotenv/config';
import * as joi from 'joi';

//1. Definir la interfaz para las variables de entorno

interface IEnvironmentVars {
    HOST: string;
    PORT: number;
    API_KEY: String;
}
//2. Definimos el esquema de validacion para las variables de entorno
const envsSchema = joi.object<IEnvironmentVars>({
    HOST: joi.string().required(),
    PORT: joi.number().required(),
    API_KEY: joi.string(),
}).unknown(true)

//3. Validamos las variables de entrono
const { error, value } = envsSchema.validate(process.env)

//4. si hay un error, lanzamos una excepcion con el mensaje de error
if (error)
    throw new Error (`Error de validacion de variables de entorno: ${error}`);

//5. Si pasa la validacion capturamos los valores de proceso.env completo
const enviromentVars: IEnvironmentVars = value;

//6. Exportamos solo las variables de entorno
export const envVars = {
    HOST: enviromentVars.HOST,
    PORT: enviromentVars.PORT,
    API_KEY:enviromentVars.API_KEY,
}