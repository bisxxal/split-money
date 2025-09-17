import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
  <div className=" w-full h-full flex flex-col justify-center items-center gap-4">
    <Link className=" buttonbg p-4 rounded-2xl" href="/sign-in">Login</Link>
  </div>
  );
}
