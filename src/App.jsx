import { createBrowserRouter, RouterProvider } from "react-router-dom"

import UserRegistration from "./pages/UserRegistration"
import Login from "./pages/Login";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {

	let app = createBrowserRouter([
		{
			path : "/",
			index : true,
			element : <UserRegistration />
		},
		{
			path : "/login",
			index : true,
			element : <Login />
		},
		{
			path : "/about",
			index : true,
			element : <About />
		},
		{
			path : "/contact",
			index : true,
			element : <Contact />
		}
	]);

	return(
		<>
			<RouterProvider router={app}></RouterProvider>
		</>
	)
}

export default App
