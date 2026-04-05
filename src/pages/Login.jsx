import { useState } from "react";
import { MdEmail } from "react-icons/md";
import { AiFillEyeInvisible } from "react-icons/ai";
import { BsFillEyeFill } from "react-icons/bs";
import { MdLock } from "react-icons/md";
import { Link } from "react-router-dom";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="min-h-screen flex items-center justify-center bg--to-br from-purple-300 via-purple-200 to-purple-100 px-4">
            
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                
                {/* Heading */}
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Welcome Back 👋
                </h2>

                {/* Form */}
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Email
                        </label>
                        <div className="relative">
                            <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Password
                        </label>
                        <div className="relative">
                            <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                            />

                            {showPassword ? (
                                <BsFillEyeFill
                                    onClick={() => setShowPassword(false)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                                />
                            ) : (
                                <AiFillEyeInvisible
                                    onClick={() => setShowPassword(true)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                                />
                            )}
                        </div>
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition font-medium"
                    >
                        Login
                    </button>
                </form>

                {/* Footer */}
                <p className="text-sm text-gray-500 text-center mt-6">
                    Don’t have an account?{" "}
                    <span className="text-purple-600 font-medium cursor-pointer hover:underline">
                        <Link to={"/"}>Register </Link> 
                    </span>
                </p>
            </div>
        </main>
    );
};

export default Login;