import { Spinner } from "@/components/ui/spinner"
import EditorPage from "@/features/editor/EditorPage"
import { Suspense } from "react"


const Page = () => {
    return (
        <Suspense fallback={
            <div>
                <Spinner />
            </div>
        }>
            <EditorPage />
        </Suspense>
    )
}
export default Page