import Image from "next/image";

export default function Home() {
  return (
    <div className="text-black">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Welcome to Contact Manager</h1>
        <p className="mt-4 text-lg">Manage your contacts efficiently and securely.</p>
        <Image
          src="/file.svg"
          alt="Contact Manager Illustration"
          width={300}
          height={300}
          className="mx-auto mt-6 rounded-lg shadow-lg"
        />
      </div>

      <div className="text-center">
        <p className="mt-4 text-lg ">Start managing your contact.</p>
      </div>
    </div>
  );
}
