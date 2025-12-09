import EditorPage from "@/features/editor/EditorPage"
import { Suspense } from "react"


const Page = () => {
    return (
        <Suspense fallback>
            <EditorPage />
        </Suspense>
    )
}
export default Page