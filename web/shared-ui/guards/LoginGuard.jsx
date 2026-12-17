import {Navigate, Outlet, useLocation} from "react-router-dom";
import { isAuthenticated } from "../utils/jwt";

export default function LoginGuard(){
    const location = useLocation();

    if(!isAuthenticated){
        return(
            <Navigate
            to="/login"
            replace
            state={{from:location}}
            />
        );
    }
    return <Outlet/>;
}