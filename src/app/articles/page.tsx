import { Spinner } from "@/components/ui/spinner"
import { ArticlesPage } from "@/features/articles/ArticlesPage"
import { Suspense } from "react"



const Page = () => {
    return (
        <Suspense fallback={
            <div>
                <Spinner />
            </div>
        }>
            <ArticlesPage />
        </Suspense>
    )
}
export default Page