import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ErrorPage from "../components/ErrorPage";
import AddCoffee from "../components/AddCoffee";
import Collection from "../components/Collection";
import Edit from "../components/Edit";
import SignUp from "../components/SignUp";
import SignIn from "../components/SignIn";
import Users from "../components/Users";
export const routes =  createBrowserRouter([
    {
        path : '/',
        element : <MainLayout></MainLayout>,
        error : <ErrorPage></ErrorPage>,
        children : [
            {
                path : '/add',
                element : <AddCoffee></AddCoffee>
            }, {
                path : "/collection",
                element : <Collection></Collection>,
                loader : () => fetch('http://localhost:5000/coffee')
            }
            , {
                path : "/edit/:id",
                element : <Edit></Edit>,

            }, {
                path : "/signup",
                element : <SignUp></SignUp>,
            }, {
                path : "/signin",
                element : <SignIn></SignIn>
            }
            , {
                path : "/users",
                element : <Users></Users>,
                loader : () => fetch('http://localhost:5000/users')
            }
        ]
    }
])