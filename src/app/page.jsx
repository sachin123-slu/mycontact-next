import Image from "next/image";
export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-items-center min-h-screen p-8 pb-5 gap-5 sm:p-20 ">
        <div className="text-container flex flex-col items-center text-center">
          <h1 className="text-4xl font-bold"> Welcome to Contact Manager</h1>
          <p className="mt-2  text-lg text-gray-600">
            Manage your contacts easily and efficiently
          </p>

          <Image
            src="/Contact.png"
            width={300}
            height={300}
            className="mt-8 rounded-lg shadow-lg"
            alt="Contact manager"
          />
        </div>
        <div className="text-container flex flex-col items-center text-center">
          <p className="mt-2  text-lg text-gray-600">
            Start managing your contacts today!
          </p>
        </div>
      </div>
    </>
  );
}
