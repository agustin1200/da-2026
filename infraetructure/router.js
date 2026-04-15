import { configureUserRouter } from './user_router.js';

export function Configurerouter(router){
    console.log("Configurando rutas principales");
    configureUserRouter(router);
}