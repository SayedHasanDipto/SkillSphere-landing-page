"use client";
import { BookOpen } from "@gravity-ui/icons";
import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    return (
        <div className="border-b bg-white px-2">
            <nav className=" flex justify-between items-center  py-3 max-w-7xl mx-auto w-full">
                <div className="flex gap-2 justify-center items-center">
                    <div className="bg-blue-400 text-white p-2 rounded-full">
                        <BookOpen></BookOpen>
                    </div>
                    <h3 className="font-black text-lg">Skill<span className="text-blue-400">Sphere</span></h3>
                </div>

                <ul className="flex items-center gap-5 text-sm text-gray-500 font-semibold">
                    <li>
                        <Button variant="ghost">
                            <Link href={"/"}>Home</Link>
                        </Button>
                    </li>
                    <li>
                        <Button variant="ghost">
                            <Link href={"/all-photos"}>All Photos</Link>
                        </Button>
                    </li>
                    <li>
                        <Button variant="ghost">
                            <Link href={"/pricing"}>Pricing</Link>
                        </Button>
                    </li>
                    <li>
                        <Button variant="ghost">
                            <Link href={"/profile"}>Profile</Link>
                        </Button>
                    </li>
                </ul>

                <div className="flex gap-4">
                    <ul className="flex items-center gap-4 text-gray-500 font-semibold text-sm">
                        <li>
                            <Button variant="ghost">
                                <Link href={"/signup"}>SignUp</Link>
                            </Button>
                        </li>
                        <li>
                            <Button variant="primary" size="small">
                                <Link href={"/signin"}>SignIn</Link>
                            </Button>
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;