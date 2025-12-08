"use client"
import { useUserStore } from "@/lib/zustand/useStore"
import { UserIcon, MailIcon, ShieldIcon } from "lucide-react"

const Home = () => {
  const user = useUserStore((state) => state.user)

  return (
    <section className="flex flex-col items-center justify-center h-screen w-full space-y-6 bg-linear-to-l">
      <div className="text-3xl font-bold text-gray-700 ">Welcome</div>

      {/* Info user */}
      <div className="flex flex-col space-y-4 w-full max-w-xs">
        <div className="flex items-center gap-2 justify-start">
          <UserIcon className="w-6 h-6 text-gray-600" />
          <span className="text-lg font-medium">{user.name}</span>
        </div>
        <div className="flex items-center gap-2 justify-start">
          <MailIcon className="w-6 h-6 text-gray-600" />
          <span className="text-lg font-medium">{user.email}</span>
        </div>
        <div className="flex items-center gap-2 justify-start">
          <ShieldIcon className="w-6 h-6 text-gray-600" />
          <span className="text-lg font-medium">{user.role}</span>
        </div>
      </div>
    </section>

  )
}

export default Home
