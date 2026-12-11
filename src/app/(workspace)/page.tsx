import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Link href={"/auth/login"}>
        <button className="rounded-lg bg-blue-500 px-4 py-2 text-white">
          Go to Login
        </button>
      </Link>
    </div>
  );
}
