"use client"

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { useLogin } from "@/features/sign-in/sign-inApi"
import { Spinner } from "@/components/ui/spinner"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/lib/zustand/useStore"


const LoginPage = () => {
    const { dataLogin, handleSubmit, erorr, loading, showPass, setDataLogin, setShowPass, } = useLogin();
    const router = useRouter();
    const isLogin = useUserStore((state) => state.isLogin);
    useEffect(() => {

        if (isLogin)
            return router.replace('/');


    }, [router, isLogin])
    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
        }}>

            <div className="min-h-screen flex items-center justify-center ">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-center text-2xl font-semibold">
                            Sign In
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        {/* Email */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                className="w-full"
                                value={dataLogin.email}
                                onChange={(e) => setDataLogin((prev) => ({ ...prev, email: e.target.value }))}
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">

                                <Input
                                    id="password"
                                    type={showPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="w-full"
                                    value={dataLogin.password}
                                    onChange={(e) => setDataLogin((prev) => ({ ...prev, password: e.target.value }))}
                                />
                                {showPass ? <Eye className="absolute bottom-1.5 right-4"
                                    onClick={() => setShowPass((prev) => !prev)}
                                /> :
                                    <EyeOff className="absolute bottom-1.5 right-4"
                                        onClick={() => setShowPass((prev) => !prev)}
                                    />}
                            </div>

                        </div>
                        <div className="flex gap-2 items-center">
                            <Checkbox
                                id="remeberMe"
                                checked={dataLogin.rememberMe}
                                onCheckedChange={(v: boolean) => setDataLogin((prev) => ({ ...prev, rememberMe: v }))}
                            />
                            <Label htmlFor="remeberMe"> Remember me</Label>
                        </div>

                        {erorr && <span className="text-red-500">{erorr}</span>}

                    </CardContent>

                    <CardFooter className="flex flex-col gap-4">
                        {loading ? <Spinner /> : <Button className="w-full"
                            type="submit"
                            disabled={loading}

                        >Sign In</Button>}
                    </CardFooter>
                </Card>
            </div>
        </form>

    )
}

export default LoginPage
