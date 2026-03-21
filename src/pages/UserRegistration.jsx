
import { MdEmail } from "react-icons/md";
import { AiFillEyeInvisible } from "react-icons/ai";
import { BsFillEyeFill } from "react-icons/bs";
import { MdPerson } from "react-icons/md";
import { useState } from "react";
import { Link } from "react-router-dom";

const UserRegistration = () => {

    const [show, setShow] = useState(true);


    return (
    <main className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
            
            <section className="hidden md:flex flex-col justify-center items-center bg-orange-400 text-white p-10">
                <h2 className="text-3xl font-bold mb-4 text-center">
                    Welcome to Telly's Project Management
                </h2>
                <p className="text-sm text-purple-100 text-center">
                    Organize your work, manage tasks, and boost productivity with ease.
                </p>
            </section>

            <section className="p-8 sm:p-10">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center md:text-left">
                    Create Account
                </h3>

                <form className="space-y-5" onSubmit={(e)=> e.preventDefault()}>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Username
                        </label>
                        <div className="relative">
                            <MdPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Enter username"
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">
                                First Name
                            </label>
                            <input
                                type="text"
                                placeholder="First name"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">
                                Last Name
                            </label>
                            <input
                                type="text"
                                placeholder="Last name"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Email
                        </label>
                        <div className="relative">
                            <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={show ? "password" : "text"}
                                placeholder="Enter password"
                                className="w-full px-4 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                            {show ? <AiFillEyeInvisible onClick={()=>setShow(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" /> :
                            <BsFillEyeFill onClick={()=>setShow(true)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />}
                            
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition font-medium cursor-pointer"
                    >
                        Register
                    </button>
                </form>

                <p className="text-sm text-gray-500 mt-6 text-center">
                    Already have an account ? 
                    <span className="text-purple-600 font-medium cursor-pointer hover:underline">
                        <Link to="/login">Login</Link> 
                    </span>
                </p>
            </section>
        </div>
    </main>
    );
};

export default UserRegistration;