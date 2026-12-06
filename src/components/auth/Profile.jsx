"use client";
import { useSession } from "@/lib/auth-client";

export default function Profile() {
  const user = useSession().data?.user;
  return (
    <div className="mx-auto my-12 max-w-md rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-lg">
      {user?.image
        ? <img src={user.image} alt={user.name} className="mx-auto mb-4 h-28 w-28 rounded-full object-cover ring ring-primary ring-offset-2 ring-offset-base-100" />
        : <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-primary text-4xl text-primary-content">{user?.name?.[0]}</div>}
      <h1 className="text-2xl font-bold">{user?.name}</h1>
      <p className="opacity-70">{user?.email}</p>
    </div>
  );
}